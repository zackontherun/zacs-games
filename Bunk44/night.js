(()=>{var o1=Object.defineProperty;var Tf=(n,e)=>{for(var t in e)o1(n,t,{get:e[t],enumerable:!0})};var Jm=0,nd=1,$m=2;var sl=1,Km=2,ao=3,bs=0,ei=1,ti=2,Xs=0,oo=1,Ys=2,id=3,rd=4,jm=5;var Zs=100,Qm=101,e0=102,t0=103,n0=104,i0=200,r0=201,s0=202,a0=203,sd=204,ad=205,o0=206,l0=207,c0=208,h0=209,u0=210,f0=211,d0=212,p0=213,m0=214,Gc=0,Hc=1,Wc=2,$a=3,qc=4,Xc=5,Yc=6,Zc=7,od=0,g0=1,x0=2,gr=0,ld=1,cd=2,hd=3,ud=4,fd=5,dd=6,pd=7;var md=300,zr=301,ws=302,al=303,ol=304,Ka=1e3,hr=1001,Jc=1002,sn=1003,xh=1004;var gd=1005;var On=1006,v0=1007;var xr=1008;var _i=1009,xd=1010,vd=1011,lo=1012,vh=1013,er=1014,Fi=1015,tr=1016,_h=1017,yh=1018,Js=1020,_d=35902,yd=35899,bd=1021,wd=1022,yi=1023,fr=1026,vr=1027,Sd=1028,bh=1029,Ss=1030,wh=1031;var Sh=1033,ll=33776,cl=33777,hl=33778,ul=33779,Mh=35840,Th=35841,Ah=35842,Eh=35843,Rh=36196,Ch=37492,Ih=37496,Ph=37488,Lh=37489,fl=37490,Dh=37491,Nh=37808,Uh=37809,Fh=37810,Oh=37811,kh=37812,Bh=37813,zh=37814,Vh=37815,Gh=37816,Hh=37817,Wh=37818,qh=37819,Xh=37820,Yh=37821,Zh=36492,Jh=36494,$h=36495,Kh=36283,jh=36284,dl=36285,Qh=36286;var Go=2300,$c=2301,zc=2302,Jf=2303,$f=2400,Kf=2401,jf=2402;var _0=3200;var Md=0,y0=1,Oi="",gi="srgb",Gs="srgb-linear",Ho="linear",zt="srgb";var Vc=7680;var b0=519,w0=512,S0=513,M0=514,Td=515,T0=516,A0=517,Ad=518,Ed=519,E0=35044;var Ms="300 es",Di=2e3,Wo=2001;function l1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var c1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(c1.Float16Array=Float16Array);function h1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R0(){let n=qo("canvas");return n.style.display="block",n}var Sm={},ja=null;function Rd(...n){let e="THREE."+n.shift();ja?ja("log",e,...n):console.log(e,...n)}function C0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=C0(n);let e="THREE."+n.shift();if(ja)ja("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=C0(n);let e="THREE."+n.shift();if(ja)ja("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ur(...n){let e=n.join(" ");e in Sm||(Sm[e]=!0,et(...n))}function I0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var P0={[Gc]:Gc,[Wc]:Yc,[qc]:qc,[$a]:Xc,[Hc]:Hc,[Yc]:Wc,[Zc]:Zc,[Xc]:$a},dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Af=Math.PI/180,Kc=180/Math.PI;function pl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[t&63|128]+Xn[t>>8&255]+"-"+Xn[t>>16&255]+Xn[t>>24&255]+Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]).toLowerCase()}function St(n,e,t){return Math.max(e,Math.min(t,n))}function u1(n,e){return(n%e+e)%e}function Ef(n,e,t){return(1-t)*n+t*e}function eu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function f1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function d1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Nd=class Nd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nd.prototype.isVector2=!0;var _t=Nd,$t=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],h=s[a+0],p=s[a+1],g=s[a+2],w=s[a+3];if(u!==w||l!==h||c!==p||f!==g){let x=l*h+c*p+f*g+u*w;x<0&&(h=-h,p=-p,g=-g,w=-w,x=-x);let m=1-o;if(x<.9995){let S=Math.acos(x),P=Math.sin(S);m=Math.sin(m*S)/P,o=Math.sin(o*S)/P,l=l*m+h*o,c=c*m+p*o,f=f*m+g*o,u=u*m+w*o}else{l=l*m+h*o,c=c*m+p*o,f=f*m+g*o,u=u*m+w*o;let S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*u+l*p-c*h,e[t+1]=l*g+f*h+c*u-o*p,e[t+2]=c*g+f*p+o*h-l*u,e[t+3]=f*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),u=o(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*f*u+c*p*g,this._y=c*p*u-h*f*g,this._z=c*f*g+h*p*u,this._w=c*f*u-h*p*g;break;case"YXZ":this._x=h*f*u+c*p*g,this._y=c*p*u-h*f*g,this._z=c*f*g-h*p*u,this._w=c*f*u+h*p*g;break;case"ZXY":this._x=h*f*u-c*p*g,this._y=c*p*u+h*f*g,this._z=c*f*g+h*p*u,this._w=c*f*u-h*p*g;break;case"ZYX":this._x=h*f*u-c*p*g,this._y=c*p*u+h*f*g,this._z=c*f*g-h*p*u,this._w=c*f*u+h*p*g;break;case"YZX":this._x=h*f*u+c*p*g,this._y=c*p*u+h*f*g,this._z=c*f*g-h*p*u,this._w=c*f*u-h*p*g;break;case"XZY":this._x=h*f*u-c*p*g,this._y=c*p*u-h*f*g,this._z=c*f*g+h*p*u,this._w=c*f*u+h*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=i+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ud=class Ud{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Rf.copy(this).projectOnVector(e),this.sub(Rf)}reflect(e){return this.sub(Rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ud.prototype.isVector3=!0;var V=Ud,Rf=new V,Mm=new $t,Fd=class Fd{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],p=i[5],g=i[8],w=r[0],x=r[3],m=r[6],S=r[1],P=r[4],C=r[7],I=r[2],M=r[5],v=r[8];return s[0]=a*w+o*S+l*I,s[3]=a*x+o*P+l*M,s[6]=a*m+o*C+l*v,s[1]=c*w+f*S+u*I,s[4]=c*x+f*P+u*M,s[7]=c*m+f*C+u*v,s[2]=h*w+p*S+g*I,s[5]=h*x+p*P+g*M,s[8]=h*m+p*C+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*s,p=c*s-a*l,g=t*u+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=u*w,e[1]=(r*c-f*i)*w,e[2]=(o*i-r*a)*w,e[3]=h*w,e[4]=(f*t-r*l)*w,e[5]=(r*s-o*t)*w,e[6]=p*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ur("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cf.makeScale(e,t)),this}rotate(e){return ur("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cf.makeRotation(-e)),this}translate(e,t){return ur("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Fd.prototype.isMatrix3=!0;var tt=Fd,Cf=new tt,Tm=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Am=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p1(){let n={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===zt&&(r.r=Or(r.r),r.g=Or(r.g),r.b=Or(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(r.r=Ja(r.r),r.g=Ja(r.g),r.b=Ja(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?Ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gs]:{primaries:e,whitePoint:i,transfer:Ho,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Tm,fromXYZ:Am,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),n}var gt=p1();function Or(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ja(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fa,jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fa===void 0&&(Fa=qo("canvas")),Fa.width=e.width,Fa.height=e.height;let r=Fa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Or(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Or(t[i]/255)*255):t[i]=Or(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m1=0,Qa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=pl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(If(r[a].image)):s.push(If(r[a]))}else s=If(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function If(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?jc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var g1=0,Pf=new V,kn=class n extends dr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hr,r=hr,s=On,a=xr,o=yi,l=_i,c=n.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=pl(),this.name="",this.source=new Qa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pf).x}get height(){return this.source.getSize(Pf).y}get depth(){return this.source.getSize(Pf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ka:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ka:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=md;kn.DEFAULT_ANISOTROPY=1;var Od=class Od{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],p=l[5],g=l[9],w=l[2],x=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-w)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+w)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,C=(p+1)/2,I=(m+1)/2,M=(f+h)/4,v=(u+w)/4,T=(g+x)/4;return P>C&&P>I?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=M/i,s=v/i):C>I?C<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),i=M/r,s=T/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=v/s,r=T/s),this.set(i,r,s,t),this}let S=Math.sqrt((x-g)*(x-g)+(u-w)*(u-w)+(h-f)*(h-f));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(u-w)/S,this.z=(h-f)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Od.prototype.isVector4=!0;var Kt=Od,Qc=class extends dr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new kn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Qa(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xi=class extends Qc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xo=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gh=class gh{constructor(e,t,i,r,s,a,o,l,c,f,u,h,p,g,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,u,h,p,g,w,x)}set(e,t,i,r,s,a,o,l,c,f,u,h,p,g,w,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=p,m[7]=g,m[11]=w,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Oa.setFromMatrixColumn(e,0).length(),s=1/Oa.setFromMatrixColumn(e,1).length(),a=1/Oa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*f,p=a*u,g=o*f,w=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-w*c,t[9]=-o*l,t[2]=w-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,p=l*u,g=c*f,w=c*u;t[0]=h+w*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=w+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,p=l*u,g=c*f,w=c*u;t[0]=h-w*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=w-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,p=a*u,g=o*f,w=o*u;t[0]=l*f,t[4]=g*c-p,t[8]=h*c+w,t[1]=l*u,t[5]=w*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*f,t[4]=w-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*u+g,t[10]=h-w*u}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+w,t[5]=a*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*f,t[10]=w*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(x1,e,v1)}lookAt(e,t,i){let r=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),us.crossVectors(i,pi),us.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),us.crossVectors(i,pi)),us.normalize(),mc.crossVectors(pi,us),r[0]=us.x,r[4]=mc.x,r[8]=pi.x,r[1]=us.y,r[5]=mc.y,r[9]=pi.y,r[2]=us.z,r[6]=mc.z,r[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],p=i[13],g=i[2],w=i[6],x=i[10],m=i[14],S=i[3],P=i[7],C=i[11],I=i[15],M=r[0],v=r[4],T=r[8],B=r[12],D=r[1],k=r[5],Z=r[9],z=r[13],q=r[2],$=r[6],te=r[10],X=r[14],re=r[3],J=r[7],se=r[11],Ce=r[15];return s[0]=a*M+o*D+l*q+c*re,s[4]=a*v+o*k+l*$+c*J,s[8]=a*T+o*Z+l*te+c*se,s[12]=a*B+o*z+l*X+c*Ce,s[1]=f*M+u*D+h*q+p*re,s[5]=f*v+u*k+h*$+p*J,s[9]=f*T+u*Z+h*te+p*se,s[13]=f*B+u*z+h*X+p*Ce,s[2]=g*M+w*D+x*q+m*re,s[6]=g*v+w*k+x*$+m*J,s[10]=g*T+w*Z+x*te+m*se,s[14]=g*B+w*z+x*X+m*Ce,s[3]=S*M+P*D+C*q+I*re,s[7]=S*v+P*k+C*$+I*J,s[11]=S*T+P*Z+C*te+I*se,s[15]=S*B+P*z+C*X+I*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],p=e[14],g=e[3],w=e[7],x=e[11],m=e[15],S=l*p-c*h,P=o*p-c*u,C=o*h-l*u,I=a*p-c*f,M=a*h-l*f,v=a*u-o*f;return t*(w*S-x*P+m*C)-i*(g*S-x*I+m*M)+r*(g*P-w*I+m*v)-s*(g*C-w*M+x*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],p=e[11],g=e[12],w=e[13],x=e[14],m=e[15],S=t*o-i*a,P=t*l-r*a,C=t*c-s*a,I=i*l-r*o,M=i*c-s*o,v=r*c-s*l,T=f*w-u*g,B=f*x-h*g,D=f*m-p*g,k=u*x-h*w,Z=u*m-p*w,z=h*m-p*x,q=S*z-P*Z+C*k+I*D-M*B+v*T;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/q;return e[0]=(o*z-l*Z+c*k)*$,e[1]=(r*Z-i*z-s*k)*$,e[2]=(w*v-x*M+m*I)*$,e[3]=(h*M-u*v-p*I)*$,e[4]=(l*D-a*z-c*B)*$,e[5]=(t*z-r*D+s*B)*$,e[6]=(x*C-g*v-m*P)*$,e[7]=(f*v-h*C+p*P)*$,e[8]=(a*Z-o*D+c*T)*$,e[9]=(i*D-t*Z-s*T)*$,e[10]=(g*M-w*C+m*S)*$,e[11]=(u*C-f*M-p*S)*$,e[12]=(o*B-a*k-l*T)*$,e[13]=(t*k-i*B+r*T)*$,e[14]=(w*P-g*I-x*S)*$,e[15]=(f*I-u*P+h*S)*$,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,h=s*c,p=s*f,g=s*u,w=a*f,x=a*u,m=o*u,S=l*c,P=l*f,C=l*u,I=i.x,M=i.y,v=i.z;return r[0]=(1-(w+m))*I,r[1]=(p+C)*I,r[2]=(g-P)*I,r[3]=0,r[4]=(p-C)*M,r[5]=(1-(h+m))*M,r[6]=(x+S)*M,r[7]=0,r[8]=(g+P)*v,r[9]=(x-S)*v,r[10]=(1-(h+w))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Oa.set(r[0],r[1],r[2]).length(),o=Oa.set(r[4],r[5],r[6]).length(),l=Oa.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ji.copy(this);let c=1/a,f=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=f,Ji.elements[5]*=f,Ji.elements[6]*=f,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,t.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Di,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r),g,w;if(l)g=s/(a-s),w=a*s/(a-s);else if(o===Di)g=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===Wo)g=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Di,l=!1){let c=this.elements,f=2/(t-e),u=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r),g,w;if(l)g=1/(a-s),w=a/(a-s);else if(o===Di)g=-2/(a-s),w=-(a+s)/(a-s);else if(o===Wo)g=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};gh.prototype.isMatrix4=!0;var kt=gh,Oa=new V,Ji=new kt,x1=new V(0,0,0),v1=new V(1,1,1),us=new V,mc=new V,pi=new V,Em=new kt,Rm=new $t,ms=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_1=0,Cm=new V,ka=new $t,Pr=new kt,gc=new V,ko=new V,y1=new V,b1=new $t,Im=new V(1,0,0),Pm=new V(0,1,0),Lm=new V(0,0,1),Dm={type:"added"},w1={type:"removed"},Ba={type:"childadded",child:null},Lf={type:"childremoved",child:null},Df=!0,Nf=!0,pr=class n extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=pl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ms,i=new $t,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new kt},normalMatrix:{value:new tt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Df,this.matrixWorldAutoUpdate=Nf,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.multiply(ka),this}rotateOnWorldAxis(e,t){return ka.setFromAxisAngle(e,t),this.quaternion.premultiply(ka),this}rotateX(e){return this.rotateOnAxis(Im,e)}rotateY(e){return this.rotateOnAxis(Pm,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,t){return Cm.copy(e).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Im,e)}translateY(e){return this.translateOnAxis(Pm,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?gc.copy(e):gc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pr.lookAt(ko,gc,this.up):Pr.lookAt(gc,ko,this.up),this.quaternion.setFromRotationMatrix(Pr),r&&(Pr.extractRotation(r.matrixWorld),ka.setFromRotationMatrix(Pr),this.quaternion.premultiply(ka.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w1),Lf.child=e,this.dispatchEvent(Lf),Lf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),Ba.child=e,this.dispatchEvent(Ba),Ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,y1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,b1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Df}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ur('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Df=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ur('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nf=e}};pr.DEFAULT_UP=new V(0,1,0);var Fr=class extends pr{constructor(){super(),this.isGroup=!0,this.type="Group"}},S1={type:"move"},to=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let x=t.getJointPose(w,i),m=this._getHandJoint(c,w);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Fr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},L0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Os={h:0,s:0,l:0};function Uf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=u1(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Uf(a,s,e+1/3),this.g=Uf(a,s,e),this.b=Uf(a,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=gi){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gi){let i=L0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}copyLinearToSRGB(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gi){return gt.workingToColorSpace(Yn.copy(this),e),Math.round(St(Yn.r*255,0,255))*65536+Math.round(St(Yn.g*255,0,255))*256+Math.round(St(Yn.b*255,0,255))}getHexString(e=gi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,r=Yn.g,s=Yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=gi){gt.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,r=Yn.b;return e!==gi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Os),$i.s===0&&($i.h=Os.h),Os.s===0&&(Os.h=$i.h);let i=Ef($i.h,Os.h,t),r=Ef($i.s,Os.s,t),s=Ef($i.l,Os.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ct;Ct.NAMES=L0;var Yo=class extends pr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ki=new V,Lr=new V,Ff=new V,Dr=new V,za=new V,Va=new V,Nm=new V,Of=new V,kf=new V,Bf=new V,zf=new Kt,Vf=new Kt,Gf=new Kt,Zo=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ki.subVectors(e,t),r.cross(Ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ki.subVectors(r,t),Lr.subVectors(i,t),Ff.subVectors(e,t);let a=Ki.dot(Ki),o=Ki.dot(Lr),l=Ki.dot(Ff),c=Lr.dot(Lr),f=Lr.dot(Ff),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(c*l-o*f)*h,g=(a*f-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Dr)===null?!1:Dr.x>=0&&Dr.y>=0&&Dr.x+Dr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Dr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Dr.x),l.addScaledVector(a,Dr.y),l.addScaledVector(o,Dr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return zf.setScalar(0),Vf.setScalar(0),Gf.setScalar(0),zf.fromBufferAttribute(e,t),Vf.fromBufferAttribute(e,i),Gf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(zf,s.x),a.addScaledVector(Vf,s.y),a.addScaledVector(Gf,s.z),a}static isFrontFacing(e,t,i,r){return Ki.subVectors(i,t),Lr.subVectors(e,t),Ki.cross(Lr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Lr.subVectors(this.a,this.b),Ki.cross(Lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;za.subVectors(r,i),Va.subVectors(s,i),Of.subVectors(e,i);let l=za.dot(Of),c=Va.dot(Of);if(l<=0&&c<=0)return t.copy(i);kf.subVectors(e,r);let f=za.dot(kf),u=Va.dot(kf);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(za,a);Bf.subVectors(e,s);let p=za.dot(Bf),g=Va.dot(Bf);if(g>=0&&p<=g)return t.copy(s);let w=p*c-l*g;if(w<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Va,o);let x=f*g-p*u;if(x<=0&&u-f>=0&&p-g>=0)return Nm.subVectors(s,r),o=(u-f)/(u-f+(p-g)),t.copy(r).addScaledVector(Nm,o);let m=1/(x+w+h);return a=w*m,o=h*m,t.copy(i).addScaledVector(za,a).addScaledVector(Va,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ji):ji.fromBufferAttribute(s,a),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xc.copy(i.boundingBox)),xc.applyMatrix4(e.matrixWorld),this.union(xc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Bo),vc.subVectors(this.max,Bo),Ga.subVectors(e.a,Bo),Ha.subVectors(e.b,Bo),Wa.subVectors(e.c,Bo),!Hf(M1,Ga,Ha,Wa,vc)))return!1;fs.subVectors(Ha,Ga),ds.subVectors(Wa,Ha),ks.subVectors(Ga,Wa);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-ks.z,ks.y,fs.z,0,-fs.x,ds.z,0,-ds.x,ks.z,0,-ks.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-ks.y,ks.x,0];return Hf(t,Ga,Ha,Wa,vc)?(_c.crossVectors(fs,ds),t=[_c.x,_c.y,_c.z],Hf(t,Ga,Ha,Wa,vc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Nr=[new V,new V,new V,new V,new V,new V,new V,new V],ji=new V,xc=new gs,Ga=new V,Ha=new V,Wa=new V,fs=new V,ds=new V,ks=new V,Bo=new V,vc=new V,_c=new V,Bs=new V,M1=[1,0,0,0,1,0,0,0,1];function Hf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Bs.fromArray(n,s);let o=r.x*Math.abs(Bs.x)+r.y*Math.abs(Bs.y)+r.z*Math.abs(Bs.z),l=e.dot(Bs),c=t.dot(Bs),f=i.dot(Bs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var vn=new V,yc=new _t,T1=0,_n=class extends dr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=E0,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?Cd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):d1(e,this.array)}};var Jo=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $o=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ni=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},A1=new gs,zo=new V,Wf=new V,no=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):A1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Wf)),this.expandByPoint(zo.copy(e.center).sub(Wf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E1=0,Li=new kt,qf=new pr,qa=new V,mi=new gs,Vo=new gs,lr=new V,bc=new V,wc=new V,Ui=class n extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=pl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(l1(e)?$o:Jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,i){return Li.makeTranslation(e,t,i),this.applyMatrix4(Li),this}scale(e,t,i){return Li.makeScale(e,t,i),this.applyMatrix4(Li),this}lookAt(e){return qf.lookAt(e),qf.updateMatrix(),this.applyMatrix4(qf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qa).negate(),this.translate(qa.x,qa.y,qa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ni(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];mi.setFromBufferAttribute(s),this.morphTargetsRelative?(bc.addVectors(this.boundingBox.min,mi.min),wc.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(bc),this.boundingBox.expandByPoint(wc)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Vo.setFromBufferAttribute(o),this.morphTargetsRelative?(bc.addVectors(mi.min,Vo.min),wc.addVectors(mi.max,Vo.max),mi.expandByPoint(bc),mi.expandByPoint(wc)):(mi.expandByPoint(Vo.min),mi.expandByPoint(Vo.max))}mi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)lr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(lr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)lr.fromBufferAttribute(o,c),l&&(qa.fromBufferAttribute(e,c),lr.add(qa)),r=Math.max(r,i.distanceToSquared(lr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,l[B]=new V;let f=new V,u=new V,h=new V,p=new _t,g=new _t,w=new _t,x=new V,m=new V;function S(B,D,k){c[B]=c[D]=c[k]=1,f.fromBufferAttribute(i,B),u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,k),p.fromBufferAttribute(s,B),g.fromBufferAttribute(s,D),w.fromBufferAttribute(s,k),u.sub(f),h.sub(f),g.sub(p),w.sub(p);let Z=1/(g.x*w.y-w.x*g.y);isFinite(Z)&&(x.copy(u).multiplyScalar(w.y).addScaledVector(h,-g.y).multiplyScalar(Z),m.copy(h).multiplyScalar(g.x).addScaledVector(u,-w.x).multiplyScalar(Z),o[B].add(x),o[D].add(x),o[k].add(x),l[B].add(m),l[D].add(m),l[k].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let B=0,D=P.length;B<D;++B){let k=P[B],Z=k.start,z=k.count;for(let q=Z,$=Math.min(e.count,Z+z);q<$;q+=3)S(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let C=new V,I=new V,M=new V,v=new V;function T(B){M.fromBufferAttribute(r,B),v.copy(M);let D=o[B];C.copy(D),C.sub(M.multiplyScalar(M.dot(D))).normalize(),C.lengthSq()===0&&(Math.abs(v.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(v,C).normalize()),I.crossVectors(v,D);let Z=I.dot(l[B])<0?-1:1;a.setXYZW(B,C.x,C.y,C.z,Z)}for(let B=0,D=i.count;B<D;++B)c[B]&&T(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,f=new V,u=new V;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),w=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,x),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)lr.fromBufferAttribute(e,t),lr.normalize(),e.setXYZ(t,lr.x,lr.y,lr.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),p=0,g=0;for(let w=0,x=l.length;w<x;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*f;for(let m=0;m<f;m++)h[g++]=c[p++]}return new _n(h,f,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xf=new V,R1=new V,C1=new tt,Qi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xf.subVectors(i,t).cross(R1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Xf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||C1.getNormalMatrix(e),r=this.coplanarPoint(Xf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},I1=0,Hs=class extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=pl(),this.name="",this.type="Material",this.blending=oo,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sd,this.blendDst=ad,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=$a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=b0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ur=new V,Yf=new V,Sc=new V,Mc=new V,Ko=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Yf.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),Mc.copy(this.origin).sub(Yf);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Sc),o=Mc.dot(this.direction),l=-Mc.dot(Sc),c=Mc.lengthSq(),f=Math.abs(1-a*a),u,h,p,g;if(f>0)if(u=a*l-o,h=a*o-l,g=s*f,u>=0)if(h>=-g)if(h<=g){let w=1/f;u*=w,h*=w,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Yf).addScaledVector(Sc,h),p}intersectSphere(e,t){if(e.radius<0)return null;Ur.subVectors(e.center,this.origin);let i=Ur.dot(this.direction),r=Ur.dot(Ur)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,w=t.y-a.y,x=t.z-a.z,m=i.x-a.x,S=i.y-a.y,P=i.z-a.z,C=Math.abs(l),I=Math.abs(c),M=Math.abs(f),v,T,B,D,k,Z,z,q,$,te,X,re;if(C>=I&&C>=M?(B=l,Z=u,$=g,re=m,l>=0?(v=c,T=f,D=h,k=p,z=w,q=x,te=S,X=P):(v=f,T=c,D=p,k=h,z=x,q=w,te=P,X=S)):I>=M?(B=c,Z=h,$=w,re=S,c>=0?(v=f,T=l,D=p,k=u,z=x,q=g,te=P,X=m):(v=l,T=f,D=u,k=p,z=g,q=x,te=m,X=P)):(B=f,Z=p,$=x,re=P,f>=0?(v=l,T=c,D=u,k=h,z=g,q=w,te=m,X=S):(v=c,T=l,D=h,k=u,z=w,q=g,te=S,X=m)),B===0)return null;let J=v/B,se=T/B,Ce=1/B,De=D-J*Z,st=k-se*Z,ee=z-J*$,we=q-se*$,Ne=te-J*re,We=X-se*re,Me=Ne*we-We*ee,nt=De*We-st*Ne,ln=ee*st-we*De;if(r){if(Me<0||nt<0||ln<0)return null}else if((Me<0||nt<0||ln<0)&&(Me>0||nt>0||ln>0))return null;let Ye=Me+nt+ln;if(Ye===0)return null;let Lt=Ce*(Me*Z+nt*$+ln*re);return(Ye>0?Lt<0:Lt>0)?null:this.at(Lt/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ws=class extends Hs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=od,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Um=new kt,zs=new Ko,Tc=new no,Fm=new V,Ac=new V,Ec=new V,Rc=new V,Om=new V,km=new V,Bm=new V,Cc=new _t,Ic=new _t,Pc=new _t,Zf=new Kt,Lc=new Kt,zm=new V,Dc=new V,at=class extends pr{constructor(e=new Ui,t=new Ws){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Lc.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(Zf.fromBufferAttribute(a[c],t),o?Lc.addScaledVector(Zf,u):Lc.addScaledVector(Zf.sub(i),u))}i.add(Lc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tc.copy(i.boundingSphere),Tc.applyMatrix4(s),zs.copy(e.ray).recast(e.near),!(Tc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(Tc,Fm)===null||zs.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Um.copy(s).invert(),zs.copy(e.ray).applyMatrix4(Um),!(i.boundingBox!==null&&zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,w=h.length;g<w;g++){let x=h[g],m=a[x.materialIndex],S=Math.max(x.start,p.start),P=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let C=S,I=P;C<I;C+=3){let M=o.getX(C),v=o.getX(C+1),T=o.getX(C+2);r=Nc(this,m,e,i,c,f,u,M,v,T),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let x=g,m=w;x<m;x+=3){let S=o.getX(x),P=o.getX(x+1),C=o.getX(x+2);r=Nc(this,a,e,i,c,f,u,S,P,C),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,w=h.length;g<w;g++){let x=h[g],m=a[x.materialIndex],S=Math.max(x.start,p.start),P=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let C=S,I=P;C<I;C+=3){let M=C,v=C+1,T=C+2;r=Nc(this,m,e,i,c,f,u,M,v,T),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let x=g,m=w;x<m;x+=3){let S=x,P=x+1,C=x+2;r=Nc(this,a,e,i,c,f,u,S,P,C),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function P1(n,e,t,i,r,s,a,o){let l;if(e.side===ei?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===bs,o),l===null)return null;Dc.copy(o),Dc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Dc);return c<t.near||c>t.far?null:{distance:c,point:Dc.clone(),object:n}}function Nc(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Ac),n.getVertexAttribute("position",l,Ec),n.getVertexAttribute("position",c,Rc);let f=P1(n,e,t,i,Ac,Ec,Rc,zm);if(f){let u=new V;Zo.getBarycoord(zm,Ac,Ec,Rc,u),r&&(n.getVertexAttribute("uv",o,Cc),n.getVertexAttribute("uv",l,Ic),n.getVertexAttribute("uv",c,Pc),f.uv=new _t().addScaledVector(Cc,u.x).addScaledVector(Ic,u.y).addScaledVector(Pc,u.z)),s&&(n.getVertexAttribute("uv1",o,Cc),n.getVertexAttribute("uv1",l,Ic),n.getVertexAttribute("uv1",c,Pc),f.uv1=new _t().addScaledVector(Cc,u.x).addScaledVector(Ic,u.y).addScaledVector(Pc,u.z)),a&&(n.getVertexAttribute("normal",o,Om),n.getVertexAttribute("normal",l,km),n.getVertexAttribute("normal",c,Bm),f.normal=new V().addScaledVector(Om,u.x).addScaledVector(km,u.y).addScaledVector(Bm,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};Zo.getNormal(Ac,Ec,Rc,h.normal),f.face=h,f.barycoord=u}return f}var io=class extends kn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=sn,f=sn,u,h){super(null,a,o,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=new no,L1=new _t(.5,.5),Uc=new V,qs=class{constructor(e=new Qi,t=new Qi,i=new Qi,r=new Qi,s=new Qi,a=new Qi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],p=s[7],g=s[8],w=s[9],x=s[10],m=s[11],S=s[12],P=s[13],C=s[14],I=s[15];if(r[0].setComponents(c-a,p-f,m-g,I-S).normalize(),r[1].setComponents(c+a,p+f,m+g,I+S).normalize(),r[2].setComponents(c+o,p+u,m+w,I+P).normalize(),r[3].setComponents(c-o,p-u,m-w,I-P).normalize(),i)r[4].setComponents(l,h,x,C).normalize(),r[5].setComponents(c-l,p-h,m-x,I-C).normalize();else if(r[4].setComponents(c-l,p-h,m-x,I-C).normalize(),t===Di)r[5].setComponents(c+l,p+h,m+x,I+C).normalize();else if(t===Wo)r[5].setComponents(l,h,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){Vs.center.set(0,0,0);let t=L1.distanceTo(e.center);return Vs.radius=.7071067811865476+t,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Uc.x=r.normal.x>0?e.max.x:e.min.x,Uc.y=r.normal.y>0?e.max.y:e.min.y,Uc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Uc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vm=new kt,th=class n{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Vm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new qs),i[r].setFromProjectionMatrix(Vm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new qs),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var jo=class extends kn{constructor(e=[],t=zr,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends kn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var kr=class extends kn{constructor(e,t,i=er,r,s,a,o=sn,l=sn,c,f=fr,u=1){if(f!==fr&&f!==vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qo=class extends kr{constructor(e,t=er,i=zr,r,s,a=sn,o=sn,l,c=fr){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ro=class n extends Ui{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ni(c,3)),this.setAttribute("normal",new Ni(f,3)),this.setAttribute("uv",new Ni(u,2));function g(w,x,m,S,P,C,I,M,v,T,B){let D=C/v,k=I/T,Z=C/2,z=I/2,q=M/2,$=v+1,te=T+1,X=0,re=0,J=new V;for(let se=0;se<te;se++){let Ce=se*k-z;for(let De=0;De<$;De++){let st=De*D-Z;J[w]=st*S,J[x]=Ce*P,J[m]=q,c.push(J.x,J.y,J.z),J[w]=0,J[x]=0,J[m]=M>0?1:-1,f.push(J.x,J.y,J.z),u.push(De/v),u.push(1-se/T),X+=1}}for(let se=0;se<T;se++)for(let Ce=0;Ce<v;Ce++){let De=h+Ce+$*se,st=h+Ce+$*(se+1),ee=h+(Ce+1)+$*(se+1),we=h+(Ce+1)+$*se;l.push(De,st,we),l.push(st,ee,we),re+=6}o.addGroup(p,re,B),p+=re,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var tl=class n extends Ui{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,u=e/o,h=t/l,p=[],g=[],w=[],x=[];for(let m=0;m<f;m++){let S=m*h-a;for(let P=0;P<c;P++){let C=P*u-s;g.push(C,-S,0),w.push(0,0,1),x.push(P/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let P=S+c*m,C=S+c*(m+1),I=S+1+c*(m+1),M=S+1+c*m;p.push(P,C,M),p.push(C,I,M)}this.setIndex(p),this.setAttribute("position",new Ni(g,3)),this.setAttribute("normal",new Ni(w,3)),this.setAttribute("uv",new Ni(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Gm(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Gm(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let r in i)e[r]=i[r]}return e}function Gm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function D1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Id(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var D0={clone:$s,merge:Zn},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mr=class extends Hs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=U1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=D1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ct().setHex(r.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new kt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Br=class extends mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var nh=class extends Hs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ih=class extends Hs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rh=class extends vs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$f,endingEnd:$f}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kf:s=e,o=2*t-i;break;case jf:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:a=e,l=2*i-t;break;case jf:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),w=g*g,x=w*g,m=-h*x+2*h*w-h*g,S=(1+h)*x+(-1.5-2*h)*w+(-.5+h)*g+1,P=(-1-p)*x+(1.5+p)*w+.5*g,C=p*x-p*w;for(let I=0;I!==o;++I)s[I]=m*a[f+I]+S*a[c+I]+P*a[l+I]+C*a[u+I];return s}},sh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),u=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*f;return s}},ah=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},oh=class extends vs{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(i-t)/(r-t),w=1-g;for(let x=0;x!==o;++x)s[x]=a[c+x]*w+a[l+x]*g;return s}let h=o*2,p=e-1;for(let g=0;g!==o;++g){let w=a[c+g],x=a[l+g],m=p*h+g*2,S=u[m],P=u[m+1],C=e*h+g*2,I=f[C],M=f[C+1],v=O1(i,t,S,I,r);s[g]=N0(v,w,P,M,x)}return s}};function N0(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function F1(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function O1(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=N0(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=F1(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var vi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xa(t,this.TimeBufferType),this.values=Xa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xa(e.times,Array),values:Xa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Fc(e.settings)&&(i.settings={inTangents:Xa(e.settings.inTangents,Array),outTangents:Xa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Go:t=this.InterpolantFactoryMethodDiscrete;break;case $c:t=this.InterpolantFactoryMethodLinear;break;case zc:t=this.InterpolantFactoryMethodSmooth;break;case Jf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return $c;case this.InterpolantFactoryMethodSmooth:return zc;case this.InterpolantFactoryMethodBezier:return Jf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Fc(this.settings)&&(Hm(this.settings.inTangents,e),Hm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Fc(this.settings)&&(Wm(this.settings.inTangents,e),Wm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&h1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,h=u-i,p=u+i;for(let g=0;g!==i;++g){let w=t[u+g];if(w!==t[h+g]||w!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Fc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Hm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Wm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=$c;var _s=class extends vi{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Go;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};lh.prototype.ValueTypeName="color";var ch=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};ch.prototype.ValueTypeName="number";var hh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)$t.slerpFlat(s,0,a,c-o,a,c,l);return s}},nl=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new hh(this.times,this.values,this.getValueSize(),e)}};nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends vi{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Go;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends vi{constructor(e,t,i,r){super(e,t,i,r)}};uh.prototype.ValueTypeName="vector";var fh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},U0=new fh,dh=class{constructor(e){this.manager=e!==void 0?e:U0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};dh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oc=new V,kc=new $t,cr=new V,il=class extends pr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oc,kc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,cr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Oc,kc,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oc,kc,cr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ps=new V,qm=new _t,Xm=new _t,Qn=class extends il{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Af*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kc*2*Math.atan(Math.tan(Af*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,qm,Xm),t.subVectors(Xm,qm)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Af*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ph=class extends il{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ya=-90,Za=1,so=class extends pr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Qn(Ya,Za,e,t);r.layers=this.layers,this.add(r);let s=new Qn(Ya,Za,e,t);s.layers=this.layers,this.add(s);let a=new Qn(Ya,Za,e,t);a.layers=this.layers,this.add(a);let o=new Qn(Ya,Za,e,t);o.layers=this.layers,this.add(o);let l=new Qn(Ya,Za,e,t);l.layers=this.layers,this.add(l);let c=new Qn(Ya,Za,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},mh=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pd="\\[\\]\\.:\\/",k1=new RegExp("["+Pd+"]","g"),Ld="[^"+Pd+"]",B1="[^"+Pd.replace("\\.","")+"]",z1=/((?:WC+[\/:])*)/.source.replace("WC",Ld),V1=/(WCOD+)?/.source.replace("WCOD",B1),G1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),H1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),W1=new RegExp("^"+z1+V1+G1+H1+"$"),q1=["material","materials","bones","map"],Bc=["__proto__","constructor","prototype"],Qf=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k1,"")}static parseTrackName(e){let t=W1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);q1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bc.includes(i)||Bc.includes(t.objectIndex)||Bc.includes(r)||Bc.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Qf;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gT=new Float32Array(1);var Ym=new kt,rl=class{constructor(e,t,i=0,r=1/0){this.ray=new Ko(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new eo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ym.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ym),this}intersectObject(e,t=!0,i=[]){return ed(e,this,i,t),i.sort(Zm),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ed(e[r],this,i,t);return i.sort(Zm),i}};function Zm(n,e){return n.distance-e.distance}function ed(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)ed(s[a],e,t,!0)}}var kd=class kd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};kd.prototype.isMatrix2=!0;var td=kd;function Dd(n,e,t,i){let r=X1(i);switch(t){case bd:return n*e;case Sd:return n*e/r.components*r.byteLength;case bh:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case wh:return n*e*2/r.components*r.byteLength;case wd:return n*e*3/r.components*r.byteLength;case yi:return n*e*4/r.components*r.byteLength;case Sh:return n*e*4/r.components*r.byteLength;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:case Eh:return Math.max(n,16)*Math.max(e,8)/4;case Mh:case Ah:return Math.max(n,8)*Math.max(e,8)/2;case Rh:case Ch:case Ph:case Lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ih:case fl:case Dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case qh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zh:case Jh:case $h:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kh:case jh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dl:case Qh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X1(n){switch(n){case _i:case xd:return{byteLength:1,components:1};case lo:case vd:case tr:return{byteLength:2,components:1};case _h:case yh:return{byteLength:2,components:4};case er:case vh:case Fi:return{byteLength:4,components:1};case _d:case yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ig(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Z1(n){let e=new WeakMap;function t(l,c){let f=l.array,u=l.usage,h=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,u),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,u);else{h.sort(r);let p=0;for(let g=1;g<h.length;g++){let w=h[p],x=h[g];x.start<=w.start+w.count+1?w.count=Math.max(w.count,x.start+x.count-w.start):(++p,h[p]=x)}h.length=p+1;for(let g=0,w=h.length;g<w;g++){let x=h[g];n.bufferSubData(f,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var J1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,j1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,n_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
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
#endif`,r_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l_=`#ifdef USE_IRIDESCENCE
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
#endif`,c_=`#ifdef USE_BUMPMAP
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",T_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,N_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U_=`#ifdef USE_GRADIENTMAP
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
}`,F_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,O_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z_=`#ifdef USE_ANISOTROPY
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
#endif`,V_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,H_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q_=`PhysicalMaterial material;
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
#endif`,X_=`uniform sampler2D dfgLUT;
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
}`,Y_=`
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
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
#endif`,J_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ry=`#if defined( USE_POINTS_UV )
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
#endif`,sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,oy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ly=`#if defined( USE_MORPHCOLORS )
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
#endif`,cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hy=`#ifdef USE_MORPHTARGETS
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
#endif`,uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,my=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xy=`#ifdef USE_NORMALMAP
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
#endif`,vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_y=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,by=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,My=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ay=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ey=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ly=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dy=`float getShadowMask() {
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
}`,Ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uy=`#ifdef USE_SKINNING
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
#endif`,Fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,By=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gy=`#ifdef USE_TRANSMISSION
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
#endif`,Hy=`#ifdef USE_TRANSMISSION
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
#endif`,Wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jy=`uniform sampler2D t2D;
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ky=`uniform float backgroundBlurriness;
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eb=`#include <common>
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
}`,tb=`#if DEPTH_PACKING == 3200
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
}`,nb=`#define DISTANCE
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
}`,ib=`#define DISTANCE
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ab=`uniform float scale;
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
}`,ob=`uniform vec3 diffuse;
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
}`,lb=`#include <common>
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
}`,cb=`uniform vec3 diffuse;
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
}`,hb=`#define LAMBERT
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
}`,ub=`#define LAMBERT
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
}`,fb=`#define MATCAP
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
}`,db=`#define MATCAP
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
}`,pb=`#define NORMAL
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
}`,mb=`#define NORMAL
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
}`,gb=`#define PHONG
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
}`,xb=`#define PHONG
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
}`,vb=`#define STANDARD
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
}`,_b=`#define STANDARD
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
}`,yb=`#define TOON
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
}`,bb=`#define TOON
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
}`,wb=`uniform float size;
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
}`,Sb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,Tb=`uniform vec3 color;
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
}`,Ab=`uniform float rotation;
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
}`,Eb=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:J1,alphahash_pars_fragment:$1,alphamap_fragment:K1,alphamap_pars_fragment:j1,alphatest_fragment:Q1,alphatest_pars_fragment:e_,aomap_fragment:t_,aomap_pars_fragment:n_,batching_pars_vertex:i_,batching_vertex:r_,begin_vertex:s_,beginnormal_vertex:a_,bsdfs:o_,iridescence_fragment:l_,bumpmap_pars_fragment:c_,clipping_planes_fragment:h_,clipping_planes_pars_fragment:u_,clipping_planes_pars_vertex:f_,clipping_planes_vertex:d_,color_fragment:p_,color_pars_fragment:m_,color_pars_vertex:g_,color_vertex:x_,common:v_,defaultnormal_vertex:__,displacementmap_pars_vertex:y_,displacementmap_vertex:b_,emissivemap_fragment:w_,emissivemap_pars_fragment:S_,colorspace_fragment:M_,colorspace_pars_fragment:T_,envmap_fragment:A_,envmap_common_pars_fragment:E_,envmap_pars_fragment:R_,envmap_pars_vertex:C_,envmap_physical_pars_fragment:z_,envmap_vertex:I_,fog_vertex:P_,fog_pars_vertex:L_,fog_fragment:D_,fog_pars_fragment:N_,gradientmap_pars_fragment:U_,lightmap_pars_fragment:F_,lights_lambert_fragment:O_,lights_lambert_pars_fragment:k_,lights_pars_begin:B_,lights_toon_fragment:V_,lights_toon_pars_fragment:G_,lights_phong_fragment:H_,lights_phong_pars_fragment:W_,lights_physical_fragment:q_,lights_physical_pars_fragment:X_,lights_fragment_begin:Y_,lights_fragment_maps:Z_,lights_fragment_end:J_,lightprobes_pars_fragment:$_,logdepthbuf_fragment:K_,logdepthbuf_pars_fragment:j_,logdepthbuf_pars_vertex:Q_,logdepthbuf_vertex:ey,map_fragment:ty,map_pars_fragment:ny,map_particle_fragment:iy,map_particle_pars_fragment:ry,metalnessmap_fragment:sy,metalnessmap_pars_fragment:ay,morphinstance_vertex:oy,morphcolor_vertex:ly,morphnormal_vertex:cy,morphtarget_pars_vertex:hy,morphtarget_vertex:uy,normal_fragment_begin:fy,normal_fragment_maps:dy,normal_pars_fragment:py,normal_pars_vertex:my,normal_vertex:gy,normalmap_pars_fragment:xy,clearcoat_normal_fragment_begin:vy,clearcoat_normal_fragment_maps:_y,clearcoat_pars_fragment:yy,iridescence_pars_fragment:by,opaque_fragment:wy,packing:Sy,premultiplied_alpha_fragment:My,project_vertex:Ty,dithering_fragment:Ay,dithering_pars_fragment:Ey,roughnessmap_fragment:Ry,roughnessmap_pars_fragment:Cy,shadowmap_pars_fragment:Iy,shadowmap_pars_vertex:Py,shadowmap_vertex:Ly,shadowmask_pars_fragment:Dy,skinbase_vertex:Ny,skinning_pars_vertex:Uy,skinning_vertex:Fy,skinnormal_vertex:Oy,specularmap_fragment:ky,specularmap_pars_fragment:By,tonemapping_fragment:zy,tonemapping_pars_fragment:Vy,transmission_fragment:Gy,transmission_pars_fragment:Hy,uv_pars_fragment:Wy,uv_pars_vertex:qy,uv_vertex:Xy,worldpos_vertex:Yy,background_vert:Zy,background_frag:Jy,backgroundCube_vert:$y,backgroundCube_frag:Ky,cube_vert:jy,cube_frag:Qy,depth_vert:eb,depth_frag:tb,distance_vert:nb,distance_frag:ib,equirect_vert:rb,equirect_frag:sb,linedashed_vert:ab,linedashed_frag:ob,meshbasic_vert:lb,meshbasic_frag:cb,meshlambert_vert:hb,meshlambert_frag:ub,meshmatcap_vert:fb,meshmatcap_frag:db,meshnormal_vert:pb,meshnormal_frag:mb,meshphong_vert:gb,meshphong_frag:xb,meshphysical_vert:vb,meshphysical_frag:_b,meshtoon_vert:yb,meshtoon_frag:bb,points_vert:wb,points_frag:Sb,shadow_vert:Mb,shadow_frag:Tb,sprite_vert:Ab,sprite_frag:Eb},xl=class extends xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ro(5,5,5),s=new mr({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ei,blending:Xs});s.uniforms.tEquirect.value=t;let a=new at(r,s),o=t.minFilter;return t.minFilter===xr&&(t.minFilter=On),new so(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},iu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new so(1,10,null),this._boxMesh=new at(new ro(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===zr||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ru(n,e,t){return new xl(n,{minFilter:xr,generateMipmaps:e,type:tr,colorSpace:Gs,depthBuffer:t})}function ho(n,e,t){return new mr({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:ei,blending:Xs,depthTest:!1,depthWrite:!1})}function F0(n){return ho(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(n){return ho(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Rb=256,k0=256,Cb=512,Vd=class{constructor(e){this._cubeMapGenerator=new iu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(eu(6/s),16),Rb),o=Math.min(2*a,k0),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ru(a,!1,!1),i.texture.minFilter=On);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ib());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===zr||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(eu(r),k0),Cb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ru(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ib(){return ho("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},yr={basic:{uniforms:Zn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Zn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Zn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Zn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Zn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Ct(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Zn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Zn([Ee.points,Ee.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Zn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Zn([Ee.common,Ee.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Zn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Zn([Ee.sprite,Ee.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Zn([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Zn([Ee.lights,Ee.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};yr.physical={uniforms:Zn([yr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var tu={r:0,b:0,g:0},Pb=new kt,rg=new tt;rg.set(-1,0,0,0,1,0,0,0,1);function Lb(n,e,t,i,r,s){let a=new Ct(0),o=r===!0?0:1,l,c,f=null,u=0,h=null,p=new WeakMap,g=null;function w(I){let M=I.isScene===!0?I.background:null;if(M&&M.isTexture){let v=M.mapping;(v===zr||v===ws||v===al||v===ol)&&I.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=x(I):M=e.get(M)}return M}function x(I){let M=I.background,v=p.get(I);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(I,v));let T=I.backgroundBlurriness;if(v.texture!==M||v.version!==M.pmremVersion||v.blurriness!==T){let B=M.image;if(!(B&&(M.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new Vd(n)),v.renderTarget=g.fromTexture(M,T,v.renderTarget),v.texture!==M&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),M.addEventListener("dispose",v.onTextureDispose),v.texture=M),v.version=M.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function m(I){let M=!1,v=w(I);v===null?P(a,o):v&&v.isColor&&(P(v,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(I,M){let v=w(M);v&&v.isCubeTexture?(c===void 0&&(c=new at(new ro(1,1,1),new mr({name:"BackgroundCubeMaterial",uniforms:$s(yr.backgroundCube.uniforms),vertexShader:yr.backgroundCube.vertexShader,fragmentShader:yr.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Pb.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rg),c.material.toneMapped=gt.getTransfer(v.colorSpace)!==zt,(f!==v||u!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new at(new tl(2,2),new mr({name:"BackgroundMaterial",uniforms:$s(yr.background.uniforms),vertexShader:yr.background.vertexShader,fragmentShader:yr.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=gt.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,h=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function P(I,M){I.getRGB(tu,Id(n)),t.buffers.color.setClear(tu.r,tu.g,tu.b,M,s)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(I,M=1){a.set(I),o=M,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,P(a,o)},render:m,addToRenderList:S,dispose:C}}function Db(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(k,Z,z,q,$){let te=!1,X=u(k,q,z,Z);s!==X&&(s=X,c(s.object)),te=p(k,q,z,$),te&&g(k,q,z,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,C(k,Z,z,q),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function f(k){return n.deleteVertexArray(k)}function u(k,Z,z,q){let $=q.wireframe===!0,te=i[Z.id];te===void 0&&(te={},i[Z.id]=te);let X=k.isInstancedMesh===!0?k.id:0,re=te[X];re===void 0&&(re={},te[X]=re);let J=re[z.id];J===void 0&&(J={},re[z.id]=J);let se=J[$];return se===void 0&&(se=h(l()),J[$]=se),se}function h(k){let Z=[],z=[],q=[];for(let $=0;$<t;$++)Z[$]=0,z[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:z,attributeDivisors:q,object:k,attributes:{},index:null}}function p(k,Z,z,q){let $=s.attributes,te=Z.attributes,X=0,re=z.getAttributes();for(let J in re)if(re[J].location>=0){let Ce=$[J],De=te[J];if(De===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(De=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(De=k.instanceColor)),Ce===void 0||Ce.attribute!==De||De&&Ce.data!==De.data)return!0;X++}return s.attributesNum!==X||s.index!==q}function g(k,Z,z,q){let $={},te=Z.attributes,X=0,re=z.getAttributes();for(let J in re)if(re[J].location>=0){let Ce=te[J];Ce===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(Ce=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(Ce=k.instanceColor));let De={};De.attribute=Ce,Ce&&Ce.data&&(De.data=Ce.data),$[J]=De,X++}s.attributes=$,s.attributesNum=X,s.index=q}function w(){let k=s.newAttributes;for(let Z=0,z=k.length;Z<z;Z++)k[Z]=0}function x(k){m(k,0)}function m(k,Z){let z=s.newAttributes,q=s.enabledAttributes,$=s.attributeDivisors;z[k]=1,q[k]===0&&(n.enableVertexAttribArray(k),q[k]=1),$[k]!==Z&&(n.vertexAttribDivisor(k,Z),$[k]=Z)}function S(){let k=s.newAttributes,Z=s.enabledAttributes;for(let z=0,q=Z.length;z<q;z++)Z[z]!==k[z]&&(n.disableVertexAttribArray(z),Z[z]=0)}function P(k,Z,z,q,$,te,X){X===!0?n.vertexAttribIPointer(k,Z,z,$,te):n.vertexAttribPointer(k,Z,z,q,$,te)}function C(k,Z,z,q){w();let $=q.attributes,te=z.getAttributes(),X=Z.defaultAttributeValues;for(let re in te){let J=te[re];if(J.location>=0){let se=$[re];if(se===void 0&&(re==="instanceMatrix"&&k.instanceMatrix&&(se=k.instanceMatrix),re==="instanceColor"&&k.instanceColor&&(se=k.instanceColor)),se!==void 0){let Ce=se.normalized,De=se.itemSize,st=e.get(se);if(st===void 0)continue;let ee=st.buffer,we=st.type,Ne=st.bytesPerElement,We=we===n.INT||we===n.UNSIGNED_INT||se.gpuType===vh;if(se.isInterleavedBufferAttribute){let Me=se.data,nt=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,ln=se.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ye=0;Ye<J.locationSize;Ye++)m(J.location+Ye,Me.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ye=0;Ye<J.locationSize;Ye++)x(J.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ye=0;Ye<J.locationSize;Ye++)P(J.location+Ye,De/J.locationSize,we,Ce,nt*Ne,(ln+De/J.locationSize*Ye)*Ne,We)}else{if(se.isInstancedBufferAttribute){for(let Me=0;Me<J.locationSize;Me++)m(J.location+Me,se.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Me=0;Me<J.locationSize;Me++)x(J.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Me=0;Me<J.locationSize;Me++)P(J.location+Me,De/J.locationSize,we,Ce,De*Ne,De/J.locationSize*Me*Ne,We)}}else if(X!==void 0){let Ce=X[re];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(J.location,Ce);break;case 3:n.vertexAttrib3fv(J.location,Ce);break;case 4:n.vertexAttrib4fv(J.location,Ce);break;default:n.vertexAttrib1fv(J.location,Ce)}}}}S()}function I(){B();for(let k in i){let Z=i[k];for(let z in Z){let q=Z[z];for(let $ in q){let te=q[$];for(let X in te)f(te[X].object),delete te[X];delete q[$]}}delete i[k]}}function M(k){if(i[k.id]===void 0)return;let Z=i[k.id];for(let z in Z){let q=Z[z];for(let $ in q){let te=q[$];for(let X in te)f(te[X].object),delete te[X];delete q[$]}}delete i[k.id]}function v(k){for(let Z in i){let z=i[Z];for(let q in z){let $=z[q];if($[k.id]===void 0)continue;let te=$[k.id];for(let X in te)f(te[X].object),delete te[X];delete $[k.id]}}}function T(k){for(let Z in i){let z=i[Z],q=k.isInstancedMesh===!0?k.id:0,$=z[q];if($!==void 0){for(let te in $){let X=$[te];for(let re in X)f(X[re].object),delete X[re];delete $[te]}delete z[q],Object.keys(z).length===0&&delete i[Z]}}}function B(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:D,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:w,enableAttribute:x,disableUnusedAttributes:S}}function Nb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Ub(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==yi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let T=v===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==_i&&v!==Fi&&!T&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(et("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:C,maxSamples:I,samples:M}}function Fb(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Qi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||i!==0||r;return r=h,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,w=u.clipIntersection,x=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!x)s?f(null):c();else{let S=s?0:i,P=S*4,C=m.clippingState||null;l.value=C,C=f(g,h,P,p);for(let I=0;I!==P;++I)C[I]=t[I];m.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,p,g){let w=u!==null?u.length:0,x=null;if(w!==0){if(x=l.value,g!==!0||x===null){let m=p+w*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let P=0,C=p;P!==w;++P,C+=4)a.copy(u[P]).applyMatrix4(S,o),a.normal.toArray(x,C),x[C+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}var B0=256,Ob=3,kb=20,sg=256,ag=16,Bb=3,zb=new V,Vb=new Ct,su=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new iu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=zb}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(Vb));let x=new so(i,r,f);return x.position.copy(o),x.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=w,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(B0,eu(e))}_fromTexture(e,t){e.mapping===zr||e.mapping===ws?this._setSize(e.image.length===0?B0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ru(e,!1,!1),i=Math.log2(e)-Ob;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ru(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Gb(),this._integrationMaterial=Hb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ag);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Bb)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wb());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function Gb(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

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
	`)}function Hb(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ag}},`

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
	`)}function Wb(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kb}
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
	`)}function qb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===al||p===ol)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let w=new xl(g.height);return w.fromEquirectangularTexture(n,h),e.set(h,w),h.addEventListener("dispose",c),o(w.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===al||p===ol,w=p===zr||p===ws;if(g||w){let x=t.get(h),m=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new su(n)),x=g?i.fromEquirectangular(h,x):i.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let S=h.image;return g&&S&&S.height>0||w&&S&&l(S)?(i===null&&(i=new su(n)),x=g?i.fromEquirectangular(h):i.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",f),x.texture):null}}}return h}function o(h,p){return p===al?h.mapping=zr:p===ol&&(h.mapping=ws),h}function l(h){let p=0,g=6;for(let w=0;w<g;w++)h[w]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function Xb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ur("WebGLRenderer: "+i+" extension not supported."),r}}}function Yb(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let w=s.get(g);w&&(e.remove(w),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function f(g){let w=g.attributes;for(let x in w)e.update(w[x],n.ARRAY_BUFFER)}function u(g){let w=g.index,x=g.attributes.position,m=0;if(x===void 0)return;let S=w!==null?w.count:x.count-1,P=x.count>=65535?$o:Jo,C=new P(Math.ceil(S/3)*6,1),I=C.array;if(w!==null){let v=w.array;m=w.version;for(let T=0,B=0;T<S;T+=3){let D=v[T+0],k=v[T+1],Z=v[T+2];I[B++]=D,I[B++]=k,I[B++]=k,I[B++]=Z,I[B++]=Z,I[B++]=D}}else{m=x.version;for(let v=0,T=0;v<S;v+=3){let B=v+0,D=v+1,k=v+2;I[T++]=B,I[T++]=D,I[T++]=D,I[T++]=k,I[T++]=k,I[T++]=B}}C.version=m;let M=s.get(g);M&&e.remove(M),s.set(g,C)}function h(g){let w=s.get(g);if(w){let x=g.index;x!==null&&w.version<x.version&&u(g)}else u(g);return s.get(g)}function p(){for(let g in r){let w=r[g].deref();w!==void 0&&l(w)}}return{get:c,update:f,getWireframeAttribute:h,dispose:p}}function Zb(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,s,u*a),t.update(h,i,1)}function c(u,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,u*a,p),t.update(h,i,p))}function f(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,p);let w=0;for(let x=0;x<p;x++)w+=h[x];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Jb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $b(n,e,t){let i=new WeakMap,r=new Kt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let B=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],P=0;p===!0&&(P=1),g===!0&&(P=2),w===!0&&(P=3);let C=o.attributes.position.count*P,I=1;C>e.maxTextureSize&&(I=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let M=new Float32Array(C*I*4*u),v=new Xo(M,C,I,u);v.type=Fi,v.needsUpdate=!0;let T=P*4;for(let D=0;D<u;D++){let k=x[D],Z=m[D],z=S[D],q=C*I*4*D;for(let $=0;$<k.count;$++){let te=$*T;p===!0&&(r.fromBufferAttribute(k,$),M[q+te+0]=r.x,M[q+te+1]=r.y,M[q+te+2]=r.z,M[q+te+3]=0),g===!0&&(r.fromBufferAttribute(Z,$),M[q+te+4]=r.x,M[q+te+5]=r.y,M[q+te+6]=r.z,M[q+te+7]=0),w===!0&&(r.fromBufferAttribute(z,$),M[q+te+8]=r.x,M[q+te+9]=r.y,M[q+te+10]=r.z,M[q+te+11]=z.itemSize===4?r.w:1)}}h={count:u,texture:v,size:new _t(C,I)},i.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function Kb(n,e,t,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return h}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var jb={[ld]:"LINEAR_TONE_MAPPING",[cd]:"REINHARD_TONE_MAPPING",[hd]:"CINEON_TONE_MAPPING",[ud]:"ACES_FILMIC_TONE_MAPPING",[dd]:"AGX_TONE_MAPPING",[pd]:"NEUTRAL_TONE_MAPPING",[fd]:"CUSTOM_TONE_MAPPING"};function Qb(n,e,t,i,r,s){let a=new xi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ui;f.setAttribute("position",new Ni([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ni([0,2,0,0,2,0],2));let u=new Br({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new at(f,u),p=new ph(-1,1,1,-1,0,1),g=null,w=null,x=!1,m,S=null,P=[],C=!1,I=performance.now();this.setSize=function(M,v){a.setSize(M,v),o!==null&&o.setSize(M,v),l!==null&&l.setSize(M,v);for(let T=0;T<P.length;T++){let B=P[T];B.setSize&&B.setSize(M,v)}},this.setEffects=function(M){P=M,C=P.length>0&&P[0].isRenderPass===!0;let v=a.width,T=a.height;P.length>0&&o===null&&(o=new xi(v,T,{type:tr,depthBuffer:!1,stencilBuffer:!1}),l=new xi(v,T,{type:tr,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&P.some(D=>D.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new kr(v,T),s===!0&&(c.format=vr,c.type=Js)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let D=0;D<P.length;D++){let k=P[D];k.setSize&&k.setSize(v,T),B&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,v){if(x||M.toneMapping===gr&&P.length===0)return!1;if(S=v,v!==null){let T=v.width,B=v.height;(a.width!==T||a.height!==B)&&this.setSize(T,B)}return C===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=gr,!0},this.hasRenderPass=function(){return C},this.end=function(M){M.toneMapping=m,x=!0;let v=performance.now(),T=(v-I)/1e3;I=v;let B=a,D=o;for(let k=0;k<P.length;k++){let Z=P[k];Z.enabled!==!1&&(Z.render(M,D,B,T),Z.needsSwap!==!1&&(B=D,D=D===o?l:o))}if(g!==M.outputColorSpace||w!==M.toneMapping){g=M.outputColorSpace,w=M.toneMapping,u.defines={},gt.getTransfer(g)===zt&&(u.defines.SRGB_TRANSFER="");let k=jb[w];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,M.setRenderTarget(S),M.render(h,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var og=new kn,lg=new kr(1,1),cg=new Qo(1),hg=new Xo,ug=new eh,fg=new jo,z0=[],V0=[],G0=new Float32Array(16),H0=new Float32Array(9),W0=new Float32Array(4);function uo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=z0[r];if(s===void 0&&(s=new Float32Array(r),z0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ou(n,e){let t=V0[e];t===void 0&&(t=new Int32Array(e),V0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ew(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function nw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mn(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function rw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(Mn(t,i))return;W0.set(i),n.uniformMatrix2fv(this.addr,!1,W0),Tn(t,i)}}function sw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(Mn(t,i))return;H0.set(i),n.uniformMatrix3fv(this.addr,!1,H0),Tn(t,i)}}function aw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Mn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(Mn(t,i))return;G0.set(i),n.uniformMatrix4fv(this.addr,!1,G0),Tn(t,i)}}function ow(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function uw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mn(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mn(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mn(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function lu(n){return n.version===0&&(n.compareFunction=Ed,n.needsUpdate=!0),n}function mw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=lu(lg):s=og,t.setTexture2D(e||s,r)}function gw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ug,r)}function xw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=lu(cg):s=fg,t.setTextureCube(e||s,r)}function vw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||hg,r)}function _w(n){switch(n){case 5126:return ew;case 35664:return tw;case 35665:return nw;case 35666:return iw;case 35674:return rw;case 35675:return sw;case 35676:return aw;case 5124:case 35670:return ow;case 35667:case 35671:return lw;case 35668:case 35672:return cw;case 35669:case 35673:return hw;case 5125:return uw;case 36294:return fw;case 36295:return dw;case 36296:return pw;case 35678:case 36198:case 36298:case 36306:case 35682:return mw;case 35679:case 36299:case 36307:return gw;case 35680:case 36300:case 36308:case 36293:return xw;case 36289:case 36303:case 36311:case 36292:return vw}}function yw(n,e){n.uniform1fv(this.addr,e)}function bw(n,e){let t=uo(e,this.size,2);n.uniform2fv(this.addr,t)}function ww(n,e){let t=uo(e,this.size,3);n.uniform3fv(this.addr,t)}function Sw(n,e){let t=uo(e,this.size,4);n.uniform4fv(this.addr,t)}function Mw(n,e){let t=uo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Tw(n,e){let t=uo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Aw(n,e){let t=uo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ew(n,e){n.uniform1iv(this.addr,e)}function Rw(n,e){n.uniform2iv(this.addr,e)}function Cw(n,e){n.uniform3iv(this.addr,e)}function Iw(n,e){n.uniform4iv(this.addr,e)}function Pw(n,e){n.uniform1uiv(this.addr,e)}function Lw(n,e){n.uniform2uiv(this.addr,e)}function Dw(n,e){n.uniform3uiv(this.addr,e)}function Nw(n,e){n.uniform4uiv(this.addr,e)}function Uw(n,e,t){let i=this.cache,r=e.length,s=ou(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=lu(lg):a=og;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Fw(n,e,t){let i=this.cache,r=e.length,s=ou(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ug,s[a])}function Ow(n,e,t){let i=this.cache,r=e.length,s=ou(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=lu(cg):a=fg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function kw(n,e,t){let i=this.cache,r=e.length,s=ou(t,r);Mn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||hg,s[a])}function Bw(n){switch(n){case 5126:return yw;case 35664:return bw;case 35665:return ww;case 35666:return Sw;case 35674:return Mw;case 35675:return Tw;case 35676:return Aw;case 5124:case 35670:return Ew;case 35667:case 35671:return Rw;case 35668:case 35672:return Cw;case 35669:case 35673:return Iw;case 5125:return Pw;case 36294:return Lw;case 36295:return Dw;case 36296:return Nw;case 35678:case 36198:case 36298:case 36306:case 35682:return Uw;case 35679:case 36299:case 36307:return Fw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return kw}}var Gd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_w(t.type)}},Hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bw(t.type)}},Wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function q0(n,e){n.seq.push(e),n.map[e.id]=e}function zw(n,e,t){let i=n.name,r=i.length;for(Bd.lastIndex=0;;){let s=Bd.exec(i),a=Bd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){q0(t,c===void 0?new Gd(o,n,e):new Hd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Wd(o),q0(t,u)),t=u}}}var co=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);zw(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function X0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Vw=37297,Gw=0;function Hw(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Y0=new tt;function Ww(n){gt._getMatrix(Y0,gt.workingColorSpace,n);let e=`mat3( ${Y0.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Ho:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Z0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Hw(n.getShaderSource(e),o)}else return s}function qw(n,e){let t=Ww(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xw={[ld]:"Linear",[cd]:"Reinhard",[hd]:"Cineon",[ud]:"ACESFilmic",[dd]:"AgX",[pd]:"Neutral",[fd]:"Custom"};function Yw(n,e){let t=Xw[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nu=new V;function Zw(){gt.getLuminanceCoefficients(nu);let n=nu.x.toFixed(4),e=nu.y.toFixed(4),t=nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function $w(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Kw(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gl(n){return n!==""}function J0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(n){return n.replace(jw,Qw)}function Qw(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qd(t)}var eS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function K0(n){return n.replace(eS,tS)}function tS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function j0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var nS={[sl]:"SHADOWMAP_TYPE_PCF",[ao]:"SHADOWMAP_TYPE_VSM"};function iS(n){return nS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rS={[ws]:"ENVMAP_MODE_REFRACTION"};function sS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":rS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aS={[od]:"ENVMAP_BLENDING_MULTIPLY",[g0]:"ENVMAP_BLENDING_MIX",[x0]:"ENVMAP_BLENDING_ADD"};function oS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aS[n.combine]||"ENVMAP_BLENDING_NONE"}function lS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=iS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=sS(t),u=oS(t),h=Jw(t),p=$w(s),g=r.createProgram(),w,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(gl).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(gl).join(`
`),x.length>0&&(x+=`
`)):(w=[j0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),x=[j0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?dt.tonemapping_pars_fragment:"",t.toneMapping!==gr?Yw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,qw("linearToOutputTexel",t.outputColorSpace),Zw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),a=qd(a),a=J0(a,t),a=$0(a,t),o=qd(o),o=J0(o,t),o=$0(o,t),a=K0(a),o=K0(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===Ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=m+w+a,P=m+x+o,C=X0(r,r.VERTEX_SHADER,S),I=X0(r,r.FRAGMENT_SHADER,P);r.attachShader(g,C),r.attachShader(g,I),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(D){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(g)||"",Z=r.getShaderInfoLog(C)||"",z=r.getShaderInfoLog(I)||"",q=k.trim(),$=Z.trim(),te=z.trim(),X=!0,re=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,C,I);else{let J=Z0(r,C,"vertex"),se=Z0(r,I,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+J+`
`+se)}else q!==""?et("WebGLProgram: Program Info Log:",q):($===""||te==="")&&(re=!1);re&&(D.diagnostics={runnable:X,programLog:q,vertexShader:{log:$,prefix:w},fragmentShader:{log:te,prefix:x}})}r.deleteShader(C),r.deleteShader(I),v=new co(r,g),T=Kw(r,g)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,Vw)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=I,this}var cS=0,Xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Yd(e),t.set(e,i)),i}},Yd=class{constructor(e){this.id=cS++,this.code=e,this.usedTimes=0}};function hS(n){return n===Ss||n===fl||n===dl}function uS(n,e,t,i,r,s){let a=new eo,o=new Xd,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,T,B,D,k,Z){let z=D.fog,q=k.geometry,$=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,te=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||$,te),re=h[v.type],J=i.precision;v.precision!==null&&(J=i.getMaxPrecision(v.precision),J!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",J,"instead."));let se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ce=se!==void 0?se.length:0,De=0;q.morphAttributes.position!==void 0&&(De=1),q.morphAttributes.normal!==void 0&&(De=2),q.morphAttributes.color!==void 0&&(De=3);let st,ee,we,Ne;if(re){let Ae=yr[re];st=Ae.vertexShader,ee=Ae.fragmentShader}else{st=v.vertexShader,ee=v.fragmentShader;let Ae=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,Ae,ft),we=Ae.id,Ne=ft.id}let We=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),nt=k.isInstancedMesh===!0,ln=k.isBatchedMesh===!0,Ye=!!v.map,Lt=!!v.matcap,Wt=!!X,bt=Wt&&X.isPMREMTexture===!0,Un=!!v.aoMap,cn=!!v.lightMap,Ri=!!v.bumpMap&&v.wireframe===!1,Qt=!!v.normalMap,Xi=!!v.displacementMap,Fn=!!v.emissiveMap,di=!!v.metalnessMap,Ci=!!v.roughnessMap,Ii=v.anisotropy>0,O=v.clearcoat>0,Pi=v.diffuseRoughness>0,en=v.dispersion>0,tn=v.retroreflectivity>0,ve=v.iridescence>0,wn=v.sheen>0,Ke=v.transmission>0,it=Ii&&!!v.anisotropyMap,R=O&&!!v.clearcoatMap,y=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,oe=Pi&&!!v.diffuseRoughnessMap,ne=ve&&!!v.iridescenceMap,me=ve&&!!v.iridescenceThicknessMap,_e=wn&&!!v.sheenColorMap,j=wn&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ge=!!v.specularColorMap,Fe=!!v.specularIntensityMap,L=Ke&&!!v.transmissionMap,K=Ke&&!!v.thicknessMap,le=!!v.gradientMap,fe=!!v.alphaMap,Se=v.alphaTest>0,Te=!!v.alphaHash,je=!!v.extensions,ce=gr;v.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ce=n.toneMapping);let ct=bt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ve={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:st,fragmentShader:ee,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:J,batching:ln,batchingColor:ln&&k._colorsTexture!==null,instancing:nt,instancingColor:nt&&k.instanceColor!==null,instancingMorph:nt&&k.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ye,matcap:Lt,envMap:Wt,envMapMode:Wt&&X.mapping,envMapPMREM:bt,envMapMaxLod:bt?ct.length-1:null,envMapSize:bt?ct[0].width:null,aoMap:Un,lightMap:cn,bumpMap:Ri,normalMap:Qt,displacementMap:Xi,emissiveMap:Fn,normalMapObjectSpace:Qt&&v.normalMapType===y0,normalMapTangentSpace:Qt&&v.normalMapType===Md,packedNormalMap:Qt&&v.normalMapType===Md&&hS(v.normalMap.format),metalnessMap:di,roughnessMap:Ci,anisotropy:Ii,anisotropyMap:it,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Pi,diffuseRoughnessMap:oe,dispersion:en,retroreflection:tn,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:me,sheen:wn,sheenColorMap:_e,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ge,specularIntensityMap:Fe,transmission:Ke,transmissionMap:L,thicknessMap:K,gradientMap:le,opaque:v.transparent===!1&&v.blending===oo&&v.alphaToCoverage===!1,alphaMap:fe,alphaTest:Se,alphaHash:Te,combine:v.combine,mapUv:Ye&&p(v.map.channel),aoMapUv:Un&&p(v.aoMap.channel),lightMapUv:cn&&p(v.lightMap.channel),bumpMapUv:Ri&&p(v.bumpMap.channel),normalMapUv:Qt&&p(v.normalMap.channel),displacementMapUv:Xi&&p(v.displacementMap.channel),emissiveMapUv:Fn&&p(v.emissiveMap.channel),metalnessMapUv:di&&p(v.metalnessMap.channel),roughnessMapUv:Ci&&p(v.roughnessMap.channel),anisotropyMapUv:it&&p(v.anisotropyMap.channel),clearcoatMapUv:R&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:j&&p(v.sheenRoughnessMap.channel),specularMapUv:Q&&p(v.specularMap.channel),specularColorMapUv:ge&&p(v.specularColorMap.channel),specularIntensityMapUv:Fe&&p(v.specularIntensityMap.channel),transmissionMapUv:L&&p(v.transmissionMap.channel),thicknessMapUv:K&&p(v.thicknessMap.channel),alphaMapUv:fe&&p(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Qt||Ii),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ye||fe),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&Qt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:De,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ye&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:Fn&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ti,flipSided:v.side===ei,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||ln)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function w(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)T.push(B),T.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(T,v),m(T,v)),T.push(v.customProgramCacheKey),T.join()}function x(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function m(v,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){let T=h[v.type],B;if(T){let D=yr[T];B=D0.clone(D.uniforms)}else B=v.uniforms;return B}function P(v,T){let B=f.get(T);return B!==void 0?++B.usedTimes:(B=new lS(n,T,v,r),c.push(B),f.set(T,B)),B}function C(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function I(v){o.remove(v)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:S,acquireProgram:P,releaseProgram:C,releaseShaderCache:I,programs:c,dispose:M}}function fS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function dS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Q0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function eg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,w,x,m){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:w,renderOrder:h.renderOrder,z:x,group:m},n[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=g,S.materialVariant=a(h),S.groupOrder=w,S.renderOrder=h.renderOrder,S.z=x,S.group=m),e++,S}function l(h,p,g,w,x,m,S){S.reversedDepth===!0&&(x=-x);let P=o(h,p,g,w,x,m);g.transmission>0?i.push(P):g.transparent===!0?r.push(P):t.push(P)}function c(h,p,g,w,x,m){let S=o(h,p,g,w,x,m);g.transmission>0?i.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function f(h,p){t.length>1&&t.sort(h||dS),i.length>1&&i.sort(p||Q0),r.length>1&&r.sort(p||Q0)}function u(){for(let h=e,p=n.length;h<p;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function pS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new eg,n.set(i,[a])):r>=s.length?(a=new eg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function mS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Ct};break;case"SpotLight":t={position:new V,direction:new V,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function gS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xS=0;function vS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _S(n){let e=new mS,t=gS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new kt,a=new kt;function o(c){let f=0,u=0,h=0,p=0,g=0,w=0,x=0,m=0,S=0,P=0,C=0,I=0,M=0,v=0,T=0,B=0;c.sort(vS);for(let k=0,Z=c.length;k<Z;k++){let z=c[k],q=z.color,$=z.intensity,te=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ss?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*$,u+=q.g*$,h+=q.b*$;else if(z.isSunLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=se,i.sunShadowMap[g]=X;let Ce=J.getViewportCount();for(let De=0;De<Ce;De++)i.sunShadowMatrix[w+De]=J.getMatrix(De),i.sunShadowCascade[w+De]=J._cascadeData[De];w+=Ce,g++}i.sun[p]=re,p++}else if(z.isDirectionalLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.directionalShadow[x]=se,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=z.shadow.matrix,I++}i.directional[x]=re,x++}else if(z.isSpotLight){let re=e.get(z);re.position.setFromMatrixPosition(z.matrixWorld),re.color.copy(q).multiplyScalar($),re.distance=te,re.coneCos=Math.cos(z.angle),re.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),re.decay=z.decay,i.spot[S]=re;let J=z.shadow;if(z.map&&(i.spotLightMap[T]=z.map,T++,J.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[S]=J.matrix,z.castShadow){let se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.spotShadow[S]=se,i.spotShadowMap[S]=X,v++}S++}else if(z.isRectAreaLight){let re=e.get(z);re.color.copy(q).multiplyScalar($),re.halfWidth.set(z.width*.5,0,0),re.halfHeight.set(0,z.height*.5,0),i.rectArea[P]=re,P++}else if(z.isPointLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),re.distance=z.distance,re.decay=z.decay,z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=z.shadow.matrix,M++}i.point[m]=re,m++}else if(z.isHemisphereLight){let re=e.get(z);re.skyColor.copy(z.color).multiplyScalar($),re.groundColor.copy(z.groundColor).multiplyScalar($),i.hemi[C]=re,C++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let D=i.hash;(D.sunLength!==p||D.directionalLength!==x||D.pointLength!==m||D.spotLength!==S||D.rectAreaLength!==P||D.hemiLength!==C||D.numSunShadows!==g||D.numDirectionalShadows!==I||D.numPointShadows!==M||D.numSpotShadows!==v||D.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=x,i.spot.length=S,i.rectArea.length=P,i.point.length=m,i.hemi.length=C,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+T-B,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=B,D.sunLength=p,D.directionalLength=x,D.pointLength=m,D.spotLength=S,D.rectAreaLength=P,D.hemiLength=C,D.numSunShadows=g,D.numDirectionalShadows=I,D.numPointShadows=M,D.numSpotShadows=v,D.numSpotMaps=T,i.version=xS++)}function l(c,f){let u=0,h=0,p=0,g=0,w=0,x=0,m=f.matrixWorldInverse;for(let S=0,P=c.length;S<P;S++){let C=c[S];if(C.isSunLight){let I=i.sun[u];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(m),u++}else if(C.isDirectionalLight){let I=i.directional[h];I.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),h++}else if(C.isSpotLight){let I=i.spot[g];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),g++}else if(C.isRectAreaLight){let I=i.rectArea[w];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(m),a.identity(),s.copy(C.matrixWorld),s.premultiply(m),a.extractRotation(s),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),w++}else if(C.isPointLight){let I=i.point[p];I.position.setFromMatrixPosition(C.matrixWorld),I.position.applyMatrix4(m),p++}else if(C.isHemisphereLight){let I=i.hemi[x];I.direction.setFromMatrixPosition(C.matrixWorld),I.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function tg(n){let e=new _S(n),t=[],i=[],r=[];function s(u){f.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new tg(n),e.set(r,[o])):s>=a.length?(o=new tg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var bS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wS=`uniform sampler2D shadow_pass;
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
}`,SS=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],MS=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ng=new kt,ml=new V,zd=new V;function TS(n,e,t){let i=new qs,r=new _t,s=new _t,a=new Kt,o=new nh,l=new ih,c={},f=t.maxTextureSize,u={[bs]:ei,[ei]:bs,[ti]:ti},h=new mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:bS,fragmentShader:wS}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ui;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new at(g,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let m=this.type;this.render=function(M,v,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;this.type===Km&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sl);let B=n.getRenderTarget(),D=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Xs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=m!==this.type;z&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach($=>$.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,$=M.length;q<$;q++){let te=M[q],X=te.shadow;if(X===void 0){et("WebGLShadowMap:",te,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let re=X.getFrameExtents();r.multiply(re),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,X.mapSize.y=s.y));let J=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ao){if(te.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new xi(r.x,r.y,{format:Ss,type:tr,minFilter:On,magFilter:On,generateMipmaps:!1}),X.map.texture.name=te.name+".shadowMap",X.map.depthTexture=new kr(r.x,r.y,Fi),X.map.depthTexture.name=te.name+".shadowMapDepth",X.map.depthTexture.format=fr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn}else te.isPointLight?(X.map=new xl(r.x),X.map.depthTexture=new Qo(r.x,er)):(X.map=new xi(r.x,r.y),X.map.depthTexture=new kr(r.x,r.y,er)),X.map.depthTexture.name=te.name+".shadowMap",X.map.depthTexture.format=fr,this.type===sl?(X.map.depthTexture.compareFunction=J?Ad:Td,X.map.depthTexture.minFilter=On,X.map.depthTexture.magFilter=On):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let se=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();te.isPointLight!==!0&&X.updateMatrices(te,T);let Ce=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let De=0;De<se;De++){let st=X.getCamera(De);if(te.isPointLight){let ee=X.camera,we=X.matrix,Ne=te.distance||ee.far;Ne!==ee.far&&(ee.far=Ne,ee.updateProjectionMatrix()),ml.setFromMatrixPosition(te.matrixWorld),ee.position.copy(ml),zd.copy(ee.position),zd.add(SS[De]),ee.up.copy(MS[De]),ee.lookAt(zd),ee.updateMatrixWorld(),we.makeTranslation(-ml.x,-ml.y,-ml.z),ng.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ng,ee.coordinateSystem,ee.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,De),n.clear();else{De===0&&(n.setRenderTarget(X.map),n.clear());let ee=X.getViewport(De);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),Z.viewport(a)}i=X.getFrustum(De),C(v,T,st,te,Ce,this.type)}X.isPointLightShadow!==!0&&this.type===ao&&S(X,T),X.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(B,D,k)};function S(M,v){let T=e.update(w);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new xi(r.x,r.y,{format:Ss,type:tr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,T,h,w,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,T,p,w,null)}function P(M,v,T,B){let D=null,k=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)D=k;else if(D=T.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Z=D.uuid,z=v.uuid,q=c[Z];q===void 0&&(q={},c[Z]=q);let $=q[z];$===void 0&&($=D.clone(),q[z]=$,v.addEventListener("dispose",I)),D=$}if(D.visible=v.visible,D.wireframe=v.wireframe,B===ao?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:u[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,T.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Z=n.properties.get(D);Z.light=T}return D}function C(M,v,T,B,D,k){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===ao)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let q=e.update(M),$=M.material;if(Array.isArray($)){let te=q.groups;for(let X=0,re=te.length;X<re;X++){let J=te[X],se=$[J.materialIndex];if(se&&se.visible){let Ce=P(M,se,B,k);M.onBeforeShadow(n,M,v,T,q,Ce,J),n.renderBufferDirect(T,null,q,Ce,M,J),M.onAfterShadow(n,M,v,T,q,Ce,J)}}}else if($.visible){let te=P(M,$,B,k);M.onBeforeShadow(n,M,v,T,q,te,null),n.renderBufferDirect(T,null,q,te,M,null),M.onAfterShadow(n,M,v,T,q,te,null)}}let z=M.children;for(let q=0,$=z.length;q<$;q++)C(z[q],v,T,B,D,k)}function I(M){M.target.removeEventListener("dispose",I);for(let T in c){let B=c[T],D=M.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function AS(n,e){function t(){let L=!1,K=new Kt,le=null,fe=new Kt(0,0,0,0);return{setMask:function(Se){le!==Se&&!L&&(n.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){L=Se},setClear:function(Se,Te,je,ce,ct){ct===!0&&(Se*=ce,Te*=ce,je*=ce),K.set(Se,Te,je,ce),fe.equals(K)===!1&&(n.clearColor(Se,Te,je,ce),fe.copy(K))},reset:function(){L=!1,le=null,fe.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,le=null,fe=null,Se=null;return{setReversed:function(Te){if(K!==Te){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),K=Te;let ce=Se;Se=null,this.setClear(ce)}},getReversed:function(){return K},setTest:function(Te){Te?Me(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Te){le!==Te&&!L&&(n.depthMask(Te),le=Te)},setFunc:function(Te){if(K&&(Te=P0[Te]),fe!==Te){switch(Te){case Gc:n.depthFunc(n.NEVER);break;case Hc:n.depthFunc(n.ALWAYS);break;case Wc:n.depthFunc(n.LESS);break;case $a:n.depthFunc(n.LEQUAL);break;case qc:n.depthFunc(n.EQUAL);break;case Xc:n.depthFunc(n.GEQUAL);break;case Yc:n.depthFunc(n.GREATER);break;case Zc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Te}},setLocked:function(Te){L=Te},setClear:function(Te){Se!==Te&&(Se=Te,K&&(Te=1-Te),n.clearDepth(Te))},reset:function(){L=!1,le=null,fe=null,Se=null,K=!1}}}function r(){let L=!1,K=null,le=null,fe=null,Se=null,Te=null,je=null,ce=null,ct=null;return{setTest:function(Ve){L||(Ve?Me(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ve){K!==Ve&&!L&&(n.stencilMask(Ve),K=Ve)},setFunc:function(Ve,Ae,ft){(le!==Ve||fe!==Ae||Se!==ft)&&(n.stencilFunc(Ve,Ae,ft),le=Ve,fe=Ae,Se=ft)},setOp:function(Ve,Ae,ft){(Te!==Ve||je!==Ae||ce!==ft)&&(n.stencilOp(Ve,Ae,ft),Te=Ve,je=Ae,ce=ft)},setLocked:function(Ve){L=Ve},setClear:function(Ve){ct!==Ve&&(n.clearStencil(Ve),ct=Ve)},reset:function(){L=!1,K=null,le=null,fe=null,Se=null,Te=null,je=null,ce=null,ct=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,f={},u={},h={},p=new WeakMap,g=[],w=null,x=!1,m=null,S=null,P=null,C=null,I=null,M=null,v=null,T=new Ct(0,0,0),B=0,D=!1,k=null,Z=null,z=null,q=null,$=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=re>=1):J.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=re>=2);let se=null,Ce={},De=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),ee=new Kt().fromArray(De),we=new Kt().fromArray(st);function Ne(L,K,le,fe){let Se=new Uint8Array(4),Te=n.createTexture();n.bindTexture(L,Te),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<le;je++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(K+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Te}let We={};We[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc($a),Qt(!1),Xi(nd),Me(n.CULL_FACE),cn(Xs);function Me(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function nt(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function ln(L,K){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===K&&h[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),h[n.DRAW_FRAMEBUFFER]=K,h[n.READ_FRAMEBUFFER]=K,!0):h[L]===K?!1:(n.bindFramebuffer(L,K),h[L]=K,!0)}function Ye(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function Lt(L,K){let le=g,fe=!1;if(L){le=p.get(K),le===void 0&&(le=[],p.set(K,le));let Se=L.textures;if(le.length!==Se.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,je=Se.length;Te<je;Te++)le[Te]=n.COLOR_ATTACHMENT0+Te;le.length=Se.length,fe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,fe=!0);fe&&n.drawBuffers(le)}function Wt(L){return w!==L?(n.useProgram(L),w=L,!0):!1}let bt={[Zs]:n.FUNC_ADD,[Qm]:n.FUNC_SUBTRACT,[e0]:n.FUNC_REVERSE_SUBTRACT};bt[t0]=n.MIN,bt[n0]=n.MAX;let Un={[i0]:n.ZERO,[r0]:n.ONE,[s0]:n.SRC_COLOR,[sd]:n.SRC_ALPHA,[u0]:n.SRC_ALPHA_SATURATE,[c0]:n.DST_COLOR,[o0]:n.DST_ALPHA,[a0]:n.ONE_MINUS_SRC_COLOR,[ad]:n.ONE_MINUS_SRC_ALPHA,[h0]:n.ONE_MINUS_DST_COLOR,[l0]:n.ONE_MINUS_DST_ALPHA,[f0]:n.CONSTANT_COLOR,[d0]:n.ONE_MINUS_CONSTANT_COLOR,[p0]:n.CONSTANT_ALPHA,[m0]:n.ONE_MINUS_CONSTANT_ALPHA};function cn(L,K,le,fe,Se,Te,je,ce,ct,Ve){if(L===Xs){x===!0&&(nt(n.BLEND),x=!1);return}if(x===!1&&(Me(n.BLEND),x=!0),L!==jm){if(L!==m||Ve!==D){if((S!==Zs||I!==Zs)&&(n.blendEquation(n.FUNC_ADD),S=Zs,I=Zs),Ve)switch(L){case oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ys:n.blendFunc(n.ONE,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",L);break}else switch(L){case oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ys:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case id:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",L);break}P=null,C=null,M=null,v=null,T.set(0,0,0),B=0,m=L,D=Ve}return}Se=Se||K,Te=Te||le,je=je||fe,(K!==S||Se!==I)&&(n.blendEquationSeparate(bt[K],bt[Se]),S=K,I=Se),(le!==P||fe!==C||Te!==M||je!==v)&&(n.blendFuncSeparate(Un[le],Un[fe],Un[Te],Un[je]),P=le,C=fe,M=Te,v=je),(ce.equals(T)===!1||ct!==B)&&(n.blendColor(ce.r,ce.g,ce.b,ct),T.copy(ce),B=ct),m=L,D=!1}function Ri(L,K){L.side===ti?nt(n.CULL_FACE):Me(n.CULL_FACE);let le=L.side===ei;K&&(le=!le),Qt(le),L.blending===oo&&L.transparent===!1?cn(Xs):cn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),di(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(L){k!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),k=L)}function Xi(L){L!==Jm?(Me(n.CULL_FACE),L!==Z&&(L===nd?n.cullFace(n.BACK):L===$m?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),Z=L}function Fn(L){L!==z&&(X&&n.lineWidth(L),z=L)}function di(L,K,le){L?(Me(n.POLYGON_OFFSET_FILL),(q!==K||$!==le)&&(q=K,$=le,a.getReversed()&&(K=-K,le=-le),n.polygonOffset(K,le))):nt(n.POLYGON_OFFSET_FILL)}function Ci(L){L?Me(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Ii(L){L===void 0&&(L=n.TEXTURE0+te-1),se!==L&&(n.activeTexture(L),se=L)}function O(L,K,le){le===void 0&&(se===null?le=n.TEXTURE0+te-1:le=se);let fe=Ce[le];fe===void 0&&(fe={type:void 0,texture:void 0},Ce[le]=fe),(fe.type!==L||fe.texture!==K)&&(se!==le&&(n.activeTexture(le),se=le),n.bindTexture(L,K||We[L]),fe.type=L,fe.texture=K)}function Pi(){let L=Ce[se];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function en(){try{n.compressedTexImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function tn(){try{n.compressedTexImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ve(){try{n.texSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function wn(){try{n.texSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function it(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function R(){try{n.texStorage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function G(){try{n.texImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function oe(){try{n.texImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ne(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function me(L,K){u[L]!==K&&(n.pixelStorei(L,K),u[L]=K)}function _e(L){ee.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function j(L){we.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),we.copy(L))}function Q(L,K){let le=c.get(K);le===void 0&&(le=new WeakMap,c.set(K,le));let fe=le.get(L);fe===void 0&&(fe=n.getUniformBlockIndex(K,L.name),n.uniformBlockBinding(K,fe,fe),le.set(L,fe))}function ge(L,K,le){let Se=c.get(K).get(L);l[Se]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,le),l[Se]=le)}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},se=null,Ce={},h={},l={},p=new WeakMap,g=[],w=null,x=!1,m=null,S=null,P=null,C=null,I=null,M=null,v=null,T=new Ct(0,0,0),B=0,D=!1,k=null,Z=null,z=null,q=null,$=null,ee.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Me,disable:nt,bindFramebuffer:ln,getBoundFramebuffer:Ye,drawBuffers:Lt,useProgram:Wt,setBlending:cn,setMaterial:Ri,setFlipSided:Qt,setCullFace:Xi,setLineWidth:Fn,setPolygonOffset:di,setScissorTest:Ci,activeTexture:Ii,bindTexture:O,unbindTexture:Pi,compressedTexImage2D:en,compressedTexImage3D:tn,texImage2D:G,texImage3D:oe,pixelStorei:me,getParameter:ne,updateUBOMapping:Q,uniformBlockBinding:ge,texStorage2D:R,texStorage3D:y,texSubImage2D:ve,texSubImage3D:wn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:it,scissor:_e,viewport:j,reset:Fe}}function ES(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,f=new WeakMap,u=new Set,h,p=new WeakMap,g=new Set,w=new FinalizationRegistry(R=>g.delete(R)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return x?new OffscreenCanvas(R,y):qo("canvas")}function S(R,y,G){let oe=1,ne=it(R);if((ne.width>G||ne.height>G)&&(oe=G/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(oe*ne.width),_e=Math.floor(oe*ne.height);h===void 0&&(h=m(me,_e));let j=y?m(me,_e):h;return j.width=me,j.height=_e,j.getContext("2d").drawImage(R,0,0,me,_e),et("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+me+"x"+_e+")."),j}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function P(R){return R.type===Fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function C(R){n.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,y,G,oe,ne,me=!1){if(R!==null){if(n[R]!==void 0)return n[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===n.RED&&(G===n.FLOAT&&(j=n.R32F),G===n.HALF_FLOAT&&(j=n.R16F),G===n.UNSIGNED_BYTE&&(j=n.R8),G===n.UNSIGNED_SHORT&&_e&&(j=_e.R16_EXT),G===n.SHORT&&_e&&(j=_e.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.R8UI),G===n.UNSIGNED_SHORT&&(j=n.R16UI),G===n.UNSIGNED_INT&&(j=n.R32UI),G===n.BYTE&&(j=n.R8I),G===n.SHORT&&(j=n.R16I),G===n.INT&&(j=n.R32I)),y===n.RG&&(G===n.FLOAT&&(j=n.RG32F),G===n.HALF_FLOAT&&(j=n.RG16F),G===n.UNSIGNED_BYTE&&(j=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(j=_e.RG16_EXT),G===n.SHORT&&_e&&(j=_e.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RG8UI),G===n.UNSIGNED_SHORT&&(j=n.RG16UI),G===n.UNSIGNED_INT&&(j=n.RG32UI),G===n.BYTE&&(j=n.RG8I),G===n.SHORT&&(j=n.RG16I),G===n.INT&&(j=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGB8UI),G===n.UNSIGNED_SHORT&&(j=n.RGB16UI),G===n.UNSIGNED_INT&&(j=n.RGB32UI),G===n.BYTE&&(j=n.RGB8I),G===n.SHORT&&(j=n.RGB16I),G===n.INT&&(j=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),G===n.UNSIGNED_INT&&(j=n.RGBA32UI),G===n.BYTE&&(j=n.RGBA8I),G===n.SHORT&&(j=n.RGBA16I),G===n.INT&&(j=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(j=_e.RGB16_EXT),G===n.SHORT&&_e&&(j=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),y===n.RGBA){let Q=me?Ho:gt.getTransfer(ne);G===n.FLOAT&&(j=n.RGBA32F),G===n.HALF_FLOAT&&(j=n.RGBA16F),G===n.UNSIGNED_BYTE&&(j=Q===zt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(j=_e.RGBA16_EXT),G===n.SHORT&&_e&&(j=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(R,y){let G;return R?y===null||y===er||y===Js?G=n.DEPTH24_STENCIL8:y===Fi?G=n.DEPTH32F_STENCIL8:y===lo&&(G=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===er||y===Js?G=n.DEPTH_COMPONENT24:y===Fi?G=n.DEPTH_COMPONENT32F:y===lo&&(G=n.DEPTH_COMPONENT16),G}function T(R,y){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==On?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function B(R){let y=new WeakRef(R);i.get(R).__ref=y,g.add(y),w.register(R,y,y)}function D(R){let y=i.get(R).__ref;y!==void 0&&(g.delete(y),w.unregister(y))}function k(R){z(R.target)}function Z(R){q(R.target)}function z(R){R.removeEventListener("dispose",k),D(R),te(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&u.delete(R)}function q(R){R.removeEventListener("dispose",Z),D(R),re(R)}function $(){for(let R of g){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?q(y):z(y))}g.clear(),u.clear()}function te(R){let y=i.get(R);if(y.__webglInit===void 0)return;let G=R.source,oe=p.get(G);if(oe){let ne=oe[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&X(R),Object.keys(oe).length===0&&p.delete(G)}i.remove(R)}function X(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let G=R.source,oe=p.get(G);delete oe[y.__cacheKey],a.memory.textures--}function re(R){let y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&z(G),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let me=0;me<y.__webglFramebuffer[ne].length;me++)n.deleteFramebuffer(y.__webglFramebuffer[ne][me]);else n.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)n.deleteFramebuffer(y.__webglFramebuffer[ne]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let oe=R.textures;for(let ne=0,me=oe.length;ne<me;ne++){let _e=i.get(oe[ne]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(oe[ne])}i.remove(R)}let J=0;function se(){J=0}function Ce(){return J}function De(R){J=R}function st(){let R=J;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,R}function ee(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function we(R,y){let G=i.get(R);if(R.isVideoTexture&&wn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let oe=R.image;if(oe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{cn(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function Ne(R,y){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){cn(G,R,y);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function We(R,y){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){cn(G,R,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function Me(R,y){let G=i.get(R);if(R.version>0&&G.__version!==R.version){Ri(G,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let nt={[Ka]:n.REPEAT,[hr]:n.CLAMP_TO_EDGE,[Jc]:n.MIRRORED_REPEAT},ln={[sn]:n.NEAREST,[xh]:n.NEAREST_MIPMAP_NEAREST,[gd]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[v0]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},Ye={[w0]:n.NEVER,[Ed]:n.ALWAYS,[S0]:n.LESS,[Td]:n.LEQUAL,[M0]:n.EQUAL,[Ad]:n.GEQUAL,[T0]:n.GREATER,[A0]:n.NOTEQUAL};function Lt(R,y){let G=y.magFilter,oe=y.minFilter;if(y.type===Fi&&y.format!==fr&&y.format!==vr&&e.has("OES_texture_float_linear")===!1&&((G!==sn||oe!==sn&&oe!==xh)&&ur("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=sn,oe=oe!==sn&&oe!==On&&y.mipmaps.length>0?xh:sn),n.texParameteri(R,n.TEXTURE_WRAP_S,nt[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,nt[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,nt[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ln[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ln[oe]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===sn||y.minFilter!==gd&&y.minFilter!==xr||y.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",k),B(y));let oe=y.source,ne=p.get(oe);ne===void 0&&(ne={},p.set(oe,ne));let me=ee(y);if(me!==R.__cacheKey){ne[me]===void 0&&(ne[me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ne[me].usedTimes++;let _e=ne[R.__cacheKey];_e!==void 0&&(ne[R.__cacheKey].usedTimes--,_e.usedTimes===0&&X(y)),R.__cacheKey=me,R.__webglTexture=ne[me].texture}return G}function bt(R,y,G){return Math.floor(Math.floor(R/G)/y)}function Un(R,y,G,oe){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,oe,y.data);else{me.sort((Fe,L)=>Fe.start-L.start);let _e=0;for(let Fe=1;Fe<me.length;Fe++){let L=me[_e],K=me[Fe],le=L.start+L.count,fe=bt(K.start,y.width,4),Se=bt(L.start,y.width,4);K.start<=le+1&&fe===Se&&bt(K.start+K.count-1,y.width,4)===fe?L.count=Math.max(L.count,K.start+K.count-L.start):(++_e,me[_e]=K)}me.length=_e+1;let j=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Fe=0,L=me.length;Fe<L;Fe++){let K=me[Fe],le=Math.floor(K.start/4),fe=Math.ceil(K.count/4),Se=le%y.width,Te=Math.floor(le/y.width),je=fe,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Se,Te,je,ce,G,oe,y.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,j),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function cn(R,y,G){let oe=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(oe=n.TEXTURE_3D);let ne=Wt(R,y),me=y.source;t.bindTexture(oe,R.__webglTexture,n.TEXTURE0+G);let _e=i.get(me);if(me.version!==_e.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ce=gt.getPrimaries(gt.workingColorSpace),ct=y.colorSpace===Oi?null:gt.getPrimaries(y.colorSpace),Ve=y.colorSpace===Oi||ce===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=S(y.image,!1,r.maxTextureSize);Q=Ke(y,Q);let ge=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),L=M(y.internalFormat,ge,Fe,y.normalized,y.colorSpace,y.isVideoTexture);Lt(oe,y);let K,le=y.mipmaps,fe=y.isVideoTexture!==!0,Se=_e.__version===void 0||ne===!0,Te=me.dataReady,je=T(y,Q);if(y.isDepthTexture)L=v(y.format===vr,y.type),Se&&(fe?t.texStorage2D(n.TEXTURE_2D,1,L,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,ge,Fe,null));else if(y.isDataTexture)if(le.length>0){fe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,L,le[0].width,le[0].height);for(let ce=0,ct=le.length;ce<ct;ce++)K=le[ce],fe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,Fe,K.data):t.texImage2D(n.TEXTURE_2D,ce,L,K.width,K.height,0,ge,Fe,K.data);y.generateMipmaps=!1}else fe?(Se&&t.texStorage2D(n.TEXTURE_2D,je,L,Q.width,Q.height),Te&&Un(y,Q,ge,Fe)):t.texImage2D(n.TEXTURE_2D,0,L,Q.width,Q.height,0,ge,Fe,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){fe&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,L,le[0].width,le[0].height,Q.depth);for(let ce=0,ct=le.length;ce<ct;ce++)if(K=le[ce],y.format!==yi)if(ge!==null)if(fe){if(Te)if(y.layerUpdates.size>0){let Ve=Dd(K.width,K.height,y.format,y.type);for(let Ae of y.layerUpdates){let ft=K.data.subarray(Ae*Ve/K.data.BYTES_PER_ELEMENT,(Ae+1)*Ve/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Ae,K.width,K.height,1,ge,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,Q.depth,ge,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,L,K.width,K.height,Q.depth,0,K.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,Q.depth,ge,Fe,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,L,K.width,K.height,Q.depth,0,ge,Fe,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{fe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,L,le[0].width,le[0].height);for(let ce=0,ct=le.length;ce<ct;ce++)K=le[ce],y.format!==yi?ge!==null?fe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,L,K.width,K.height,0,K.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,ge,Fe,K.data):t.texImage2D(n.TEXTURE_2D,ce,L,K.width,K.height,0,ge,Fe,K.data)}else if(y.isDataArrayTexture)if(fe){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,L,Q.width,Q.height,Q.depth),Te)if(y.layerUpdates.size>0){let ce=Dd(Q.width,Q.height,y.format,y.type);for(let ct of y.layerUpdates){let Ve=Q.data.subarray(ct*ce/Q.data.BYTES_PER_ELEMENT,(ct+1)*ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,Q.width,Q.height,1,ge,Fe,Ve)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ge,Fe,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,Q.width,Q.height,Q.depth,0,ge,Fe,Q.data);else if(y.isData3DTexture)fe?(Se&&t.texStorage3D(n.TEXTURE_3D,je,L,Q.width,Q.height,Q.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ge,Fe,Q.data)):t.texImage3D(n.TEXTURE_3D,0,L,Q.width,Q.height,Q.depth,0,ge,Fe,Q.data);else if(y.isFramebufferTexture){if(Se)if(fe)t.texStorage2D(n.TEXTURE_2D,je,L,Q.width,Q.height);else{let ce=Q.width,ct=Q.height;for(let Ve=0;Ve<je;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,L,ce,ct,0,ge,Fe,null),ce>>=1,ct>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ce){ce.appendChild(Q),u.add(y),ce.onpaint=ft=>{let xn=ft.changedElements;for(let Yi of u)xn.includes(Yi.image)&&(Yi.needsUpdate=!0)},ce.requestPaint();return}let ct;try{ct=ce.getElementImageDefaultSize(Q)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ce.requestPaint();return}let Ve=Math.ceil(ct.width),Ae=Math.ceil(ct.height);if(Ve===0||Ae===0)return;(Se||R.__width!==Ve||R.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ve,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ve,R.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:Ve,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(fe&&Se){let ce=it(le[0]);t.texStorage2D(n.TEXTURE_2D,je,L,ce.width,ce.height)}for(let ce=0,ct=le.length;ce<ct;ce++)K=le[ce],fe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ge,Fe,K):t.texImage2D(n.TEXTURE_2D,ce,L,ge,Fe,K);y.generateMipmaps=!1}else if(fe){if(Se){let ce=it(Q);t.texStorage2D(n.TEXTURE_2D,je,L,ce.width,ce.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Fe,Q)}else t.texImage2D(n.TEXTURE_2D,0,L,ge,Fe,Q);P(y)&&y.mipmapsAutoUpdate===!0&&C(oe),_e.__version=me.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ri(R,y,G){if(y.image.length!==6)return;let oe=Wt(R,y),ne=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let me=i.get(ne);if(ne.version!==me.__version||oe===!0){t.activeTexture(n.TEXTURE0+G);let _e=gt.getPrimaries(gt.workingColorSpace),j=y.colorSpace===Oi?null:gt.getPrimaries(y.colorSpace),Q=y.colorSpace===Oi||_e===j?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ge=y.isCompressedTexture||y.image[0].isCompressedTexture,Fe=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Ae=0;Ae<6;Ae++)!ge&&!Fe?L[Ae]=S(y.image[Ae],!0,r.maxCubemapSize):L[Ae]=Fe?y.image[Ae].image:y.image[Ae],L[Ae]=Ke(y,L[Ae]);let K=L[0],le=s.convert(y.format,y.colorSpace),fe=s.convert(y.type),Se=M(y.internalFormat,le,fe,y.normalized,y.colorSpace),Te=y.isVideoTexture!==!0,je=me.__version===void 0||oe===!0,ce=ne.dataReady,ct=T(y,K);Lt(n.TEXTURE_CUBE_MAP,y);let Ve;if(y.isDepthTexture){if(Se=v(y.format===vr,y.type),je)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,K.width,K.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,K.width,K.height,0,le,fe,null)}else if(ge){Te&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Se,K.width,K.height);for(let Ae=0;Ae<6;Ae++){Ve=L[Ae].mipmaps;for(let ft=0;ft<Ve.length;ft++){let xn=Ve[ft];y.format!==yi?le!==null?Te?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,xn.width,xn.height,le,xn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Se,xn.width,xn.height,0,xn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,xn.width,xn.height,le,fe,xn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Se,xn.width,xn.height,0,le,fe,xn.data)}}}else{if(Ve=y.mipmaps,Te&&je){Ve.length>0&&ct++;let Ae=it(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Fe){Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,L[Ae].width,L[Ae].height,le,fe,L[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,L[Ae].width,L[Ae].height,0,le,fe,L[Ae].data);for(let ft=0;ft<Ve.length;ft++){let Yi=Ve[ft].image[Ae].image;Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,Yi.width,Yi.height,le,fe,Yi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Se,Yi.width,Yi.height,0,le,fe,Yi.data)}}else{Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,le,fe,L[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,le,fe,L[Ae]);for(let ft=0;ft<Ve.length;ft++){let xn=Ve[ft];Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,le,fe,xn.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Se,le,fe,xn.image[Ae])}}}P(y)&&y.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),me.__version=ne.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Qt(R,y,G,oe,ne,me){let _e=s.convert(G.format,G.colorSpace),j=s.convert(G.type),Q=M(G.internalFormat,_e,j,G.normalized,G.colorSpace),ge=i.get(y),Fe=i.get(G);if(Fe.__renderTarget=y,!ge.__hasExternalTextures){let L=Math.max(1,y.width>>me),K=Math.max(1,y.height>>me);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,me,Q,L,K,y.depth,0,_e,j,null):t.texImage2D(ne,me,Q,L,K,0,_e,j,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ne,Fe.__webglTexture,0,tn(y)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ne,Fe.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xi(R,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let oe=y.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,me=v(y.stencilBuffer,ne),_e=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(y),me,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(y),me,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,me,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,R)}else{let oe=y.textures;for(let ne=0;ne<oe.length;ne++){let me=oe[ne],_e=s.convert(me.format,me.colorSpace),j=s.convert(me.type),Q=M(me.internalFormat,_e,j,me.normalized,me.colorSpace);ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(y),Q,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fn(R,y,G){let oe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(y.depthTexture);ne.__renderTarget=y;let me=oe?y.depthTexture.image[0]:y.depthTexture.image;(!ne.__webglTexture||me.width!==y.width||me.height!==y.height)&&(me.width=y.width,me.height=y.height,y.depthTexture.needsUpdate=!0),oe?Me(y.depthTexture,0):we(y.depthTexture,0);let _e=ne.__webglTexture,j=tn(y),Q=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ge=y.depthTexture.format===vr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===fr)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,_e,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,_e,0);else if(y.depthTexture.format===vr)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,Q,_e,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,ge,Q,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function di(R){let y=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),oe){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=oe}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)Fn(y.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?Fn(y.__webglFramebuffer[0],R,0):Fn(y.__webglFramebuffer,R,0);else if(G){y.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[oe]),y.__webglDepthbuffer[oe]===void 0)y.__webglDepthbuffer[oe]=n.createRenderbuffer(),Xi(y.__webglDepthbuffer[oe],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Xi(y.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ci(R,y,G){let oe=i.get(R);y!==void 0&&Qt(oe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&di(R)}function Ii(R){let y=R.texture,G=i.get(R),oe=i.get(y);R.addEventListener("dispose",Z),B(R);let ne=R.textures,me=R.isWebGLCubeRenderTarget===!0,_e=ne.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=y.version,a.memory.textures++),me){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[j][Q]=n.createFramebuffer()}else G.__webglFramebuffer[j]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)G.__webglFramebuffer[j]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let j=0,Q=ne.length;j<Q;j++){let ge=i.get(ne[j]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<ne.length;j++){let Q=ne[j];G.__webglColorRenderbuffer[j]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let ge=s.convert(Q.format,Q.colorSpace),Fe=s.convert(Q.type),L=M(Q.internalFormat,ge,Fe,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=tn(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+j,n.RENDERBUFFER,G.__webglColorRenderbuffer[j])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Xi(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Qt(G.__webglFramebuffer[j][Q],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else Qt(G.__webglFramebuffer[j],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);P(y)?C(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let j=0,Q=ne.length;j<Q;j++){let ge=ne[j],Fe=i.get(ge),L=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Fe.__webglTexture),Lt(L,ge),Qt(G.__webglFramebuffer,R,ge,n.COLOR_ATTACHMENT0+j,L,0),P(ge)&&C(L)}t.unbindTexture()}else{let j=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,oe.__webglTexture),Lt(j,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Qt(G.__webglFramebuffer[Q],R,y,n.COLOR_ATTACHMENT0,j,Q);else Qt(G.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,j,0);P(y)?C(j):y.mipmaps.length>0&&n.texParameteri(j,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&di(R)}function O(R){let y=R.textures;for(let G=0,oe=y.length;G<oe;G++){let ne=y[G];if(P(ne)&&ne.mipmapsAutoUpdate===!0){let me=I(R),_e=i.get(ne).__webglTexture;t.bindTexture(me,_e),C(me),t.unbindTexture()}}}let Pi=[];function en(R){if(R.samples>0){if(ve(R)===!1){let y=R.textures,G=R.width,oe=R.height,ne=n.COLOR_BUFFER_BIT,me=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(R),j=y.length>1;if(j)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),j){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Fe=i.get(y[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,G,oe,0,0,G,oe,ne,n.NEAREST),l===!0&&(Pi.length=0,Pi.push(n.COLOR_ATTACHMENT0+ge),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Pi.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),j)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ge]);let Fe=i.get(y[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function tn(R){return Math.min(r.maxSamples,R.samples)}function ve(R){let y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function wn(R){let y=a.render.frame;f.get(R)!==y&&(f.set(R,y),R.update())}function Ke(R,y){let G=R.colorSpace,oe=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Gs&&G!==Oi&&(gt.getTransfer(G)===zt?(oe!==yi||ne!==_i)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",G)),y}function it(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=se,this.getTextureUnits=Ce,this.setTextureUnits=De,this.setTexture2D=we,this.setTexture2DArray=Ne,this.setTexture3D=We,this.setTextureCube=Me,this.rebindTextures=Ci,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=di,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=ve,this.dispose=$}function RS(n,e){function t(i,r=Oi){let s,a=gt.getTransfer(r);if(i===_i)return n.UNSIGNED_BYTE;if(i===_h)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xd)return n.BYTE;if(i===vd)return n.SHORT;if(i===lo)return n.UNSIGNED_SHORT;if(i===vh)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===tr)return n.HALF_FLOAT;if(i===bd)return n.ALPHA;if(i===wd)return n.RGB;if(i===yi)return n.RGBA;if(i===fr)return n.DEPTH_COMPONENT;if(i===vr)return n.DEPTH_STENCIL;if(i===Sd)return n.RED;if(i===bh)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===wh)return n.RG_INTEGER;if(i===Sh)return n.RGBA_INTEGER;if(i===ll||i===cl||i===hl||i===ul)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ll)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ll)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mh||i===Th||i===Ah||i===Eh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ah)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rh||i===Ch||i===Ih||i===Ph||i===Lh||i===fl||i===Dh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rh||i===Ch)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ih)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ph)return s.COMPRESSED_R11_EAC;if(i===Lh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fl)return s.COMPRESSED_RG11_EAC;if(i===Dh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nh||i===Uh||i===Fh||i===Oh||i===kh||i===Bh||i===zh||i===Vh||i===Gh||i===Hh||i===Wh||i===qh||i===Xh||i===Yh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zh||i===Jh||i===$h)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zh)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$h)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===jh||i===dl||i===Qh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Js?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var CS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,IS=`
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

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mr({vertexShader:CS,fragmentShader:IS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new tl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends dr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,p=null,g=null,w=typeof XRWebGLBinding<"u",x=new Zd,m={},S=t.getContextAttributes(),P=null,C=null,I=[],M=[],v=new _t,T=null,B=null,D=new Qn;D.viewport=new Kt;let k=new Qn;k.viewport=new Kt;let Z=[D,k],z=new mh,q=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let we=I[ee];return we===void 0&&(we=new to,I[ee]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ee){let we=I[ee];return we===void 0&&(we=new to,I[ee]=we),we.getGripSpace()},this.getHand=function(ee){let we=I[ee];return we===void 0&&(we=new to,I[ee]=we),we.getHandSpace()};function te(ee){let we=M.indexOf(ee.inputSource);if(we===-1)return;let Ne=I[we];Ne!==void 0&&(Ne.update(ee.inputSource,ee.frame,c||a),Ne.dispatchEvent({type:ee.type,data:ee.inputSource}))}function X(){r.removeEventListener("select",te),r.removeEventListener("selectstart",te),r.removeEventListener("selectend",te),r.removeEventListener("squeeze",te),r.removeEventListener("squeezestart",te),r.removeEventListener("squeezeend",te),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",re);for(let ee=0;ee<I.length;ee++){let we=M[ee];we!==null&&(M[ee]=null,I[ee].disconnect(we))}q=null,$=null,x.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(P),p=null,h=null,u=null,r=null,C=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),B!==null){let ee=B.camera;ee.fov=B.fov,ee.zoom=B.zoom,ee.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",te),r.addEventListener("selectstart",te),r.addEventListener("selectend",te),r.addEventListener("squeeze",te),r.addEventListener("squeezestart",te),r.addEventListener("squeezeend",te),r.addEventListener("end",X),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,We=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?vr:fr,We=S.stencil?Js:er);let nt={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(nt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),C=new xi(h.textureWidth,h.textureHeight,{format:yi,type:_i,depthTexture:new kr(h.textureWidth,h.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new xi(p.framebufferWidth,p.framebufferHeight,{format:yi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),st.setContext(r),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function re(ee){for(let we=0;we<ee.removed.length;we++){let Ne=ee.removed[we],We=M.indexOf(Ne);We>=0&&(M[We]=null,I[We].disconnect(Ne))}for(let we=0;we<ee.added.length;we++){let Ne=ee.added[we],We=M.indexOf(Ne);if(We===-1){for(let nt=0;nt<I.length;nt++)if(nt>=M.length){M.push(Ne),We=nt;break}else if(M[nt]===null){M[nt]=Ne,We=nt;break}if(We===-1)break}let Me=I[We];Me&&Me.connect(Ne)}}function J(ee,we){we===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(we.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let we=ee.near,Ne=ee.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(Ne=x.depthFar)),z.near=k.near=D.near=we,z.far=k.far=D.far=Ne,(q!==z.near||$!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,$=z.far),z.layers.mask=ee.layers.mask|6,D.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let We=ee.parent,Me=z.cameras;J(z,We);for(let nt=0;nt<Me.length;nt++)J(Me[nt],We);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&ee.isPerspectiveCamera&&(B={camera:ee,fov:ee.fov,zoom:ee.zoom}),se(ee,z,We)};function se(ee,we,Ne){Ne===null?ee.matrix.copy(we.matrixWorld):(ee.matrix.copy(Ne.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(we.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(we.projectionMatrix),ee.projectionMatrixInverse.copy(we.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Kc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(ee){return m[ee]};let Ce=null;function De(ee,we){if(f=we.getViewerPose(c||a),g=we,f!==null){let Ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let We=!1;Ne.length!==z.cameras.length&&(z.cameras.length=0,We=!0);for(let Ye=0;Ye<Ne.length;Ye++){let Lt=Ne[Ye],Wt=null;if(p!==null)Wt=p.getViewport(Lt);else{let Un=u.getViewSubImage(h,Lt);Wt=Un.viewport,Ye===0&&(e.setRenderTargetTextures(C,Un.colorTexture,Un.depthStencilTexture),e.setRenderTarget(C))}let bt=Z[Ye];bt===void 0&&(bt=new Qn,bt.layers.enable(Ye),bt.viewport=new Kt,Z[Ye]=bt),bt.matrix.fromArray(Lt.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Lt.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Ye===0&&(z.matrix.copy(bt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),We===!0&&z.cameras.push(bt)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){u=i.getBinding();let Ye=u.getDepthInformation(Ne[0]);Ye&&Ye.isValid&&Ye.texture&&x.init(Ye,r.renderState)}if(Me&&Me.includes("camera-access")&&w){e.state.unbindTexture(),u=i.getBinding();for(let Ye=0;Ye<Ne.length;Ye++){let Lt=Ne[Ye].camera;if(Lt){let Wt=m[Lt];Wt||(Wt=new el,m[Lt]=Wt);let bt=u.getCameraImage(Lt);Wt.sourceTexture=bt}}}}for(let Ne=0;Ne<I.length;Ne++){let We=M[Ne],Me=I[Ne];We!==null&&Me!==void 0&&Me.update(We,we,c||a)}Ce&&Ce(ee,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let st=new ig;st.setAnimationLoop(De),this.setAnimationLoop=function(ee){Ce=ee},this.dispose=function(){}}},PS=new kt,dg=new tt;dg.set(-1,0,0,0,1,0,0,0,1);function LS(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Id(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,S,P,C){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),u(x,m)):m.isMeshPhongMaterial?(s(x,m),f(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),h(x,m),m.isMeshPhysicalMaterial&&p(x,m,C)):m.isMeshMatcapMaterial?(s(x,m),g(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),w(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,S,P):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===ei&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===ei&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let S=e.get(m),P=S.envMap,C=S.envMapRotation;P&&(x.envMap.value=P,x.envMapRotation.value.setFromMatrix4(PS.makeRotationFromEuler(C)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(dg),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,S,P){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=P*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,S){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ei&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function w(x,m){let S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function DS(n,e,t,i){let r={},s={};function a(S,P){let C=P.program;i.uniformBlockBinding(S,C,r[S.id])}function o(S,P){let C=r[S.id];C===void 0&&(g(S),C=l(S),r[S.id]=C,S.addEventListener("dispose",x));let I=P.program;i.updateUBOMapping(S,I);let M=e.render.frame;s[S.id]!==M&&(c(S),s[S.id]=M)}function l(S){let P=n.createBuffer(),C=S.__size,I=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,C,I),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(S){let P=r[S.id],C=S.uniforms,I=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let M=0,v=C.length;M<v;M++){let T=C[M];if(Array.isArray(T))for(let B=0,D=T.length;B<D;B++)f(T[B],M,B,I);else f(T,M,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,P,C,I){if(h(S,P,C,I)===!0){let M=S.__offset,v=S.value;if(Array.isArray(v)){let T=0;for(let B=0;B<v.length;B++){let D=v[B],k=w(D,!0);u(D,S.__data,T),T+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function u(S,P,C){typeof S=="number"||typeof S=="boolean"?P[C]=S:S.isMatrix3?(P[C]=S.elements[0],P[C+1]=S.elements[1],P[C+2]=S.elements[2],P[C+3]=0,P[C+4]=S.elements[3],P[C+5]=S.elements[4],P[C+6]=S.elements[5],P[C+7]=0,P[C+8]=S.elements[6],P[C+9]=S.elements[7],P[C+10]=S.elements[8],P[C+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-C),C):S.toArray(P,C)}function h(S,P,C,I){let M=S.value,v=P+"_"+C;if(Array.isArray(M)){I[v]===void 0&&(I[v]=[]);let T=I[v],B=!1;for(let D=0;D<M.length;D++)p(M[D],T,D)===!0&&(B=!0);return B}return p(M,I,v)}function p(S,P,C){if(P[C]===void 0)return typeof S=="number"||typeof S=="boolean"?P[C]=S:ArrayBuffer.isView(S)?P[C]=S.slice():P[C]=S.clone(),!0;{let I=P[C];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return P[C]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function g(S){let P=S.uniforms,C=0,I=16;for(let v=0,T=P.length;v<T;v++){let B=Array.isArray(P[v])?P[v]:[P[v]];for(let D=0,k=B.length;D<k;D++){let Z=B[D],z=Array.isArray(Z.value)?Z.value:[Z.value],q=Array.isArray(P[v])||Array.isArray(Z.value),$=C;for(let X=0,re=z.length;X<re;X++){let J=z[X],se=w(J,q),Ce=C%I,De=Ce%se.boundary,st=Ce+De;C+=De,st!==0&&I-st<se.storage&&(C+=I-st),X===0&&($=C),C+=se.storage}let te=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new te((C-$)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=$}}let M=C%I;return M>0&&(C+=I-M),S.__size=C,S.__cache={},this}function w(S,P){let C={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(C.boundary=4,C.storage=4):S.isVector2?(C.boundary=8,C.storage=8):S.isVector3||S.isColor?(C.boundary=16,C.storage=12):S.isVector4?(C.boundary=16,C.storage=16):S.isMatrix3?(C.boundary=16,C.storage=48):S.isMatrix4?(C.boundary=16,C.storage=64):S.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(C.boundary=16,C.storage=S.byteLength):et("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function x(S){let P=S.target;P.removeEventListener("dispose",x),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function m(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:m}}var NS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_r=null;function US(){return _r===null&&(_r=new io(NS,16,16,Ss,tr),_r.name="DFG_LUT",_r.minFilter=On,_r.magFilter=On,_r.wrapS=hr,_r.wrapT=hr,_r.generateMipmaps=!1,_r.needsUpdate=!0),_r}var au=class{constructor(e={}){let{canvas:t=R0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=_i}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let w=p,x=new Set([Sh,wh,bh]),m=new Set([_i,er,lo,Js,_h,yh]),S=new Uint32Array(4),P=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,M=null,v=[],T=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,Z=null,z=null,q=null,$=null;this._outputColorSpace=gi;let te=0,X=0,re=null,J=-1,se=null,Ce=new Kt,De=new Kt,st=null,ee=new Ct(0),we=0,Ne=t.width,We=t.height,Me=1,nt=null,ln=null,Ye=new Kt(0,0,Ne,We),Lt=new Kt(0,0,Ne,We),Wt=!1,bt=new qs,Un=new th,cn=!1,Ri=!1,Qt=new kt,Xi=new V,Fn=new Kt,di={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ci=!1;function Ii(){return re===null?Me:1}let O=i;function Pi(b,U){return t.getContext(b,U)}let en,tn,ve,wn,Ke,it,R,y,G,oe,ne,me,_e,j,Q,ge,Fe,L,K,le,fe,Se,Te;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let U="webgl2";if(O=Pi(U,b),O===null)throw Pi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Je("WebGLRenderer: "+b.message),b}function je(){en=new Xb(O),en.init(),fe=new RS(O,en),tn=new Ub(O,en,e,fe),ve=new AS(O,en),tn.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),z=O.createFramebuffer(),q=O.createFramebuffer(),$=O.createFramebuffer(),wn=new Jb(O),Ke=new fS,it=new ES(O,en,ve,Ke,tn,fe,wn),R=new qb(D),y=new Z1(O),Se=new Db(O,y),G=new Yb(O,y,wn,Se),oe=new Kb(O,G,y,Se,wn),L=new $b(O,tn,it),Q=new Fb(Ke),ne=new uS(D,R,en,tn,Se,Q),me=new LS(D,Ke),_e=new pS,j=new yS(en),Fe=new Lb(D,R,ve,oe,g,l),ge=new TS(D,oe,tn),Te=new DS(O,wn,tn,ve),K=new Nb(O,en,wn),le=new Zb(O,en,wn),wn.programs=ne.programs,D.capabilities=tn,D.extensions=en,D.properties=Ke,D.renderLists=_e,D.shadowMap=ge,D.state=ve,D.info=wn}w!==_i&&(B=new Qb(w,t.width,t.height,o,r,s));let ce=new Jd(D,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=en.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=en.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b===void 0||b===Me||(Me=b,this.setSize(Ne,We,!1))},this.getSize=function(b){return b.set(Ne,We)},this.setSize=function(b,U,Y=!0){if(ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,We=U,t.width=Math.floor(b*Me),t.height=Math.floor(U*Me),Y===!0&&(t.style.width=b+"px",t.style.height=U+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(Ne*Me,We*Me).floor()},this.setDrawingBufferSize=function(b,U,Y){Ne=b,We=U,Me=Y,t.width=Math.floor(b*Y),t.height=Math.floor(U*Y),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(w===_i){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ce)},this.getViewport=function(b){return b.copy(Ye)},this.setViewport=function(b,U,Y,H){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,U,Y,H),ve.viewport(Ce.copy(Ye).multiplyScalar(Ii()).round())},this.getScissor=function(b){return b.copy(Lt)},this.setScissor=function(b,U,Y,H){b.isVector4?Lt.set(b.x,b.y,b.z,b.w):Lt.set(b,U,Y,H),ve.scissor(De.copy(Lt).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(b){ve.setScissorTest(Wt=b)},this.setOpaqueSort=function(b){nt=b},this.setTransparentSort=function(b){ln=b},this.getClearColor=function(b){return b.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Y=!0){let H=0;if(b){let W=!1;if(re!==null){let ye=re.texture.format;W=x.has(ye)}if(W){let ye=re.texture.type,ke=m.has(ye),be=Fe.getClearColor(),Ie=Fe.getClearAlpha(),qe=be.r,Qe=be.g,wt=be.b;ke?(S[0]=qe,S[1]=Qe,S[2]=wt,S[3]=Ie,O.clearBufferuiv(O.COLOR,0,S)):(P[0]=qe,P[1]=Qe,P[2]=wt,P[3]=Ie,O.clearBufferiv(O.COLOR,0,P))}else H|=O.COLOR_BUFFER_BIT}U&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),B!==null&&B.dispose(),Fe.dispose(),_e.dispose(),j.dispose(),it.dispose(),Ke.dispose(),R.dispose(),oe.dispose(),G.dispose(),Se.dispose(),Te.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",dm),ce.removeEventListener("sessionend",pm),Ns.stop()};function ct(b){b.preventDefault(),Rd("WebGLRenderer: Context Lost."),k=!0}function Ve(){Rd("WebGLRenderer: Context Restored."),k=!1;let b=wn.autoReset,U=ge.enabled,Y=ge.autoUpdate,H=ge.needsUpdate,W=ge.type;je(),wn.autoReset=b,ge.enabled=U,ge.autoUpdate=Y,ge.needsUpdate=H,ge.type=W}function Ae(b){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){let U=b.target;U.removeEventListener("dispose",ft),xn(U)}function xn(b){Yi(b),Ke.remove(b)}function Yi(b){let U=Ke.get(b).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Y,H,W,ye){U===null&&(U=di);let ke=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=r1(b,U,Y,H,W);ve.setMaterial(H,ke);let Ie=Y.index,qe=1;if(H.wireframe===!0){if(Ie=G.getWireframeAttribute(Y),Ie===void 0)return;qe=2}let Qe=Y.drawRange,wt=Y.attributes.position,ze=Qe.start*qe,mt=(Qe.start+Qe.count)*qe;ye!==null&&(ze=Math.max(ze,ye.start*qe),mt=Math.min(mt,(ye.start+ye.count)*qe)),Ie!==null?(ze=Math.max(ze,0),mt=Math.min(mt,Ie.count)):wt!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,wt.count));let hn=mt-ze;if(hn<0||hn===1/0)return;Se.setup(W,H,be,Y,Ie);let Xt,qt=K;if(Ie!==null&&(Xt=y.get(Ie),qt=le,qt.setIndex(Xt)),W.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*Ii()),qt.setMode(O.LINES)):qt.setMode(O.TRIANGLES);else if(W.isLine){let Wn=H.linewidth;Wn===void 0&&(Wn=1),ve.setLineWidth(Wn*Ii()),W.isLineSegments?qt.setMode(O.LINES):W.isLineLoop?qt.setMode(O.LINE_LOOP):qt.setMode(O.LINE_STRIP)}else W.isPoints?qt.setMode(O.POINTS):W.isSprite&&qt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(en.get("WEBGL_multi_draw"))qt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Wn=W._multiDrawStarts,Be=W._multiDrawCounts,jn=W._multiDrawCount,Ot=Ie?y.get(Ie).bytesPerElement:1,Us=Ke.get(H).currentProgram.getUniforms();for(let qn=0;qn<jn;qn++)Us.setValue(O,"_gl_DrawID",qn),qt.render(Wn[qn]/Ot,Be[qn])}else if(W.isInstancedMesh)qt.renderInstances(ze,hn,W.count);else if(Y.isInstancedBufferGeometry){let Wn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Be=Math.min(Y.instanceCount,Wn);qt.renderInstances(ze,hn,Be)}else qt.render(ze,hn)};function fm(b,U,Y,H){Z!==null&&b.isNodeMaterial&&Z.setObject(H,b),cn===!0&&Q.setState(b,Y,!1),b.transparent===!0&&b.side===ti&&b.forceSinglePass===!1?(b.side=ei,b.needsUpdate=!0,Oo(b,U,H),b.side=bs,b.needsUpdate=!0,Oo(b,U,H),b.side=ti):Oo(b,U,H)}this.compile=function(b,U,Y=null){Y===null&&(Y=b),Z!==null&&Z.renderStart(b,U,Y),M=j.get(Y),M.init(U),T.push(M),Y.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),Z!==null&&Z.updateLights(M.state.lightsArray),Ri=this.localClippingEnabled,cn=Q.init(this.clippingPlanes,Ri),cn===!0&&Q.setGlobalState(this.clippingPlanes,U),Z!==null&&ge.render(M.state.shadowsArray,Y,U);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let ke=0;ke<ye.length;ke++){let be=ye[ke];fm(be,Y,U,W),H.add(be)}else fm(ye,Y,U,W),H.add(ye)}),M=T.pop(),Z!==null&&Z.renderEnd(),H},this.compileAsync=function(b,U,Y=null){let H=this.compile(b,U,Y);return new Promise(W=>{function ye(){if(H.forEach(function(ke){let Ie=Ke.get(ke).currentProgram;(Ie===void 0||Ie.isReady())&&H.delete(ke)}),H.size===0){W(b);return}setTimeout(ye,10)}en.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Sf=null;function n1(b){Sf&&Sf(b)}function dm(){Ns.stop()}function pm(){Ns.start()}let Ns=new ig;Ns.setAnimationLoop(n1),typeof self<"u"&&Ns.setContext(self),this.setAnimationLoop=function(b){Sf=b,ce.setAnimationLoop(b),b===null?Ns.stop():Ns.start()},ce.addEventListener("sessionstart",dm),ce.addEventListener("sessionend",pm),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Z!==null&&Z.renderStart(b,U);let Y=ce.enabled===!0&&ce.isPresenting===!0,H=B!==null&&(re===null||Y)&&B.begin(D,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(U),U=ce.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,U,re),M=j.get(b,T.length),M.init(U),M.state.textureUnits=it.getTextureUnits(),T.push(M),Qt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Un.setFromArrayCamera(U):bt.setFromProjectionMatrix(Qt,Di,U.reversedDepth),Ri=this.localClippingEnabled,cn=Q.init(this.clippingPlanes,Ri),I=_e.get(b,v.length),I.init(),v.push(I),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let ke=D.xr.getDepthSensingMesh();ke!==null&&Mf(ke,U,-1/0,D.sortObjects)}Mf(b,U,0,D.sortObjects),I.finish(),Z!==null&&Z.updateLights(M.state.lightsArray),D.sortObjects===!0&&I.sort(nt,ln),Ci=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ci&&Fe.addToRenderList(I,b),this.info.autoReset===!0&&this.info.reset(),cn===!0&&Q.beginShadows();let W=M.state.shadowsArray;if(ge.render(W,b,U),cn===!0&&Q.endShadows(),(H&&B.hasRenderPass())===!1){let ke=I.opaque,be=I.transmissive;if(M.setupLights(),U.isArrayCamera){let Ie=U.cameras;if(be.length>0)for(let qe=0,Qe=Ie.length;qe<Qe;qe++){let wt=Ie[qe];gm(ke,be,b,wt)}Ci&&Fe.render(b);for(let qe=0,Qe=Ie.length;qe<Qe;qe++){let wt=Ie[qe];mm(I,b,wt,wt.viewport)}}else be.length>0&&gm(ke,be,b,U),Ci&&Fe.render(b),mm(I,b,U)}re!==null&&X===0&&(it.updateMultisampleRenderTarget(re),it.updateRenderTargetMipmap(re)),H&&B.end(D),b.isScene===!0&&b.onAfterRender(D,b,U),Se.resetDefaultState(),J=-1,se=null,T.pop(),T.length>0?(M=T[T.length-1],it.setTextureUnits(M.state.textureUnits),cn===!0&&Q.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?I=v[v.length-1]:I=null,Z!==null&&Z.renderEnd()};function Mf(b,U,Y,H){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let ke=U.isArrayCamera?Un:bt;if(!b.frustumCulled||b.intersectsFrustum(ke)){H&&Fn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Qt);let be=oe.update(b),Ie=b.material;Ie.visible&&I.push(b,be,Ie,Y,Fn.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let ke=U.isArrayCamera?Un:bt;if(!b.frustumCulled||b.intersectsFrustum(ke)){let be=oe.update(b),Ie=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Fn.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Fn.copy(be.boundingSphere.center)),Fn.applyMatrix4(b.matrixWorld).applyMatrix4(Qt)),Array.isArray(Ie)){let qe=be.groups;for(let Qe=0,wt=qe.length;Qe<wt;Qe++){let ze=qe[Qe],mt=Ie[ze.materialIndex];mt&&mt.visible&&I.push(b,be,mt,Y,Fn.z,ze,U)}}else Ie.visible&&I.push(b,be,Ie,Y,Fn.z,null,U)}}}let ye=b.children;for(let ke=0,be=ye.length;ke<be;ke++)Mf(ye[ke],U,Y,H)}function mm(b,U,Y,H){let{opaque:W,transmissive:ye,transparent:ke}=b;M.setupLightsView(Y),cn===!0&&Q.setGlobalState(D.clippingPlanes,Y),H&&ve.viewport(Ce.copy(H)),W.length>0&&dc(W,U,Y),ye.length>0&&dc(ye,U,Y),ke.length>0&&dc(ke,U,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function gm(b,U,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let ze=en.has("EXT_color_buffer_half_float")||en.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new xi(1,1,{generateMipmaps:!0,type:ze?tr:_i,minFilter:xr,samples:Math.max(4,tn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let ye=M.state.transmissionRenderTarget[H.id],ke=H.viewport||Ce;ye.setSize(ke.z*D.transmissionResolutionScale,ke.w*D.transmissionResolutionScale);let be=D.getRenderTarget(),Ie=D.getActiveCubeFace(),qe=D.getActiveMipmapLevel();D.setRenderTarget(ye),D.getClearColor(ee),we=D.getClearAlpha(),we<1&&D.setClearColor(16777215,.5),D.clear(),Ci&&Fe.render(Y);let Qe=D.toneMapping;D.toneMapping=gr;let wt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),cn===!0&&Q.setGlobalState(D.clippingPlanes,H),dc(b,Y,H),it.updateMultisampleRenderTarget(ye),it.updateRenderTargetMipmap(ye),en.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,hn=U.length;mt<hn;mt++){let Xt=U[mt],{object:qt,geometry:Wn,material:Be,group:jn}=Xt;if(Be.side===ti&&qt.layers.test(H.layers)){let Ot=Be.side;Be.side=ei,Be.needsUpdate=!0,xm(qt,Y,H,Wn,Be,jn),Be.side=Ot,Be.needsUpdate=!0,ze=!0}}ze===!0&&(it.updateMultisampleRenderTarget(ye),it.updateRenderTargetMipmap(ye))}D.setRenderTarget(be,Ie,qe),D.setClearColor(ee,we),wt!==void 0&&(H.viewport=wt),D.toneMapping=Qe}function dc(b,U,Y){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,ye=b.length;W<ye;W++){let ke=b[W],{object:be,geometry:Ie,group:qe}=ke,Qe=ke.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),be.layers.test(Y.layers)&&xm(be,U,Y,Ie,Qe,qe)}}function xm(b,U,Y,H,W,ye){Z!==null&&W.isNodeMaterial&&Z.setObject(b,W),b.onBeforeRender(D,U,Y,H,W,ye),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(D,U,Y,H,b,ye),W.transparent===!0&&W.side===ti&&W.forceSinglePass===!1?(W.side=ei,W.needsUpdate=!0,D.renderBufferDirect(Y,U,H,W,b,ye),W.side=bs,W.needsUpdate=!0,D.renderBufferDirect(Y,U,H,W,b,ye),W.side=ti):D.renderBufferDirect(Y,U,H,W,b,ye),b.onAfterRender(D,U,Y,H,W,ye)}function vm(b){let U=0;for(let Y of b)Y.texture!==null&&U++;return U}function Oo(b,U,Y){U.isScene!==!0&&(U=di);let H=Ke.get(b),W=M.state.lights,ye=M.state.shadowsArray,ke=W.state.version,be=ne.getParameters(b,W.state,ye,U,Y,M.state.lightProbeGridArray),Ie=ne.getProgramCacheKey(be),qe=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=R.get(b.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",ft),qe=new Map,H.programs=qe,H.programVariants=new Map);let wt=qe.get(Ie);if(wt!==void 0){if(H.currentProgram===wt&&H.lightsStateVersion===ke)return ym(b,be),wt}else be.uniforms=ne.getUniforms(b),Z!==null&&b.isNodeMaterial&&Z.build(b,Y,be),b.onBeforeCompile(be,D),wt=ne.acquireProgram(be,Ie),qe.set(Ie,wt),H.uniforms=be.uniforms;let ze=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=Q.uniform),ym(b,be),H.needsLights=a1(b),H.lightsStateVersion=ke,H.needsLights&&(ze.ambientLightColor.value=W.state.ambient,ze.sunLights.value=W.state.sun,ze.sunLightShadows.value=W.state.sunShadow,ze.directionalLights.value=W.state.directional,ze.directionalLightShadows.value=W.state.directionalShadow,ze.spotLights.value=W.state.spot,ze.spotLightShadows.value=W.state.spotShadow,ze.rectAreaLights.value=W.state.rectArea,ze.ltc_1.value=W.state.rectAreaLTC1,ze.ltc_2.value=W.state.rectAreaLTC2,ze.pointLights.value=W.state.point,ze.pointLightShadows.value=W.state.pointShadow,ze.hemisphereLights.value=W.state.hemi,ze.sunShadowMatrix.value=W.state.sunShadowMatrix,ze.sunShadowCascade.value=W.state.sunShadowCascade,ze.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ze.spotLightMatrix.value=W.state.spotLightMatrix,ze.spotLightMap.value=W.state.spotLightMap,ze.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=vm(M.state.lightProbeGridArray),H.currentProgram=wt,H.uniformsList=null,wt}function i1(b,U,Y,H,W){let ye=Ke.get(b),ke=ye.currentProgram.id+","+H+","+W,be=ye.programVariants.get(ke);return be===void 0?(be=Oo(b,U,Y),ye.programVariants.set(ke,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=W),be}function _m(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=co.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function ym(b,U){let Y=Ke.get(b);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function r1(b,U,Y,H,W){U.isScene!==!0&&(U=di),it.resetTextureUnits();let ye=U.fog,ke=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,be=re===null?D.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:gt.workingColorSpace,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,qe=R.get(H.envMap||ke,Ie),Qe=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,wt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ze=!!Y.morphAttributes.position,mt=!!Y.morphAttributes.normal,hn=!!Y.morphAttributes.color,Xt=gr;H.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Xt=D.toneMapping);let qt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Wn=qt!==void 0?qt.length:0,Be=Ke.get(H),jn=M.state.lights;if(cn===!0&&(Ri===!0||b!==se)){let Zt=b===se&&H.id===J;Q.setState(H,b,Zt)}let Ot=!1,Us=!1;H.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==jn.state.version||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==qe||H.fog===!0&&Be.fog!==ye||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==Q.numPlanes||Be.numIntersection!==Q.numIntersection)||Be.vertexAlphas!==Qe||Be.vertexTangents!==wt||Be.morphTargets!==ze||Be.morphNormals!==mt||Be.morphColors!==hn||Be.morphTargetsCount!==Wn||Be.numLightProbeGrids!==vm(M.state.lightProbeGridArray)?Ot=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Xt)&&(Us=!0):(Ot=!0,Be.__version=H.version);let qn=Be.currentProgram;(Ot===!0||Us===!0)&&(qn=Us===!0?i1(H,U,W,be,Xt):Oo(H,U,W),Z&&H.isNodeMaterial&&Z.onUpdateProgram(H,qn,Be));let pc=!1,hs=!1,Fs=!1,Rt=qn.getUniforms(),In=Be.uniforms;if(ve.useProgram(qn.program)&&(pc=!0,hs=!0,Fs=!0),H.id!==J&&(J=H.id,hs=!0),pc||se!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Rt.setValue(O,"projectionMatrix",b.projectionMatrix),Rt.setValue(O,"viewMatrix",b.matrixWorldInverse);let Sn=Rt.map.cameraPosition;Sn!==void 0&&Sn.setValue(O,Xi.setFromMatrixPosition(b.matrixWorld)),tn.logarithmicDepthBuffer&&Rt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Rt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),se!==b&&(se=b,hs=!0,Fs=!0)}if(Be.needsLights&&(jn.state.sunShadowMap.length>0&&Rt.setValue(O,"sunShadowMap",jn.state.sunShadowMap,it),jn.state.directionalShadowMap.length>0&&Rt.setValue(O,"directionalShadowMap",jn.state.directionalShadowMap,it),jn.state.spotShadowMap.length>0&&Rt.setValue(O,"spotShadowMap",jn.state.spotShadowMap,it),jn.state.pointShadowMap.length>0&&Rt.setValue(O,"pointShadowMap",jn.state.pointShadowMap,it)),W.isSkinnedMesh){Rt.setOptional(O,W,"bindMatrix"),Rt.setOptional(O,W,"bindMatrixInverse");let Zt=W.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Rt.setValue(O,"boneTexture",Zt.boneTexture,it))}W.isBatchedMesh&&(Rt.setOptional(O,W,"batchingTexture"),Rt.setValue(O,"batchingTexture",W._matricesTexture,it),Rt.setOptional(O,W,"batchingIdTexture"),Rt.setValue(O,"batchingIdTexture",W._indirectTexture,it),Rt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Rt.setValue(O,"batchingColorTexture",W._colorsTexture,it));let Zi=Y.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&L.update(W,Y,qn),(hs||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,Rt.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(In.envMapIntensity.value=U.environmentIntensity),In.dfgLUT!==void 0&&(In.dfgLUT.value=US()),hs){if(Rt.setValue(O,"toneMappingExposure",D.toneMappingExposure),Be.needsLights&&s1(In,Fs),ye&&H.fog===!0&&me.refreshFogUniforms(In,ye),me.refreshMaterialUniforms(In,H,Me,We,M.state.transmissionRenderTarget[b.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Zt=C,Sn=0;for(let or of M.state.lightProbeGridArray)or.texture!==null&&(Zt.textures[Sn]=or.texture,Zt.min[Sn]=or.boundingBox.min,Zt.max[Sn]=or.boundingBox.max,Zt.resolution[Sn]=or.resolution,Zt.intensity[Sn]=or.intensity,Sn++);for(let or in Zt)Zt[or].length=Sn;In.probesSH.value=Zt.textures,In.probesMin.value=Zt.min,In.probesMax.value=Zt.max,In.probesResolution.value=Zt.resolution,In.probesIntensity.value=Zt.intensity}co.upload(O,_m(Be),In,it)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(co.upload(O,_m(Be),In,it),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Rt.setValue(O,"center",W.center),Rt.setValue(O,"modelViewMatrix",W.modelViewMatrix),Rt.setValue(O,"normalMatrix",W.normalMatrix),Rt.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Zt=H.uniformsGroups;for(let Sn=0,or=Zt.length;Sn<or;Sn++){let wm=Zt[Sn];Te.update(wm,qn),Te.bind(wm,qn)}}return qn}function s1(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function a1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,U,Y){let H=Ke.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ke.get(b.texture).__webglTexture=U,Ke.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Y=Ke.get(b);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Y=0){re=b,te=U,X=Y;let H=null,W=!1,ye=!1;if(b){let be=Ke.get(b);if(be.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,be.__webglFramebuffer),Ce.copy(b.viewport),De.copy(b.scissor),st=b.scissorTest,ve.viewport(Ce),ve.scissor(De),ve.setScissorTest(st),J=-1;return}else if(be.__webglFramebuffer===void 0)it.setupRenderTarget(b);else if(be.__hasExternalTextures)it.rebindTextures(b,Ke.get(b.texture).__webglTexture,Ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Ke.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(b)}}let Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);let qe=Ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[U])?H=qe[U][Y]:H=qe[U],W=!0):b.samples>0&&it.useMultisampledRTT(b)===!1?H=Ke.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[Y]:H=qe,Ce.copy(b.viewport),De.copy(b.scissor),st=b.scissorTest}else Ce.copy(Ye).multiplyScalar(Me).round(),De.copy(Lt).multiplyScalar(Me).round(),st=Wt;if(Y!==0&&(H=z),ve.bindFramebuffer(O.FRAMEBUFFER,H)&&ve.drawBuffers(b,H),ve.viewport(Ce),ve.scissor(De),ve.setScissorTest(st),W){let be=Ke.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Y)}else if(ye){let be=U;for(let Ie=0;Ie<b.textures.length;Ie++){let qe=Ke.get(b.textures[Ie]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ie,qe.__webglTexture,Y,be)}}else if(b!==null&&Y!==0){let be=Ke.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,be.__webglTexture,Y)}J=-1};function bm(b){let U=Ke.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=tn.textureFormatReadable(b.format),U.__typeReadable=tn.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Y,H,W,ye,ke,be=0){if(!(b&&b.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let qe=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Ie);try{let Qe=b.textures[be],wt=Qe.format,ze=Qe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let mt=bm(Qe);if(mt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-H&&Y>=0&&Y<=b.height-W&&O.readPixels(U,Y,H,W,fe.convert(wt),fe.convert(ze),ye)}finally{ve.bindFramebuffer(O.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,U,Y,H,W,ye,ke,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(U>=0&&U<=b.width-H&&Y>=0&&Y<=b.height-W){let qe=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Ie);let Qe=b.textures[be],wt=Qe.format,ze=Qe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let mt=bm(Qe);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,hn),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(U,Y,H,W,fe.convert(wt),fe.convert(ze),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(O.READ_FRAMEBUFFER,qe);let Xt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await I0(O,Xt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,hn),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(hn),O.deleteSync(Xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(b.image.width*H),ye=Math.floor(b.image.height*H),ke=U!==null?U.x:0,be=U!==null?U.y:0;it.setTexture2D(b,0),ve.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,ke,be,W,ye),ve.unbindTexture()},this.copyTextureToTexture=function(b,U,Y=null,H=null,W=0,ye=0){let ke,be,Ie,qe,Qe,wt,ze,mt,hn,Xt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Y!==null)ke=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,Qe=Y.min.y,wt=Y.isBox3?Y.min.z:0;else{let Rt=Math.pow(2,-W);ke=Math.floor(b.width*Rt),be=Math.floor(b.height*Rt),b.isDataArrayTexture?Ie=Xt.depth:b.isData3DTexture?Ie=Math.floor(Xt.depth*Rt):Ie=1,qe=0,Qe=0,wt=0}H!==null?(ze=H.x,mt=H.y,hn=H.z):(ze=0,mt=0,hn=0);let qt=fe.convert(U.format),Wn=fe.convert(U.type),Be;U.isData3DTexture?(it.setTexture3D(U,0),Be=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(it.setTexture2DArray(U,0),Be=O.TEXTURE_2D_ARRAY):(it.setTexture2D(U,0),Be=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let jn=ve.getParameter(O.UNPACK_ROW_LENGTH),Ot=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),Us=ve.getParameter(O.UNPACK_SKIP_PIXELS),qn=ve.getParameter(O.UNPACK_SKIP_ROWS),pc=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Xt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Xt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,wt);let hs=b.isDataArrayTexture||b.isData3DTexture,Fs=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let Rt=Ke.get(b),In=Ke.get(U),Zi=Ke.get(Rt.__renderTarget),Zt=Ke.get(In.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Zi.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Sn=0;Sn<Ie;Sn++)hs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(b).__webglTexture,W,wt+Sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(U).__webglTexture,ye,hn+Sn)),O.blitFramebuffer(qe,Qe,qe+ke,Qe+be,ze,mt,ze+ke,mt+be,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ke.has(b)){let Rt=Ke.get(b),In=Ke.get(U);ve.bindFramebuffer(O.READ_FRAMEBUFFER,q),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,$);for(let Zi=0;Zi<Ie;Zi++)hs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Rt.__webglTexture,W,wt+Zi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Rt.__webglTexture,W),Fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,In.__webglTexture,ye,hn+Zi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,In.__webglTexture,ye),W!==0?O.blitFramebuffer(qe,Qe,qe+ke,Qe+be,ze,mt,ze+ke,mt+be,O.COLOR_BUFFER_BIT,O.NEAREST):Fs?O.copyTexSubImage3D(Be,ye,ze,mt,hn+Zi,qe,Qe,ke,be):O.copyTexSubImage2D(Be,ye,ze,mt,qe,Qe,ke,be);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Fs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Be,ye,ze,mt,hn,ke,be,Ie,qt,Wn,Xt.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,ye,ze,mt,hn,Xt.width,Xt.height,Ie,qt,Xt.data):O.texSubImage3D(Be,ye,ze,mt,hn,ke,be,Ie,qt,Wn,Xt):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,ze,mt,ke,be,qt,Wn,Xt.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,ze,mt,Xt.width,Xt.height,qt,Xt.data):O.texSubImage2D(O.TEXTURE_2D,ye,ze,mt,ke,be,qt,Wn,Xt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,jn),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ot),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Us),ve.pixelStorei(O.UNPACK_SKIP_ROWS,qn),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,pc),ye===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(Be),ve.unbindTexture()},this.initRenderTarget=function(b){Ke.get(b).__webglFramebuffer===void 0&&it.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?it.setTextureCube(b,0):b.isData3DTexture?it.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?it.setTexture2DArray(b,0):it.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){te=0,X=0,re=null,ve.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var bi=Uint8Array,fo=Uint16Array,FS=Int32Array,pg=new bi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),mg=new bi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),OS=new bi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),gg=function(n,e){for(var t=new fo(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new FS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},xg=gg(pg,2),vg=xg.b,kS=xg.r;vg[28]=258,kS[258]=28;var _g=gg(mg,0),BS=_g.b,sR=_g.r,jd=new fo(32768);for(Bt=0;Bt<32768;++Bt)Vr=(Bt&43690)>>1|(Bt&21845)<<1,Vr=(Vr&52428)>>2|(Vr&13107)<<2,Vr=(Vr&61680)>>4|(Vr&3855)<<4,jd[Bt]=((Vr&65280)>>8|(Vr&255)<<8)>>1;var Vr,Bt,vl=(function(n,e,t){for(var i=n.length,r=0,s=new fo(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new fo(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new fo(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],f=e-n[r],u=a[n[r]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[jd[u]>>l]=c}else for(o=new fo(i),r=0;r<i;++r)n[r]&&(o[r]=jd[a[n[r]-1]++]>>15-n[r]);return o}),_l=new bi(288);for(Bt=0;Bt<144;++Bt)_l[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)_l[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)_l[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)_l[Bt]=8;var Bt,yg=new bi(32);for(Bt=0;Bt<32;++Bt)yg[Bt]=5;var Bt;var zS=vl(_l,9,1);var VS=vl(yg,5,1),$d=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},nr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Kd=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},GS=function(n){return(n+7)/8|0},HS=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new bi(n.subarray(e,t))};var WS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ir=function(n,e,t){var i=new Error(e||WS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ir),!t)throw i;return i},qS=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new bi(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new bi(r*3));var c=function(Ye){var Lt=t.length;if(Ye>Lt){var Wt=new bi(Math.max(Lt*2,Ye));Wt.set(t),t=Wt}},f=e.f||0,u=e.p||0,h=e.b||0,p=e.l,g=e.d,w=e.m,x=e.n,m=r*8;do{if(!p){f=nr(n,u,1);var S=nr(n,u+1,3);if(u+=3,S)if(S==1)p=zS,g=VS,w=9,x=5;else if(S==2){var M=nr(n,u,31)+257,v=nr(n,u+10,15)+4,T=M+nr(n,u+5,31)+1;u+=14;for(var B=new bi(T),D=new bi(19),k=0;k<v;++k)D[OS[k]]=nr(n,u+k*3,7);u+=v*3;for(var Z=$d(D),z=(1<<Z)-1,q=vl(D,Z,1),k=0;k<T;){var $=q[nr(n,u,z)];u+=$&15;var P=$>>4;if(P<16)B[k++]=P;else{var te=0,X=0;for(P==16?(X=3+nr(n,u,3),u+=2,te=B[k-1]):P==17?(X=3+nr(n,u,7),u+=3):P==18&&(X=11+nr(n,u,127),u+=7);X--;)B[k++]=te}}var re=B.subarray(0,M),J=B.subarray(M);w=$d(re),x=$d(J),p=vl(re,w,1),g=vl(J,x,1)}else ir(1);else{var P=GS(u)+4,C=n[P-4]|n[P-3]<<8,I=P+C;if(I>r){l&&ir(0);break}o&&c(h+C),t.set(n.subarray(P,I),h),e.b=h+=C,e.p=u=I*8,e.f=f;continue}if(u>m){l&&ir(0);break}}o&&c(h+131072);for(var se=(1<<w)-1,Ce=(1<<x)-1,De=u;;De=u){var te=p[Kd(n,u)&se],st=te>>4;if(u+=te&15,u>m){l&&ir(0);break}if(te||ir(2),st<256)t[h++]=st;else if(st==256){De=u,p=null;break}else{var ee=st-254;if(st>264){var k=st-257,we=pg[k];ee=nr(n,u,(1<<we)-1)+vg[k],u+=we}var Ne=g[Kd(n,u)&Ce],We=Ne>>4;Ne||ir(3),u+=Ne&15;var J=BS[We];if(We>3){var we=mg[We];J+=Kd(n,u)&(1<<we)-1,u+=we}if(u>m){l&&ir(0);break}o&&c(h+131072);var Me=h+ee;if(h<J){var nt=s-J,ln=Math.min(J,Me);for(nt+h<0&&ir(3);h<ln;++h)t[h]=i[nt+h]}for(;h<Me;++h)t[h]=t[h-J]}}e.l=p,e.p=De,e.b=h,e.f=f,p&&(f=1,e.m=w,e.d=g,e.n=x)}while(!f);return h!=t.length&&a?HS(t,0,h):t.subarray(0,h)};var XS=new bi(0);var YS=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ir(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},ZS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function cu(n,e){var t=YS(n);return t+8>n.length&&ir(6,"invalid gzip data"),qS(n.subarray(t,-8),{i:2},e&&e.out||new bi(ZS(n)),e&&e.dictionary)}var JS=typeof TextDecoder<"u"&&new TextDecoder,$S=0;try{JS.decode(XS,{stream:!0}),$S=1}catch{}async function rr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:f}=await l.read();if(c)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function hu(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}gt.enabled=!1;var Hr=document.querySelector("canvas"),Bn=(()=>{try{return new au({canvas:Hr,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw hu("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Bn.outputColorSpace=Gs;var ht=new Yo,de=new Qn(66,.5,.012,60);de.rotation.order="YXZ";ht.add(de);var wi=(n=0,e=0,t=0)=>new V(n,e,t),Re={lamp:{value:wi()},corr:{value:wi()},moon:{value:wi()},tube:{value:wi()},spill:{value:wi()},amb:{value:wi()},lampAt:{value:wi(1.162,1.07,.292)},torchAt:{value:wi()},torchTo:{value:wi(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:wi()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:wi(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:wi(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},fu=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,du=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,pu=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
// The other forearm turns at its own elbow when he holds something out.
vec3 fe=vec3(.35,.32,.07),fa=position-fe;float fw=prop.a*offer.w;
if(fw!=0.){float fc=cos(fw),fs=sin(fw);p=fe+fa*fc+cross(offer.xyz,fa)*fs+offer.xyz*dot(offer.xyz,fa)*(1.-fc);n=n*fc+cross(offer.xyz,n)*fs+offer.xyz*dot(offer.xyz,n)*(1.-fc);}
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,KS=fu+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+du+`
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
  o=vec4(grade(col*gain),1.);}`,jS=fu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+du+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,QS=fu+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+du+`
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
  o=vec4(grade(c),1.);}`,mu=n=>{let e={};for(let t in Re)e[t]=Re[t];return Object.assign(e,n)};function An({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:f=1,probe:u=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let p=n?uu[n]:{};return new Br({glslVersion:Ms,vertexShader:pu,fragmentShader:KS,defines:h,side:ti,uniforms:mu({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:wi(...u)}})})}var eM=()=>new Br({glslVersion:Ms,vertexShader:pu,fragmentShader:jS,side:ti,uniforms:mu({})}),yl=n=>new Br({glslVersion:Ms,vertexShader:pu,fragmentShader:QS,side:ti,uniforms:mu({side:{value:n}})}),Gr=(n,e={},t={})=>new Br({glslVersion:Ms,vertexShader:pu,fragmentShader:fu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+du+n,side:ti,uniforms:mu(e),...t}),uu={};function wg(n,e){return rr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new kn(t);return i.flipY=!1,i.colorSpace=Oi,i.anisotropy=4,i.needsUpdate=!0,i})}function Sg(n){let e=new xs(n);return e.colorSpace=Oi,e.anisotropy=8,e.minFilter=xr,e}function tM(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let u=Float32Array.from({length:f*f},t);return(h,p,g=f)=>{h*=f,p*=g;let w=Math.floor(h),x=Math.floor(p),m=h-w,S=p-x;m=m*m*(3-2*m),S=S*S*(3-2*S);let P=(C,I)=>u[(C%f+f)%f+(I%g+g)%g*f];return(P(w,x)*(1-m)+P(w+1,x)*m)*(1-S)+(P(w,x+1)*(1-m)+P(w+1,x+1)*m)*S}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let f=0,u=0;f<512;f++)for(let h=0;h<512;h++,u+=4){let p=h/512,g=f/512,w=s(p,g)*.16+a(p,g)*.4+o(p,g)*.44;e[u]=255*Math.min(1,Math.max(0,.5+(w-.5)*1.5+(r(p,g)-.5)*.1));let x=Math.sin(h*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[u+1]=255*Math.min(1,Math.max(0,.5+x+(a(p,g)-.5)*.5+(s(p,g)-.5)*.3)),e[u+2]=255*Math.min(1,Math.max(0,.5+(o(p,g)-.5)*.5+(l(p,g,16)-.5)*.4+(a(p,g)>.84?.3:0))),e[u+3]=255*Math.min(1,Math.max(0,.5+(l(p,g,8)-.5)*.9+(o(p,g,13)-.5)*.5))}let c=new io(e,512,512,yi);return c.wrapS=c.wrapT=Ka,c.minFilter=xr,c.magFilter=On,c.generateMipmaps=!0,c.needsUpdate=!0,c}var ae={},Wr={};function Si(n,e,t,i,r){let s=new Ui;return s.setAttribute("position",new _n(n,3)),s.setAttribute("normal",e instanceof Int8Array?new _n(e,4,!0):new _n(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new _n(t,2,!0):new _n(t,2)),i&&s.setAttribute("prop",new _n(i,4,!0)),s.setIndex(new _n(r,1)),s}var Qd=n=>n[0]===31&&n[1]===139?cu(n):n;function ep(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let u=0;u<a.nv;u++)for(let h=0;h<3;h++)l[u*3+h]=a.min[h]+o[u*4+h]/65535*a.ext[h];let c=Si(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new at(c,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,ht.add(f),ae[a.name]=f}return r}async function Mg(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([rr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>wg(n+r,e))]);return uu.D={col:i[0],l1:i[1],l2:i[2]},uu.Q={col:i[3]},ep(Qd(new Uint8Array(t)),r=>An({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function Tg(){let n=Qd(new Uint8Array(await(await rr("assets/men.bin.gz")).arrayBuffer())),e={};return ep(n,()=>{let t=An({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=ae[t],ht.remove(ae[t]),delete ae[t]}),e}var bg={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function Ag(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Re.tDet.value=tM();let s=rr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),Qd(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,f])=>{let u=await wg(r+f,i);(uu[l]||={})[c]=u}));let o=ep(await s,l=>l.name in bg?Gr(`void main(){o=vec4(grade(${bg[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Gr("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):eM():An({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Wr[l]=o.pics[l]}function pn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let f=0,u=0;f<=i;f++)for(let h=0;h<=t;h++,u++)s.set([(h/t-.5)*n,(.5-f/i)*e,0],u*3),a.set([0,0,1],u*3),o.set([h/t,1-f/i],u*2),f<i&&h<t&&c.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2);return Si(s,a,o,l,new Uint16Array(c))}function Eg(n,e){let t=e.rot,i=new kt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var ot={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function po(){let n=innerWidth,e=innerHeight;Bn.setPixelRatio(ot.scale),Bn.setSize(n,e,!1),de.aspect=n/e,de.userData.wide=n>e,Re.res.value.set(Bn.domElement.width,Bn.domElement.height,1),de.updateProjectionMatrix()}function Rg(n){if(n>.2||ot.lock)return;ot.ms+=(n*1e3-ot.ms)*.06,ot.fps=1e3/ot.ms;let e=ot.half?36:21.5,t=Math.abs(ot.ms-33.3)<1.6;if(ot.ms>e){if(ot.good=0,++ot.bad<46)return;if(ot.bad=0,t&&ot.step?.at30){ot.scale=ot.step.scale,ot.half=!0,ot.step=null,po();return}ot.scale>.95?(ot.step={scale:ot.scale,at30:t},ot.scale=Math.max(.9,ot.scale*.84),po()):ot.half||(ot.half=!0,ot.ms=33)}else ot.bad=0,!ot.half&&ot.ms<17.4&&ot.scale<ot.max&&++ot.good>600&&(ot.good=0,ot.scale=Math.min(ot.max,ot.scale*1.1),po())}function Cg(){Object.assign(ot,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:br,cos:mR,PI:qr,abs:tp,min:Ig,max:gu,exp:Ks,hypot:np,atan2:Pg,asin:Lg,sqrt:gR}=Math,pt=(n,e=0,t=1)=>gu(e,Ig(t,n)),ut=n=>(n=pt(n),n*n*(3-2*n)),wr=(n,e,t)=>n+(e-n)*t,xt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.8,.5,.8],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},bedside:{p:[.98,1.26,2.74],at:[1.52,.8,2.6],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},ip=n=>Pg(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),rp=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Lg(e[1]/np(...e))},E={at:"cover",p:new V(...xt.cover.p),yaw:ip(xt.cover),pitch:rp(xt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},Dg=(n,e)=>{let t=(n-e)%(2*qr);return e+(t>qr?t-2*qr:t<-qr?t+2*qr:t)};function At(n,e){if(E.at===n&&E.t>=1)return E.ox*=.999,Promise.resolve(!0);E.glance=null;let t=xt[n],i=E.p.clone(),r=new V(...t.p),s=np(i.x-r.x,i.z-r.z),a=E.yaw+E.ox,o=Dg(ip(t),a);if(E.from={a:i,b:r,yaw:a,pitch:E.pitch+E.oy,y1:o,p1:rp(t),mid:null,d:s,fov:E.fov,f1:t.fov||0},t.hut)t.mid&&(E.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)E.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=wr(l.x,.1,gu(i.z,r.z)>1.9?.9:.25),l.y=gu(i.y,r.y,1.5),E.from.mid=l}return E.dur=e||pt(.55+s*.62,.6,t.out?3.6:3),E.t=0,E.at=n,E.ox=E.oy=E.vx=E.vy=0,E.stepped=0,E.onArrive?.(!1),new Promise(l=>E.onArrive=l)}function sp(n,e){let t=1.55/innerHeight*1.25;E.vx=n*t,E.vy=e*t,E.ox+=E.vx,E.oy+=E.vy}function It(n,e,t,i=1){let[r,s,a]=xt[E.at].look,o=r<5,l=Dg(Pg(-(n-E.p.x),-(t-E.p.z)),E.yaw+E.ox)-E.yaw,c=Lg(pt((e-E.p.y)/np(n-E.p.x,e-E.p.y,t-E.p.z),-1,1))-E.pitch;o&&(l=pt(l,-r*.8,r*.8),c=pt(c,-a*.8,s*.8)),E.glance={yaw:l,pitch:c,k:i,t:o?1.2:3}}function Ng(n){let e=xt[E.at];if(E.phase+=n,E.t<1){let S=E.from;E.t=Ig(1,E.t+n/E.dur);let P=ut(E.t);if(S.mid){let I=1-P;E.p.set(0,0,0).addScaledVector(S.a,I*I).addScaledVector(S.mid,2*I*P).addScaledVector(S.b,P*P)}else E.p.lerpVectors(S.a,S.b,P);let C=ut(E.t*(S.mid?1.05:1.25));if(E.yaw=wr(S.yaw,S.y1,C),E.pitch=wr(S.pitch,S.p1,ut(E.t*1.1-.1))-(S.d>1?.1*br(qr*E.t):0),E.fov=wr(S.fov,S.f1,P),S.d>.8){let I=gu(1,Math.round(S.d/.68)),M=E.t*I;E.bob=br(qr*(M%1))*.026*br(qr*pt(E.t*1.15)),Math.floor(M)>E.stepped&&(E.stepped=Math.floor(M),E.onStep?.())}if(E.t===1){let I=E.onArrive;E.onArrive=null,E.bob=0,I?.(!0)}}if(E.glance&&(E.glance.t-=n)<0&&(E.glance=null),E.glance&&!E.grab){let S=E.glance,P=1-Ks(-n*2.6*S.k);E.ox+=(S.yaw-E.ox)*P,E.oy+=(S.pitch-E.oy)*P,tp(S.yaw-E.ox)<.03&&(E.glance=null)}if(E.grab)E.glance=null;else{E.ox+=E.vx*n*60*.9,E.oy+=E.vy*n*60*.9;let S=Ks(-n*5.2);E.vx*=S,E.vy*=S}let[t,i,r]=e.look,s=1-Ks(-n*9),a=E.t<1?E.from.p1:E.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&tp(E.ox)>t&&(E.ox=wr(E.ox,Math.sign(E.ox)*t,s)),E.oy>l&&(E.oy=wr(E.oy,l,s)),E.oy<o&&(E.oy=wr(E.oy,o,s)),t<5){let S=Ks(-n*(E.grab?0:.9));E.ox*=S,E.oy*=S}let c=E.breath,f=E.phase,u=br(f*1.45)*c,h=br(f*.61+1)*.6+br(f*.37)*.4;E.shake*=Ks(-n*4.2),E.jolt*=Ks(-n*7),E.roll+=(E.rollTo-E.roll)*(1-Ks(-n*3));let p=E.shake,g=E.yaw+E.ox+.0065*h+p*.02*br(f*47),w=E.pitch+E.oy+.0042*u+p*.024*br(f*53)-E.jolt*.03;de.position.copy(E.p).add(E.extra),de.position.y+=.0042*u-E.bob+p*.006*br(f*61),de.position.x+=.004*h+br(qr*E.stepped)*E.bob,de.rotation.set(w,g,E.roll+.004*h-E.vx*.22,"YXZ");let x=de.aspect>1,m=E.fov||(x?48:pt(66+(.46-de.aspect)*60,60,74));x&&E.fov&&(m=E.fov*.8),tp(de.fov-m)>.01&&(de.fov=m,de.updateProjectionMatrix()),de.updateMatrixWorld(),Re.eye.value.copy(de.position)}function ni(n){let e=xt[n];E.at=n,E.t=1,E.p.set(...e.p),E.yaw=ip(e),E.pitch=rp(e),E.ox=E.oy=E.vx=E.vy=E.bob=0,E.fov=e.fov||0,E.roll=E.rollTo=0,E.glance=null,E.onArrive=null,E.extra.set(0,0,0)}var yt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new $t,tips:{},tap:0},ki,Xr,Ts;async function Bg(){let n=new Uint8Array(await(await rr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=cu(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Ts=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Ts.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Ts.poses.length*i*6/4)*4+i*4,Ts.tri*3),ki={},Xr={},Ts.poses.forEach((l,c)=>{let f=new Int16Array(e,s+c*i*6,i*3),u=new Float32Array(i*3),h=new Float32Array(i*3);for(let p=0;p<i*3;p++)u[p]=f[p]/32767*Ts.scale;for(let p=0;p<r.length;p+=3){let g=r[p]*3,w=r[p+1]*3,x=r[p+2]*3,m=u[w]-u[g],S=u[w+1]-u[g+1],P=u[w+2]-u[g+2],C=u[x]-u[g],I=u[x+1]-u[g+1],M=u[x+2]-u[g+2],v=S*M-P*I,T=P*C-m*M,B=m*I-S*C;for(let D of[g,w,x])h[D]+=v,h[D+1]+=T,h[D+2]+=B}for(let p=0;p<i*3;p+=3){let g=Math.hypot(h[p],h[p+1],h[p+2])||1;h[p]/=g,h[p+1]/=g,h[p+2]/=g}ki[l]=u,Xr[l]=h});let a=new Uint8Array(e,s+Math.ceil(Ts.poses.length*i*6/4)*4,i*4);[a,r]=nM(a,r),i=a.length/4;let o=Si(ki.relax.slice(),Xr.relax.slice(),new Float32Array(i*2),a,r);yt.mesh=new at(o,An({vcol:!0,live:1,probe:[.12,.08,.3]})),yt.mesh.frustumCulled=!1,yt.mesh.visible=!1,yt.tips=Ts.tips,ht.add(yt.mesh)}function nM(n,e){let t=n.length/4,i=ki.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let m=0;m<t;m++){let S=[0,1,2].map(P=>Math.round(i[m*3+P]*2e4)).join();r.has(S)||r.set(S,m),s[m]=r.get(S)}for(let m=0;m<e.length;m+=3)for(let S=0;S<3;S++){let P=e[m+S],C=e[m+(S+1)%3],I=s[P]<s[C]?s[P]+"_"+s[C]:s[C]+"_"+s[P];a.has(I)?a.set(I,null):a.set(I,[P,C])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([m])=>i[m*3+2]));l=l.filter(([m,S])=>i[m*3+2]>c-.05&&i[S*3+2]>c-.05);let f=[...new Set(l.flat())],u=new Map(f.map((m,S)=>[m,S])),h=yt.ring=f.length,p=[[.1,1.12],[.62,1.7]],g=t+h*p.length,w=[...e];l.forEach(([m,S])=>{let P=[m,S],C=I=>I;p.forEach((I,M)=>{let v=D=>t+M*h+u.get(D),T=M?t+(M-1)*h+u.get(m):m,B=M?t+(M-1)*h+u.get(S):S;w.push(B,T,v(m),B,v(m),v(S))})});for(let m in ki){let S=new Float32Array(g*3),P=new Float32Array(g*3),C=[0,0,0];S.set(ki[m]),P.set(Xr[m]);for(let I of f)for(let M=0;M<3;M++)C[M]+=ki[m][I*3+M]/h;p.forEach(([I,M],v)=>f.forEach((T,B)=>{let D=(t+v*h+B)*3;for(let k=0;k<3;k++)S[D+k]=C[k]+(ki[m][T*3+k]-C[k])*(k<2?M:0)+(k===2?I:0),P[D+k]=Xr[m][T*3+k]})),ki[m]=S,Xr[m]=P}let x=new Uint8Array(g*4);return x.set(n),p.forEach((m,S)=>f.forEach((P,C)=>x.set(n.subarray(P*4,P*4+4),(t+S*h+C)*4))),[x,new Uint16Array(w)]}var Ug=new V,bl=new V,As=new V,Fg=new kt,js=new V,Og=new V,xu=new $t,kg=new V;function mn(n,e,t="i"){yt.mesh&&(yt.pose!==e&&(iM(),yt.pose=e,yt.blend=0),yt.target=n,yt.tip=t,!yt.on&&yt.k<.02&&(yt.k=0,yt.fresh=!0),yt.on=!0)}yt.gripPose=()=>({p:ki.grip,n:Xr.grip});yt.poses=()=>({P:ki,N:Xr});var Bi=()=>{yt.on=!1},vu,ap;function iM(){let n=yt.mesh.geometry;vu=n.attributes.position.array.slice(),ap=n.attributes.normal.array.slice()}function zg(n){let e=yt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&vu){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=ki[e.pose],f=Xr[e.pose],u=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=vu[h]+(c[h]-vu[h])*u,l[h]=ap[h]+(f[h]-ap[h])*u;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();js.copy(t.at),kg.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(de.matrixWorld),t.arm?As.copy(t.arm):As.copy(kg).sub(js),As.normalize(),bl.copy(t.up||de.up),bl.addScaledVector(As,-bl.dot(As)).normalize(),Ug.crossVectors(bl,As),Fg.makeBasis(Ug,bl,As),xu.setFromRotationMatrix(Fg);let i=e.tips[e.pose][e.tip];Og.set(i[0],i[1],i[2]).applyQuaternion(xu),js.sub(Og);let r=1-e.k;js.addScaledVector(As,r*.34+e.tap*.035),js.y-=r*.16,e.fresh&&(e.pos.copy(js),e.q.copy(xu),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(js,s),e.q.slerp(xu,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var rM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},Gg=[],Hg=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{Gg[e]=await createImageBitmap(await rr(`assets/${n}.jpg`))})),Wg=()=>Promise.all(Object.entries(rM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),Vg=11,jt=()=>(Vg=Math.imul(Vg,1664525)+1013904223>>>0)/4294967296,Su="#1b2450";var bu="#8c2420";function mo(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=jt()*n,c=jt()*e,f=(.05+jt()*.3)*n,u=s.createRadialGradient(l,c,0,l,c,f);u.addColorStop(0,`rgba(${jt()<.5?"96,70,36":"225,215,185"},${.05*i})`),u.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=u,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${jt()*.22})`,s.beginPath(),s.arc(jt()*n,jt()*e,jt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function Ze(n,e,t,i,r,s="lee",a=Su,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(jt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+jt()*.18,n.fillText(c,l,(jt()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var zi=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function wu(n,e,t,i,r=Su,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(jt()+.3)+(a/9%s-s/2)*2);n.stroke()}function Qs(n,e,t,i=1,r=Su,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var zn=768,wl=1040,lp=[zn,wl],sM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Yr=n=>330+n*62;function Sl(n,e,t=!0){let[i,r]=mo(zn,wl);if(t)for(let s of[zn*.3,zn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return Ze(r,n,56,122,40,"form","#22262c"),Ze(r,e,56,164,25,"form","#3b3f45"),zi(r,50,182,zn-50,182,4),[i,r]}function qg(n=[],e=!1){let[t,i]=Sl("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return Ze(i,"DATE",56,232,24,"form","#3b3f45"),Ze(i,e?"29 Aug 96":"28 Aug 96",134,232,36),Ze(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),Ze(i,e?"0600 h":"2230 h",582,232,36),Ze(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),Ze(i,"PRESENT",596,282,23,"form","#3b3f45"),sM.forEach((r,s)=>{zi(i,50,Yr(s)+18,zn-50,Yr(s)+18,1.5,"rgba(40,50,60,.35)"),Ze(i,s+1+"",66,Yr(s),29,"form","#22262c"),Ze(i,"REC "+r,126,Yr(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Yr(s)-32,40,40)}),zi(i,50,840,zn-50,840,4),Ze(i,"STRENGTH",56,898,28,"form","#22262c"),Ze(i,"PRESENT",300,898,28,"form","#22262c"),Ze(i,"ABSENT",540,898,28,"form","#22262c"),Ze(i,"8",212,902,50),Ze(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),zi(i,250,984,zn-60,984,1.5),Ze(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&Qs(i,650,Yr(s)-12)),t}var cp=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[l,...c]=Array.isArray(o)?o:[o];if(Ze(n,l,60,t,r,i,a),c[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(l).width;wu(n,56,t-r*.28,f,a),wu(n,60,t-r*.18,f-10,a,3)}}t+=s});function Xg(){let[n,e]=Sl("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let t=0;t<12;t++)zi(e,50,250+t*62,zn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return cp(e,["2230  Last parade. 8 present.","2240  Lights out.",["2315  Phone rang. Ravi.","x"],["          I put it down.","x"],"2315  Wrong number.","0000  All asleep.","0100  All asleep."],244,"lee",37,62,Su),n}function Yg(){let[n,e]=Sl("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)zi(e,50,250+t*62,zn-50,250+t*62,1.2,"rgba(60,80,110,.3)");cp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)Ze(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return Ze(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",bu,-.05),n}function Zg(){let[n,e]=Sl("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)zi(e,50,250+t*62,zn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return cp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function ea(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Sl(n,e);for(let r=0;r<12;r++)zi(i,50,250+r*62,zn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function Jg(){let[n,e]=mo(zn,wl,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(jt()*zn,jt()*wl,1+jt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),Ze(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),Ze(e,"A COY",160,700,27,"form","#3b3f45"),Ze(e,"P. TEKONG",430,700,27,"form","#3b3f45"),Ze(e,"From  Jan 87",160,768,40),Ze(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",zn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",zn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${jt()*.7})`,e.beginPath(),e.ellipse(jt()*zn,jt()*wl*.5,jt()*9,jt()*3,jt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var sr=(n,e,t,i,r=1)=>{let[s,a]=mo(n,e,t,r);return i(a,n,e),s},Vn={p_orders:n=>sr(512,708,"#d2ccb8",(e,t)=>{Ze(e,"STANDING ORDERS",60,70,43,"form","#20242a"),Ze(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),zi(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])Ze(e,r,36,i,31,"form","#262a30"),i+=53;zi(e,86,i-40,470,i-40,4,bu)}),p_card:()=>sr(512,711,"#d8d2bd",(n,e)=>{Ze(n,"TELEPHONE",120,84,50,"form",bu),zi(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{Ze(n,t,40,220+r*118,47,"form","#22262c"),Ze(n,i+"",418,226+r*118,72,"form","#22262c"),zi(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>sr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=bu,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>yu("REC RAVI"),p_nameLee:()=>yu("REC LEE W M"),p_bunk1:()=>yu("LEE"),p_bunk2:()=>yu("RAVI"),p_torch:()=>sr(384,82,"#b9ae8c",n=>Ze(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>sr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>_u(44),p_out42:()=>_u(42),p_out43:()=>_u(43),p_out44:()=>_u(44),p_str42:()=>op(42,"7","1"),p_str43:()=>op(43,"8","-"),p_str44:()=>op(44,"8","-"),p_note:()=>sr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>Ze(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),Ze(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>sr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),Ze(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),Ze(e,"Amma",128,396,64,"ravi","#5b1f2c"),Ze(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?Ze(e,"Lee",236,488,46,"lee","#1b2450"):Ze(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>sr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},_u=n=>sr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),op=(n,e,t)=>sr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),Ze(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&Ze(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(jt()*r,100+jt()*340),i.rotate(-.4+jt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),yu=n=>sr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function $g(){let[n,e]=mo(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function Kg(){let[n,e]=mo(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Es(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Es=n=>(62+n*29.5)*Math.PI/180;function jg(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Es(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Es(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Sr=n=>Sg(n);function Qg(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function ex(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+jt()*.3})`,e.fillRect(0,t,64,1);return n}function Mu(n){let[e,t]=mo(360,522,"#e4dfd0",.4),i=Gg[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),Ze(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var gp={};Tf(gp,{V:()=>ue,W:()=>_,book:()=>He,build:()=>fp,closeBook:()=>cM,dialAt:()=>Il,dialPoint:()=>mp,fig:()=>Pt,flip:()=>Kr,hitBox:()=>Tr,holdPencil:()=>oa,onPlane:()=>la,pagePoint:()=>vo,pages:()=>$r,pic:()=>an,rayAt:()=>Mi,screen:()=>pp,track:()=>Du,update:()=>dp});var{sin:nn,cos:oi,PI:li,abs:Cl,min:go,max:Jr,exp:Jn,atan2:aM,hypot:rx}=Math,ue=(n,e,t)=>new V(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},an={},Tl={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},He={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Gn(n,e,t,i=1,r=!1){let s=Wr[n],a=new at(pn(s.w,s.h),An({tex:Sr(e),pic:!0,live:i,probe:t,out:r}));return Eg(a,s),n==="p_dial"&&a.translateZ(.0032),ht.add(a),an[n]=a,a}var Lu=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Sr(e),this.mesh=new at(pn(He.w*(i?1.04:1),He.h*(i?1.03:1),1,r),An({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(He.x,He.y+.013-t*.0012,He.z-He.h/2),this.mesh.frustumCulled=!1,ht.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=He.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=He.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let f=c/s,u=this.stiff?this.f*li*.985:li*.985*ut(pt(this.f*1.7-.7*(1-f)))+l*f*f*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,oi(u),-nn(u));i+=nn(u)*a,r+=oi(u)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&He.top===this.i?1:0;t!==(this.l||0)&&(this.l=Cl(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Jn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Jn(-e*30)):Cl(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Jn(-e*7.5)),this.bend())}},vo=(n,e,t=.002)=>ue(He.x+(n-.5)*He.w,He.y+.013+t,He.z-He.h/2+e*He.h),Pu,aa,sx,ax,ia,Rs,Tu,up,ra;function oM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Du(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],f)=>{let u=s===3?.2:.125,h=oi(l),p=nn(l);for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let x=g*u,m=w*c;e.push(a-x*h+m*p,.003+f*2e-5,o+x*p+m*h),t.push(0,1,0),i.push((s+.5+g*.98)/4,.5+w)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),ra.geometry.dispose(),ra.geometry=Si(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),ra.visible=n.length>0}function lM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new at(pn(.78,1.05),new Ws({map:new xs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-li/2,i.visible=!1,ht.add(i),i}function fp(){let n=new at(pn(34,14),yl(1));n.position.set(0,3,13),n.rotation.y=li,ht.add(n);let e=new at(pn(150,40),yl(-1));e.position.set(0,3,-7),ht.add(e),Gn("p_orders",Vn.p_orders(),[.35,.08,.4]),Gn("p_card",Vn.p_card(),[.25,.05,.4]),Gn("p_calendar",Vn.p_calendar(),[.3,.1,.4]),Gn("p_44",Vn.p_44(),[.05,.15,.4]),Gn("p_nameRavi",Vn.p_nameRavi(),[.12,.2,.4]),Gn("p_nameLee",Vn.p_nameLee(),[.12,.2,.4]),Gn("p_bunk1",Vn.p_bunk1(),[.05,.25,.4]),Gn("p_bunk2",Vn.p_bunk2(),[.05,.25,.4]),Gn("p_torch",Vn.p_torch(),[.2,.05,.4]),Gn("p_cig",Vn.p_cig(),[.02,.1,.2]),Gn("p_clock",$g(),[.6,.2,.5]),Gn("p_note",Vn.p_note(),[.1,.1,.2]),Gn("p_birthday",Vn.p_birthday(),[.02,.08,.15]),Gn("p_photo",Mu(),[.1,.1,.2]),Wr.p_bag&&(Gn("p_bag",Vn.p_bag(),[.05,.15,.5]),ae.kitbag.attach(an.p_bag),an.p_bag.rotateZ(li),_.bagY=ae.kitbag.position.y);let t=(h,p,g)=>{let w=pn(h,p);w.translate(0,p*.42,0);let x=new at(w,Gr("void main(){o=vec4(grade(vec3(.004)),1.);}"));return x.position.set(.2,2.79,.0445+g),ht.add(x),x};sx=t(.01,.058,0),ax=t(.007,.086,6e-4);let i=(h,p,g,w)=>{ae[p].attach(h),h.position.set(g,w,-.0112),h.rotation.set(0,li,0)};i(an.p_note,"lockRavi",-.155,.47),i(an.p_photo,"lockRavi",-.125,.28),ae.lockRavi.attach(an.p_nameRavi),ae.lockLee.attach(an.p_nameLee),an.p_nameRavi.position.set(-.138,.63,.0092),an.p_nameLee.position.set(-.138,.63,.0092),ae.door.attach(ae.bolt),ae.door.attach(ae.handle),ae.door.attach(an.p_44),ae.torch.attach(an.p_torch),_.boltX=ae.bolt.position.x;let r=Gn("p_dial",Kg(),[.2,.04,.4]);Pu=new at(pn(.114,.114),An({tex:Sr(jg()),pic:!0,live:1,probe:[.2,.04,.4]})),Pu.position.z=.0022,r.add(Pu),Tu=new at(pn(.03,.006),An({tex:Sr(Qg()),pic:!0,live:1})),Tu.position.set(oi(-.24)*.048,nn(-.24)*.048,.0034),Tu.rotation.z=-.24,r.add(Tu),aa=new at(fM(),Gr("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),aa.frustumCulled=!1,ht.add(aa);let s=new at(hM(He.w*1.04,.012,He.h*1.03),An({tex:Sr(ex()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(He.x,He.y+2e-4,He.z),ht.add(s),He.board=s,ia=new Fr;let a=new at(uM(),An({vcol:!0,live:1}));ia.add(a),ia.visible=!1,ht.add(ia);let o=yt.mesh.geometry.clone(),l=yt.gripPose(),c=o.attributes.position.array,f=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],f[h]=-l.n[h],f[h+1]=l.n[h+1],f[h+2]=l.n[h+2];let u=o.index.array;for(let h=0;h<u.length;h+=3){let p=u[h];u[h]=u[h+1],u[h+1]=p}Rs=new at(o,An({vcol:!0,live:1,probe:[.11,.07,.24]})),Rs.frustumCulled=!1,Rs.visible=!1,ht.add(Rs);for(let h of[42,43,44])for(let p of["p_out","p_str"]){let g=Gn(p+h,Vn[p+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+h==="p_out44"&&ae.door.attach(g)}ra=new at(pn(.01,.01),new Ws({map:new xs(oM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),ra.frustumCulled=!1,ra.visible=!1,ht.add(ra),ae.strayboot.visible=!1,_.home={recv:{p:ae.receiver.position.clone(),q:ae.receiver.quaternion.clone()},torch:{p:ae.torch.position.clone(),q:ae.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])ae[h].visible=!1;up=lM()}function $r(n){for(let e of He.sheets)ht.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();He.top=0,He.sheets=[new Lu(Jg(),0,!0),...n.map((e,t)=>new Lu(e,t+1))],He.top=0}function Kr(n){let e=He,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function cM(){for(let n of He.sheets)n.to=0;He.top=0}function hM(n,e,t){let i=pn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,f,u,h],p)=>{for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+f[0]*g+u[0]*w,c[1]+f[1]*g+u[1]*w,c[2]+f[2]*g+u[2]*w),s.push(...h),a.push(g+.5,w+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Si(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function uM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let f=0;f<s;f++){let u=f/s*2*li;if(e.push(a*oi(u),o,a*nn(u)),t.push(oi(u),0,nn(u)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+f,p=(c-1)*s+(f+1)%s;r.push(h,h+s,p,p,h+s,p+s)}}}),Si(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var na=300,ii=5;function fM(){let n=[];for(let e=0;e<na-1;e++)for(let t=0;t<ii;t++){let i=e*ii+t,r=e*ii+(t+1)%ii;n.push(i,i+ii,r,r,i+ii,r+ii)}return Si(new Float32Array(na*ii*3),new Float32Array(na*ii*3),new Float32Array(na*ii*2),new Uint8Array(na*ii*4),new Uint16Array(n))}var Au=ue(),Eu=ue(),Al=ue(),Ru=ue(),tx=ue(),El=ue(),Cu=ue(),Iu=ue(),hp=ue(),ta=ue();function dM(){Au.set(1.625+.235*ut(_.recv),.778,.19+.05*_.recv),Eu.set(-.098,-.03,0).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position);let n=Au.distanceTo(Eu);Al.addVectors(Au,Eu).multiplyScalar(.5),Al.y-=Jr(.02,.42-n*.5),Al.z-=.02,Al.x-=.16-.26*_.recv;let e=aa.geometry.attributes.position,t=aa.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Au,(1-a)*(1-a)).addScaledVector(Al,2*a*(1-a)).addScaledVector(Eu,a*a),r=.0068,s=40;for(let a=0;a<na;a++){let o=a/(na-1);i(o,Ru),i(go(1,o+.01),tx),Cu.subVectors(tx,i(Jr(0,o-.01),El)).normalize(),Iu.set(0,0,1).cross(Cu).normalize(),hp.crossVectors(Cu,Iu);let l=o*s*2*li,c=r*ut(o*14)*ut((1-o)*14);Ru.y=Jr(Ru.y,.7725),El.copy(Ru).addScaledVector(Iu,oi(l)*c).addScaledVector(hp,nn(l)*c);for(let f=0;f<ii;f++){let u=f/ii*2*li;ta.set(0,0,0).addScaledVector(Iu,oi(l)*oi(u)).addScaledVector(hp,nn(l)*oi(u)).addScaledVector(Cu,nn(u)),e.setXYZ(a*ii+f,El.x+ta.x*.0021,El.y+ta.y*.0021,El.z+ta.z*.0021),t.setXYZ(a*ii+f,ta.x,ta.y,ta.z)}}e.needsUpdate=t.needsUpdate=!0}var Rl=new $t,Zr=ue(),ox=new kt,Mr=ue(),sa=ue(),xo=ue(),pM=(n,e,t,i)=>(Mr.copy(e).normalize(),sa.copy(t).addScaledVector(Mr,-t.dot(Mr)).normalize(),xo.crossVectors(Mr,sa),n.setFromRotationMatrix(ox.makeBasis(Mr,sa,xo))),Pt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},ai=0;function dp(n,e){ai+=n,Re.time.value=ai;for(let v in _.L)_.L[v]+=(_.T[v]-_.L[v])*(1-Jn(-n*(v==="spill"?9:5)));let t=_.L,i=1-.05*(nn(ai*31)>.93?1:0)-.02*nn(ai*7.3),r=_.flicker>0?nn(ai*43)+nn(ai*71)>.1?1:.12:1;_.flicker=Jr(0,_.flicker-n),Re.lamp.value.set(...Tl.lamp).multiplyScalar(t.lamp*(1+.012*nn(ai*13))*r),Re.corr.value.set(...Tl.corr).lerp(Zr.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=Jr(0,(_.dip||0)-n);let s=Re.flash.value;Re.moon.value.set(...Tl.moon).lerp(Zr.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Re.tube.value.set(...Tl.tube).multiplyScalar(t.tube*(_.tubeF??1)),Re.spill.value.set(...Tl.spill).multiplyScalar(t.spill*i),Re.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Re.moon.value,.012),Re.dawn.value=_.dawn,Re.away.value.set(Jr(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),Jr(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),ut(Cl(_.door)/1.2)),Re.gap.value=t.corr*.95*i*(1-ut(_.door*3)),Re.flash.value*=Jn(-n*7);let a=-nn(de.rotation.y)*oi(de.rotation.x),o=-oi(de.rotation.y)*oi(de.rotation.x),l=1.35-de.position.x,c=.25-de.position.z,f=rx(l,c),u=ut(((a*l+o*c)/f-.35)/.5)*ut((3.2-f)/2)*go(1,t.lamp);u=Jr(u,ut(-de.rotation.x*1.4-.5)*(f<1?1:0),go(1,t.tube),go(1,t.spill*1.4)*(E.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),de.position.z<-.1&&(u=.3+.55*go(1,de.position.x>-3.6?_.corrF??1:de.position.x>-9?_.midF??1:_.farF??1));let h=_.hut?_.hut*_.expo:_.expo*wr(4.1,1,u)*(!_.torch&&["lockRavi","lockLee","low"].includes(E.at)?1.7:1);Re.expo.value+=(h-Re.expo.value)*(1-Jn(-n*(h<Re.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-Jn(-n*3.4)),_.rattle*=Jn(-n*7),ae.door.material?.uniforms&&(ae.door.material.uniforms.gain.value=wr(1,.26,ut(Cl(_.door)/1.2))),ae.door.rotation.y=_.door+_.rattle*.012*nn(ai*58),ae.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*nn(ai*77),ae.bolt.rotation.x=-_.boltTurn||0,ae.handle.rotation.z=-_.handle*.62-_.rattle*.03*nn(ai*49);for(let v of["lockRavi","lockLee"])_[v]+=(_[v+"To"]-_[v])*(1-Jn(-n*5)),ae[v].rotation.y=_[v];_.fanV+=(_.fan-_.fanV)*(1-Jn(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,ae.fan0.rotation.y=_.fanA,ae.fan1.rotation.y=-_.fanA*.93+1;let p=_.home.recv,g=ae.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-Jn(-n*7));let w=ut(_.recv),x=de.aspect>1,m=E.at==="dial"?.022:0;Zr.set((x?.125:.07)+m,-.047-m,-.128).applyMatrix4(de.matrixWorld),pM(Rl,Mr.set(-.2,-.62,-.74).transformDirection(de.matrixWorld).clone(),sa.set(.85,-.42,.1).transformDirection(de.matrixWorld).clone()),g.position.lerpVectors(p.p,Zr,w),g.position.y+=nn(w*li)*.05,g.quaternion.slerpQuaternions(p.q,Rl,w),_.ring&&!_.held&&(g.position.y+=Cl(nn(ai*95))*.0016*_.ring,g.rotation.z+=nn(ai*88)*.006*_.ring),g.material.uniforms.live.value=w,g.material.uniforms.probe.value.set(.15,.08,.3),(w>.002||_.ring||!aa.done)&&(dM(),aa.done=w<=.002&&!_.ring),an.p_dial.material.uniforms.live.value=1,Pu.rotation.z=-_.dial;for(let v of He.sheets)v.step(n);ax.rotation.z=-_.minutes/60*2*li,sx.rotation.z=-_.minutes/720*2*li;let S=ae.torch,P=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-Jn(-n*6));let C=ut(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(E.at)||_.stow?1:0)-(_.low||0))*(1-Jn(-n*5)),Zr.set((x?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*nn(ai*1.4),-.335).applyMatrix4(de.matrixWorld);let I=sa.set(.02,.1,-1).transformDirection(de.matrixWorld).clone();if(_.aim||=I.clone(),_.aim.lerp(I,1-Jn(-n*9)).normalize(),xo.copy(_.aim),Mr.set(0,1,0).cross(xo).normalize(),sa.crossVectors(xo,Mr),Rl.setFromRotationMatrix(ox.makeBasis(Mr,sa,xo)),C>.001){let v=_.torchFix||=gM();Rl.multiply(v),S.position.lerpVectors(P.p,Zr,C),S.quaternion.slerpQuaternions(P.q,Rl,C)}S.material.uniforms.live.value=C,S.material.uniforms.probe.value.set(.04,.03,.12),Re.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Re.torch.value)*(1-Jn(-n*22)),_.torchSelf&&!_.torch?(Re.torch.value+=(.9*(_.torchF??1)-Re.torch.value)*(1-Jn(-n*30)),Re.torchAt.value.set(1.93,.83,.6),Re.torchTo.value.set(-.02,-.015,1).normalize()):(Re.torchTo.value.copy(_.aim),Re.torchAt.value.copy(Zr.set(-.1,-.09,-.34).applyMatrix4(de.matrixWorld))),Rs.visible=C>.5,Rs.visible&&(Rs.position.set((x?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*nn(ai*1.4),-.215).applyMatrix4(de.matrixWorld),Rs.quaternion.copy(de.quaternion).multiply(mM));let M=Pt.it.on?Pt.it:Pt.ravi.on?Pt.ravi:null;up.visible=!!M&&M.z>-2,M&&up.position.set(M.x,.006,M.z+.27);for(let v in Pt){let T=Pt[v],B=ae["fig_"+v];B.visible=T.on,T.on&&(B.position.set(T.x,T.y||0,T.z),B.rotation.set(T.rx||0,T.yaw,T.rz||0),B.material.uniforms.probe.value.set(T.lit??1.1,.06,T.warm||0),B.material.uniforms.gain.value=v==="it"?.07:.5)}}var mM=new $t().setFromAxisAngle(ue(1,0,0),.38).multiply(new $t().setFromAxisAngle(ue(0,0,1),.95)).multiply(new $t().setFromAxisAngle(ue(0,1,0),-.22));function gM(){return new $t().setFromAxisAngle(ue(0,1,0),34*li/180).multiply(new $t().setFromAxisAngle(ue(1,0,0),li/2)).invert()}function oa(n,e,t=!0){ia.visible=t,n&&(ia.position.copy(n),ia.quaternion.setFromUnitVectors(Zr.set(0,1,0),Mr.copy(e).normalize()))}var nx=new rl,ix=new _t,DR=ue();function Mi(n,e){return ix.set(n/innerWidth*2-1,1-e/innerHeight*2),nx.setFromCamera(ix,de),nx.ray}function la(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,ue()):null}function Tr(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,f,u,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),g=(u-h/2-c)*p,w=(u+h/2-c)*p;if(g>w&&([g,w]=[w,g]),o=Jr(o,g),l=go(l,w),o>l)return null}return o}function pp(n){let e=n.clone().project(de);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function Il(n,e,t=Mi(n,e)){let i=an.p_dial,r=ue(0,0,1).applyQuaternion(i.quaternion),s=Zr.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,ue()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:aM(o.y,o.x),r:rx(o.x,o.y),p:a}}var mp=(n,e)=>{let t=Es(n)-e;return ue(oi(t)*.0383,nn(t)*.0383,.004).applyQuaternion(an.p_dial.quaternion).add(an.p_dial.position)};var _o=[],he={now:0},A=n=>new Promise(e=>_o.push({at:he.now+n,ok:e})),Ue=(n,e=1/0)=>new Promise(t=>_o.push({test:n,at:he.now+e,ok:t}));function lx(n){he.now+=n;let e=_o;_o=[];for(let t of e)t.test?.()?t.ok(!0):he.now>=t.at?t.ok(!1):_o.push(t)}var cx=()=>{_o=[]};var Nu=["present","wrong","nobody","two","seven"],dx=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",hx=2,xM=()=>{try{return JSON.parse(localStorage.getItem(dx))||{}}catch{return{}}},ux=()=>({nights:0,found:[],resume:null,met:!1}),fx=xM(),$e=Object.assign({captions:2,bright:1,sound:1,sway:1},ux(),fx,fx.edition===hx?null:ux(),{edition:hx}),Ar=()=>{try{localStorage.setItem(dx,JSON.stringify($e))}catch{}},d={};function xp(n){for(let e in d)delete d[e];Object.assign(d,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}xp("range");var px={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Oe,jr,Dl,Ll,bp,Cs,fa,yo,vp,da={},Fu={},Uu=new Set,Pn={ready:!1,vol:1,muffle:0,inside:0},_p={},mx=["voice","fx","rain","air","night","fan","dread","zinc"],vM={rain(){ca("rain",.19,{at:[0,2,9]}),ca("rain",.11,{via:bp,at:[0,1.5,-2.4],rate:.93})},night(){ca("night",.1,{at:[0,1.5,10]})},zinc(){ca("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){ca("air",.1,{})},fan(){ca("fan",.07,{at:[0,2.7,2.6]})},dread(){ca("dread",0,{},"dread")}},gx=n=>Promise.all(mx.map(e=>rr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{_p[e]=t,n?.(),xx(e)}).catch(()=>{Pn.missing=!0})));async function xx(n){let e=_p[n];!Oe||!e||(_p[n]=null,await new Promise(t=>{Oe.decodeAudioData(e,r=>{da[n]=r,t()},t)?.catch?.(t)}),da[n]&&vM[n]?.())}async function Ou(){if(Oe){Oe.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Oe=new(window.AudioContext||window.webkitAudioContext),Pn.ctx=Oe,Oe.resume();let n=Oe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,jr=Oe.createGain(),jr.gain.value=0,jr.gain.linearRampToValueAtTime(1,Oe.currentTime+1.2),jr.connect(n);let e=Oe.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Oe.destination),Pn.out=n,Dl=Oe.createGain(),Dl.connect(jr),Ll=Oe.createConvolver(),Ll.buffer=_M(1.25,3.1,3600);let t=Oe.createGain();t.gain.value=.55,Ll.connect(t),t.connect(jr),Cs=Oe.createBiquadFilter(),Cs.type="lowpass",Cs.frequency.value=900,Cs.Q.value=.3,fa=Oe.createGain(),fa.gain.value=.8,bp=Cs,Cs.connect(fa),fa.connect(Dl);let i=Oe.createGain();i.gain.value=.5,fa.connect(i),i.connect(Ll),yo=Oe.createBiquadFilter(),yo.type="highpass",yo.frequency.value=420;let r=Oe.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Oe.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Oe.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,c)=>Math.tanh((c/512-1)*2.6)*.7),vp=Oe.createGain();let o=Oe.createStereoPanner?Oe.createStereoPanner():Oe.createGain();o.pan&&(o.pan.value=.72),yo.connect(r),r.connect(s),s.connect(a),a.connect(vp),vp.connect(o),o.connect(jr),mx.forEach(xx),Pn.ready=!0}function _M(n,e,t){let i=Oe.sampleRate*n|0,r=Oe.createBuffer(2,i,Oe.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,f=Math.exp(-2*Math.PI*(t*(1-.75*c))/Oe.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Oe.sampleRate|0]+=.22}return r}function vx(n,e=1.1,t=1.15){let i=Oe.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,_x(i,n),i}var _x=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function F(n,e={}){let t=px[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Oe||!t||!da[t[0]?"fx":"voice"])return r;let s=Oe.createBufferSource(),a=Oe.createGain(),o=a,l,c=Oe.currentTime+(e.delay||0)+.003;if(s.buffer=da[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let u=Oe.createBiquadFilter();u.type="lowpass",u.frequency.value=e.lp,a.connect(u),o=u}if(e.at&&(l=vx(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(yo);else if(e.via==="out")o.connect(bp);else{o.connect(Dl);let u=e.wet??(e.via==="head"?0:.5);if(u){let h=Oe.createGain();h.gain.value=u,(e.at?l:o).connect(h),h.connect(Ll)}}s.start(c,t[1],t[2]+.03);let f={len:i,stop(u=.08){try{a.gain.setTargetAtTime(0,Oe.currentTime,u/3),s.stop(Oe.currentTime+u)}catch{}},move(u){l&&_x(l,u)},gain(u,h=.1){a.gain.setTargetAtTime(u,Oe.currentTime,h)}};if(e.face&&s.buffer.copyFromChannel){let u=new Float32Array(960),h=s.buffer;f.energy=()=>{let p=Oe.currentTime-c;if(p<0||p>=i||!Uu.has(f))return 0;let g=Math.floor((t[1]+p)*h.sampleRate);if(g+u.length>h.length)return 0;h.copyFromChannel(u,0,g);let w=0;for(let x=0;x<u.length;x+=4)w+=u[x]**2;return Math.min(1,Math.sqrt(w/(u.length/4))*7)}}return Uu.add(f),s.onended=()=>{Uu.delete(f),s.disconnect(),a.disconnect(),l?.disconnect()},f}function ca(n,e,t,i){if(!da[n])return;let r=Oe.createBufferSource(),s=Oe.createGain(),a=s;if(r.buffer=da[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=vx(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||Dl),r.start(0,Math.random()*da[n].duration);let o=i||n+(t.via?"Out":"");yp[o]!=null&&(s.gain.value=e*yp[o]),Fu[o]={v:s,g:e,s:r}}var yp={zinc:0},lt=(n,e,t=.8)=>{yp[n]=e;let i=Fu[n];i&&i.v.gain.setTargetAtTime(e*i.g,Oe.currentTime,t)},Dt=(n,e=1.6)=>{let t=Fu.dread;t&&t.v.gain.setTargetAtTime(n,Oe.currentTime,e)};function Ht(n=0,e=.25,t=0){if(!Oe)return;let i=Oe.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Fu[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Pl;function Tt(n){if(!Oe)return;if(Pl){let c=Pl;Pl=null,c.g.gain.setTargetAtTime(0,Oe.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Oe.createGain(),t=Oe.createOscillator();t.frequency.value=425;let i=Oe.currentTime,r=Oe.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(yo),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[f,u]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+f),r.gain.setValueAtTime(0,i+.5+c*3+u)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),Pl={g:e,o:t};let s=Oe.createBufferSource(),a=Oe.sampleRate*2,o=Oe.createBuffer(1,a,Oe.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Pl.n=s}var ha=new V,ua=new V;function yx(n){if(!Oe)return;let e=Oe.listener,t=de.position;ha.set(0,0,-1).applyQuaternion(de.quaternion),ua.set(0,1,0).applyQuaternion(de.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=ha.x,e.forwardY.value=ha.y,e.forwardZ.value=ha.z,e.upX.value=ua.x,e.upY.value=ua.y,e.upZ.value=ua.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(ha.x,ha.y,ha.z,ua.x,ua.y,ua.z));let i=850+1700*Pn.muffle+9e3*Pn.inside,r=1-Math.exp(-n*8);Cs.frequency.value+=(i-Cs.frequency.value)*r,fa.gain.value+=(.8+.55*Pn.muffle+.3*Pn.inside-fa.gain.value)*r}var ku=n=>{Oe&&(n?Oe.suspend():Oe.resume())},bx=()=>{for(let n of Uu)n.stop(.05);Tt(null)},Bu=n=>{Pn.vol=n,jr&&jr.gain.setTargetAtTime(n,Oe.currentTime,.1)};var wo=n=>document.querySelector(n),bo=wo("#cap"),zu=wo("#hint"),Nl=wo("#card"),pa=wo("#mark"),ma=wo("#form"),Sx=0,Sp=0;function pe(n,e="",t=2.6,i=1){if($e.captions<i)return;if(bo.innerHTML="",e){let s=document.createElement("b");s.textContent=e,bo.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",bo.append(r),bo.className="on",Sx=he.now+t}async function Yt(n,e=4){pe(n,"",e-.25,0),await A(e)}function vt(n,e=6){zu.textContent=n,zu.className="on",Sp=he.now+e}var Vt=()=>{Sp=0};async function Qr(n,e,t=4.2){Nl.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Nl.append(s)}Nl.className="on",await A(t),Nl.className="",await A(1.1)}var ci=null;function Et(n,e=1.2){return ci={a:Re.shut.value,b:n,t:0,d:e},A(e)}function Mx(n){if(he.now>Sx&&(bo.className=""),he.now>Sp&&(zu.className=""),ci){ci.t=Math.min(1,ci.t+n/ci.d);let e=ci.t*ci.t*(3-2*ci.t);Re.shut.value=ci.a+(ci.b-ci.a)*e,ci.t===1&&(ci=null)}}var Tx=()=>{bo.className=zu.className=Nl.className="",ci=null},wx=0,Ax=n=>{clearTimeout(wx),pa.classList.remove("rest"),wx=setTimeout(()=>pa.classList.add("rest"),n)},es=n=>{pa.hidden=!n,n&&Ax(9e3)};addEventListener("pointerdown",n=>{!pa.hidden&&n.clientY<innerHeight*.16&&Ax(4e3)},!0);var ga={on:!1},Mp={again(){}},yM=[["Captions",()=>["off","voices","voices and sounds"][$e.captions],()=>{$e.captions=($e.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round(($e.bright-.75)/.25)]||"normal",()=>{$e.bright=$e.bright>=1.5?.75:$e.bright+.25}],["Sound",()=>["off","half","full"][Math.round($e.sound*2)],()=>{$e.sound=$e.sound>=1?0:$e.sound+.5,Bu($e.sound)}],["Head movement",()=>$e.sway?"natural":"steady",()=>{$e.sway=$e.sway?0:1}]];function Ex(){let n=ma.querySelector("ul");n.innerHTML="";for(let[e,t,i]of yM){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Ar(),Ex()},r.append(s),n.append(r)}ma.querySelector("#found").textContent=`Nights on record: ${$e.found.length} of ${Nu.length}`}function So(n){ga.on!==n&&(ga.on=n,ma.hidden=!n,ku(n),n&&Ex())}pa.onclick=()=>So(!0);ma.querySelector("#back").onclick=()=>So(!1);ma.querySelector("#again").onclick=()=>{So(!1),Mp.again()};ma.addEventListener("click",n=>{n.target===ma&&So(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!pa.hidden?So(!0):document.hidden?ku(!0):ga.on||ku(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!pa.hidden&&So(!ga.on)});var wp=/[?&]fps/.test(location.search)?wo("#fps"):null;wp&&(wp.hidden=!1,setInterval(()=>{wp.textContent=`${Math.round(ot.fps)} fps  ${ot.ms.toFixed(1)} ms  x${ot.scale.toFixed(2)}${ot.half?"  steady 30":""}`},400));var Gp={};Tf(Gp,{FOOT:()=>Np,SLEEPERS:()=>is,addTargets:()=>Op,bookPoint:()=>Hl,boxAt:()=>ns,buzz:()=>Ge,cancel:()=>Qu,coverAt:()=>ts,down:()=>kp,drawRoll:()=>wa,hangUp:()=>Ln,holeMax:()=>Vl,inspect:()=>Bl,lift:()=>_a,move:()=>Bp,newRoll:()=>Ro,on:()=>Le,pen:()=>Pe,penHold:()=>Sa,penRest:()=>Gi,pencilAt:()=>Vx,pick:()=>Xx,putBack:()=>Ma,resetTouch:()=>ql,rollPage:()=>si,stepTouch:()=>Vp,touch:()=>hi,up:()=>zp,walk:()=>Ti,writeTick:()=>Wl});var{PI:bM,cos:Cp,sin:Ip,exp:wM}=Math,Is=(n,e,t)=>new V(n,e,t);function Rx([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,f]of[[n[1],0],[e[1],l]])for(let u=0;u<l;u++){let h=u/l*2*bM;if(r.push(Cp(h)*t,c,Ip(h)*t),s.push(Cp(h),0,Ip(h)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(u+1)%l;o.push(u,u+l,p,p,u+l,p+l)}}return new at(Si(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),An({vcol:!0,live:1}))}var Wu=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Gu(){let n=Rx([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Rx([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Tp=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Xe={on:!1,at:Is(0,0,0),arm:Is(0,0,-1),up:Is(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},$n,xa,Pp,Vu,Lx,Ul=[],Fl=[];function Dx(){let{P:n,N:e}=yt.poses(),t=yt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Ap[0],i[o+1]*=Ap[1],i[o+2]*=Ap[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,f=0,u=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-Ep+.006)<.006&&(c-=o[h],f+=o[h+1],u++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>Ep){let p=o[h]-c/u,g=o[h+1]-f/u,w=Math.min(1,.02/Math.hypot(p,g));o[h+2]=Ep,o[h]=c/u+p*w,o[h+1]=f/u+g*w}return o},a=o=>{o=s(o);let l=yt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};xa=[s(n.fist,!0),s(e.fist),a(n.fist)],Pp=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(xa[0]),t.attributes.normal.array.set(xa[1]),Lx=An({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Vu=An({vcol:!0,live:1}),Wu(Vu),$n=Tp(new at(t,Vu)),$n.visible=!1,ht.add($n);for(let o=0;o<2;o++){let l=Tp(Gu());Tp(l.head),l.visible=!1,ht.add(l),Ul.push(l)}for(let o=0;o<2;o++){let l=Gu();l.visible=!1,l.frustumCulled=!1,ht.add(l),Fl.push(l)}}var Cx=-1,Ap=[.4,.47,.58],Ep=.045,Ix=Is(),Rp=Is(),Mo=Is(),Px=new kt,va=Is(),Hu=Is(0,1,0),SM=[[.04,-.026,-.047],[.04,-.012,-.05]],MM=[.018,-.033,-.062];function Nx(n){$n.visible=Xe.on||Xe.k>.02,Xe.k+=((Xe.on?1:0)-Xe.k)*(1-wM(-n*5));for(let e of Ul)e.visible=!1;if($n.visible){$n.material=Re.bare.value?Vu:Lx;for(let e of Ul)e.material=e.head.material=$n.material;if(Xe.hold?.(),Xe.open+(Xe.bare?2:0)!==Cx){Cx=Xe.open+(Xe.bare?2:0);let e=Xe.bare?2:0,t=$n.geometry.attributes.position,i=$n.geometry.attributes.normal,r=Xe.open*Xe.open*(3-2*Xe.open);for(let s=0;s<t.array.length;s++)t.array[s]=xa[e][s]+(Pp[e][s]-xa[e][s])*r,i.array[s]=xa[1][s]+(Pp[1][s]-xa[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Mo.copy(Xe.arm).normalize(),Rp.copy(Xe.up).addScaledVector(Mo,-Xe.up.dot(Mo)).normalize(),Ix.crossVectors(Rp,Mo),Px.makeBasis(Ix,Rp,Mo),$n.quaternion.setFromRotationMatrix(Px),$n.position.copy(Xe.at).addScaledVector(Mo,Xe.hold?0:(1-Xe.k)*.3),$n.updateMatrixWorld(),Ul.forEach((e,t)=>{if(!Xe.show[t])return;if(e.visible=!0,Xe.open>.5){e.position.copy(va.set(...MM)).applyMatrix4($n.matrixWorld),e.quaternion.setFromUnitVectors(Hu,va.set(-.9,0,-.42).normalize().transformDirection($n.matrixWorld));return}let i=va.set(1,.1*(t?1:-1),-.12).normalize().transformDirection($n.matrixWorld).clone();e.quaternion.setFromUnitVectors(Hu,i),e.position.copy(va.set(...SM[t])).applyMatrix4($n.matrixWorld).addScaledVector(i,-.03+.016+.034*Xe.pull[t])})}}var qu=n=>Ul[n].head.localToWorld(va.set(0,.042,0)).clone(),To=[1.585,.7735,.545],Ux=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Hu,va.set(Ip(r),0,Cp(r)))};function Vi(n){for(let e of Fl)e.visible=!1;n==="desk"&&Ux(Fl[0],...To,2.2)}function Fx(n,e){let t=Fl[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Hu,va.copy(e).normalize())}function Ps(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Fl[s];a.visible=s<n,s<n&&Ux(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Gt,min:ya,max:ba,exp:Ao,hypot:Eo,PI:$u,floor:oC}=Math,Le={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){}},Ge=n=>{try{navigator.vibrate?.(n)}catch{}},Up=ue(0,1,0),Fp={sx:.2,sy:-.42,sz:-.3},ri=0;function hi(n,e,t,i=.55,r=Up){mn(()=>({at:n,up:r}),e,t),ri=he.now+i}var fi=(n=.12)=>{ri=he.now+n};async function Ti(n){let e=xt[E.at].out,t=xt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(E.at)&&!await Ti("d44")||n!=="open"&&!await Ti("open"))||t&&!e&&!["door","open"].includes(E.at)&&!await Ti("open"))return!1;_.held&&!["desk","dial"].includes(n)&&Ln(),d.lifted&&Ma(),E.at!==n&&((xt[n].stand||xt[E.at].stand)&&F("cloth",{g:.25}),Bi(),Le.look(n));let i=await At(n);return i&&n==="book"&&E.at==="book"&&d.phase==="night"&&Le.page(He.top),i}var TM=n=>!n.at||n.at.includes(E.at)&&E.t>.8;function _a(){_.held||(_.held=!0,_.ring=0,F("pick",{at:[1.72,.9,.25],g:.8}),Ge(12),mn(()=>({at:ue(.012,.012,.022).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position),up:ue(1,.3,.55).transformDirection(de.matrixWorld)}),"grip","m"),ri=1/0,Le.lift())}function Ln(){_.held&&(_.held=!1,Tt(null),F("clack",{at:[1.72,.85,.25],g:.7}),fi(.4),Le.hang())}var Rr=null,Vl=n=>Es(n)+.24;function AM(n,e){return Rr={i:n,turn:0,full:!1,back:!1,last:0},ri=1/0,mn(()=>({at:mp(n,_.dial),up:ue(0,1,.3),...Fp}),"point","i"),{move(t,i){let{a:r,r:s}=Il(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));zx(pt(Rr.turn+a,0,Vl(n)))}e=r},up(t){if(t.cancelled)Rr.full=!1;else if(!t.moved){Rr.auto=!0;return}Rr.back=!0,fi(.2)}}}function zx(n){let e=Rr;e.turn=n,_.dial=n,Gt(n-e.last)>.13&&(e.last=n,F("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Vl(e.i)-.07&&(e.full=!0,F("tap",{at:[1.71,.85,.33],g:.9}),Ge(10))}function EM(n){let e=Rr;if(e&&(e.auto&&(zx(ya(Vl(e.i),e.turn+n*7)),e.full&&e.turn>=Vl(e.i)-.001&&(e.auto=!1,e.back=!0,fi(.1))),e.back&&(e.turn=ba(0,e.turn-n*5.6),_.dial=e.turn,Gt(e.turn-e.last)>.24&&(e.last=e.turn,F("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Rr=null,e.full&&Le.digit(t)}}var Ku=lp[0],Gl=lp[1],ns=n=>({x:650,y:Yr(n)-12}),Hl=n=>{let e=la(n,1,He.y+.015);return e&&{u:(e.x-He.x)/He.w+.5,v:(e.z-He.z)/He.h+.5,p:e}},si={base:null,page:null,ticks:[],smudge:0,seven:0},RM=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Ro(n,e=!1){let t=si;return t.base=qg([],e),t.total=n.every(i=>i),t.page=RM(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,wa(),t.page}function wa(n=-1,e=1){let t=si,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),t.ticks.forEach((s,a)=>{if(s||a===n){let o=ns(a);Qs(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=ns(5);Qs(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Qs(i,s.x,s.y)}t.total&&(Ze(i,"8",440,904,54,"lee","#1b2450"),t.seven||Ze(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(wu(i,432,886,44,"#3a3836",5),Ze(i,"7",486,904,54,"lee","#3a3836"),Ze(i,"1",658,904,50,"lee","#3a3836"));let r=He.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var Zu=ue(.8,.46,.6).normalize();function Vx(n,e,t=.002,i=!1){let r=vo(n,e,t);return i?oa(r.clone().addScaledVector(Zu,.1695),Zu.clone().negate()):oa(r,Zu),r}var Pe={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Sa(n=!0){Pe.on=n,n?(Pe.lay=!1,mn(()=>({at:Pe.p.clone().addScaledVector(Zu,Pe.rub?.07:.06),up:ue(-.45,1,.25),...Fp}),"pinch","i"),ri=1/0):fi(0)}function Gi(){Pe.on=!1,Pe.lay=!0,fi(0)}var zl=null;function CM(){let n=d.phase==="night"&&!d.busy&&!d.corrected&&E.at==="book"&&E.t>=1&&He.top===1&&He.sheets[1]?.f<.05&&(d.reveal||d.read.has("faizal"))&&!ui?.h&&!Hn;if(n&&!Pe.on){let e=ns(5);Pe.offer=Pe.rub=!0,Pe.tu=e.x/Ku+.02,Pe.tv=e.y/Gl+.03,Pe.tup=.012,Sa()}else!n&&Pe.offer&&(Pe.offer=!1,ui?.h?d.rubbing||(Pe.on=Pe.rub=!1,Pe.lay=!0):(Pe.rub=!1,Gi()))}function Wl(n){zl={i:n,k:0},F("tick",{at:[1.46,.78,.45],g:.8})}function IM(n){Hn?.alone&&(E.at==="book"&&He.top===1?Hx(n):ju()),CM();let e=1-Ao(-n*13);if(Pe.u+=(Pe.tu-Pe.u)*e,Pe.v+=(Pe.tv-Pe.v)*e,Pe.up+=(Pe.tup-Pe.up)*e,zl){let t=zl;t.k=ya(1,t.k+n*2.6);let i=ns(t.i),r=ya(1,t.k*2.6),s=ba(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Pe.u=Pe.tu=a/Ku,Pe.v=Pe.tv=o/Gl,Pe.up=6e-4,Pe.tup=6e-4,wa(t.i,t.k),t.k===1&&(si.ticks[t.i]=1,wa(),zl=null,Pe.tup=.018)}if(Pe.on)Pe.p=Vx(Pe.u,Pe.v,Pe.up,Pe.rub);else if(Pe.lay){let t=He.sheets[He.top];t&&t.canvas===si.page&&t.f<.05?oa(vo(.93,.86,.005),ue(-.04,.012,-1)):oa(vo(1.1,.86,-.012),ue(.06,.01,-1))}else oa(null,Up,!1)}var Hn=null;function PM(n){let e=n.x0,t=n.y0,i=he.now,r=0,s=null,a=ns(5),o={u:a.x/Ku,v:a.y/Gl};return Pe.offer=!1,Hn={at:{...o},home:o,begun:!1,sound:0,alone:!1},d.rubbing=Pe.rub=!0,Sa(),Pe.tup=.001,Pe.tu=o.u,Pe.tv=o.v,{step(l){!s&&(Hn?.begun||he.now-i>.4)&&Hx(l)},move(l,c){if(s)return s.move(l,c);if(!Hn)return;let f=Hl(Mi(l,c)),u=Eo(l-e,c-t);if(e=l,t=c,r+=u,!f)return;let h=Gt(f.u-o.u)>.15||Gt(f.v-o.v)>.075;if(h&&!Hn.begun)return Hn=null,d.rubbing=Pe.rub=!1,Gi(),s=Wx(n),s.move(l,c);Hn.at.u=pt(f.u,o.u-.05,o.u+.05),Hn.at.v=pt(f.v,o.v-.03,o.v+.03),!h&&(Hn.begun||r+(d.scrubs||0)>(Gt(l-n.x0)>Gt(c-n.y0)?12:42))&&Gx(ya(u,40)/700)},up(l){if(s)return s.up(l);Hn&&(Hn.begun||(d.scrubs=(d.scrubs||0)+r,F("tap",{at:[1.46,.78,.47],g:.3}),Le.dab()),d.rub>.5&&!d.corrected&&!l?.cancelled?Hn.alone=!0:ju())}}}function ju(){Hn=null,d.rubbing=Pe.rub=!1,d.corrected||Gi()}function Gx(n){if(d.corrected||d.busy||d.phase!=="night")return;let e=Hn;e.begun||(e.begun=!0,Le.pull("rub")),d.rub=ya(d.rubMax??1,d.rub+n),si.ticks[5]=0,si.smudge=ba(.1,d.rub),wa(),he.now>e.sound&&(e.sound=he.now+.17,F("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),d.rub>=1&&(d.corrected=!0,ju(),Le.rubbed())}function Hx(n){let e=Hn;if(!e)return;if(d.busy||d.phase!=="night"){ju();return}let t=he.now*15;Pe.tu=e.at.u+.03*Math.sin(t),Pe.tv=e.at.v+.012*Math.sin(t+.5),Gx(n*(e.alone?.36:.27))}function Wx(n){let e=He,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Gt(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,F("page",{at:[1.4,.78,.45],g:.55,rate:.95}),mn(()=>({at:vo(.8,pt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin($u*pt(r.f))),up:ue(-.2,1,.2),...Fp}),"pinch","i"),ri=1/0}r&&(r.to=i>0?pt(o):pt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(Kr(i),Le.page(e.top)):r.to=i>0?0:1,fi(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Hl(Mi(s.x,s.y));a&&a.v>.55&&e.top<t?(Kr(1),F("page",{at:[1.4,.78,.45],g:.55}),Le.page(e.top)):a&&a.v<.2&&e.top>1&&(Kr(-1),F("page",{at:[1.4,.78,.45],g:.55}),Le.page(e.top))}}}}var rt=null,Dp=new V,Ox=new $t;function Bl(n){let e=an[n];if(rt)return;rt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},ht.attach(e),rt.p1=e.position.clone(),rt.q1=e.quaternion.clone(),d.lifted=n,F("page",{g:.35,rate:1.25});let t=Wr[n].w,i=Wr[n].h,r=Math.tan(de.fov*$u/360);rt.d=ba(t/(2*r*de.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),mn(()=>({at:ue(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:ue(.5,.45,.7).transformDirection(de.matrixWorld)}),"pinch","t"),ri=1/0,Le.find(n)}function Ma(){!rt||!rt.to||(rt.to=0,fi(.05),F("page",{g:.25,rate:1.1}))}function LM(n){if(!rt)return;rt.k+=(rt.to-rt.k)*(1-Ao(-n*8));let e=ut(rt.k),t=rt.m;Dp.set(0,.012+.002*Math.sin(he.now*1.3),-rt.d).applyMatrix4(de.matrixWorld),Ox.copy(de.quaternion),rt.to||(rt.parent.updateWorldMatrix(!0,!1),rt.p1.copy(rt.p0).applyMatrix4(rt.parent.matrixWorld),rt.parent.getWorldQuaternion(rt.q1),rt.q1.multiply(rt.q0)),t.position.lerpVectors(rt.p1,Dp,e),t.quaternion.slerpQuaternions(rt.q1,Ox,e),!rt.to&&rt.k<.02&&(rt.parent.add(t),t.position.copy(rt.p0),t.quaternion.copy(rt.q0),t.material.uniforms.probe.value.copy(rt.pr),rt=null,d.lifted=null)}var DM=(n,e)=>{let t=la(Mi(n,e),2,.006);return t?ue(pt(t.x,-.4,.42),pt(t.y,.5,1.95),.004):ue(0,1.3,.004)};function NM(n){let e=DM(n.x0,n.y0),t=he.now,i=!1,r=!1;return mn(()=>({at:e,up:Up,sx:.22,sy:-.34}),"fist","k"),ri=1/0,{step(){if(!i&&!r&&he.now-t>.34){i=!0,d.pressing=!0,xt.press.p[0]=pt(e.x+.14,-.26,.3),xt.press.at[0]=pt(e.x-.12,-.45,.3);let s=ue(pt(e.x,-.36,.3),pt(e.y,1.12,1.42),.004);mn(()=>({at:s,up:ue(0,.25,1),arm:ue(.42,-.75,.55)}),"palm","p"),F("cloth",{g:.3}),At("press",.7),Le.press(!0)}},move(s,a,o,l){if(i)sp(o*.5,l*.5);else if(Eo(s-n.x0,a-n.y0)>22&&he.now-t<.3)return r=!0,Bi(),"look"},up(s){r=!0,i?(d.pressing=!1,Le.press(!1),fi(.05),E.at==="press"&&At("door",.6)):E.at==="door"&&!s.cancelled&&(yt.tap=1,F("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=ba(_.rattle,.12),Ge(14),fi(.5),Le.knock(he.now))}}}var UM=()=>ue(-.385+_.bolt*.083,1.15,.058),Ol={at:[-.38,1.15,.05]};function FM(n){let e=la(Mi(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=he.now;d.bolting=!0,mn(()=>({at:UM(),up:ue(.1,1,.25)}),"pinch","i"),ri=1/0,F("bolt_move",{...Ol,g:.35,rate:1.2});let l=f=>{let u=_.bolt;_.bolt=f,Gt(f-r)>.16&&(r=f,F("bolt_move",{...Ol,g:.7,rate:.92+Math.random()*.16}),Ge(8)),(f===0&&u>0||f===1&&u<1)&&(F("bolt_clack",{...Ol,g:1}),Ge(22))},c=!1;return{step(f){if(c||!d.siege||!_.bolt||i>.97||he.now-o<.15)return;let u=ba(0,_.bolt-.42*f);t-=_.bolt-u,l(u),a=u},move(f){Gt(f-n.x0)>6&&(c=!0);let u=la(Mi(f,n.y0),2,.05);if(!u||!c)return;let h=t+(u.x-e)/.083*.82;!d.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=pt(h,0,d.allowBolt?1:ba(.46,i)),s*(h-a)>0?a=h:Gt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(f){d.bolting=!1,fi(.15),!d.allowBolt&&c&&_.bolt>i&&!f?.cancelled&&(F("rattle",{...Ol,g:.6}),Le.locked("bolt"));let u=_.bolt,h=!d.allowBolt||f?.cancelled?u>.95&&d.allowBolt?1:0:u>.97?1:u<.1||s<=0?0:u>.4?1:0;h!==u&&(F("bolt_clack",{...Ol,g:.9}),Ge(18)),_.bolt=h,h||(_.creep=0),h===1&&i<.97&&Le.unbolt()}}}function OM(n){let e=0,t=!1,i=()=>{t||(t=!0,fi(.25),Ge(10),Le.push())},r=()=>{Ps(1,.3,.16,e)};return r(),mn(()=>({at:ue(-.022,.012,.335-.14*e),up:ue(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),ri=1/0,F("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=pt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function kM(){let n=he.now,e=_.bolt>.9&&d.allowBolt,t=!1,i=0;mn(()=>({at:ue(-.33,.995-.03*_.handle,.05),up:ue(0,.5,1)}),"grip","m"),ri=1/0;let r=()=>{t||(t=!0,Le.open())};return{step(){t||(_.handle=ya(1,_.handle+.2),e?he.now-n>.3&&r():he.now>i&&(i=he.now+1.1,_.rattle=.7,F("rattle",{at:[-.35,1,.04],g:.7}),Ge([10,40,10]),Le.locked()))},move(){},up(s){fi(.3),e&&!s.cancelled&&r()}}}var Er=null,Np=.98;function ts(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Np+(t-Np)*n.scale.x,n.scale.y=1+.1*Math.sin(e*$u),n===ae.ravicover&&BM(n.visible,e)}function BM(n,e){let t=ae.kitbag;t.position.y=_.bagY-(n?.1*(1-ut(pt(e*1.3))):0),n&&(t.visible=e>.08)}function zM(n){Er=null;let e=ae.ravishape.visible?ae.ravishape:ae.ravicover,t=0,i=!1;mn(()=>({at:ue(2.38-1.2*t,.9-.12*t,2.42),up:ue(0,1,0)}),"grip","m"),ri=1/0;let r=0;return{move(s,a){i||(t=pt(Eo(s-n.x0,a-n.y0)/(innerHeight*.24)),Gt(t-r)>.3&&(r=t,F("blanket",{at:[1.7,.8,2.5],g:.6})),ts(e,ut(t)*.9),t>=1&&(i=!0,fi(.1),ts(e,0),Le.pull(e===ae.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.45,Le.tug?.(),F("blanket",{at:[1.7,.8,2.5],g:.55}),ts(e,ut(t)*.9),Ge(9)),fi(.1),Er={o:e,k:ut(t)*.9})}}}var un=(...n)=>e=>Tr(e,n),Lp=new $t,Xu=new V,Yu=new V,kl=(n,e=.012)=>t=>{let i=an[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Lp).invert(),Xu.copy(t.origin).sub(Dp.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Lp),Yu.copy(t.direction).applyQuaternion(Lp);let r=-Xu.z/Yu.z;if(!(r>0))return null;let s=Xu.x+Yu.x*r,a=Xu.y+Yu.y*r;return Gt(s)>=Wr[n].w/2+e||Gt(a)>=Wr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},is=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),VM=()=>d.phase!=="hut"&&d.phase!=="title"&&d.phase!=="roll"&&d.phase!=="last"&&d.phase!=="end",Nt=()=>VM()&&!d.busy,qx=()=>Nt()&&_.door<.15,kx=()=>qx()||d.morning===1&&_.door<.15,Ju=[{id:"watchPhone",when:()=>d.watch==="lift"||d.watch==="drop",hit:un(1.72,.87,.26,.36,.28,.34),tap:()=>{d.watch==="lift"?_a():Ln()}},{id:"tapping",when:()=>d.tapping&&_.held,hit:n=>Tr(n,[1.72,.85,.26,.26,.16,.22])?null:.001,tap:()=>{yt.tap=.8,F("tap",{via:"phone",g:1.6,rate:.8}),Ge(12),Le.tapped(he.now)}},{id:"match",when:()=>Nt()&&d.phase==="night"&&d.match==="desk",at:["desk","book","dial"],hit:n=>Tr(n,[To[0],To[1],To[2]+.01,.085,.04,.075])&&.01,tap:()=>{hi(ue(...To),"pinch","i",.5,ue(.3,1,.2)),Le.take()}},{id:"push",when:()=>Nt()&&d.match==="pocket",at:["gap"],hit:()=>.001,grab:OM},{id:"title",when:()=>d.phase==="title",hit:()=>0,tap:()=>Le.title()},{id:"putback",when:()=>rt&&rt.to,hit:()=>0,tap:Ma},{id:"endpage",when:()=>d.phase==="end",hit:un(1.4,.78,.475,.3,.04,.42),grab:n=>({move(){},up(){Le.page("end")}})},{id:"tick",when:()=>d.phase==="roll"||d.phase==="last"&&E.at==="book",at:["book"],hit:n=>{let e=Hl(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Gl+12-Yr(0))/62);return t<0||t>7||e.v<.26?null:(Ju.row=t,.01)},tap:()=>Le.tick(Ju.row)},{id:"rub",when:()=>d.phase==="night"&&Nt()&&!d.corrected&&He.sheets[He.top]?.canvas===si.page&&He.sheets[He.top].f<.05,at:["book"],hit:n=>{let e=Hl(n),t=ns(5);return e&&Gt(e.u-t.x/Ku)<.12&&Gt(e.v-t.y/Gl)<.052?.01:null},grab:PM},{id:"page",when:()=>Nt()&&d.phase!=="last",at:["book"],hit:un(1.4,.78,.475,.26,.04,.36),grab:Wx},{id:"book",when:()=>Nt()&&E.at!=="book",hit:un(1.4,.78,.475,.26,.05,.36),go:"book"},{id:"dial",when:()=>(Nt()||d.watch==="dial")&&!Rr&&!(d.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=Il(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Il(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Gt(e.a-Es(r));s=ya(s,Gt(s-2*$u)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||_a(),AM(t,e.a))}},{id:"phone",when:Nt,hit:un(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){Ln();return}if(E.at==="dial"||d.ringing&&E.at==="desk")_a();else{let n=d.ringing;await Ti(n?"desk":"dial")&&(n||d.ringing)&&_a()}}},{id:"torch",when:()=>Nt()&&!_.torch,hit:un(1.94,.77,.48,.17,.12,.22),tap:async()=>{E.at!=="desk"&&E.at!=="dial"&&!await Ti("desk")||(_.torch=!0,_.torchOn=!0,F("torch",{g:.7}),F("cloth",{g:.3}),Ge(12),Le.find("torch"))}},{id:"leaf",when:()=>Nt()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:un(.43,1.03,.45,.12,2.02,.92),tap:()=>{hi(ue(.4,1,.8),"palm","p",.5),Le.shut()}},{id:"out",when:()=>Nt()&&_.door>.7,at:["open","door"],hit:un(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Nt()&&_.door>.7&&xt[E.at].out,hit:un(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Nt,at:["d"+n],hit:kl("p_str"+n,.02),tap:()=>{let e=an["p_str"+n].position;hi(ue(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),F("tap",{at:[e.x,e.y,e.z],g:.4}),Le.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Nt()&&xt[E.at].out,hit:un(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(E.at!=="d"+n){Ti("d"+n);return}let e=xt[E.at].at[0]+.5;hi(ue(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)F("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Le.other(n)}})),{id:"bolt",when:kx,at:["door"],hit:n=>{let e=Tr(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:FM},{id:"handle",when:kx,at:["door"],hit:n=>{let e=Tr(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:kM},{id:"switch",when:Nt,at:["door","lockRavi","orders"],hit:un(-.66,1.32,.02,.13,.17,.06),tap:()=>{hi(ue(-.65,1.32,.035),"point","i",.5),F("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Le.switch()}},{id:"gap",when:qx,at:["door"],hit:un(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Nt,at:["door"],hit:n=>_.door<.1?Tr(n,[0,1.15,0,.92,1.8,.03]):null,grab:NM},{id:"knockout",when:()=>d.shutOut,hit:n=>Tr(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=ue(pt(Mi(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);hi(e,"fist","k",.5),F("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,Ge(14),Le.knock(he.now)}},{id:"door",when:()=>Nt()&&E.at!=="door"&&!xt[E.at].out&&_.door<.7,hit:un(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Nt()&&!["door","open"].includes(E.at)&&!xt[E.at].out&&_.door>.7,hit:un(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Nt()&&!_.held,at:["desk","dial"],hit:kl("p_card",.012),tap:()=>Bl("p_card")},{id:"lever",when:Nt,at:["desk","dial"],hit:un(1.575,1.66,.02,.12,.26,.08),tap:()=>{F("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Ge(8),Le.lever()}},{id:"orders",when:Nt,hit:un(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>Nt()&&Gt(_.lockRavi)>1,at:["lockRavi"],hit:kl(n,.026),tap:()=>Bl(n)})),{id:"p_birthday",when:()=>Nt()&&Gt(_.lockRavi)>1,at:["lockRavi"],hit:kl("p_birthday",.03),tap:()=>Bl("p_birthday")},{id:"p_cig",when:()=>Nt()&&Gt(_.lockLee)>1,at:["lockLee"],hit:kl("p_cig",.03),tap:()=>Bl("p_cig")},{id:"boots",when:()=>Nt()&&Gt(_.lockLee)>1,at:["lockLee","low"],hit:un(-1.6,.2,.3,.5,.3,.5),tap:async()=>{E.at!=="low"&&!await Ti("low")||(hi(ue(-1.52,.2,.46),"point","i",.9),F("drip",{at:[-1.5,.2,.4],g:.8}),Le.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Nt,hit:un(e,.97,.28,.58,1.85,.54),tap:async()=>{if(E.at!==n){let t=!["lockRavi","lockLee","low"].includes(E.at);if(!await Ti(n))return;if(Gt(_[n+"To"])>1||t&&d.found.size<1){n==="lockRavi"&&Gt(_.lockRaviTo)>1&&It(-.76,1.27,.5,.9);return}}Gt(_[n+"To"])<1?GM(n,e):n==="lockRavi"&&(F("page",{g:.25}),It(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Nt()&&!d.bare,at:["bed"],hit:un(1.95,.68,2.55,1.95,.6,1),grab:zM},{id:"bedRavi",when:Nt,hit:un(1.95,.62,2.55,1.95,.6,1),go:"bed"},...is.map(n=>({id:"sleep",when:Nt,hit:un(...n.box),tap:async()=>{Eo(de.position.x-n.at[0],de.position.z-n.at[2])>2.9?await Ti(n.at[2]>4?"aisle":"bed")&&It(...n.at):Le.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Nt,hit:un(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Op=n=>Ju.unshift(...n);function GM(n,e){let t=Gt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,hi(ue(e+.22,1.15,.56),"pinch","i",.5),F(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Ge(12),t&&(Le.find(n),n==="lockRavi"&&It(-.76,1.27,.5,.9))}var HM=["door","lockRavi","lockLee","bed","aisle","window","desk"];function WM(n,e){let t=la(Mi(n,e),1,0);if(t&&xt[E.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Gt(t.x)>2.9)return null;let i=null,r=9;for(let s of HM){let a=Eo(xt[s].p[0]-t.x,xt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var qM=new Set(["in","count42","count43","count44","d42","d43","knockout","putback"]);function Xx(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=Mi(n+r,e+s);for(let l of Ju){if(d.phase==="night"&&xt[E.at].out&&!qM.has(l.id)||l.when&&!l.when()||l.at&&!TM(l))continue;let c=l.hit(o);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Bx(n){_.held&&Ln(),Ti(n)}var ui=null;function kp(n,e,t,i){if(Le.any(),ui){if(!i)return;Qu(ui.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:he.now,moved:!1,h:null,target:null};if(ui=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(E.at)){r.target={tap(){_.torchOn=!_.torchOn,F("torch",{g:.6,rate:_.torchOn?1:.92}),Ge(8)}};return}r.target=Xx(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function Bp(n,e,t){let i=ui;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Eo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&d.phase!=="title"&&(E.grab=!0,sp(r,s))}function zp(n){let e=ui;if(!e||e.id!==n)return;if(ui=null,E.grab=!1,e.h){e.h.up(e);return}if(e.moved){let i=xt[E.at].up;i&&E.t>=1&&Nt()&&Gt(e.x-e.x0)>innerWidth*.3&&Gt(e.x-e.x0)>Gt(e.y-e.y0)*1.3&&Bx(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==E.at&&Ti(t.go);else if(Nt()){let i=WM(e.x,e.y),r=xt[E.at].up;r?Bx(r):_.held?Ln():i&&i!==E.at&&Ti(i)}}}var Qu=n=>{if(ui&&(n==null||n===ui.id)){let e=ui;ui=null,E.grab=!1,e.cancelled=!0,e.h?.up(e)}};function Vp(n){ui?.h?.step?.(n),EM(n),IM(n),LM(n),_.handle>.01&&(_.handle*=Ao(-n*5)),Er&&(Er.k*=Ao(-n*7),ts(Er.o,Er.k),Er.k<.01&&(ts(Er.o,0),Er=null)),_.boltTurn=(_.boltTurn||0)+((d.bolting?.5:0)-(_.boltTurn||0))*(1-Ao(-n*12)),Pn.muffle+=((d.pressing?1:E.at==="gap"?.7:E.at==="door"?.25:0)-Pn.muffle)*(1-Ao(-n*6)),Pn.inside=ut(Gt(_.door)/1.2),he.now>ri&&(Bi(),ri=1/0)}function ql(){ui=null,Rr=null,zl=null,Er=null,ri=0,Vi(""),Pe.on=Pe.lay=Pe.rub=Pe.offer=!1,Hn=null,_.dial=0,rt&&(rt.m.material.uniforms.probe.value.copy(rt.pr),rt.parent.add(rt.m),rt.m.position.copy(rt.p0),rt.m.quaternion.copy(rt.q0),rt=null),d.lifted=null,Bi(),_.held=!1}var{abs:Ta,sign:Yx,max:XM,min:YM,exp:Zx,random:ZM,sin:JM}=Math,xe={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},Co=()=>xe.kind==="ravi",Jx={it:.7,ravi:.46};function ef(n,e){Object.assign(xe,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),xe.speed=n==="it"?1.12:.52}var Cr=()=>{xe.on=!1,Pt.it.on=Pt.ravi.on=!1,Re.sil.value.y=0,Re.feet.value.z=0},Hp=async(n,e)=>{xe.tx=n,e&&(xe.speed=e),await Ue(()=>Ta(xe.x-xe.tx)<.02)};function $M(){let n=[xe.x,.1,-1],e=xe.quiet?.35:.9;Co()?xe.foot++%2?F("drag",{at:n,via:"out",g:e*.8,rate:.95+ZM()*.1}):F("boot"+xe.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):F("boot"+xe.foot++%3,{at:n,via:"out",g:e,rate:1})}function $x(n){let e=xe,t=Re.sil.value,i=Re.feet.value;if(e.on){let r=e.tx-e.x;if(Ta(r)>.02){let u=YM(Ta(r),e.speed*n);e.x+=Yx(r)*u,e.stride+=u,e.stride>Jx[e.kind]&&(e.stride=0,$M())}else e.x=e.tx;let s=Ta(r)>.02,a=Co()?JM(e.stride/Jx.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*ut((9-Ta(e.x))/4),.16);let o=s?.06:0,l=e.down?.26:.11;i.set(e.x-l+o,e.x+l-o,Ta(e.x)<1.3?1:0);let c=Pt[e.kind],f=Pt[e.kind==="it"?"ravi":"it"];if(f.on=!1,c.lit=e.kind==="it"&&xt[E.at].out?.4:void 0,c.on=Ta(e.x)<(xt[E.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&E.at!=="gap"),xt[E.at].out&&!Co()&&s){let u=Math.floor(e.x/.8)*.8;u!==e.q&&(e.q=u,_.dip=.13)}else e.q=e.x;c.x=e.q+.02,c.z=e.z??(xt[E.at].out?-1.15:-.78)-(e.back||0)-(Co()&&E.at==="gap"?.16:0),c.yaw=s?Yx(r)*1.57:e.face??(e.away?3.14:0),c.y=Co()?-.03:0,c.rz=Co()?E.at==="gap"?.28:.12:0}else t.y*=Zx(-n*6),i.z*=Zx(-n*8)}async function rs(n=[.55,.55],e={}){let t=n.length+1;e.silent||pe(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)F(e.sound||"knock"+i%3,{at:[xe.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=XM(_.rattle,.22*(e.g??1)),Ge(E.at==="press"||E.at==="door"?18:0),i<t-1&&await A(n[i])}function tf(n=1){F("thump",{at:[xe.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,E.shake=E.at==="press"?.8*n:E.at==="door"?.4*n:.12,Ge([30,30,40])}var{sin:Dn,cos:KM,exp:Aa,random:nf,max:CC,min:IC,PI:rf,abs:PC}=Math,yn=(n,e,t)=>new V(n,e,t),Kx=["lean","sit","fallen","slump"],N={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:yn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:yn(4.42,-1.22,-1.46),beamAim:yn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},Xl={lean:yn(),sit:yn()},fn={},af=[],Po=()=>N.ready||=Mg().then(n=>(af=n,jM(),N.ok=!0,!0)).catch(n=>(console.warn("hut",n),N.ready=null,!1));function ss(n,e){return n.layers.set(1),n.frustumCulled=!1,ht.add(n),fn[e]=n,n}var Io=(n,e)=>Gr(n,e,{transparent:!0,depthWrite:!1,blending:Ys});function jM(){for(let a of af)ae[a].layers.set(1),ae[a].visible=!0;yt.mesh.layers.enable(1);for(let[a,o,l]of[[0,-26,0],[24,0,-rf/2],[-24,0,rf/2]]){let c=new at(pn(90,40),yl(-1));c.position.set(a,6,o),c.rotation.y=l,ss(c,"sky"+l)}let n="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[a,o,l]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let c=new at(pn(l,7),Io(a<-3?n.replace("i<3","i<2"):n,{dense:{value:o}}));c.position.set(0,2.6,a),ss(c,"rain"+a)}let e=new at(pn(9,7),Io(n.replace("i<3","i<2"),{dense:{value:.72}}));e.rotation.y=rf/2,e.position.set(7.5,2.4,-2),ss(e,"rainside");let t=Gu();Wu(t.material),Wu(t.head.material),ss(t,"stick"),t.head.layers.set(1),ss(new at(pn(.13,.17),Io("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),ss(new at(pn(.05,.05),Io("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let i=new at(n2(.053,.015,.036),An({tex:Sr(t2()),pic:!0,live:1,probe:[.1,.1,.3]}));i.material.defines.HUT=1,ss(i,"box");let r=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[a,o,l,c]of r){let f=new at(pn(2.6*c,2.6*c),Io("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(a,o,l),ss(f,"camp"+a).face=!0}let s=new at(pn(.07,.07),Io("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));s.position.set(-.35,.578,.52),s.rotation.x=-rf/2,ss(s,"lens");for(let a of["lean","sit"]){let o=ae["ravi_"+a];o.userData.q=o.quaternion.clone(),o.userData.y=o.position.y}ae.extra.userData.far=ae.extra.position.clone(),ae.extra.material.defines.RANGE_VISITOR=1;for(let[a,[o,l,c,f]]of Object.entries(Wp)){let u=ae["ravi_"+a].material;u.defines.RAVI=u.defines["RAVI_"+a.toUpperCase()]=1;let h=yn(...c).normalize(),p=yn(...f).cross(h).normalize(),g=h.clone().cross(p),w=new tt().set(h.x,p.x,g.x,h.y,p.y,g.y,h.z,p.z,g.z);Object.assign(u.uniforms,{eyeMid:{value:yn(...o)},neck:{value:yn(...l)},faceAxes:{value:w},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}QM(ae.ravi_sit.geometry,jx(ae.ravi_sit.geometry,[.432,.15,.44])),jx(ae.ravi_slump.geometry,[-.346,-.048,-.21]),Xl.lean.set(...ev.lean),Xl.sit.set(...ev.sit)}var Wp={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.2779,.56445,.3251],[.192,.505,.203],[.728,-.067,-.683],[.46,-.75,.48]],fallen:[[.036,.812,.0078],[.017,.677,.005],[-.047,.1,-.994],[.88,.47,0]]};function jx(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let p=0;p<r;p++){let g=[0,1,2].map(w=>Math.round(t[p*3+w]*2e3)).join();a.has(g)||(a.set(g,o.length),o.push(o.length)),s[p]=a.get(g)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let g=l(s[i[p]]);o[l(s[i[p+1]])]=g,o[l(s[i[p+2]])]=g}let c=1,f=0;for(let p=0;p<r;p++){let g=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);g<c&&(c=g,f=l(s[p]))}let u=[],h=[];for(let p=0;p<i.length;p+=3)(l(s[i[p]])===f?h:u).push(i[p],i[p+1],i[p+2]);return i.set([...u,...h]),n.index.needsUpdate=!0,n.parts=[i.length,u.length],{p:t,n:r,id:s,par:o,rest:u}}function QM(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let g=0;g<t;g++)a[i[g]]=yn(e[g*3],e[g*3+1],e[g*3+2]);let c=new Map;for(let g=0;g<s.length;g+=3)for(let w=0;w<3;w++){let x=i[s[g+w]],m=i[s[g+(w+1)%3]],S=Math.min(x,m)*65536+Math.max(x,m);c.set(S,(c.get(S)||0)+1),o.has(x)||o.set(x,[]),o.has(m)||o.set(m,[]),o.get(x).push(m),o.get(m).push(x)}let f=[],u=yn(.43,.24,.305);for(let[g,w]of c)if(w===1)for(let x of[g%65536,g/65536|0])a[x].distanceTo(u)<.075&&l[x]&&(l[x]=0,f.push(x));for(;f.length;){let g=f.shift();for(let w of o.get(g)){let x=l[g]+a[g].distanceTo(a[w]);x<l[w]-1e-6&&x<.34&&(l[w]=x,f.push(w))}}let h=n.attributes.prop,p=h.array;for(let g=0;g<t;g++)p[g*4+3]=255*ut((.3-l[i[g]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(g=>!g).length}var e2=yn(.35,.32,.07),qp=yn(.314,-.275,.909),nv=yn(.32,.585,.74).normalize(),sf=qp.clone().cross(nv).normalize(),Qx=Math.acos(qp.clone().normalize().dot(nv)),of=(n,e)=>{let t=ae["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function lf(n,e){let t=ae.ravi_sit,i=t.material.uniforms.offer.value;i[0]=sf.x,i[1]=sf.y,i[2]=sf.z,i[3]=Qx*n,of("sit",e);let r=qp.clone().normalize().applyAxisAngle(sf,Qx*n);return t.updateMatrixWorld(),{at:e2.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var ev={lean:[.31,.895,.23],sit:[.3,.99,.31]};function t2(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function n2(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,f,u,h,p,g,w,x],m)=>{let S=yn(u,h,p).cross(yn(g,w,x)).normalize(),P=m===2||m===3;for(let[C,I]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+u*C+g*I,c+h*C+w*I,f+p*C+x*I),s.push(S.x,S.y,S.z),a.push(P?C+.5:.5+C*.02,P?I+.5:.06);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),Si(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Ea(n){N.on=n,_.hut=n?N.expo:0,de.layers.set(n?1:0),de.far=60,Re.bare.value=n?1:0,Re.lampAt.value.set(1.162,1.07,.292),yt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Pt.it.on=Pt.ravi.on=!1,Re.gap.value=0)}function ar(n){if(N.pose=n,N.voice=null,N.glance=N.nod=N.tilt=N.brow=N.smile=N.clasp=0,N.arm=-.12,N.blinkAt=rn+1.35,N.shiftAt=rn+.6,N.eyeX=N.eyeY=0,Wp[n]){let e=ae["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&lf(0)}}function i2(n){let e=ae["ravi_"+N.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=N.pose==="fallen",o=N.pose==="sit",l=rn-N.blinkAt;i[0]=ut(l/.065)*(1-ut((l-.075)/.115)),l>.19&&(N.blinkAt=rn+(a?1.2:2.4)+nf()*2.6),rn>=N.shiftAt&&(N.shiftAt=rn+.55+nf()*1.8,N.eyeX=(nf()-.5)*.003,N.eyeY=(nf()-.7)*.002);let c=1-Aa(-n*4.6),f=1-Aa(-n*21),u=N.voice?.energy?.()||0;if(i[1]+=(u-i[1])*(1-Aa(-n*(u>i[1]?32:16))),i[2]+=(N.brow+.32*u-i[2])*c,i[3]+=(N.smile-i[3])*c,s[0]+=(N.eyeX+pt(N.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(N.eyeY-.008*N.nod-s[1])*f,t[0]+=(N.glance+.02*Dn(rn*1.6)-t[0])*c,t[1]+=(N.nod+.017*Dn(rn*2.3)+.044*i[1]-t[1])*c,r[0]+=(N.arm+.035*Dn(rn*1.9)-r[0])*(1-Aa(-n*3.2)),r[1]+=((N.clasp?.05:.52+.27*Dn(rn*4.3))-r[1])*c,r[2]+=(N.tilt+(a?.013:.009)*Dn(rn*1.23)-r[2])*c,o){let h=KM(r[0]),p=Dn(r[0]);Xl.sit.set(.04+h*.297-p*.261,.36+p*.297+h*.261,.432),Xl.sit.applyQuaternion(ae.ravi_sit.quaternion).add(ae.ravi_sit.position)}}var r2=yn(0,1,0),iv=yn(),tv=yn(),s2=new $t,rn=0,Ra=(n,e,t)=>iv.set(n,e,t).applyMatrix4(de.matrixWorld).clone();function rv(n){if(!N.on)return;rn+=n;for(let i of Kx){let r=ae["ravi_"+i];if(r.visible=N.pose===i,r.visible&&r.userData.q){let s=.006*Dn(rn*1.3)+.003*Dn(rn*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*Dn(rn*1.3)}if(i==="fallen"&&r.visible){let s=.01*Dn(rn*2.1)+.006*Dn(rn*5.3);r.rotation.set(s,.5*s,s)}}Wp[N.pose]&&i2(n),N.near?ae.extra.position.set(-.18,-.12,-5.4):ae.extra.position.copy(ae.extra.userData.far),ae.extra.visible=N.extra,ae.hutphone.visible=N.handset,ae.morningphone.visible=!N.handset,ae.huttorch.visible=N.torch,fn.lens.visible=N.torch;for(let i in fn)i.startsWith("rain")&&(fn[i].visible=N.rain>.02);for(let i in fn)fn[i].face&&(fn[i].quaternion.copy(de.quaternion),fn[i].visible=!N.morning);N.flame+=(N.flameTo-N.flame)*(1-Aa(-n*(N.flameTo>N.flame?16:9)));let e=N.flame*(.9+.07*Dn(rn*19)+.05*Dn(rn*31+1)+.03*Dn(rn*47));_.L.lamp=_.T.lamp=0,Re.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Re.lampAt.value.copy(N.at).add(iv.set(.002*Dn(rn*23),.022,.002*Dn(rn*17))),fn.stick.visible=N.stick>0,fn.stick.visible&&(fn.stick.position.copy(N.base||=yn(1,1,.5)),fn.stick.quaternion.setFromUnitVectors(r2,tv.copy(N.at).sub(N.base).normalize())),fn.flame.visible=N.flame>.02,fn.flame.position.copy(N.at).y+=.021,fn.flame.quaternion.copy(de.quaternion),fn.box.visible=N.box,N.box&&(fn.box.position.copy(Ra(-.068,-.145-.2*(1-ut(N.boxK??1)),-.44)),fn.box.quaternion.copy(de.quaternion).multiply(s2.setFromAxisAngle(tv.set(1,.25,.1).normalize(),.75)));let t=Xl[N.pose];N.ember+=(N.emberTo-N.ember)*(1-Aa(-n*2.4)),fn.ember.visible=!!t&&N.ember>.02,t&&(fn.ember.position.copy(t),fn.ember.quaternion.copy(de.quaternion),fn.ember.material.uniforms.k.value=N.ember*(.8+.2*Dn(rn*9))),N.beam+=(N.beamTo-N.beam)*(1-Aa(-n*6)),Re.torch.value=(N.pose==="fallen"?.52:1)*N.beam*(.94+.06*Dn(rn*27)),Re.torchAt.value.copy(N.beamAt),Re.torchTo.value.copy(N.beamAim).sub(N.beamAt).normalize();for(let i of Kx)ae["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Re.amb.value.multiplyScalar(1.4),_.hut=N.expo,Re.gap.value=0}var cf=()=>{let n=de.layers.mask,e={};de.layers.set(1);for(let t of af)e[t]=ae[t].visible,ae[t].visible=!0;Bn.compile(ht,de),Bn.render(ht,de);for(let t of af)ae[t].visible=e[t];de.layers.mask=n};var{random:$p,hypot:YC,min:Yp,max:Yl,PI:a2,sin:o2}=Math,sv=ue(0,1,0),Lo=[.2,1,.15],hf=[.8,.45,-.06],Zp=[11,1.5,-6],ie={},df;ie.hold=()=>ov();var av=n=>{df=n};async function gn(n,e=.5,t={}){let i=await df(n,"Ravi",{at:ie.voice||Lo,g:2.1,wet:.15,ref:1.2,face:!!N.pose,...t},e);return N.voice=i,await A(i.len+e),N.voice=null,!0}var Do=async(n,e=.4)=>{let t=await df(n,"You",{via:"head",g:1},e);await A(t.len+e)},Jp=(n,e=!0)=>{Re.flash.value=n,A(.1).then(()=>{Re.flash.value=n*.75}),A(.22).then(()=>{Re.flash.value=Yl(Re.flash.value,n*.9)}),e&&F("thunder"+($p()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},l2=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},Xp=()=>Ra(-.068+.03*ie.k,-.132+.007*ie.k,-.43);function ov(){let n=()=>(ie.lit?ue(-.42,.9,-.05):ue(-.92,.34,-.12)).normalize().transformDirection(de.matrixWorld);N.stick=1,mn(()=>{let e=N.at.clone().addScaledVector(n(),-.046);return N.base=e,{at:e,up:ie.lit?ue(.75,.55,.35).transformDirection(de.matrixWorld):ue(-.3,1,.2),sx:ie.lit?.44:.3,sy:ie.lit?-.56:-.46,sz:ie.lit?-.12:-.02}},"pinch","i")}var c2=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!ie.strike||(i=Yl(i,Math.hypot(s-n.x0,a-n.y0)/e),ie.k=.8-1.65*pt(i),!r&&i>.18&&(r=!0,F("strike",{at:[.95,.95,.45],g:1,rate:.95+$p()*.1}),Ge(10)),i>=1&&(t=!0,ie.struck=!0))},up(s){t||!ie.strike||(ie.k=.8,!(s?.cancelled||!r)&&(ie.tries++,N.flame=.95,Ge(12),vt("Swipe across the box",3)))}}};Op([{id:"strike",when:()=>N.on&&ie.strike,hit:()=>.001,grab:c2},{id:"crate",when:()=>N.on&&ie.knock,hit:()=>.001,tap:n=>{ie.taps.push(he.now);let e=Mi(n.x0,n.y0),t=(hf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,ue()):ue(...hf);hi(ue(pt(i.x,.62,.98),hf[1],pt(i.z,-.16,.08)),"fist","k",.5),F("knock1",{at:hf,g:1.2,rate:1.15}),Ge(14)}},{id:"draw",when:()=>N.on&&ie.draw,hit:()=>.001,grab:n=>{let e=a=>{let o=qu(a),l=pp(o);return Math.hypot(l.x-n.x0,l.y-n.y0)};ie.pick=e(0)<e(1)?0:1;let t=ie.pick;lv(t),Ge(8);let i=0,r=!1,s=a=>{ie.pulled=Yl(ie.pulled,a),Xe.pull[t]=ie.pulled};return ie.pulled=0,Xe.pull[1-t]=0,{step(a){r&&s(Yp(1,ie.pulled+a*1.6))},move(a,o){i=Yl(i,Math.hypot(a-n.x0,o-n.y0)),s(pt(i/(innerHeight*.13)))},up(){if(ie.pulled<1&&ie.draw){let a=()=>{ie.pulled<1&&ie.draw&&(s(Yp(1,ie.pulled+.08)),A(.03).then(a))};a()}}}}},{id:"run",when:()=>N.on&&ie.run,hit:()=>.001,tap:()=>{ie.gone=!0}},{id:"hold",when:()=>N.on&&ie.reach,hit:()=>.001,grab:()=>(ie.holding=!0,F("grip",{at:[4.4,-.4,-1.8],g:1}),Ge([18,30,18]),{move(){},up(){ie.holding=!1}})},{id:"receiver",when:()=>N.on&&ie.receiver,hit:()=>.001,tap:()=>{ie.lifted=!0}}]);async function pf(){for(let o in ie)delete ie[o];Object.assign(ie,{k:.8,tries:0,taps:[]}),d.phase="hut";let n=Po(),e=!1;if(await Qr("2150","Pulau Tekong, August 1996. The range, out of bounds.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ue(()=>e,14),e!=="yes")return;cf(),Ea(!0),Object.assign(N,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),ar("lean"),l2({moon:.3,spill:.22}),Object.assign(_.L,_.T),ni("hut"),lt("fan",0,.1),lt("zinc",1,1.2),lt("rain",.7,1),lt("rainOut",0,.1),lt("night",.8,1),E.onStep=()=>N.on&&F("mud"+(ie.step=((ie.step||0)+1)%3),{at:[E.p.x,.05,E.p.z],g:.9}),await Et(0,1.8),await A(.5),await gn("h_lee",.5),Jp(.22),await A(.5),await gn("h_light",.3),N.box=!0;for(let o=0;o<=12;o++)N.boxK=o/12,await A(.03);N.at.copy(Xp()),ie.lit=!1,ov(),ie.strike=!0;let t=he.now,i=!1;for(;!ie.struck&&he.now-t<24;)N.at.copy(Xp()),!i&&he.now-t>1.6&&!ie.tries&&(i=!0,vt("Swipe across the box",9)),await Ue(()=>ie.struck,.001);ie.strike=!1,Vt(),F("flare",{at:[.9,1,.45],g:1.1}),Ge([10,20,30]),N.flame=1.6,N.flameTo=1,ie.lit=!0,N.expo=2;let r=Xp(),s=ue(.375,.925,.285);await A(.45);for(let o=1;o<=40;o++)N.at.lerpVectors(r,s,ut(o/40)).y+=.05*o2(o/40*a2),o===8&&(N.box=!1),await A(.028);await A(.35),N.emberTo=1,F("puff",{at:Lo,g:.5,rate:1.5}),await A(1.1),N.emberTo=.5;let a=ue(.6,1,.33);for(let o=1;o<=24;o++)N.at.lerpVectors(s,a,ut(o/24)),await A(.03);F("puff",{at:Lo,g:.8}),await gn("h_last",.9),N.flameTo=.55,await A(.7),N.flame=0,N.flameTo=0,F("fizz",{at:[.6,1,.3],g:.8}),N.stick=0,Bi(),await A(.35),ar(""),await A(.75),ar("sit"),N.expo=2.5,F("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await A(.07);F("tap",{at:[-.3,.6,.5],g:.9}),await A(.4),_.tubeF=1,await A(1),p2(),N.smile=.35,N.tilt=.035,N.arm=-.22,N.brow=.5,N.glance=-.3,await gn("h_paint",.35),N.glance=0,await Do("y_what",.25),N.smile=1,N.brow=.95,N.arm=-.6,N.tilt=-.07,await gn("h_smile",.8),N.arm=-.12,N.emberTo=1,F("puff",{at:Lo,g:.5}),await A(1.1),N.emberTo=.45,N.arm=-.5,N.brow=0,N.glance=.38,N.smile=.8,E.grab||It(.55,1.3,1.5,.8),await gn("h_prank",.7),N.glance=0,ff(),await A(.3),N.smile=.55,N.tilt=-.05,N.arm=-.4,await gn("h_sunday",.5),N.arm=-.68,N.smile=.95,N.brow=.5,await gn("h_cook",.3),await Do("y_come",.5),await Yt("He\u2019d been putting aside two dollars a day for the cake.",3.8),await h2(),await u2(),N.brow=.6,N.tilt=.045,N.smile=.2,await gn("h_ans",.5),await Do("h_can",.4),N.smile=.8,N.nod=.12,await gn("h_thank",1),N.nod=0,N.tilt=-.08,N.brow=-.35,N.arm=-.36,await gn("h_knock",.3),It(.62,.55,0,.9),await A(.3),await gn("h_try",.1),N.nod=.2,N.arm=-.67,await m2(),N.nod=0,N.smile=.75,N.tilt=.055,ff(),await gn("h_see",1.1),await g2()}async function h2(){ie.listening=!0,N.smile=0,N.arm=-.12,N.tilt=0,N.glance=.17,lt("zinc",.3,.5),lt("rain",.25,.5),lt("night",.2,.4),await A(1.7),N.brow=.8,await gn("h_who",.9),N.glance=0,await Do("y_nobody",.6),N.glance=-.42,N.brow=-.3,E.grab||It(-4.6,.75,-8.6,.7),await A(1.3),N.extra=!0,Jp(1),await A(1.5),N.extra=!1,await A(.5),Jp(.7,!1),await A(1.1),N.glance=0,N.brow=.2,ff(),lt("zinc",1,.8),lt("rain",.7,.8),lt("night",.8,.8),await gn("h_rain",.5),N.smile=.3,ie.listening=!1,await A(.5)}async function u2(){ie.listening=!0,N.smile=0,N.arm=-.7,N.brow=-.8,N.glance=.65,F("mud0",{at:[6,0,-4],g:1.4,ref:4}),pe("(Boots in the mud.)","",2,2),await A(.65),F("torch",{at:[-.3,.6,.5],g:.8}),_.tubeF=.025,N.emberTo=.03,E.grab||It(4,1.1,-5,1.3),_.T.spill=1,await Yt("Sergeant. Ten metres away. Neither of us said a word.",3.4),_.T.spill=.22,await f2();for(let n=0;n<5;n++)F("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await A(.5);ff(),N.glance=0,_.tubeF=.7,N.emberTo=.45,ie.listening=!1,await A(.7)}async function f2(){let n=ue(.62,.84,.16),e=0;N.glance=0,N.brow=.2,_.tubeF=.42,At("draw",1.5),Object.assign(Xe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Xe.hold=()=>{let s=lf(e,!0);Xe.at.copy(s.at).addScaledVector(s.arm,-.018),Xe.arm.copy(s.arm),Xe.up.copy(s.arm).cross(sv).normalize().lerp(sv,1-e)},F("cloth",{at:Lo,g:.5});for(let s=1;s<=24;s++)e=ut(s/24),await A(.03);if(await A(.4),ie.draw=!0,ie.pick=-1,ie.pulled=0,Yt("Long one goes back first. Short one waits.",4),A(4.6).then(()=>{ie.draw&&ie.pick<0&&vt("Pull one out",8)}),await Ue(()=>ie.pulled>=1,17),ie.draw=!1,Vt(),ie.pulled<1)for(ie.pick=Yl(0,ie.pick),lv(ie.pick);ie.pulled<1;)ie.pulled=Yp(1,ie.pulled+.07),Xe.pull[ie.pick]=ie.pulled,await A(.03);let t=ie.pick,i=qu(t);Xe.show[t]=!1,Ge(16),F("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Ra(.015,-.055,-.38);N.at.copy(i),N.base=null,d2();for(let s=1;s<=20;s++)N.at.lerpVectors(i,r,ut(s/20)),await A(.03);Xe.pull[1-t]=-.9,await A(.5),F("cloth",{at:Lo,g:.4});for(let s=23;s>=0;s--)e=ut(s/24),await A(.03);await Yt("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)N.at.lerpVectors(r,Ra(.12,-.42,-.3),ut(s/14)),await A(.03);N.stick=0,Bi(),F("cloth",{via:"head",g:.3}),Xe.show=[!1,!1],Xe.on=!1,Xe.k=0,Xe.hold=null,lf(0),await At("hut",1.2)}var lv=n=>mn(()=>({at:qu(n).add(ue(0,.001,0)),up:ue(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),d2=()=>{N.stick=1,mn(()=>{let n=ue(-.3,.95,.05).normalize().transformDirection(de.matrixWorld);return N.base=N.at.clone().addScaledVector(n,-.046),{at:N.base,up:ue(1,.25,.35).transformDirection(de.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},ff=()=>{E.grab||It(-.02,.86,-.33,.8)};async function p2(){for(;N.on&&N.pose==="sit"&&_.T.tube&&(await A(5+$p()*6),!!_.T.tube);)ie.listening||(_.tubeF=.25,await A(.07),_.tubeF=1,await A(.09),_.tubeF=.5,await A(.05),_.tubeF=1)}async function m2(){let n=0;for(let e=0;e<4;e++){ie.taps=[],ie.knock=!0;let t=he.now;if(e||A(3.5).then(()=>{ie.knock&&!ie.taps.length&&vt("Knock on the crate",8)}),await Ue(()=>ie.taps.length&&he.now-ie.taps[ie.taps.length-1]>.95,11),ie.knock=!1,Vt(),ie.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)F("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await A(.4);if(pe("(He knocks. One, two, three.)","",2.4,2),!ie.taps.length&&n>1)break;await A(.7)}await A(.25);for(let e=0;e<2;e++)F("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await A(.36);pe("(Ravi knocks twice.)","",2,2),await A(.7)}async function g2(){F("whistle",{at:Zp,g:1.3,ref:4}),pe("(A whistle.)","",2,2),await A(.6);let n=df("s_who","Sergeant",{at:Zp,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,E.grab||It(4,1.1,-5,1.6),await n,await A(.7),_.T.tube=0,_.tubeF=0,F("torch",{at:[-.3,.6,.5],g:.9}),N.emberTo=N.ember=0,N.torch=!1,ar(""),ie.run=!0,gn("h_run",.1,{at:[1.2,1.4,-1.4]}),vt("Run",6),await Ue(()=>ie.gone,5),ie.run=!1,Vt(),Dt(.25,.5),E.breath=3,N.expo=3,await At("hutout",.95),lt("zinc",.35,.6),lt("rain",1.6,.4),Ge(10),await At("plank",1.25),F("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),At("across",.9),await A(.35),pe("(The plank. Something heavy, behind you.)","",2.6,2),E.shake=.5,Ge([30,40,60]),await Ue(()=>E.t>=1,2),await A(.5),ar("fallen"),N.brow=-.9,N.tilt=-.12,ie.voice=[4.1,-.8,-1.8],await Do("y_ravi",.1),N.beamTo=1.5,_.T.spill=.5,await At("edge",1.7),Dt(0,1),await A(.4),await gn("h_leg",.6),await x2()}async function x2(){let n=he.now,e=!1;ie.reach=!0;let t=0,i=0,r=!1,s=he.now,a=[()=>gn("h_go",.5),()=>gn("h_come",.4),()=>Do("h_prom",.9)],o=!1,l=!1,c=()=>mn(()=>({at:ue(...uf),up:ue(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>mn(()=>({at:ue(uf[0]+.17,uf[1]+.17,uf[2]+.03),up:ue(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(A(.9).then(()=>{ie.reach&&!ie.holding&&f()});;){await A(.05);let u=he.now-n,h=!r&&!ie.holding&&u>20;if(!r&&!ie.holding&&t&&!o&&i<3&&u>2&&!e&&(e=!0,vt("Hold on until he finishes",6),Ge([12,70,12])),!!ie.holding!==r)if(r=!!ie.holding,N.clasp=r,N.tilt=r?-.035:-.12,N.brow=r?.65:-.9,r)Vt(),t++,E.shake=.12,c();else{if(i>=3&&!o)break;n=he.now,e=!1,f(),o||(o=!0,gn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&he.now-s>2.6&&!l&&(l=!0,vt("Hold his hand",9)),(r||h)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(h||!r)break;if(!ie.whistled)ie.whistled=he.now,F("whistle",{at:Zp,g:.8,ref:4}),pe("(Last parade.)","",2.4,2);else if(he.now-ie.whistled>3.4&&!ie.tipped)ie.tipped=!0,vt("Let go",9);else if(he.now-ie.whistled>26)break}}ie.reach=!1,Vt(),Bi(),Ge(24),F("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await A(.5),F("torch",{at:[4.6,-.6,-1.7],g:.6}),N.beamTo=0,E.oy+=.1,await A(.7),At("across",1.1),gn("h_dont",.2,{g:1.6}),await A(1),await Et(1,.9);for(let u=0;u<6;u++)F("mud"+u%3,{via:"head",g:.7-u*.07}),await A(.27);mf(),await A(.5),await Qr("2230","I had the whole walk back to work out what to tell Sergeant.",4),await Yt("I\u2019d get him back myself. As soon as Sergeant left.",3.4)}var uf=[4.39,-.36,-1.67],cv=()=>{N.on&&mf()};function mf(){Xe.on=!1,Xe.k=0,Ea(!1),E.onStep=null,E.breath=1,Tt(null),Bi(),N.stick=0,N.box=!1,N.beam=N.beamTo=0,_.tubeF=1,ar(""),lt("zinc",0,.4),lt("rain",1,.6),lt("rainOut",1,.4),lt("night",1,.6),lt("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}var Kp={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var Nn=[1.95,.75,2.55],Ca=[1.72,.88,.24],Zl=0,En=()=>he.now>=Zl,hv=()=>{Zl=0};async function bn(n,e,t,i=.3){for(;!En();)await Ue(En);let r=F(n,t),s=r.len||1.5;return Zl=he.now+s+i,pe(Kp[n],e,s+.7),r}var on=async(n,e=.3)=>{let t=await bn(n,"",{via:"head",g:.95},e);await A(t.len+e)},Kn=async(n,e=.3)=>{let t=await bn(n,"You",{via:"head",g:1,wet:.35},e);await A(t.len+e)},Rn=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await bn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await A(r.len+t)};async function dn(n,e=.5,t={}){if(!_.held)return!1;let i=await bn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await Ue(()=>!_.held,i.len+e);return r&&(i.stop(),Zl=he.now),!r}var Ia=async(n,e=.4)=>_.held?(await Kn(n,e),_.held):!1;async function Pa(n,e=.4,t={}){for(;!En();)await Ue(En);let i=F(n,_.held?{via:"phone",g:1.15}:{at:Ca,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;Zl=he.now+r+e,pe(Kp[n],t.who||"Phone",r+.7),await A(r+e)}var as=async(n=.8,e=.6)=>{F("crackle",_.held?{via:"phone",g:e}:{at:Ca,g:e}),await A(n)},La=()=>{_.held&&Tt("tone")};async function Jl(n,e,t){for(await A(Math.random()*3);;)if(t()){let i=F("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});d.breaths.push(i),await A(i.len+.3+Math.random()*1.4)}else await A(.4)}var Ls=()=>{for(let n of d.breaths)n.stop(.25);d.breaths=[]},Ut=async(n,e)=>{await A(n),e()};var{PI:v2,random:_2}=Math,Da={42:-12.5,43:-6.4,44:0},Ai=()=>!!xt[E.at].out,Ir=()=>_.doorTo>.5,$l=v2/2;function y2(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),$l+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function b2(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),$l+.12]),t.push([3,i+.16,-.62-.04*(r%3),$l-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,$l-.5]);return[...t,[3,e,-.46,$l,.5],[0,e-.2,-.52,.5]]}var w2=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,o=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(o),a-(i++%2?.1:-.1)*Math.sin(o),o])}return n},Kl=[null,0,!1];function No(n,e,t=Kl[2]){Kl=[n,e,t];let i=n==="it"?y2:b2,r=[-15.4,Da[42],Da[43],Da[44]],s=t?w2():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));Du(s),ae.strayboot.visible=n==="ravi"&&e>1}async function Na(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await A(.05+_2()*.11);_[n]=e,Math.abs(E.p.z)>0&&F("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var uv=()=>No(Kl[0]||"it",Kl[1],!0);function fv(){Kl=[null,0,!1],_.farF=_.midF=1,_.dip=0,Du([]),ae.strayboot.visible=!1}async function dv(n){await A(1),F("sleep"+(n===42?0:2),{at:[Da[n],1,.6],g:1.1,lp:900}),await A(.5),F("sleep1",{at:[Da[n]+1,1,1.2],g:.8,lp:800}),pe(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:S2,PI:jp,sin:M2}=Math,jl=null,Uo=!1;function T2(){let n=ae.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=c=>{let f=t[c*3],u=t[c*3+1],h=t[c*3+2],p=Math.abs(f),g=Math.abs(h-5.55)<.56,w=Math.abs(h-2.55)<.56&&f<0;return(g||w)&&p>1.085&&p<2.94&&(u>.522&&u<1.02||u>1.452&&u<2.05)};for(let c=0;c<i.length;c+=3)(a(i[c])&&a(i[c+1])&&a(i[c+2])?s:r).push(i[c],i[c+1],i[c+2]);let o=c=>{let f=new Ui;for(let u in e.attributes)f.setAttribute(u,e.attributes[u]);return f.setIndex(new _n(new i.constructor(c),1)),f},l=new at(o(s),n.material);l.position.copy(n.position),n.geometry=o(r),ht.add(l),ae.sleepers=l}var pv=()=>Tg().then(n=>{T2(),jl=is.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},ht.add(a),a})}).catch(n=>console.warn("men",n));function os(n){if(Uo=n&&!!jl,!!jl){ae.sleepers.visible=!Uo;for(let e of jl){if(e.visible=Uo,!Uo)continue;let{top:t,side:i}=e.userData,r=S2(de.position.x-e.position.x,de.position.z-e.position.z),s=-i*jp/2,a=r-s;a-=Math.round(a/(2*jp))*2*jp,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var mv=()=>Uo;function gv(n){if(Uo)for(let e of jl)e.rotation.z=.006*M2(n*.9+e.position.z)}var am={};Tf(am,{again:()=>sm,allPresent:()=>Ql,nobodyLooked:()=>tm,setTitle:()=>rm,strengthSeven:()=>im,twoOfUs:()=>nm,wrongRavi:()=>em});var{random:Qp,max:A2,PI:E2}=Math;function vv(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.corrF=1,_.minutes=360,_.creep=0,d.still=!1,d.siege=!1,d.ringing=!1,Re.hut.value=0,_.torch=!1,Cn.on=!1,os(!1),Cr(),Ht(.35,1),lt("night",.3),Dt(0)}async function _v(n,e,t){if(!N.ok&&!await Promise.race([Po(),A(8)]))return!1;for(let r in ie)typeof ie[r]!="function"&&delete ie[r];let i=d.phase;return d.phase="hut",R2(),cf(),Ea(!0),Object.assign(N,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),ar(t),_.dawn=e?0:1,_.tubeF=1,Object.assign(_.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),ni(n),E.onStep=()=>N.on&&F("mud"+(ie.step=((ie.step||0)+1)%3),{at:[E.p.x,.05,E.p.z],g:.5}),()=>{mf(),d.phase=i}}var R2=()=>{lt("fan",0,.1),lt("rain",.08,.4),lt("rainOut",0,.1),lt("zinc",0,.1),lt("night",.5,.5)};async function yv(n,e,t){let i=ue(...n),r=ue(...e).normalize(),s=ue(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=o=>{Xe.arm.copy(r),Xe.at.copy(i).addScaledVector(r,-.018),Xe.up.copy(s).applyAxisAngle(r,o)};Object.assign(Xe,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await A(1.4),F("cloth",{at:n,g:.5});for(let o=1;o<=26;o++)a(E2*.94*ut(o/26)),await A(.03);await A(.35),Xe.show=[!0,!1];for(let o=1;o<=30;o++)Xe.open=o/30,await A(.03);Ge(12),await A(.8)}async function Ql(n){if(n!=="caught"){if(d.opened)return;tc(),_.corrF=.5,At("open",1.2),await A(n==="early"?1.4:.4),_.doorTo=1.5,F("door_open",{at:[0,1,0],g:.9}),Object.assign(Cn,{on:!0,x:.34,y:1.44,z:-.62}),_.T.spill=1.6,Ht(.2,.2),Ge(24),await A(1.7),Pt.it.on=!0,Object.assign(Pt.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await Kn("y_yes",.5);for(let t=0;t<=50;t++)Cn.x=.34-.72*ut(t/50),_.T.spill=1.6-.5*ut(t/50),await A(.03);pe("(The torch goes over you. It does not stop.)","",3,2),await A(2.4),await Rn("s_out",[.2,1.6,-.4],.4),Cn.on=!1,_.T.spill=.2,await A(.7),Et(1,1.1),await A(.5),Pt.it.on=!1,await om("(Boots. Past you, and on.)","(Your bed takes a weight.)"),F("door_open",{at:[0,1,0],g:.7,rate:1.2}),await A(1.2)}let e=await _v("hutphone",!0,d.real==="range"?"slump":"");if(e){lt("zinc",.8,1),lt("rain",.6,1),await Et(0,2.2),await A(.8),ie.receiver=!0,ie.lifted=!1,Ut(2.2,()=>{ie.receiver&&vt("Ring the bunk",8)}),await Ue(()=>ie.lifted,13),ie.receiver=!1,Vt(),hi(ue(.44,1.5,1.38),"grip","m",1.1,ue(0,1,.2)),F("pick",{at:[.42,1.5,1.42],g:1}),N.handset=!1,await A(1.2),Tt("ring"),pe("(It rings.)","",2.2,2),await A(3.1),Tt("open"),await A(.5);let t=async(i,r)=>{let s=await bn(i,r,{via:"phone",g:1.15},.4);await A(s.len+.5)};await t("y_hello","Phone, in your voice"),await Kn("y_itsme",.9),Ht(.3,.3),await t("y_wrong","Phone, in your voice"),Tt("tone"),await A(1.8),Tt(null),d.real==="range"?(It(.4,.45,1,.9),await A(1.4),await Yt("Ravi moved over to make room.",3.6)):await Yt("Nobody came out to look.",3.4),await Et(1,1.6),e()}ec("present")}async function em(){Re.shut.value<.9&&await Et(1,1),await bv(!0),ec("wrong")}async function bv(n){let e=await _v("back",!1,"slump");if(e){if(F("koel",{at:[6,5,-14],g:.5,ref:5}),await Et(0,2.4),await A(1.2),await At("found",3.2),await A(1),ie.receiver=!0,ie.lifted=!1,F("crackle",{at:[.45,.2,1],g:.5}),Ut(4,()=>{ie.receiver&&!ie.lifted&&vt("The receiver is still in his hand",7)}),await Ue(()=>ie.lifted,12),ie.receiver=!1,Vt(),hi(ue(.47,.24,.98),"grip","m",3.2,ue(0,1,.3)),F("cloth",{g:.4}),await A(1),F("crackle",{via:"phone",g:.4}),await A(.8),F("present",{via:"phone",g:1.1}),pe("Present, Sergeant.","Phone, in your voice",2.8),await A(2.6),Tt("tone"),await A(1.1),Tt(null),n){of("slump",!0);let t=yv([.117,.112,1.107],[.62,.42,.62]);At("otherhand",1.6),await Yt("His other hand was shut.",2.6),await t,await Yt("As long as mine.",3.4)}await Et(1,1.8),Xe.on=!1,Xe.k=0,of("slump",!1),e()}}async function tm(){if(!(d.opened||d.ended)){if(d.opened=d.busy=!0,d.ringing=!1,_.held&&Ln(),await Et(1,2),await A(.8),await bv(!1),await Qr("1998","They sent me back to Tekong as a sergeant. My last night in camp.",4.4),_.dawn=0,_.T.lamp=1.5,Object.assign(_.T,{corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T),_.bolt=0,_.minutes=118,ls("p_calendar",1),Ua("bare"),ae.kitbag.visible=!1,Vi(""),Re.hut.value=1,Re.hutman.value=.6,$r([ea()[0]]),d.phase="epilogue",ni("desk"),Ht(.8,1),lt("fan",1,.5),lt("rain",0,.1),lt("rainOut",0,.1),await Et(0,2),await A(1.6),d.ringing=!0,d.watch="lift",Ut(5,()=>{d.watch==="lift"&&vt("Lift the receiver",7)}),await Ue(()=>_.held,16),d.ringing=!1,d.watch="",Vt(),_.held){Tt("open"),await A(1.1);let n=async(e,t)=>{let i=await bn(e,"Phone",{via:"phone",g:1.1},t);await A(i.len+t)};await n("p_lee",1.6),await n("p_said",.9)}else await A(1);await Et(1,1.4),_.held&&Ln(),ls("p_calendar",0),ec("nobody")}}async function nm(){Re.shut.value<.9&&await Et(1,1),await wv(),await Rn("s_lee",xv),await Kn("present",.6),await Rn("s_ravi",xv,.3);let n=(e,t)=>F("r_ravi",{at:e,g:t,wet:.5,ref:1.4});n(Nn,1.5),pe("Present, Sergeant.","Ravi",2.2),await A(1.5),n([-.1,1.5,.5],1.7),pe("Present, Sergeant.","Ravi, behind you",2.4),Ge([16,60,16]),Dt(.3,.3),await A(1.2),E.grab||It(.9,.9,1.6,.9),await A(1.4),d.expect=5,Sa(),ic(5),Ut(3,()=>{d.expect===5&&vt("Tick the box",6)}),await Ue(()=>d.done===5,12),Vt(),d.expect=-1,Gi(),await A(.8),await Yt("Sergeant looked up. He looked at his book. He wrote eight.",4),d.ringing=!0,await A(5.2),await Et(1,1.8),d.ringing=!1,_.ring=0,ec("two")}var xv=[.3,1.65,3.6];async function wv(){vv(),d.phase="last",d.done=d.expect=-1,d.bare=!0,Ua("shape"),d.shape=!1,d.breath=!0,Jl(Nn,1,()=>d.phase==="last"),$r([Ro([1,1,1,1,1,0,1,1],!0),ea()[0]]),nc(),Gi(),ni("book"),F("koel",{at:[2,4,14],g:.5,ref:5}),await A(1),await Et(0,2.4),await A(1)}async function im(){if(d.opened)return;let n=d.real==="range";tc(),["door","open"].includes(E.at)?At("open",.9):await At("open",1.4),_.corrF=.8,_.doorTo=1.5,Object.assign(Cn,{on:!0,x:.16,y:1.46,z:-.66}),_.T.spill=1.7,Ht(.6,.3),await A(1.4);let e=[.2,1.6,-.4];n?(await Rn("s_seven",e,.5),await Rn("x_who",e,.6),await on("truth",.4),await Kn("y_name",.7),await Rn("x_go",e,.3)):(Pt.ravi.on=!0,Object.assign(Pt.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),It(-.24,.62,-.62,1.2),await A(1.2),await Kn("y_ravi",.7),await Rn("s_seven",e,.5),await on("truth",.5)),F("buzz",{at:[0,3,3.7],g:.6}),_.T.tube=.95;for(let i of[.3,1,.2])_.tubeF=i,await A(.09);_.tubeF=1,Cn.on=!1;for(let i=0;i<8;i++)F("boot"+i%3,{at:[-1+Qp()*2,.1,2+Qp()*3],g:.7,delay:.3+i*.17});await A(1.4),await Et(1,1.5),Pt.ravi.on=!1,_.T.tube=0,_.doorTo=_.door=0,await Qr("0600",n?"They carried him in at twenty to four.":"They let him sleep in his own bed.",3.2),await wv(),d.phase="epilogue",ni("bed"),E.pitch+=.04,await A(.6),At("bedside",2.4),await yv([1.6,.8,2.57],[.88,-.4,-.16],!0);let t=await bn("e_long","Ravi",{at:Nn,g:1.7,wet:.35,ref:1.3},.3);await A(t.len+1.1),await Yt("I asked him why he\u2019d let me go first.",3.2),t=await bn("e_why","Ravi",{at:Nn,g:1.7,wet:.35,ref:1.3},.3),await A(t.len+1.6),Ht(.05,.1),d.breath=!1,xe.x=0,await rs([.62,.62],{g:1.1}),It(0,1.3,0,1),await A(1.6),await on("beside",.8),await Et(1,1.4),Xe.on=Xe.bare=!1,Xe.k=0,ec("seven")}var C2={present:["All present",["0252  Sergeant opened the door.","0600  Strength 8. Present 8.","I rang the bunk. I answered."]],wrong:["The wrong Ravi",["0251  He came in and lay down.","0600  Strength 8. Present 8.","0640  Found him at the range."]],nobody:["Nobody went looking",["0600  Door still bolted.","0640  Found him at the range.","I wrote \u201CAll asleep\u201D."]],two:["Two of us",["0251  Opened. It was Ravi.","0600  Called him. Two answered.","We don\u2019t pick up any more."]],seven:["Strength seven",["0252  Strength 7. One missing.","Confined two weeks. Both of us.","We count the beds first."]]},I2={present:()=>d.real==="range"?["On Sunday I went to tell his mum.","I was already there, in her kitchen, telling her."]:["On Sunday his mum laid out three plates.","Through the kitchen window I watched the two of them eat."],wrong:()=>["On Sunday his mum rang to thank me for sending him home.","She said he\u2019d hardly spoken. Only thank you."],nobody:()=>["I had taken the birthday card home to his mum.","She asked when he\u2019d last called. I knew the exact minute."],two:()=>["On Sunday we ate in her kitchen. The phone rang all through lunch.","When she got up, we both grabbed her wrist."],seven:()=>["We missed the birthday. His mum brought the cake to the camp gate.","He lit the candle with his match. I\u2019ve still got mine."]},Sv=()=>{},rm=n=>{Sv=n};async function ec(n){if(d.ended)return;d.ended=d.busy=!0,d.phase="end",$e.resume=null,$e.nights++,$e.found.includes(n)||$e.found.push(n),Ar(),es(!1),Re.shut.value<.9&&await Et(1,1),Ls(),vv(),d.breath=!1,Ua(n==="seven"||n==="two"?"shape":d.bare?"bare":"cover");let[e,t]=ea("OCCURRENCES","29 AUG 96    DUTY RECRUIT: LEE W. M.");$r([e]),nc();let i=He.sheets[1];i.bend(),ql(),ni("book"),d.phase="end",Ut(3.2,()=>es(!0)),n!=="seven"&&F("koel",{at:[2,4,14],g:.4,ref:5,delay:1.5}),await A(.6),Et(0,2.4),await A(1.4);let[r,s]=C2[n];for(let a=0;a<s.length;a++){let o=60;for(let l of s[a].split(new RegExp("(?<=\\S)\\s+(?=\\S)")))t.font="40px blee",Ze(t,l,o,306+a*62,40,"lee","#1b2450"),o+=t.measureText(l+(/^\d{4}$/.test(l)?"  ":" ")).width,i.tex.needsUpdate=!0,F("write",{at:[1.4,.78,.45],g:.35,rate:.9+Qp()*.3}),await A(.2+l.length*.025);await A(.5)}for(let a of I2[n]())await Yt(a,A2(3.8,a.length/14));await A(.5),F("clack",{at:[1.4,.78,.5],g:.5}),Ge(14),t.textAlign="center",Ze(t,r,384,660,r.length>18?48:60,"form","#7a2320"),t.textAlign="left",Ze(t,"NIGHTS ON RECORD",56,800,24,"form","#3b3f45"),Nu.forEach((a,o)=>{let l=84+o*82;t.strokeStyle="rgba(40,50,60,.7)",t.lineWidth=2.5,t.strokeRect(l-24,826,48,48),$e.found.includes(a)&&Qs(t,l,850)}),i.tex.needsUpdate=!0,Ze(t,"P.T.O.",640,985,30,"form","#3b3f45"),i.tex.needsUpdate=!0,await A(1),d.turnable=!0,Ut(7,()=>{d.turnable&&vt("Turn the page",9999)})}async function sm(){F("page",{g:.7}),Vt(),await Et(1,.8),Sv(),Re.shut.value=1,Et(0,1.2)}async function cs(n){d.reveal||d.opened||d.ended||(d.reveal=!0,d.ringing=!1,d.call=d.recall=null,_.creep=0,d.tapping=!1,Vt(),d.siege||(d.siege=d.still=!0,Ls(),d.breath=!1,_.fan=0,lt("fan",0,1)),d.real==="range"&&xe.on&&(Ht(.4,.6),Cr()),n==="dial"?(Tt("ring"),pe("(It rings.)","",2.4,2),await Ue(()=>!_.held,3.2)):(await A(2.2),pe(d.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await A(1.4),d.ringing=!0,Ut(5,()=>{d.ringing&&!_.held&&vt("Lift the receiver",8)}),await Ue(()=>_.held,17),d.ringing=!1,Vt()),_.held&&Tt("open"),d.busy=!0,await as(.6),_.held?(await Pa("g_1",.4,{who:"Guardroom"}),await Kn("y_missing",.5)):(F("pick",{at:[1.72,.9,.25],g:.9}),pe("(The receiver lifts off by itself.)","",2.2,2),await A(1.6)),lt("rain",.2,.6),lt("night",0,.4),await Pa("x_lee",1.1,{who:"Sergeant"}),await Kn("y_yes",1.2),await Pa("x_hell",.1,{who:"Sergeant"}),Ht(.04,.12),Ge([20,50,20]),d.lifted&&Ma(),await A(1),await as(1.7,.45),await Pa("present",.5,{who:"On the line, in your voice"}),_.held&&Ln(),await P2(),d.busy=!1,await on("t_answered",.3),!d.corrected&&E.at!=="book"&&cm(1),L2())}async function P2(){await A(.5),!xt[E.at].out&&At("turn",1.7),await A(1.5),_.T.lamp=.25,Ht(0,.2),F("buzz",{at:[0,3,3.7],g:.8}),os(!0),_.T.tube=_.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])_.tubeF=e,await A(t);_.tubeF=1,Dt(.9,.08),Ge([30,30,90]),E.shake=.25,await A(1.2),E.grab||It(-1.5,1.35,3.3,.8),await A(1.5),E.grab||It(.7,1.45,5.5,.8),await A(1.3);for(let e of[.2,1,.1])_.tubeF=e,await A(.05);_.tubeF=0,_.T.tube=_.L.tube=0,F("ping",{at:[0,3,3.7],g:.5}),os(!1),Dt(.1,.5),await A(1.1),_.T.lamp=1.5,Ht(.6,1),await A(.6)}async function L2(){d.allowBolt=!0,d.atDoor=!0,_.corrF=.7,pe("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;Ut(5,()=>{!d.corrected&&!d.confessing&&vt(E.at==="book"?"Rub out the tick":"The tick, in the strength book",9)});for(let t=0;t<n&&!d.corrected&&!d.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])F("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await Ue(()=>d.corrected||d.opened,.6)}if(!(d.corrected||d.opened)&&(d.arrived=!0,await rc(d.real==="range"?"x_open":"x_here"),!Ds())){await lm(),gf(15),d.waiting=!0,Ut(3,()=>{!Ds()&&!d.confessing&&E.at!=="book"&&vt("Hold it shut, or put it right",7)});for(let t=0;t<7&&!Ds();t++){if(await Ue(()=>Ds()||d.heldOut>8,6.5),Ds())return;if(d.heldOut>8){if(d.waiting=!1,d.real==="range"){D2();return}_.creep=0,F("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),sc(!0);return}if(!d.confessing){if(t%2?await rc("x_open"):await lm(),Ds())return;!_.creep&&!d.pressing&&gf(11)}}Ds()||sc(!0)}}var Ds=()=>d.corrected||d.opened||d.ended,rc=async n=>{for(;!En();)await Ue(En);if(Ds()&&!d.corrected)return;let e=await bn(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await Ue(()=>d.opened,e.len+.3)};async function lm(){for(let n=0;n<4;n++)F("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),_.rattle=1,Ge(E.at==="press"?40:20),await A(.34)}var sc=async()=>{d.opened||d.corrected||d.ended||Ql(d.arrived?"door":"early")};async function D2(){_.creep=0,await rc("s_out");for(let n=0;n<10;n++){for(let e of[0,1])F("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&pe("(The boots go away. Two pairs.)","",3,2),await A(.58)}d.corrected||d.opened||(await A(1.5),tm())}async function Mv(){if(d.confessing)return;d.confessing=!0;let n=he.now;Ue(()=>(d.rubMax=pt(.45+(he.now-n)/9,0,.96),d.rubMax>=.96)),await on("scared",.25),await on("present",.3),d.rubMax=1}Le.rubbed=async()=>{if(d.corrected=!0,_.creep=0,d.waiting=!1,Vt(),Pe.rub=!1,ls("p_orders",0),Ht(0,.05),Dt(0,.2),_.corrF=1,pe("(Everything stops.)","",2.4,2),await A(.3),F("write",{at:[1.44,.78,.52],g:.9}),Pe.tu=502/768,Pe.tv=890/1040,Pe.tup=.001,await A(.45),si.seven=1,wa(),Ge(18),await A(.6),Gi(),await A(1.3),Ht(1,1.4),_.fan=1,lt("fan",1,1),d.still=!1,d.breath=!0,!d.arrived){pe("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)F("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await A(.3)}await rc(d.real==="range"?"x_gone":"x_here"),d.allowBolt=!0,Ut(2.5,()=>{d.letIn||vt("Open the door",9)});let n=0;for(;!await Ue(()=>d.letIn,9)&&n++<2;)await lm(),await rc("x_open");im()};var Cn={on:!1,x:.1,y:1.45,z:-.7,k:0},Hi;function Tv(n){Hi||(Hi=new at(pn(3.4,3.4),Gr("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:Ys})),Hi.frustumCulled=!1,Hi.visible=!1,ht.add(Hi)),Cn.k+=((Cn.on?1:0)-Cn.k)*(1-Math.exp(-n*9)),Hi.visible=Cn.k>.01,Hi.visible&&(Hi.position.set(Cn.x,Cn.y,Cn.z),Hi.quaternion.copy(de.quaternion),Hi.material.uniforms.k.value=Cn.k*(.93+.07*Math.sin(he.now*23)))}var Av=()=>{Cn.on=!1,Cn.k=0,Hi&&(Hi.visible=!1)};var{random:xf,abs:Fo,max:vf,min:ac,sin:Ev}=Math,qi=Symbol("cut"),Mt=()=>d.phase!=="night"||d.opened||d.ended||d.reveal;async function Ft(n){if(await Ue(Mt,n)||Mt())throw qi}async function Wi(n,e=1,t=.3){if(Mt())throw qi;let i=await bn(n,"Door",{at:[xe.x,xe.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await Ue(Mt,i.len+t))throw i.stop(.05),qi}var N2=n=>(...e)=>n(...e).catch(t=>{if(t!==qi)throw t}),Lv=N2(async()=>{if(d.siege||d.reveal)return;d.siege=!0,d.allowBolt=!1;let n=d.real==="range";d.breath=!1,Ls(),_.fan=0,lt("fan",0,1.2),lt("night",.1,.8),lt("rain",.55,1),Dt(.18,3),d.still=!0,await Ft(d.hurry?.8:2.2);let e=Ai()||Ir();if(e){(!Ai()||!n)&&Na("farF"),pe(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)F(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Ft(n?.62:.9);(!Ai()||!n)&&Na("midF"),await Ft(.6),e=Ai()||Ir()}else _.farF=_.midF=0;if(ef(n?"it":"ravi",e?n?-13.6:-7.6:n?d.hurry?-4.4:-7:-4.2),pe(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),No(n?"it":"ravi",2),await Hp(n&&!d.hurry&&!e?3.4:n?-.02:.03,n&&(d.hurry||e)?1.35:0),Mt())throw qi;if(No(n?"it":"ravi",3),Ir()&&(d.atDoor=!0,await Ft(.5),Ir())){n?_f():oc();return}if(n&&xe.x>.5&&(d.hurry||await Ft(1.6),pe("(The boots come back.)","",2.4,2),await Hp(-.02,d.hurry?1.5:.95)),n&&_.bolt>.5&&(await Ft(1.4),_.handle=1,F("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),pe("(The handle. The bolt is open.)","",3,2),await Ft(d.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,_f();return}return U2(),E.at!=="orders"&&ls("p_orders",1),await Ft(d.hurry?.5:1.4),d.allowBolt=!0,d.atDoor=!0,n?O2():B2()});async function U2(){for(let n=0;n<7;n++)_.corrF=.25+xf()*.6,await A(.05+xf()*.09);_.corrF=.82}var F2=n=>{_.held?d.recall=()=>Ut(1.6,()=>{Mt()||d.busy||(d.ringing=!0,d.call=n)}):(d.ringing=!0,d.call=n)};async function Dv(n,e=26){let t=!1;F2(async()=>{await n(),t=!0}),$e.nights||Ut(9,()=>{d.ringing&&!_.held&&vt("Lift the receiver",7)});let i=he.now;if(await Ue(()=>Mt()||t||d.talking||!d.recall&&he.now-i>e,90),Mt())throw qi;if(!t&&!d.talking)return d.ringing=!1,d.call=null,!1;if(await Ue(()=>Mt()||t,90),Mt())throw qi;return!0}function gf(n,e=1){if(d.pressing){tf(.7);return}let t=vf(.3,1-_.bolt);_.creep=t/n,_.creepCap=vf(e,_.bolt),_.creepWarn=1-t*.4,pe("(The bolt is sliding open.)","",3.4,2)}async function O2(){if(await rs([.62,.62]),await Ft(1.8),await on("ours"),await Ft(.6),await Wi("h_lee"),await Ft(2.4),d.hurry){await Wi("h_dont",1.1),await Ft(2.4),cs("ring");return}await Wi("h_come"),await Ft(4),await Dv(k2),await Ft(2.5),await Uv(),await Ft(d.result?4:1.5),await Wi("h_dont",1.05),await Ft(3),gf(12,$e.nights?1:.9),await Ft(d.result?13:10),tf(.9),await Ft(2.5),!d.result&&d.tested&&await Fv(18),cs("ring")}async function k2(){Tt("open"),await A(.6),!(!await dn("p_still",.4)||!await dn("p_follow",.5)||!await Ia("y_door",.4))&&(xe.on&&!Mt()&&(await Wi("h_dont",1.1,.1).catch(()=>0),!await dn("p_notme",.6))||await Nv()&&await dn("p_nine",.4)&&(await as(.7),La()))}async function B2(){if(await rs([.9,1.15],{g:.7,low:!0}),await Ft(2),await on("ours"),await Wi("d_lah",.95),await Ft(4),d.hurry){await Wi("d_cold",.85),await Ft(2.4),cs("ring");return}await rs([.95,1.2],{g:.6,low:!0}),await Ft(2.4),await Wi("d_cold",.85),xe.down=1,F("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,pe("(Something slides down the door.)","",3,2),await Ft(4),await Dv(hm)&&!_.held&&await z2(),await Ft(1.5),await Wi("d_hear",.8),await Ft(2.5),await Uv(),await Ft(5),await rs([1,1.35],{g:.5,low:!0}),await Ft(5),await Wi("d_leave",.75),await Ft(d.result?16:11),!d.result&&d.tested&&await Fv(18),cs("ring")}async function hm(){Tt("open"),await A(.6),!(!await dn("p_lee",.35)||!await dn("p_hut",.5)||!await Ia("y_door",.9))&&await dn("y_door",.9,{who:"Phone, in your voice"})&&(Ht(.25,.1,4),await Nv()&&await dn("h_dont",.3)&&(await as(.8,.8),La()))}async function z2(){await Ft(1.6),F("crackle",{at:Ca,g:.6}),pe("(The phone is on its cradle.)","",2.4,2),await Ft(1.3),await Pa("h_come",.3,{who:"Phone, hung up"}),Dt(.35,.4),Ut(3,()=>Mt()||Dt(.15))}async function Nv(){for(let n=0;n<2;n++){d.taps=[],d.tapping=!0;let e=he.now;if(n||A(1).then(()=>{d.tapping&&!d.taps.length&&vt("Tap the receiver, three times",8)}),await Ue(()=>!_.held||d.taps.length&&he.now-d.taps[d.taps.length-1]>.95||!d.taps.length&&he.now-e>9,14),d.tapping=!1,Vt(),!_.held)return!1;if(!d.taps.length){for(let t=0;t<3;t++)F("tap",{via:"phone",g:1.6,rate:.8}),Ge(12),await A(.42);pe("(You tap it. One, two, three.)","",2.2,2),d.taps.length=3}if(await A(.8),!_.held)return!1;if(d.taps.length===3){for(let t=0;t<2;t++)F("knock2",{via:"phone",g:.9}),t||pe("(Two knocks, on the line.)","",2.4,2),await A(.4);return d.phoneKnows=!0,await A(1.1),_.held}if(F("knock2",{via:"phone",g:.7}),pe("(One knock. Then he waits.)","",2.4,2),await A(1.4),!_.held)return!1}return!0}var Rv=0;Le.knock=async n=>{if(d.shutOut){d.outs=(d.outs||0)+1;return}d.knocks.push(n),d.touchedDoor=!0;let e=++Rv;if(await A(1),e!==Rv)return;let t=d.knocks;if(d.knocks=[],!xe.on||!d.atDoor||Mt()||Fo(xe.x)>.6)return;En()||await Ue(En);let i=d.real==="door";await A(i?.4:.15),t.length===3?(await rs([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),d.doorKnows=!0):await rs([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function Uv(){let n=$e.nights<2;if(!d.doorKnows&&(E.at==="desk"&&It(0,1.25,0,.9),await Ue(()=>Mt()||d.doorKnows,6),Mt()||!d.doorKnows&&(vt(["door","press"].includes(E.at)?"Knock three times":"Knock on the door, three times",9),await Ue(()=>Mt()||d.doorKnows,15),Vt(),Mt()))||(await Ft(.9),d.doorKnows&&await on("t_loud",.8),Mt())||(await on("t_never",.3),d.tested=!0,d.match==="desk"?(_.flicker=.5,E.at==="desk"&&It(1.585,.78,.55,1.2),Ut(n?15:17,()=>{!Mt()&&d.match==="desk"&&vt("The match, on the desk",8)})):d.match==="pocket"&&Ut(4,()=>{!Mt()&&d.match==="pocket"&&vt("Push it under the door",8)}),await Ue(()=>Mt()||d.result,d.match==="under"?8:n?34:26),Mt()))throw qi}async function Fv(n){if(d.match==="pocket"||d.match==="under"){if(await Ue(()=>Mt()||d.result,n),Mt())throw qi;await Ft(8)}}Le.push=async()=>{d.match="under",F("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)Ps(1,.16,-.34,t,.3),await A(.03);if(Vi(""),d.touchedDoor=!0,await A(2.2),!(xe.on&&d.atDoor&&!Mt()&&Fo(xe.x)<.6)){pe("(Nobody takes it.)","",2.4,2),await A(.8);for(let t=0;t<=1;t+=.12)Ps(1,-.2,.2,t),await A(.03);d.match="pocket",await A(.6),Vi("");return}let e=d.real==="door";F("cloth",{at:[xe.x,.2,-.3],via:"out",g:1.2}),await A(1.5),F("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)Ps(e?2:1,-.32,.19,t,.5),await A(.035);Ge(e?[12,80,12]:12),d.match="back",pe(e?"(Two matches.)":"(One match.)","",2.6,2),await A(1.5),d.result=e?"two":"one",!Mt()&&(e?(Wi("d_kept",.9).catch(()=>0),await A(2.4),Mt()||await Yt("I\u2019d only pushed one.",3)):(Dt(.4,.3),await Yt("Mine. It gave me back what I\u2019d given it.",3.8),Mt()||Dt(.18,2)))};Le.press=n=>{d.touchedDoor=!0,n&&(d.ear=he.now,!xe.on&&!d.reveal&&d.phase==="night"&&!(he.now<d.earSaid)&&Ut(.9,()=>{d.pressing&&!xe.on&&En()&&(d.earSaid=he.now+9,pe(Cv[ac(d.ears=(d.ears||0)+1,Cv.length)-1],"",3,2))}),d.siege&&!Mt()&&V2())};var Cv=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function V2(){let n=++d.listened;if(await A(1.5),!d.pressing||Mt()||n!==d.listened||(d.atDoor||(await Ue(()=>!d.pressing||Mt()||d.atDoor),await A(2)),!d.pressing||Mt()||n!==d.listened))return;let e=d.real==="range",t=[xe.x,xe.down?.6:1.42,-.1],i;e?(i=F("sleep1",{at:t,via:"out",g:1.5,rate:.8}),pe("(Slow breathing, right against the wood.)","",3,2)):(i=F("gasp",{at:t,via:"out",g:1.2}),pe("(Short, shaking breaths.)","",3,2)),await Ue(()=>!d.pressing||Mt(),4.2),i.stop(.2),!(!d.pressing||Mt()||!e)&&(await A(1.4),d.pressing&&!Mt()&&En()&&Wi("h_lee",.8).catch(()=>0))}function Ov(){if(!d.opened){if(d.corrected){d.letIn=!0;return}if(d.reveal){d.busy||sc(!0);return}if(!d.siege||!d.atDoor){G2();return}d.real==="range"?_f():oc()}}Le.unbolt=async()=>{if(d.corrected||!d.atDoor||d.reveal){d.corrected&&(d.letIn=!0);return}Ge(30),d.real==="door"&&(_.handle=1,F("drag",{at:[0,.5,-.2],via:"out",g:.9}),pe("(He pulls himself up by the handle.)","",2.6,2)),await A(d.real==="range"?1.3:2.6),_.bolt>.9&&!Mt()&&Ov()};Le.open=()=>{if(d.morning){d.morning=2;return}Ov()};async function G2(){Ir()||d.busy||(_.held&&Ln(),F("latch",{at:[-.3,1,0],g:.8}),F("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,At("open",1),await A(1.7),Ir()&&!xe.on&&pe("(Rain. Nobody.)","",2.4,2))}Le.shut=async()=>{Ir()&&(_.doorTo=0,_.T.spill=0,F("door_open",{at:[0,1,0],g:.6,rate:1.25}),await A(.75),F("latch",{at:[0,1,0],g:1}),Ge(18),!Ai()&&!d.opened&&E.at==="open"&&At("door",.7),await A(2.2),_.bolt>.5&&!Ir()&&!d.opened&&!d.boltTold&&(d.boltTold=!0,pe("(The bolt is still back.)","",2.6,2)))};Le.locked=n=>{if(n==="bolt"){d.talking||pe(d.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}pe(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function tc(){d.opened=!0,es(!1),d.lifted&&Ma(),d.busy=!0,d.ringing=!1,_.creep=0,Vt(),_.held&&Ln(),Ir()||(F("latch",{at:[-.3,1,0],g:1}),F("door_open",{at:[0,1,0],g:1})),Ht(.25,.2)}var H2=()=>{E.at==="low"?At("lockLee",.6).then(()=>It(0,1.4,-.5,1.6)):["door","open"].includes(E.at)?It(0,1.4,-.5,1.6):At("away",1.5)};async function _f(n){d.opened||d.busy||(tc(),d.slid=n,n?(_.corrF=.03,await A(.2),H2()):["door","open"].includes(E.at)||At("open",1.1),await A(.35),xe.inside=!0,_.doorTo=1.5,_.T.spill=n?.06:.7,_.T.lamp=.35,_.corrF=n?.5:.7,Dt(.4,.8),await A(1.5),F("drip",{at:[0,.1,-.6],g:.8}),pe("(Nobody.)","",1.6,2),await A(1.7),await W2(),await A(.9),F("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),pe("Thank you, Lee.","Ravi",2.6),await A(1.7),await X2(),em())}async function W2(){F("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await A(.32),xe.away=xe.inside=!1,xe.back=0,xe.on=!0,xe.kind="it",xe.x=xe.tx=-.02,_.T.spill=.5,Dt(.8,.1),Ge([20,30,60]),q2()}async function q2(){let n=-1.02;xe.z=n;for(let e=0;e<26&&d.phase!=="end";e++)e%6===5&&(_.corrF=.02,F("buzz",{at:[0,2.7,-1.7],g:.5}),await A(.13),xe.z=n=ac(-.4,n+.16),await A(.09)),_.corrF=.5+xf()*.12,await A(.1+xf()*.12)}async function X2(){_.corrF=.2;for(let n=0;n<2;n++)F("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await A(.5);Et(1,.75);for(let n=0,e=xe.z??-.6;n<40;n++)xe.z=e+n*.03,await A(.02);xe.z=void 0,Cr(),_.corrF=1,_.torchF=1,await om("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function om(n,e){pe(n,"",2,2);for(let t=0;t<4;t++)F("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await A(.52);F("bed",{at:Nn,g:1}),pe(e,"",1.9,2),await A(1.7),F("sleep1",{at:Nn,g:.9}),await A(1.5)}async function oc(){if(d.opened||d.busy)return;tc();let n=Ai();!n&&!["door","open"].includes(E.at)&&At("open",1.1),await A(.4),xe.down=0,Pt.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(xe.tx=xe.x,xe.face=1.4,Fo(E.p.x-xe.x)>3&&(At("d44",pt(Fo(E.p.x)*.28,1,3.4)),await Ue(()=>E.t>=1,4)),xe.face=E.p.x>xe.x?1.4:-1.4);let e=n&&Fo(E.p.x-xe.x)<1.3,[t,i]=n?[xe.x,-1.15]:[0,-.72];await A(.7),It(t-.12,.42,e?i+.2:i,1.7),await A(1.5),It(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await A(.8),await on("wasravi",.1),Et(1,1.1),await A(.7),F("blanket",{at:[0,.6,.2],g:.8}),F("drag",{at:[0,.1,.3],g:.8}),on("pulled",.5),await A(1.4),F("door_open",{at:[0,1,0],g:.7,rate:1.2}),Cr(),_.doorTo=0,_.T.spill=0,await A(1.8),F("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await A(1),F("ring",{at:Ca,g:.6}),await on("secondlater",.6),nm()}async function um(){if(d.opened||d.busy)return;d.opened=d.busy=d.siege=!0,es(!1),Vt(),_.creep=0,d.ringing=!1,_.held&&Ln();let n=xe.x;F("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,xe.inside=!0,Ht(.3,.1),Ge([20,30,60]),Dt(.7,.2),E.shake=.5,await A(.5),pe("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=ac(n,E.p.x-.6);i<5;i++)F("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await A(.5);_.doorTo=0,_.T.spill=0,F("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await A(.55),F("latch",{at:[0,1,-.1],g:1.3}),E.shake=.4,Cr(),At("shut",vf(1,ac(3.2,Fo(E.p.x)*.3))),await A(.7),F("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await A(.35),F("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),pe("(The bolt, from the inside.)","",2.8,2),_.bolt=0,Ge(30),Dt(.15,1),await Ue(()=>E.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await A(.09);Ht(1,2),d.knocks=[],d.shutOut=!0;let e=async i=>{let r=d.outs||0;if(await Ue(()=>(d.outs||0)>r,i),(d.outs||0)===r){pe("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)F("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,Ge(14),await A(.42)}await A(1.5)},t=async(i,r,s="Inside")=>{let a=await bn(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await A(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await A(.9);for(let i=0;i<4;i++)F("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await A(.5);F("bed",{at:Nn,via:"out",g:2}),pe("(Somebody gets into your bed.)","",2.6,2),await A(2.2),_.corrF=.05,await A(.1),_.corrF=.4,await A(.12),d.shutOut=!1,await Et(1,.5),_.corrF=1,Ql("caught")}var Iv=0,Pv=!1;function kv(n){if(_.creep&&!d.opened)if(d.bolting)_.bolt<.02&&(_.creep=0);else if(d.pressing)d.held=(d.held||0)+n,d.held>2.4&&(d.held=0,_.creep=0,tf(.9));else{let t=Ev(he.now*5.1)+Ev(he.now*8.3)>-.5?1.45:.1;["book","gap"].includes(E.at)&&(t*=.5),_.bolt=ac(1,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,pe("(The bolt is nearly out.)","",3,2),F("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),Ge(20)),he.now>Iv&&(Iv=he.now+1.6,F("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,F("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,F("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),d.reveal?sc(!0):_f(!0))}d.siege&&d.pressing&&!d.bolting&&!d.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=vf(0,_.bolt-.15*n),_.bolt||(_.creep=0,F("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),Ge(22))),d.waiting&&(d.pressing||d.bolting)&&(d.heldOut=(d.heldOut||0)+n);let e=Ai()&&E.t>.5;e!==Pv&&(Pv=e,lt("rainOut",e?3:1,.5)),e&&xe.on&&d.siege&&!d.opened&&!d.busy&&!d.reveal&&xe.x>E.p.x-(d.real==="range"?1.1:1.6)&&xe.x<E.p.x+1.2&&(d.real==="range"?um():oc()),xe.on&&d.siege&&d.real==="range"&&!d.busy&&!d.reveal&&(xe.x>-10.4&&xe.x<-6&&_.farF>.9&&Na("farF"),xe.x>-5&&xe.x<0&&_.midF>.9&&Na("midF")),d.phase==="night"&&(_.T.amb=["low","lockLee","lockRavi"].includes(E.at)?E.at==="low"?3.4:2.2:1),E.breath+=((d.pressing?.35:d.siege?1.9:1)*($e.sway?1:.15)-E.breath)*.02}var{random:Ei,abs:cc,max:C5,min:Y2,sin:Z2,floor:I5,PI:J2}=Math;av(bn);async function $2(){for(;;)d.ringing&&!_.held?(F("ring",{at:Ca,g:.85,wet:.6}),pe("(The duty phone.)","",2,2),_.ring=1,await Ue(()=>_.held,1.65),_.ring=0,await Ue(()=>_.held,1.2)):(_.ring=0,await A(.15))}async function K2(){for(;;)await A(7),d.phase!=="title"&&d.phase!=="roll"&&(_.minutes++,d.breaths.length>20&&d.breaths.splice(0,10))}async function j2(){for(;;)await A(24+Ei()*38),d.phase==="night"&&!d.still&&hc(Ei()<.5?.5:.9)}function hc(n=1){Re.flash.value=n,Ut(.11,()=>{Re.flash.value=n*.8}),F("thunder"+(Ei()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var Bv={},ls=(n,e)=>{Bv[n]||=[an[n].material.uniforms.tCol.value,Sr(n==="p_photo"?Mu(!0):Vn[n](!0))],an[n].material.uniforms.tCol.value=Bv[n][e]};function Q2(){cv(),bx(),cx(),Tx(),ql(),Cr(),hv(),os(!1),Av(),Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),fv(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(xe,{z:void 0,back:0,quiet:!1,inside:!1}),Pt.ravi.warm=0,Ua("cover"),Re.sat.value=1,Re.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])ls(n,0);d.breaths=[],Dt(0),Ht(1,.5)}function Ua(n){ae.ravicover.visible=n==="cover",ae.ravioff.visible=n==="bare",ae.kitbag.visible=n!=="shape",ae.ravishape.visible=n==="shape",ts(ae.ravicover,0),ts(ae.ravishape,0)}function uc(){Q2();let n=$e.resume;xp(n?.real||($e.nights===0?"range":$e.nights===1?"door":Ei()<.5?"range":"door")),d.breaths=[],d.phase="title",es(!1),$r([qv(),ea()[0]]),ni("cover"),Pe.on=Pe.lay=!1,vt("Open the strength book",9999),(async()=>{for(;d.phase==="title";)await A(4+Ei()*5),d.phase==="title"&&(_.flicker=.12+Ei()*.3)})()}rm(uc);var qv=()=>Ro($e.nights?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),nc=()=>{let n=He.sheets[0];n.f=n.to=1,n.bend(),He.top=1},Xv=async()=>{},Yv=n=>{Xv=n};Le.title=async()=>{if(!(d.phase!=="title"||d.opening)){if(d.opening=!0,Vt(),Xv(),Ue(()=>Pn.missing,40).then(n=>n&&vt("Some sounds could not load. Captions are on.",6)),F("cover",{at:[1.4,.78,.5],g:.9}),Ge(14),Kr(1),es(!0),$2(),K2(),j2(),$e.resume){await A(1),await Et(1,.8),await Qr("0158","I will tell it again from here.",3),Zv();return}$e.met||(d.eve=!0,await A(1.1),await Et(1,.9),await pf(),d.phase="roll",$r([qv(),ea()[0]]),nc(),ni("cover"),Et(0,1.6)),eT()}};Mp.again=()=>{$e.resume=null,Ar(),uc()};var zv=["Each time I tell it, he is somewhere else.","I was awake. I heard everything.","Some nights I open the door.","Some nights I pick up the phone.","Eight beds. I still count."],ic=n=>{let e=ns(n);Pe.tu=(e.x+4)/768,Pe.tv=(e.y+2)/1040,Pe.tup=.016};async function lc(n,e){d.expect=n,ic(n);let t=0;for(;!si.ticks[n]&&t<e&&!await Ue(()=>d.done===n,1.7);)t+=1.7,Pe.up=.001,F("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});d.expect=-1,d.done!==n&&(n===5&&pe("(Your hand does it anyway.)","",2.8,2),Wl(n)),await Ue(()=>si.ticks[n]),d.done=-1}Le.tick=n=>{d.expect>=0&&cc(n-d.expect)<=1?(d.done=d.expect,d.expect=-1,Wl(d.done),Ge(10)):Pe.on&&(Pe.up=.001,F("tap",{at:[1.46,.78,.45],g:.25,rate:1.5}))};async function eT(){d.phase="roll",d.expect=d.done=-1,At("book",1.7),F("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await A(.18),_.tubeF=1.1,await A(.09),_.tubeF=.2,await A(.16),_.tubeF=1;let n=!$e.nights;if(n||d.eve){for(let r=0;r<3;r++)F("drip",{at:[1.3,.1,.9],g:.7,delay:.4+r*.8});await A(.9),await Rn("s_wet",void 0,.35),await Kn("y_toilet",.5),await Rn("s_mud",void 0,.9)}await A(n?.4:1),ic(2),Pe.u=.95,Pe.v=.7,Sa(),await A(.25);let e=r=>bn(r,"",{at:is.find(s=>s.n===r.slice(2)).at.map((s,a)=>a===1?1.5:a===0?s*.5:s),g:2,wet:.7},.05);n&&(Rn("s_hafiz"),await A(.75),await e("r_hafiz"),await A(.25),Wl(2),await A(1),Rn("s_lee"),await A(.65),Kn("present",.05),Ut(1.6,()=>{si.ticks[3]||vt("Tick the box",5)}),await A(.5),await lc(3,14),Vt(),await A(.35),Rn("s_lim"),await A(.6),await e("r_lim"),await lc(4,9)),await A(.4);let t=Rn("s_ravi"),i=()=>d.done===5;if(await A(.6),ic(5),d.done=-1,d.expect=5,await t,lt("fan",.3,.6),!await Ue(i,2.6))for(let r=0;r<3&&!i();r++)F("boot"+r,{at:[.35,.1,4-r*.7],g:.8}),await Ue(i,.62);i()||await Rn("s_ravi2",[.4,1.65,2.2]),i()||await lc(5,7),d.expect=-1,await Ue(()=>si.ticks[5]),d.done=-1,await A(.55),await Kn("present",.5),lt("fan",1),hc(.25),await A(.8),n&&(Rn("s_tan"),await A(.55),await e("r_tan"),await lc(6,9),await A(.25),Rn("s_wee"),await A(.55),await e("r_wee"),await lc(7,9)),await A(.4),Gi(),await Rn("s_out"),F("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let r=n?0:2;r<4;r++)F("boot"+r%3,{at:[.2,.1,1.5-r*.8],g:.7-r*.12}),await A(.55);F("door_open",{at:[0,1,0],g:.5,rate:1.15}),await A(.5),await Et(1,n?1.6:.9),F("latch",{at:[0,1,0],g:.6}),Ht(.25,.8),await A(.6),(n||d.eve)&&await tT(),await Qr("BUNK 44",$e.nights?zv[Y2($e.nights,zv.length)-1]:"0158  \xB7  Pulau Tekong",n?3.4:2.6),Zv()}async function tT(){_.minutes=1365,ni("desk"),Ht(.85,1),await Et(0,1.5),await on("promised",.4),d.watch="lift",Ut(3,()=>{d.watch==="lift"&&vt("Lift the receiver",7)}),await Ue(()=>_.held,13),Vt(),_.held||_a(),d.watch="dial",d.dialled=null,At("dial",.9),await A(1.1),Ut(3.2,()=>{d.watch==="dial"&&d.dialled==null&&vt("Nine for the guardroom",7)}),await Ue(()=>d.dialled===9,17),Vt(),d.watch="",Tt("ring"),pe("(It rings.)","",2,2),await A(2.6),Tt("open"),await A(.4),await dn("g_1",.9),await Yt("If I told him now, he\u2019d know I had lied.",3.4),d.watch="drop",await dn("g_1",.3,{rate:.97}),Ut(1.4,()=>{_.held&&vt("Put it down",7)}),await Ue(()=>!_.held,9),Vt(),d.watch="",_.held&&(pe("(Your hand does it anyway.)","",2.4,2),Ln()),At("desk",1),Ht(.12,.8),await A(3),await bn("h_thank","Ravi\u2019s empty bed",{at:Nn,g:1.5,wet:.5,ref:1.6},.2),E.grab||It(...Nn,1.5),Ge([14,60,14]),await A(1.7),F("ping",{at:[1.16,1.07,.29],g:.5}),_.T.lamp=0,_.flicker=.25,Dt(.6,.15),await A(1.5),await Et(1,.5),Dt(0,1.5),_.T.lamp=1.5,Ht(.25,.6),d.eve&&($e.met=!0,Ar()),await A(.7)}async function Zv(){d.phase="night",$e.resume={real:d.real},Ar(),_.minutes=118,_.tubeF=1,Re.sat.value=.9,Re.hut.value=d.real==="range"?1:0,Re.hutman.value=d.real==="range"?.6:0,_.T.lamp=1.5,$r([Ro([1,1,1,1,1,1,1,1]),Xg(),Zg(),Yg()]),nc();for(let e of He.sheets)e.bend();Gi(),ni("desk"),E.oy=-.06,d.match="desk",Vi("desk"),Ht(1,1.6),is.forEach((e,t)=>{t!==1&&t!==4&&Jl(e.at,t%3,()=>d.breath)}),Jl(Nn,1,()=>d.breath&&d.bedBreath),d.breath=d.bedBreath=!0;let n=!$e.nights;await A(n?.4:.3),await Et(0,n?2:1.2),oT()}var Jv=async n=>{d.talking=!0,await n(),d.talking=d.out=!1;let e=d.wish;d.wish=null,e!=null&&_.held&&Le.digit(e)};Le.lift=()=>{if(Vt(),d.ringing){d.ringing=!1;let n=d.call;d.call=null,n&&Jv(n)}else d.reveal||Tt("tone")};Le.hang=()=>{if(d.recall){let n=d.recall;d.recall=null,n()}};async function $v(n=!1){d.rang=!0,Tt("open"),await A(.6),(n||await Ia("y_hello",.4))&&await dn("p_lee",.35)&&await Ia("y_where",.3)&&await dn("p_hut",.5)&&await dn("p_said",.8)&&await Ia("y_count",.8)&&await dn("p_who",1)&&await dn("p_crawl",.3),_.held&&(await as(.9,.5),La(),await Ue(()=>!_.held,3.5),_.held&&Ln()),await A(.8);let e=is.find(i=>i.n==="hafiz");F("blanket",{at:e.at,g:.5}),E.at==="desk"&&It(...e.at,.8);let t=await bn("m_who","Hafiz",{at:e.at,g:1.6,wet:.5,ref:1.6},.2);await A(t.len+.8),await Kn("y_wrong",.8),F("blanket",{at:e.at,g:.3}),nT(),d.answered=!0}async function nT(){if(!(_.torch||_.torchSelf)){_.torchSelf=!0,F("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Ei()<.5?.15:1,await A(.05+Ei()*.12);for(_.torchF=.85;!_.torch&&(await A(4+Ei()*5),!_.torch);)_.torchF=.1,await A(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var iT={boots:async()=>{await A(.6),!d.remembered&&(d.remembered=!0,d.eve||(await on("smoke"),await on("couldnt",.5),await on("promised",.4)),await on("nobody",.5))},p_birthday:()=>{if(!d.siege)return Yt("He\u2019d borrowed my blue pen for that last line.",3.6)}};Le.find=async n=>{let e=!d.found.has(n);if(d.found.add(n),d.foundAt=he.now,d.changed?.has(n)){d.changed.delete(n),await A(.7),d.lifted===n&&(Dt(.3,.4),await Yt(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Dt(0,2));return}e&&iT[n]?.()};Le.pull=n=>{if(n==="rub"){rT();return}Vt(),d.bare=!0,d.shape=!1,d.bareAt=he.now,Ua("bare"),F("blanket",{at:[1.7,.7,2.5],g:.9}),d.found.add("bed"),d.bedBreath=!1,Ls(),n==="cover"&&(d.breath=!1,Ht(.35,.1,3),pe("(The breathing stops.)","",3,2),Dt(.35,.4),Ut(5,()=>{d.breath=!d.still,Dt(.1)})),n==="shape"&&(F("h_thank",{at:Nn,g:1.1,lp:1700}),pe("Thank you, Lee.","Under the blanket",2.6),Ht(.2,.08,3),E.shake=.5,Ge([20,30,60]),Dt(.8,.1),Ut(2.5,()=>Dt(.1)))};function rT(){if(d.reveal){Mv();return}d.smeared||(d.smeared=!0,d.rubMax=.3,Ut(1.4,()=>{!d.corrected&&!d.reveal&&pe("(It smears. It won\u2019t come out.)","",3,2)}),d.hurry=!0)}var sT=["m_bed","m_back"];async function Kv(n){let e=sT.find(t=>!d["said_"+t]);return!e||d.siege?!1:(d["said_"+e]=!0,F("blanket",{at:n.at,g:.3}),await A(.4),await bn(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Le.murmur=async n=>{(n.t||0)>he.now||(n.t=he.now+7,!(En()&&await Kv(n))&&(F("blanket",{at:n.at,g:.3}),await A(.5),F("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),pe("Present, Sergeant\u2026","Asleep",2.2)))};Le.switch=async()=>{_.T.tube=.35,_.tubeF=1,F("buzz",{at:[0,3,3.7],g:.5}),await A(.12),_.tubeF=.1,await A(.2),_.tubeF=1.2,await A(.1),_.tubeF=0,_.T.tube=0,F("ping",{at:[0,3,3.7],g:.3})};Le.page=n=>{if(n==="end"){d.turnable&&(d.turnable=!1,sm());return}let e=["","roll","tonight","faizal","yeo"][n];e&&(d.read.add(e),e!=="roll"&&(d.found.add(e),d.foundAt=he.now))};Le.any=()=>{d.lastTouch=he.now};Le.other=n=>{d.found.add("d"+n),dv(n)};Le.dust=n=>{pe({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),d.found.add("count"+n)};Le.lever=()=>pe("(Rusted open.)","",2,2);Le.tug=()=>vt("Pull it off",4);Le.dab=()=>{d.confessing||vt("Rub it out",4)};Le.look=n=>{xt[n].out&&d.found.add(n==="d44"?"hall":n),n==="gap"&&d.siege&&(d.looks++,xe.on&&d.real==="range"&&(xe.away=d.looks===2,xe.back=d.looks===1?0:d.looks===2?.25:-.42),xe.on&&d.looks===3&&F("heart",{via:"head",g:.5}))};Le.take=async()=>{d.match="pocket",Vi(""),F("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),d.found.add("match"),d.siege?E.at!=="gap"&&(await A(.6),vt("Push it under the door",7)):(await A(.3),En()&&Yt("The match. I\u2019d kept it.",2.8))};var yf=ue(),bf=(n,e,t,i=1.2)=>(yf.set(n,e,t).project(de),yf.z<1&&cc(yf.x)<i&&cc(yf.y)<i),Vv={bed:{when:()=>d.bare&&!d.shape&&E.at!=="bed"&&he.now-d.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>bf(...n)),do(){Ua("shape"),d.shape=!0,d.bare=!1,d.bedBreath=!0,F("bed2",{at:Nn,g:1}),pe("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>d.found.has("p_birthday")&&Gv("p_birthday"),do(){Hv("p_birthday")}},photo:{when:()=>d.found.has("p_photo")&&Gv("p_photo"),do(){Hv("p_photo")}},floor:{when:()=>he.now-d.t0>26&&!Ai()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!bf(...n)),do(){uv(),d.wet=!0;for(let n=0;n<3;n++)F("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});pe("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>he.now-d.t0>38&&En()&&!d.ringing&&!_.held&&!d.lifted&&!Ai()&&E.t>=1,do(){let n=Ei()<.5?"goh":"lim";Kv(is.find(e=>e.n===n))}}},Gv=n=>d.lifted!==n&&!["lockRavi","lockLee","low"].includes(E.at)&&he.now-(d.foundAt||0)>5&&!bf(-.9,1.2,.5,1.1);function Hv(n){ls(n,1),(d.changed||=new Set).add(n),cc(_.lockRaviTo)<1&&(_.lockRaviTo=2.6),F("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),pe("(Ravi\u2019s locker door swings.)","",2.6,2)}async function aT(){let n=["card","photo","floor","mate"].sort(()=>Ei()-.5);$e.nights?n.length=3:n=["floor","mate",Ei()<.5?"card":"photo"],n=["bed",...n];let e=0;for(;!d.siege&&!d.reveal&&d.phase==="night";){if(await A(.35),d.wet&&!d.wetSeen&&!Ai()&&bf(.3,0,1.4,.8)&&En()&&(d.wetSeen=!0,Dt(.3,.4),Yt("Wet boots. Coming in. None going out.",3.4).then(()=>Dt(0,2)),d.found.add("wet")),he.now-e<11||d.talking||d.ringing)continue;let t=n.find(i=>Vv[i].when());t&&(e=he.now,n.splice(n.indexOf(t),1),Vv[t].do())}}async function oT(){d.t0=d.lastTouch=he.now,d.allowBolt=!0;let n=!$e.nights,e=()=>he.now-d.t0,t=()=>_.held||d.busy||d.talking;lT(),aT(),d.real==="range"&&Ut(20+Ei()*10,cT),Ut(n?1.4:.8,()=>{pe("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),E.at==="desk"&&!E.grab&&It(...Nn,.8)}),n&&Ut(6.5,()=>{E.at==="desk"&&he.now-d.lastTouch>4&&vt("Drag to look around. Touch what you want to reach.",9)}),await Ue(()=>d.rang||d.smeared||e()>(n?48:28)&&d.found.size>=(n?4:3)||e()>(n?82:52)),await Ue(()=>d.rang||!d.lifted&&En()&&!Ai(),14),d.rang||(d.ringing=!0,d.call=$v,n&&Ut(8,()=>{!_.held&&d.ringing&&vt("Lift the receiver",8)}),await Ue(()=>d.rang,60),d.rang||(d.ringing=!1,d.call=null,d.rang=d.answered=!0)),await Ue(()=>d.answered,90);let i=async s=>{let a=he.now,o=()=>d.siege||d.smeared||d.ear>a+4&&he.now-d.ear>1.6&&d.pressing;await Ue(o,n?s:s*.7),await Ue(()=>o()||he.now-(d.foundAt||0)>8&&!d.lifted,14)},r=()=>d.siege||d.smeared;await i(9),r()||(await Wv(42,["twoam","first"]),!r()&&!t()&&await Yt("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await Wv(43,["second"]),await A(1.5),!r()&&!t()&&(await Yt("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await Yt("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),await Ue(()=>!d.peek&&!d.talking,30),Lv()}async function lT(){let n=he.now,e=0,t=new Set,i=(r,s,a)=>{he.now-d.lastTouch>3&&!d.lifted&&E.at==="desk"&&It(r,s,a,.7)};for(;!d.siege&&!d.reveal&&d.phase==="night";)if(await A(1.5),d.found.size!==e&&(e=d.found.size,n=d.foundAt=he.now),!(he.now-n<11||!En()||_.held||d.ringing)){if(n=he.now,!d.found.has("bed")&&!t.has("bed"))t.add("bed"),F("bed2",{at:Nn,g:.9}),pe("(Ravi\u2019s bed creaks.)","",2.6,2),i(...Nn);else if(!d.found.has("lockRavi")&&!t.has("r"))t.add("r"),F("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),pe("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!d.found.has("faizal")&&!t.has("p"))t.add("p"),E.at!=="book"&&cm();else if(!d.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),pe("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)F("drip",{at:[-1.5,.3,.4],g:1.1}),await A(.9)}else if(!d.found.has("hall")&&!t.has("o")){t.add("o"),pe("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)F("drip",{at:[-.4,.1,-1],via:"out",g:2}),await A(.8)}}}async function Wv(n,e){let t=Da[n],i=n===42?"farF":"midF",r=()=>E.at==="d42"||n===43&&E.at==="d43",s=d.real==="range";if(r()){F("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,pe(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)F(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await Ue(()=>!r(),s?.62:.95);if(r()&&s){xe.on=!0,xe.x=xe.tx=E.p.x-1,um();return}if(r()){d.siege=!0,_[i]=.85,ef("ravi",E.p.x-1),xe.tx=xe.x,oc();return}}await Na(i),F("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),pe("(Far down the corridor, a door handle.)","",2.6,2),await A(1.4),F("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await A(.5),F("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await A(1.1),No(s?"it":"ravi",n-41);for(let a of e)await on(a);_[i]=.3,await A(.12),_[i]=.02,await A(.2),_[i]=.5}async function cT(){d.phase!=="night"||xe.on||d.siege||(Pt.it.on=!0,Object.assign(Pt.it,{x:-.95,z:8.6,y:-.12,yaw:J2,lit:0}),hc(1),await A(.42),xe.on||(Pt.it.on=!1),Pt.it.y=0,delete Pt.it.lit)}function cm(n=3){if(E.at!=="book"){for(_.flicker=.7,F("page",{at:[1.4,.8,.45],g:.9}),pe("(A page turns on the desk.)","",2.6,2);He.top<n&&Kr(1););for(;He.top>n&&Kr(-1););E.at==="desk"&&It(1.4,.78,.45)}}Le.tapped=n=>{d.taps?.push(n)};Le.digit=async n=>{if(_.held){if(d.watch==="dial"){d.dialled=n,n!==9&&(Tt("busy"),pe("(Engaged.)","",2,2));return}if(!d.reveal){if(d.talking){d.wish=n;return}Tt(null),d.out=!0,Jv(async()=>{if(await A(.35),!!_.held){if(n===9)return uT();if(n===5)return hT();if(n===2||n===4){Tt("ring"),pe("(It rings. Nobody picks up.)","",3,2);return}Tt("busy"),pe("(Engaged.)","",2,2)}})}}};var jv=()=>!_.held||d.wish!=null;async function hT(){Tt("ring"),pe("(It rings.)","",2.4,2);let n=!d.rang||d.real==="range"||d.siege;if(!await Ue(jv,n?4.6:11)){if(!n){F("crackle",{via:"phone",g:.5}),Tt("tone"),pe("(Nobody picks up.)","",3,2);return}if(!d.rang)return d.ringing=!1,d.call=null,$v(!0);if(d.real!=="range")return hm();Tt("open"),await A(.8),d.found.add("hut"),await dn("p_lee",.6)&&await dn(d.siege?"p_notme":"p_nine",.6)&&(await as(.7,.5),La())}}async function uT(){if(d.siege)return cs("dial");Tt("ring"),pe("(It rings.)","",2.4,2),!await Ue(jv,3.4)&&(Tt("open"),await A(.4),await dn("g_1",.5)&&(d.told&&!await dn("g_again",.4)||(await Kn("y_missing",.5),_.held&&(d.told=!0,await dn("g_book",.4),La()))))}var Qv=n=>{kv(n),fT()};function fT(){let n=ae.ravishape.visible?ae.ravishape:ae.ravicover;d.phase!=="night"||!n.visible||cc(n.scale.x-1)>.001||(n.scale.y=1+(d.bedBreath&&!d.still?.055*(.5+.5*Z2(he.now*1.55)):0))}var e1=n=>document.querySelector(n);function fc(n){lx(n),Qv(n),$x(n),Vp(n),_.expo=$e.bright,Ng(n),dp(n),rv(n),gv(he.now),Nx(n),Tv(n),zg(n),Mx(n),yx(n)}var wf=0;function t1(n){if(requestAnimationFrame(t1),window.HOLD){wf=n;return}let e=(n-wf)/1e3;ot.half&&e<.0265||(wf=n,!ga.on&&(fc(Math.min(.05,e)),Bn.render(ht,de),Rg(e)))}function dT(){Hr.addEventListener("pointerdown",n=>{n.preventDefault();try{Hr.setPointerCapture(n.pointerId)}catch{}Ou(),kp(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Hr.addEventListener("pointermove",n=>Bp(n.pointerId,n.clientX,n.clientY)),Hr.addEventListener("pointerup",n=>zp(n.pointerId)),Hr.addEventListener("pointercancel",n=>Qu(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Pn.ctx&&Ou(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Cg());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Hr.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function pT(){let n=e1("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Bn.getContext())throw Error("webgl");gx(),await Promise.all([Ag(i=>t(i*.95)),Bg(),Wg(),Hg()]),fp(),Dx(),addEventListener("resize",()=>{po(),ga.on&&Bn.render(ht,de)}),po(),Yv(async()=>{await Ou(),Bu($e.sound)}),uc(),fc(1/60),Bn.compile(ht,de);for(let i in ae)ae[i].userData.v=ae[i].visible,ae[i].visible=!0;Bn.render(ht,de);for(let i in ae)ae[i].visible=ae[i].userData.v;fc(1/60),Bn.render(ht,de),t(1),dT(),Hr.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),e1("#load").classList.add("gone"),requestAnimationFrame(i=>{wf=i,t1(i)}),Po(),pv()}catch(i){console.error(i),hu("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:N,E:ie,wake:os,awake:mv,fist:Xe,match:{lay:Vi,slide:Ps,carry:Fx},hut:{show:Ea,pose:ar,chest:Ra,evening:pf},endings:am,reveal:cs,glare:Cn,reach:mn,drop:Bi,G:d,W:_,U:Re,V:xe,rig:E,reset:ni,ST:xt,world:gp,obj:ae,hand:yt,cam:de,perf:ot,clock:he,touch:Gp,saved:$e,save:Ar,play:F,A:Pn,fig:Pt,lightning:hc,frame:fc,title:uc,gl:Bn,scene:ht,async run(n,e=1/30){for(let t=0;t<n;t+=e)fc(e),await 0,await 0,await 0,await 0},draw:()=>Bn.render(ht,de)});pT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
