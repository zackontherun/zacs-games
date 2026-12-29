(()=>{var Fx=Object.defineProperty;var zf=(n,e)=>{for(var t in e)Fx(n,t,{get:e[t],enumerable:!0})};var w0=0,vd=1,S0=2;var ul=1,M0=2,fo=3,ws=0,si=1,ai=2,Qs=0,po=1,ea=2,xd=3,_d=4,T0=5;var ta=100,A0=101,E0=102,R0=103,C0=104,I0=200,P0=201,L0=202,D0=203,yd=204,bd=205,N0=206,U0=207,k0=208,F0=209,O0=210,B0=211,z0=212,V0=213,G0=214,Qc=0,eh=1,th=2,no=3,nh=4,ih=5,rh=6,sh=7,wd=0,H0=1,W0=2,Tr=0,Sd=1,Md=2,Td=3,Ad=4,Ed=5,Rd=6,Cd=7;var Id=300,Yr=301,Ss=302,fl=303,dl=304,io=1e3,_r=1001,ah=1002,ln=1003,Rh=1004;var Pd=1005;var Vn=1006,q0=1007;var Ar=1008;var Ii=1009,Ld=1010,Dd=1011,mo=1012,Ch=1013,ar=1014,Wi=1015,or=1016,Ih=1017,Ph=1018,na=1020,Nd=35902,Ud=35899,kd=1021,Fd=1022,Pi=1023,br=1026,Er=1027,Od=1028,Lh=1029,Ms=1030,Dh=1031;var Nh=1033,pl=33776,ml=33777,gl=33778,vl=33779,Uh=35840,kh=35841,Fh=35842,Oh=35843,Bh=36196,zh=37492,Vh=37496,Gh=37488,Hh=37489,xl=37490,Wh=37491,qh=37808,Xh=37809,Yh=37810,Zh=37811,Jh=37812,$h=37813,Kh=37814,jh=37815,Qh=37816,eu=37817,tu=37818,nu=37819,iu=37820,ru=37821,su=36492,au=36494,ou=36495,lu=36283,cu=36284,_l=36285,hu=36286;var Zo=2300,oh=2301,Kc=2302,hd=2303,ud=2400,fd=2401,dd=2402;var X0=3200;var Bd=0,Y0=1,qi="",Ei="srgb",Js="srgb-linear",Jo="linear",Vt="srgb";var jc=7680;var Z0=519,J0=512,$0=513,K0=514,zd=515,j0=516,Q0=517,Vd=518,Gd=519,eg=35044;var Ts="300 es",Gi=2e3,$o=2001;function Ox(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Bx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bx.Float16Array=Float16Array);function zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ko(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function tg(){let n=Ko("canvas");return n.style.display="block",n}var $m={},ro=null;function Hd(...n){let e="THREE."+n.shift();ro?ro("log",e,...n):console.log(e,...n)}function ng(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=ng(n);let e="THREE."+n.shift();if(ro)ro("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=ng(n);let e="THREE."+n.shift();if(ro)ro("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yr(...n){let e=n.join(" ");e in $m||($m[e]=!0,tt(...n))}function ig(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var rg={[Qc]:Qc,[th]:rh,[nh]:nh,[no]:ih,[eh]:eh,[rh]:th,[sh]:sh,[ih]:no},wr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vf=Math.PI/180,lh=180/Math.PI;function yl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function Vx(n,e){return(n%e+e)%e}function Gf(n,e,t){return(1-t)*n+t*e}function uu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Wd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Wd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Jd=class Jd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jd.prototype.isVector2=!0;var Mt=Jd,jt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],h=i[r+1],f=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],S=s[a+3];if(d!==S||c!==u||h!==p||f!==g){let v=c*u+h*p+f*g+d*S;v<0&&(u=-u,p=-p,g=-g,S=-S,v=-v);let m=1-o;if(v<.9995){let M=Math.acos(v),I=Math.sin(M);m=Math.sin(m*M)/I,o=Math.sin(o*M)/I,c=c*m+u*o,h=h*m+p*o,f=f*m+g*o,d=d*m+S*o}else{c=c*m+u*o,h=h*m+p*o,f=f*m+g*o,d=d*m+S*o;let M=1/Math.sqrt(c*c+h*h+f*f+d*d);c*=M,h*=M,f*=M,d*=M}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],h=i[r+2],f=i[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*d+c*p-h*u,e[t+1]=c*g+f*u+h*d-o*p,e[t+2]=h*g+f*p+o*u-c*d,e[t+3]=f*g-o*d-c*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),f=o(r/2),d=o(s/2),u=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"YZX":this._x=u*f*d+h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d-u*p*g;break;case"XZY":this._x=u*f*d-h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d+u*p*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+r*h-s*c,this._y=r*f+a*c+s*o-i*h,this._z=s*f+a*h+i*c-r*o,this._w=a*f-i*o-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$d=class $d{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Km.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Km.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*r-o*i),f=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*h+a*d-o*f,this.y=i+c*f+o*h-s*d,this.z=r+c*d+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hf.copy(this).projectOnVector(e),this.sub(Hf)}reflect(e){return this.sub(Hf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};$d.prototype.isVector3=!0;var V=$d,Hf=new V,Km=new jt,Kd=class Kd{constructor(e,t,i,r,s,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h)}set(e,t,i,r,s,a,o,c,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],S=r[0],v=r[3],m=r[6],M=r[1],I=r[4],R=r[7],P=r[2],T=r[5],x=r[8];return s[0]=a*S+o*M+c*P,s[3]=a*v+o*I+c*T,s[6]=a*m+o*R+c*x,s[1]=h*S+f*M+d*P,s[4]=h*v+f*I+d*T,s[7]=h*m+f*R+d*x,s[2]=u*S+p*M+g*P,s[5]=u*v+p*I+g*T,s[8]=u*m+p*R+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*s*f+i*o*c+r*s*h-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],d=f*a-o*h,u=o*c-f*s,p=h*s-a*c,g=t*d+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=d*S,e[1]=(r*h-f*i)*S,e[2]=(o*i-r*a)*S,e[3]=u*S,e[4]=(f*t-r*c)*S,e[5]=(r*s-o*t)*S,e[6]=p*S,e[7]=(i*c-h*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-r*h,r*c,-r*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wf.makeScale(e,t)),this}rotate(e){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wf.makeRotation(-e)),this}translate(e,t){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Kd.prototype.isMatrix3=!0;var nt=Kd,Wf=new nt,jm=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qm=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wx(){let n={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Vt&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(r.r=to(r.r),r.g=to(r.g),r.b=to(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qi?Jo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Js]:{primaries:e,whitePoint:i,transfer:Jo,toXYZ:jm,fromXYZ:Qm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ei},outputColorSpaceConfig:{drawingBufferColorSpace:Ei}},[Ei]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:jm,fromXYZ:Qm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ei}}}),n}var St=Wx();function Wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function to(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ga,ch=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ga===void 0&&(Ga=Ko("canvas")),Ga.width=e.width,Ga.height=e.height;let r=Ga.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ga}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ko("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Wr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wr(t[i]/255)*255):t[i]=Wr(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qx=0,so=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qx++}),this.uuid=yl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(qf(r[a].image)):s.push(qf(r[a]))}else s=qf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function qf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ch.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var Xx=0,Xf=new V,Gn=class n extends wr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=_r,r=_r,s=Vn,a=Ar,o=Pi,c=Ii,h=n.DEFAULT_ANISOTROPY,f=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=yl(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xf).x}get height(){return this.source.getSize(Xf).y}get depth(){return this.source.getSize(Xf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Id)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case io:e.x=e.x-Math.floor(e.x);break;case _r:e.x=e.x<0?0:1;break;case ah:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case io:e.y=e.y-Math.floor(e.y);break;case _r:e.y=e.y<0?0:1;break;case ah:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Id;Gn.DEFAULT_ANISOTROPY=1;var jd=class jd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],f=c[4],d=c[8],u=c[1],p=c[5],g=c[9],S=c[2],v=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+v)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,R=(p+1)/2,P=(m+1)/2,T=(f+u)/4,x=(d+S)/4,A=(g+v)/4;return I>R&&I>P?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=T/i,s=x/i):R>P?R<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(R),i=T/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=x/s,r=A/s),this.set(i,r,s,t),this}let M=Math.sqrt((v-g)*(v-g)+(d-S)*(d-S)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(v-g)/M,this.y=(d-S)/M,this.z=(u-f)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};jd.prototype.isVector4=!0;var Qt=jd,hh=class extends wr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new so(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends hh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},jo=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uh=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Eh=class Eh{constructor(e,t,i,r,s,a,o,c,h,f,d,u,p,g,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h,f,d,u,p,g,S,v)}set(e,t,i,r,s,a,o,c,h,f,d,u,p,g,S,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=h,m[6]=f,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=S,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Eh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ha.setFromMatrixColumn(e,0).length(),s=1/Ha.setFromMatrixColumn(e,1).length(),a=1/Ha.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),h=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,S=o*d;t[0]=c*f,t[4]=-c*d,t[8]=h,t[1]=p+g*h,t[5]=u-S*h,t[9]=-o*c,t[2]=S-u*h,t[6]=g+p*h,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,g=h*f,S=h*d;t[0]=u+S*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,g=h*f,S=h*d;t[0]=u-S*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=S-u*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,S=o*d;t[0]=c*f,t[4]=g*h-p,t[8]=u*h+S,t[1]=c*d,t[5]=S*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*h,g=o*c,S=o*h;t[0]=c*f,t[4]=S-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=p*d+g,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,p=a*h,g=o*c,S=o*h;t[0]=c*f,t[4]=-d,t[8]=h*f,t[1]=u*d+S,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*f,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yx,e,Zx)}lookAt(e,t,i){let r=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),fs.crossVectors(i,Ti),fs.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),fs.crossVectors(i,Ti)),fs.normalize(),Ac.crossVectors(Ti,fs),r[0]=fs.x,r[4]=Ac.x,r[8]=Ti.x,r[1]=fs.y,r[5]=Ac.y,r[9]=Ti.y,r[2]=fs.z,r[6]=Ac.z,r[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],S=i[6],v=i[10],m=i[14],M=i[3],I=i[7],R=i[11],P=i[15],T=r[0],x=r[4],A=r[8],B=r[12],U=r[1],O=r[5],J=r[9],z=r[13],X=r[2],K=r[6],ie=r[10],Y=r[14],ae=r[3],$=r[7],oe=r[11],Ce=r[15];return s[0]=a*T+o*U+c*X+h*ae,s[4]=a*x+o*O+c*K+h*$,s[8]=a*A+o*J+c*ie+h*oe,s[12]=a*B+o*z+c*Y+h*Ce,s[1]=f*T+d*U+u*X+p*ae,s[5]=f*x+d*O+u*K+p*$,s[9]=f*A+d*J+u*ie+p*oe,s[13]=f*B+d*z+u*Y+p*Ce,s[2]=g*T+S*U+v*X+m*ae,s[6]=g*x+S*O+v*K+m*$,s[10]=g*A+S*J+v*ie+m*oe,s[14]=g*B+S*z+v*Y+m*Ce,s[3]=M*T+I*U+R*X+P*ae,s[7]=M*x+I*O+R*K+P*$,s[11]=M*A+I*J+R*ie+P*oe,s[15]=M*B+I*z+R*Y+P*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],S=e[7],v=e[11],m=e[15],M=c*p-h*u,I=o*p-h*d,R=o*u-c*d,P=a*p-h*f,T=a*u-c*f,x=a*d-o*f;return t*(S*M-v*I+m*R)-i*(g*M-v*P+m*T)+r*(g*I-S*P+m*x)-s*(g*R-S*T+v*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],h=e[6],f=e[10];return t*(a*f-o*h)-i*(s*f-o*c)+r*(s*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],S=e[13],v=e[14],m=e[15],M=t*o-i*a,I=t*c-r*a,R=t*h-s*a,P=i*c-r*o,T=i*h-s*o,x=r*h-s*c,A=f*S-d*g,B=f*v-u*g,U=f*m-p*g,O=d*v-u*S,J=d*m-p*S,z=u*m-p*v,X=M*z-I*J+R*O+P*U-T*B+x*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return e[0]=(o*z-c*J+h*O)*K,e[1]=(r*J-i*z-s*O)*K,e[2]=(S*x-v*T+m*P)*K,e[3]=(u*T-d*x-p*P)*K,e[4]=(c*U-a*z-h*B)*K,e[5]=(t*z-r*U+s*B)*K,e[6]=(v*R-g*x-m*I)*K,e[7]=(f*x-u*R+p*I)*K,e[8]=(a*J-o*U+h*A)*K,e[9]=(i*U-t*J-s*A)*K,e[10]=(g*T-S*R+m*M)*K,e[11]=(d*R-f*T-p*M)*K,e[12]=(o*B-a*O-c*A)*K,e[13]=(t*O-i*B+r*A)*K,e[14]=(S*I-g*P-v*M)*K,e[15]=(f*P-d*I+u*M)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,h=s*a,f=s*o;return this.set(h*a+i,h*o-r*c,h*c+r*o,0,h*o+r*c,f*o+i,f*c-r*a,0,h*c-r*o,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,f=a+a,d=o+o,u=s*h,p=s*f,g=s*d,S=a*f,v=a*d,m=o*d,M=c*h,I=c*f,R=c*d,P=i.x,T=i.y,x=i.z;return r[0]=(1-(S+m))*P,r[1]=(p+R)*P,r[2]=(g-I)*P,r[3]=0,r[4]=(p-R)*T,r[5]=(1-(u+m))*T,r[6]=(v+M)*T,r[7]=0,r[8]=(g+I)*x,r[9]=(v-M)*x,r[10]=(1-(u+S))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ha.set(r[0],r[1],r[2]).length(),o=Ha.set(r[4],r[5],r[6]).length(),c=Ha.set(r[8],r[9],r[10]).length();s<0&&(a=-a),tr.copy(this);let h=1/a,f=1/o,d=1/c;return tr.elements[0]*=h,tr.elements[1]*=h,tr.elements[2]*=h,tr.elements[4]*=f,tr.elements[5]*=f,tr.elements[6]*=f,tr.elements[8]*=d,tr.elements[9]*=d,tr.elements[10]*=d,t.setFromRotationMatrix(tr),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=Gi,c=!1){let h=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),g,S;if(c)g=s/(a-s),S=a*s/(a-s);else if(o===Gi)g=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===$o)g=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Gi,c=!1){let h=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),g,S;if(c)g=1/(a-s),S=a/(a-s);else if(o===Gi)g=-2/(a-s),S=-(a+s)/(a-s);else if(o===$o)g=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Eh.prototype.isMatrix4=!0;var Ot=Eh,Ha=new V,tr=new Ot,Yx=new V(0,0,0),Zx=new V(1,1,1),fs=new V,Ac=new V,Ti=new V,e0=new Ot,t0=new jt,gs=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],h=r[5],f=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return e0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(e0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return t0.setFromEuler(this),this.setFromQuaternion(t0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gs.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jx=0,n0=new V,Wa=new jt,Or=new Ot,Ec=new V,Wo=new V,$x=new V,Kx=new jt,i0=new V(1,0,0),r0=new V(0,1,0),s0=new V(0,0,1),a0={type:"added"},jx={type:"removed"},qa={type:"childadded",child:null},Yf={type:"childremoved",child:null},Zf=!0,Jf=!0,Sr=class n extends wr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=yl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new gs,i=new jt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Zf,this.matrixWorldAutoUpdate=Jf,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wa.setFromAxisAngle(e,t),this.quaternion.multiply(Wa),this}rotateOnWorldAxis(e,t){return Wa.setFromAxisAngle(e,t),this.quaternion.premultiply(Wa),this}rotateX(e){return this.rotateOnAxis(i0,e)}rotateY(e){return this.rotateOnAxis(r0,e)}rotateZ(e){return this.rotateOnAxis(s0,e)}translateOnAxis(e,t){return n0.copy(e).applyQuaternion(this.quaternion),this.position.add(n0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(i0,e)}translateY(e){return this.translateOnAxis(r0,e)}translateZ(e){return this.translateOnAxis(s0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ec.copy(e):Ec.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(Wo,Ec,this.up):Or.lookAt(Ec,Wo,this.up),this.quaternion.setFromRotationMatrix(Or),r&&(Or.extractRotation(r.matrixWorld),Wa.setFromRotationMatrix(Or),this.quaternion.premultiply(Wa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(a0),qa.child=e,this.dispatchEvent(qa),qa.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jx),Yf.child=e,this.dispatchEvent(Yf),Yf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Or.multiply(e.parent.matrixWorld)),e.applyMatrix4(Or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(a0),qa.child=e,this.dispatchEvent(qa),qa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,e,$x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wo,Kx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let d=c[h];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){yr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){yr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jf=e}};Sr.DEFAULT_UP=new V(0,1,0);var Hr=class extends Sr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qx={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,i),m=this._getHandJoint(h,S);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qx)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Hr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function $f(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=Vx(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=$f(a,s,e+1/3),this.g=$f(a,s,e),this.b=$f(a,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=Ei){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ei){let i=sg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ei){return St.workingToColorSpace(Qn.copy(this),e),Math.round(Ct(Qn.r*255,0,255))*65536+Math.round(Ct(Qn.g*255,0,255))*256+Math.round(Ct(Qn.b*255,0,255))}getHexString(e=Ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,r=Qn.g,s=Qn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=Ei){St.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,r=Qn.b;return e!==Ei?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Ws),nr.s===0&&(nr.h=Ws.h),Ws.s===0&&(Ws.h=nr.h);let i=Gf(nr.h,Ws.h,t),r=Gf(nr.s,Ws.s,t),s=Gf(nr.l,Ws.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new Nt;Nt.NAMES=sg;var Qo=class extends Sr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gs,this.environmentIntensity=1,this.environmentRotation=new gs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ir=new V,Br=new V,Kf=new V,zr=new V,Xa=new V,Ya=new V,o0=new V,jf=new V,Qf=new V,ed=new V,td=new Qt,nd=new Qt,id=new Qt,el=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ir.subVectors(e,t),r.cross(ir);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ir.subVectors(r,t),Br.subVectors(i,t),Kf.subVectors(e,t);let a=ir.dot(ir),o=ir.dot(Br),c=ir.dot(Kf),h=Br.dot(Br),f=Br.dot(Kf),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*c-o*f)*u,g=(a*f-o*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,zr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,zr.x),c.addScaledVector(a,zr.y),c.addScaledVector(o,zr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return td.setScalar(0),nd.setScalar(0),id.setScalar(0),td.fromBufferAttribute(e,t),nd.fromBufferAttribute(e,i),id.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(td,s.x),a.addScaledVector(nd,s.y),a.addScaledVector(id,s.z),a}static isFrontFacing(e,t,i,r){return ir.subVectors(i,t),Br.subVectors(e,t),ir.cross(Br).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ir.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),ir.cross(Br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Xa.subVectors(r,i),Ya.subVectors(s,i),jf.subVectors(e,i);let c=Xa.dot(jf),h=Ya.dot(jf);if(c<=0&&h<=0)return t.copy(i);Qf.subVectors(e,r);let f=Xa.dot(Qf),d=Ya.dot(Qf);if(f>=0&&d<=f)return t.copy(r);let u=c*d-f*h;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(i).addScaledVector(Xa,a);ed.subVectors(e,s);let p=Xa.dot(ed),g=Ya.dot(ed);if(g>=0&&p<=g)return t.copy(s);let S=p*h-c*g;if(S<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(Ya,o);let v=f*g-p*d;if(v<=0&&d-f>=0&&p-g>=0)return o0.subVectors(s,r),o=(d-f)/(d-f+(p-g)),t.copy(r).addScaledVector(o0,o);let m=1/(v+S+u);return a=S*m,o=u*m,t.copy(i).addScaledVector(Xa,a).addScaledVector(Ya,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(rr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(rr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=rr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,rr):rr.fromBufferAttribute(s,a),rr.applyMatrix4(e.matrixWorld),this.expandByPoint(rr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rc.copy(i.boundingBox)),Rc.applyMatrix4(e.matrixWorld),this.union(Rc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,rr),rr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qo),Cc.subVectors(this.max,qo),Za.subVectors(e.a,qo),Ja.subVectors(e.b,qo),$a.subVectors(e.c,qo),!rd(e_,Za,Ja,$a,Cc)))return!1;ds.subVectors(Ja,Za),ps.subVectors($a,Ja),qs.subVectors(Za,$a);let t=[0,-ds.z,ds.y,0,-ps.z,ps.y,0,-qs.z,qs.y,ds.z,0,-ds.x,ps.z,0,-ps.x,qs.z,0,-qs.x,-ds.y,ds.x,0,-ps.y,ps.x,0,-qs.y,qs.x,0];return rd(t,Za,Ja,$a,Cc)?(Ic.crossVectors(ds,ps),t=[Ic.x,Ic.y,Ic.z],rd(t,Za,Ja,$a,Cc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vr=[new V,new V,new V,new V,new V,new V,new V,new V],rr=new V,Rc=new vs,Za=new V,Ja=new V,$a=new V,ds=new V,ps=new V,qs=new V,qo=new V,Cc=new V,Ic=new V,Xs=new V,e_=[1,0,0,0,1,0,0,0,1];function rd(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xs.fromArray(n,s);let o=r.x*Math.abs(Xs.x)+r.y*Math.abs(Xs.y)+r.z*Math.abs(Xs.z),c=e.dot(Xs),h=t.dot(Xs),f=i.dot(Xs);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var Tn=new V,Pc=new Mt,t_=0,Zt=class extends wr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=eg,this.updateRanges=[],this.gpuType=Wi,this.version=0,this._normalizationScale=e!==void 0?Wd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Pc.fromBufferAttribute(this,t),Pc.applyMatrix3(e),this.setXY(t,Pc.x,Pc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Gx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hx(e,this.array)}};var tl=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var nl=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Hi=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},n_=new vs,Xo=new V,sd=new V,lo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):n_.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xo.subVectors(e,this.center);let t=Xo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Xo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xo.copy(e.center).add(sd)),this.expandByPoint(Xo.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},i_=0,Vi=new Ot,ad=new Sr,Ka=new V,Ai=new vs,Yo=new vs,vr=new V,Lc=new V,Dc=new V,fi=class n extends wr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=yl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ox(e)?nl:tl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,i){return Vi.makeTranslation(e,t,i),this.applyMatrix4(Vi),this}scale(e,t,i){return Vi.makeScale(e,t,i),this.applyMatrix4(Vi),this}lookAt(e){return ad.lookAt(e),ad.updateMatrix(),this.applyMatrix4(ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ka).negate(),this.translate(Ka.x,Ka.y,Ka.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Hi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ai.setFromBufferAttribute(s),this.morphTargetsRelative?(Lc.addVectors(this.boundingBox.min,Ai.min),Dc.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Lc),this.boundingBox.expandByPoint(Dc)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Yo.setFromBufferAttribute(o),this.morphTargetsRelative?(Lc.addVectors(Ai.min,Yo.min),Dc.addVectors(Ai.max,Yo.max),Ai.expandByPoint(Lc),Ai.expandByPoint(Dc)):(Ai.expandByPoint(Yo.min),Ai.expandByPoint(Yo.max))}Ai.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)vr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(vr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)vr.fromBufferAttribute(o,h),c&&(Ka.fromBufferAttribute(e,h),vr.add(Ka)),r=Math.max(r,i.distanceToSquared(vr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,c[B]=new V;let f=new V,d=new V,u=new V,p=new Mt,g=new Mt,S=new Mt,v=new V,m=new V;function M(B,U,O){h[B]=h[U]=h[O]=1,f.fromBufferAttribute(i,B),d.fromBufferAttribute(i,U),u.fromBufferAttribute(i,O),p.fromBufferAttribute(s,B),g.fromBufferAttribute(s,U),S.fromBufferAttribute(s,O),d.sub(f),u.sub(f),g.sub(p),S.sub(p);let J=1/(g.x*S.y-S.x*g.y);isFinite(J)&&(v.copy(d).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(J),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(J),o[B].add(v),o[U].add(v),o[O].add(v),c[B].add(m),c[U].add(m),c[O].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let B=0,U=I.length;B<U;++B){let O=I[B],J=O.start,z=O.count;for(let X=J,K=Math.min(e.count,J+z);X<K;X+=3)M(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let R=new V,P=new V,T=new V,x=new V;function A(B){T.fromBufferAttribute(r,B),x.copy(T);let U=o[B];R.copy(U),R.sub(T.multiplyScalar(T.dot(U))).normalize(),R.lengthSq()===0&&(Math.abs(x.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(x,R).normalize()),P.crossVectors(x,U);let J=P.dot(c[B])<0?-1:1;a.setXYZW(B,R.x,R.y,R.z,J)}for(let B=0,U=i.count;B<U;++B)h[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,o=new V,c=new V,h=new V,f=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),S=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,v),o.add(f),c.add(f),h.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vr.fromBufferAttribute(e,t),vr.normalize(),e.setXYZ(t,vr.x,vr.y,vr.z)}toNonIndexed(){function e(o,c){let h=o.array,f=o.itemSize,d=o.normalized,u=new h.constructor(c.length*f),p=0,g=0;for(let S=0,v=c.length;S<v;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*f;for(let m=0;m<f;m++)u[g++]=h[p++]}return new Zt(u,f,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],h=e(c,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let c=[],h=s[o];for(let f=0,d=h.length;f<d;f++){let u=h[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],d=s[h];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var od=new V,r_=new V,s_=new nt,sr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=od.subVectors(i,t).cross(r_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(od),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||s_.getNormalMatrix(e),r=this.coplanarPoint(od).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},a_=0,$s=class extends wr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=yl(),this.name="",this.type="Material",this.blending=po,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yd,this.blendDst=bd,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new sr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gr=new V,ld=new V,Nc=new V,Uc=new V,il=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ld.copy(e).add(t).multiplyScalar(.5),Nc.copy(t).sub(e).normalize(),Uc.copy(this.origin).sub(ld);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Nc),o=Uc.dot(this.direction),c=-Uc.dot(Nc),h=Uc.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*c-o,u=a*o-c,g=s*f,d>=0)if(u>=-g)if(u<=g){let S=1/f;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+h}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+h;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+h;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+h):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ld).addScaledVector(Nc,u),p}intersectSphere(e,t){if(e.radius<0)return null;Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),r=Gr.dot(Gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,c=o.x,h=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,S=t.y-a.y,v=t.z-a.z,m=i.x-a.x,M=i.y-a.y,I=i.z-a.z,R=Math.abs(c),P=Math.abs(h),T=Math.abs(f),x,A,B,U,O,J,z,X,K,ie,Y,ae;if(R>=P&&R>=T?(B=c,J=d,K=g,ae=m,c>=0?(x=h,A=f,U=u,O=p,z=S,X=v,ie=M,Y=I):(x=f,A=h,U=p,O=u,z=v,X=S,ie=I,Y=M)):P>=T?(B=h,J=u,K=S,ae=M,h>=0?(x=f,A=c,U=p,O=d,z=v,X=g,ie=I,Y=m):(x=c,A=f,U=d,O=p,z=g,X=v,ie=m,Y=I)):(B=f,J=p,K=v,ae=I,f>=0?(x=c,A=h,U=d,O=u,z=g,X=S,ie=m,Y=M):(x=h,A=c,U=u,O=d,z=S,X=g,ie=M,Y=m)),B===0)return null;let $=x/B,oe=A/B,Ce=1/B,ke=U-$*J,ct=O-oe*J,ne=z-$*K,we=X-oe*K,Fe=ie-$*ae,Ye=Y-oe*ae,Me=Fe*we-Ye*ne,st=ke*Ye-ct*Fe,fn=ne*ct-we*ke;if(r){if(Me<0||st<0||fn<0)return null}else if((Me<0||st<0||fn<0)&&(Me>0||st>0||fn>0))return null;let Je=Me+st+fn;if(Je===0)return null;let kt=Ce*(Me*J+st*K+fn*ae);return(Je>0?kt<0:kt>0)?null:this.at(kt/Je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ks=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gs,this.combine=wd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},l0=new Ot,Ys=new il,kc=new lo,c0=new V,Fc=new V,Oc=new V,Bc=new V,h0=new V,u0=new V,f0=new V,zc=new Mt,Vc=new Mt,Gc=new Mt,cd=new Qt,Hc=new Qt,d0=new V,Wc=new V,it=class extends Sr{constructor(e=new fi,t=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(a&&c){Hc.setScalar(0);for(let h=0,f=a.length;h<f;h++){let d=c[h];d!==0&&(cd.fromBufferAttribute(a[h],t),o?Hc.addScaledVector(cd,d):Hc.addScaledVector(cd.sub(i),d))}i.add(Hc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kc.copy(i.boundingSphere),kc.applyMatrix4(s),Ys.copy(e.ray).recast(e.near),!(kc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(kc,c0)===null||Ys.origin.distanceToSquared(c0)>(e.far-e.near)**2))&&(l0.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(l0),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let v=u[g],m=a[v.materialIndex],M=Math.max(v.start,p.start),I=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let R=M,P=I;R<P;R+=3){let T=o.getX(R),x=o.getX(R+1),A=o.getX(R+2);r=qc(this,m,e,i,h,f,d,T,x,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let v=g,m=S;v<m;v+=3){let M=o.getX(v),I=o.getX(v+1),R=o.getX(v+2);r=qc(this,a,e,i,h,f,d,M,I,R),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let v=u[g],m=a[v.materialIndex],M=Math.max(v.start,p.start),I=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let R=M,P=I;R<P;R+=3){let T=R,x=R+1,A=R+2;r=qc(this,m,e,i,h,f,d,T,x,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let v=g,m=S;v<m;v+=3){let M=v,I=v+1,R=v+2;r=qc(this,a,e,i,h,f,d,M,I,R),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function o_(n,e,t,i,r,s,a,o){let c;if(e.side===si?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===ws,o),c===null)return null;Wc.copy(o),Wc.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Wc);return h<t.near||h>t.far?null:{distance:h,point:Wc.clone(),object:n}}function qc(n,e,t,i,r,s,a,o,c,h){n.getVertexAttribute("position",o,Fc),n.getVertexAttribute("position",c,Oc),n.getVertexAttribute("position",h,Bc);let f=o_(n,e,t,i,Fc,Oc,Bc,d0);if(f){let d=new V;el.getBarycoord(d0,Fc,Oc,Bc,d),r&&(n.getVertexAttribute("uv",o,zc),n.getVertexAttribute("uv",c,Vc),n.getVertexAttribute("uv",h,Gc),f.uv=new Mt().addScaledVector(zc,d.x).addScaledVector(Vc,d.y).addScaledVector(Gc,d.z)),s&&(n.getVertexAttribute("uv1",o,zc),n.getVertexAttribute("uv1",c,Vc),n.getVertexAttribute("uv1",h,Gc),f.uv1=new Mt().addScaledVector(zc,d.x).addScaledVector(Vc,d.y).addScaledVector(Gc,d.z)),a&&(n.getVertexAttribute("normal",o,h0),n.getVertexAttribute("normal",c,u0),n.getVertexAttribute("normal",h,f0),f.normal=new V().addScaledVector(h0,d.x).addScaledVector(u0,d.y).addScaledVector(f0,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:h,normal:new V,materialIndex:0};el.getNormal(Fc,Oc,Bc,u.normal),f.face=u,f.barycoord=d}return f}var co=class extends Gn{constructor(e=null,t=1,i=1,r,s,a,o,c,h=ln,f=ln,d,u){super(null,a,o,c,h,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=new lo,l_=new Mt(.5,.5),Xc=new V,js=class{constructor(e=new sr,t=new sr,i=new sr,r=new sr,s=new sr,a=new sr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Gi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],h=s[3],f=s[4],d=s[5],u=s[6],p=s[7],g=s[8],S=s[9],v=s[10],m=s[11],M=s[12],I=s[13],R=s[14],P=s[15];if(r[0].setComponents(h-a,p-f,m-g,P-M).normalize(),r[1].setComponents(h+a,p+f,m+g,P+M).normalize(),r[2].setComponents(h+o,p+d,m+S,P+I).normalize(),r[3].setComponents(h-o,p-d,m-S,P-I).normalize(),i)r[4].setComponents(c,u,v,R).normalize(),r[5].setComponents(h-c,p-u,m-v,P-R).normalize();else if(r[4].setComponents(h-c,p-u,m-v,P-R).normalize(),t===Gi)r[5].setComponents(h+c,p+u,m+v,P+R).normalize();else if(t===$o)r[5].setComponents(c,u,v,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=l_.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Xc.x=r.normal.x>0?e.max.x:e.min.x,Xc.y=r.normal.y>0?e.max.y:e.min.y,Xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},p0=new Ot,fh=class n{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];p0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new js),i[r].setFromProjectionMatrix(p0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new js),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var rl=class extends Gn{constructor(e=[],t=Yr,i,r,s,a,o,c,h,f){super(e,t,i,r,s,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends Gn{constructor(e,t,i,r,s,a,o,c,h){super(e,t,i,r,s,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qr=class extends Gn{constructor(e,t,i=ar,r,s,a,o=ln,c=ln,h,f=br,d=1){if(f!==br&&f!==Er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,c,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sl=class extends qr{constructor(e,t=ar,i=Yr,r,s,a=ln,o=ln,c,h=br){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},al=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ho=class n extends fi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Hi(h,3)),this.setAttribute("normal",new Hi(f,3)),this.setAttribute("uv",new Hi(d,2));function g(S,v,m,M,I,R,P,T,x,A,B){let U=R/x,O=P/A,J=R/2,z=P/2,X=T/2,K=x+1,ie=A+1,Y=0,ae=0,$=new V;for(let oe=0;oe<ie;oe++){let Ce=oe*O-z;for(let ke=0;ke<K;ke++){let ct=ke*U-J;$[S]=ct*M,$[v]=Ce*I,$[m]=X,h.push($.x,$.y,$.z),$[S]=0,$[v]=0,$[m]=T>0?1:-1,f.push($.x,$.y,$.z),d.push(ke/x),d.push(1-oe/A),Y+=1}}for(let oe=0;oe<A;oe++)for(let Ce=0;Ce<x;Ce++){let ke=u+Ce+K*oe,ct=u+Ce+K*(oe+1),ne=u+(Ce+1)+K*(oe+1),we=u+(Ce+1)+K*oe;c.push(ke,ct,we),c.push(ct,ne,we),ae+=6}o.addGroup(p,ae,B),p+=ae,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ol=class n extends fi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),h=o+1,f=c+1,d=e/o,u=t/c,p=[],g=[],S=[],v=[];for(let m=0;m<f;m++){let M=m*u-a;for(let I=0;I<h;I++){let R=I*d-s;g.push(R,-M,0),S.push(0,0,1),v.push(I/o),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let I=M+h*m,R=M+h*(m+1),P=M+1+h*(m+1),T=M+1+h*m;p.push(I,R,T),p.push(R,P,T)}this.setIndex(p),this.setAttribute("position",new Hi(g,3)),this.setAttribute("normal",new Hi(S,3)),this.setAttribute("uv",new Hi(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ia(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(m0(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(m0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=ia(n[t]);for(let r in i)e[r]=i[r]}return e}function m0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function c_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var ag={clone:ia,merge:ei},h_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mr=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h_,this.fragmentShader=u_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=c_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xr=class extends Mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var dh=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ph=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ja(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Yc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var _s=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mh=class extends _s{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ud,endingEnd:ud}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fd:s=e,o=2*t-i;break;case dd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case fd:a=e,c=2*i-t;break;case dd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),S=g*g,v=S*g,m=-u*v+2*u*S-u*g,M=(1+u)*v+(-1.5-2*u)*S+(-.5+u)*g+1,I=(-1-p)*v+(1.5+p)*S+.5*g,R=p*v-p*S;for(let P=0;P!==o;++P)s[P]=m*a[f+P]+M*a[h+P]+I*a[c+P]+R*a[d+P];return s}},gh=class extends _s{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=(i-t)/(r-t),d=1-f;for(let u=0;u!==o;++u)s[u]=a[h+u]*d+a[c+u]*f;return s}},vh=class extends _s{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xh=class extends _s{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(r-t),S=1-g;for(let v=0;v!==o;++v)s[v]=a[h+v]*S+a[c+v]*g;return s}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let S=a[h+g],v=a[c+g],m=p*u+g*2,M=d[m],I=d[m+1],R=e*u+g*2,P=f[R],T=f[R+1],x=d_(i,t,M,P,r);s[g]=og(x,S,I,T,v)}return s}};function og(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function f_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function d_(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=og(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=f_(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Ci=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ja(t,this.TimeBufferType),this.values=ja(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ja(e.times,Array),values:ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Yc(e.settings)&&(i.settings={inTangents:ja(e.settings.inTangents,Array),outTangents:ja(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zo:t=this.InterpolantFactoryMethodDiscrete;break;case oh:t=this.InterpolantFactoryMethodLinear;break;case Kc:t=this.InterpolantFactoryMethodSmooth;break;case hd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return oh;case this.InterpolantFactoryMethodSmooth:return Kc;case this.InterpolantFactoryMethodBezier:return hd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Yc(this.settings)&&(g0(this.settings.inTangents,e),g0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Yc(this.settings)&&(v0(this.settings.inTangents,e),v0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&zx(r))for(let o=0,c=r.length;o!==c;++o){let h=r[o];if(isNaN(h)){$e("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Kc,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(r)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let S=t[d+g];if(S!==t[u+g]||S!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Yc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function g0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function v0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=oh;var ys=class extends Ci{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Zo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};_h.prototype.ValueTypeName="color";var yh=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};yh.prototype.ValueTypeName="number";var bh=class extends _s{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),h=e*o;for(let f=h+o;h!==f;h+=4)jt.slerpFlat(s,0,a,h-o,a,h,c);return s}},ll=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};ll.prototype.ValueTypeName="quaternion";ll.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends Ci{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Zo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Ci{constructor(e,t,i,r){super(e,t,i,r)}};wh.prototype.ValueTypeName="vector";var Sh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],g=h[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},lg=new Sh,Mh=class{constructor(e){this.manager=e!==void 0?e:lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zc=new V,Jc=new jt,xr=new V,cl=class extends Sr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zc,Jc,xr),xr.x===1&&xr.y===1&&xr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Jc,xr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Zc,Jc,xr),xr.x===1&&xr.y===1&&xr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zc,Jc,xr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ms=new V,x0=new Mt,_0=new Mt,ri=class extends cl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lh*2*Math.atan(Math.tan(Vf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ms.x,ms.y).multiplyScalar(-e/ms.z),ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ms.x,ms.y).multiplyScalar(-e/ms.z)}getViewSize(e,t){return this.getViewBounds(e,x0,_0),t.subVectors(_0,x0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Th=class extends cl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Qa=-90,eo=1,uo=class extends Sr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ri(Qa,eo,e,t);r.layers=this.layers,this.add(r);let s=new ri(Qa,eo,e,t);s.layers=this.layers,this.add(s);let a=new ri(Qa,eo,e,t);a.layers=this.layers,this.add(a);let o=new ri(Qa,eo,e,t);o.layers=this.layers,this.add(o);let c=new ri(Qa,eo,e,t);c.layers=this.layers,this.add(c);let h=new ri(Qa,eo,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let h of t)this.remove(h);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,h,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ah=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Xd="\\[\\]\\.:\\/",p_=new RegExp("["+Xd+"]","g"),Yd="[^"+Xd+"]",m_="[^"+Xd.replace("\\.","")+"]",g_=/((?:WC+[\/:])*)/.source.replace("WC",Yd),v_=/(WCOD+)?/.source.replace("WCOD",m_),x_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yd),__=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yd),y_=new RegExp("^"+g_+v_+x_+__+"$"),b_=["material","materials","bones","map"],$c=["__proto__","constructor","prototype"],pd=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p_,"")}static parseTrackName(e){let t=y_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);b_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if($c.includes(i)||$c.includes(t.objectIndex)||$c.includes(r)||$c.includes(s)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=pd;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e3=new Float32Array(1);var y0=new Ot,hl=class{constructor(e,t,i=0,r=1/0){this.ray=new il(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return y0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(y0),this}intersectObject(e,t=!0,i=[]){return md(e,this,i,t),i.sort(b0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)md(e[r],this,i,t);return i.sort(b0),i}};function b0(n,e){return n.distance-e.distance}function md(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)md(s[a],e,t,!0)}}var Qd=class Qd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Qd.prototype.isMatrix2=!0;var gd=Qd;function Zd(n,e,t,i){let r=w_(i);switch(t){case kd:return n*e;case Od:return n*e/r.components*r.byteLength;case Lh:return n*e/r.components*r.byteLength;case Ms:return n*e*2/r.components*r.byteLength;case Dh:return n*e*2/r.components*r.byteLength;case Fd:return n*e*3/r.components*r.byteLength;case Pi:return n*e*4/r.components*r.byteLength;case Nh:return n*e*4/r.components*r.byteLength;case pl:case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case gl:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kh:case Oh:return Math.max(n,16)*Math.max(e,8)/4;case Uh:case Fh:return Math.max(n,8)*Math.max(e,8)/2;case Bh:case zh:case Gh:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vh:case xl:case Wh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Yh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case iu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ru:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case su:case au:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*16;case lu:case cu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case _l:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function w_(n){switch(n){case Ii:case Ld:return{byteLength:1,components:1};case mo:case Dd:case or:return{byteLength:2,components:1};case Ih:case Ph:return{byteLength:2,components:4};case ar:case Ch:case Wi:return{byteLength:4,components:1};case Nd:case Ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ig(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function M_(n){let e=new WeakMap;function t(c,h){let f=c.array,d=c.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,f,d),c.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,h,f){let d=h.array,u=h.updateRanges;if(n.bindBuffer(f,c),u.length===0)n.bufferSubData(f,0,d);else{u.sort(r);let p=0;for(let g=1;g<u.length;g++){let S=u[p],v=u[g];v.start<=S.start+S.count+1?S.count=Math.max(S.count,v.start+v.count-S.start):(++p,u[p]=v)}u.length=p+1;for(let g=0,S=u.length;g<S;g++){let v=u[g];n.bufferSubData(f,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(n.deleteBuffer(h.buffer),e.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,h),f.version=c.version}}return{get:s,remove:a,update:o}}var T_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A_=`#ifdef USE_ALPHAHASH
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
#endif`,E_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P_=`#ifdef USE_AOMAP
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
#endif`,L_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D_=`#ifdef USE_BATCHING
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
#endif`,N_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O_=`#ifdef USE_IRIDESCENCE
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
#endif`,B_=`#ifdef USE_BUMPMAP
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,q_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z_=`#define PI 3.141592653589793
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
} // validated`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",ty=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ay=`#ifdef USE_ENVMAP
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
#endif`,oy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ly=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,fy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,my=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gy=`#ifdef USE_ANISOTROPY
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
#endif`,vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_y=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,by=`PhysicalMaterial material;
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
#endif`,wy=`uniform sampler2D dfgLUT;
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
}`,Sy=`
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
#endif`,My=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ay=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Py=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ly=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ny=`#if defined( USE_POINTS_UV )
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
#endif`,Uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ky=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Oy=`#if defined( USE_MORPHCOLORS )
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
#endif`,By=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yy=`#ifdef USE_NORMALMAP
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
#endif`,Zy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ob=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cb=`float getShadowMask() {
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
}`,hb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ub=`#ifdef USE_SKINNING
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
#endif`,fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,db=`#ifdef USE_SKINNING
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
#endif`,pb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xb=`#ifdef USE_TRANSMISSION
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
#endif`,_b=`#ifdef USE_TRANSMISSION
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tb=`uniform sampler2D t2D;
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
}`,Ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform float backgroundBlurriness;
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
}`,Rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`#include <common>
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
}`,Pb=`#if DEPTH_PACKING == 3200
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
}`,Lb=`#define DISTANCE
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
}`,Db=`#define DISTANCE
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
}`,Nb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ub=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`uniform float scale;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,Ob=`#include <common>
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
}`,Bb=`uniform vec3 diffuse;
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
}`,zb=`#define LAMBERT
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
}`,Vb=`#define LAMBERT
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
}`,Gb=`#define MATCAP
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
}`,Hb=`#define MATCAP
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
}`,Wb=`#define NORMAL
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
}`,qb=`#define NORMAL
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
}`,Xb=`#define PHONG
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
}`,Yb=`#define PHONG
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
}`,Zb=`#define STANDARD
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
}`,Jb=`#define STANDARD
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
}`,$b=`#define TOON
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
}`,Kb=`#define TOON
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
}`,jb=`uniform float size;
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
}`,Qb=`uniform vec3 diffuse;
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
}`,ew=`#include <common>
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
}`,tw=`uniform vec3 color;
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
}`,nw=`uniform float rotation;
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
}`,iw=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:T_,alphahash_pars_fragment:A_,alphamap_fragment:E_,alphamap_pars_fragment:R_,alphatest_fragment:C_,alphatest_pars_fragment:I_,aomap_fragment:P_,aomap_pars_fragment:L_,batching_pars_vertex:D_,batching_vertex:N_,begin_vertex:U_,beginnormal_vertex:k_,bsdfs:F_,iridescence_fragment:O_,bumpmap_pars_fragment:B_,clipping_planes_fragment:z_,clipping_planes_pars_fragment:V_,clipping_planes_pars_vertex:G_,clipping_planes_vertex:H_,color_fragment:W_,color_pars_fragment:q_,color_pars_vertex:X_,color_vertex:Y_,common:Z_,defaultnormal_vertex:J_,displacementmap_pars_vertex:$_,displacementmap_vertex:K_,emissivemap_fragment:j_,emissivemap_pars_fragment:Q_,colorspace_fragment:ey,colorspace_pars_fragment:ty,envmap_fragment:ny,envmap_common_pars_fragment:iy,envmap_pars_fragment:ry,envmap_pars_vertex:sy,envmap_physical_pars_fragment:gy,envmap_vertex:ay,fog_vertex:oy,fog_pars_vertex:ly,fog_fragment:cy,fog_pars_fragment:hy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:fy,lights_lambert_fragment:dy,lights_lambert_pars_fragment:py,lights_pars_begin:my,lights_toon_fragment:vy,lights_toon_pars_fragment:xy,lights_phong_fragment:_y,lights_phong_pars_fragment:yy,lights_physical_fragment:by,lights_physical_pars_fragment:wy,lights_fragment_begin:Sy,lights_fragment_maps:My,lights_fragment_end:Ty,lightprobes_pars_fragment:Ay,logdepthbuf_fragment:Ey,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Cy,logdepthbuf_vertex:Iy,map_fragment:Py,map_pars_fragment:Ly,map_particle_fragment:Dy,map_particle_pars_fragment:Ny,metalnessmap_fragment:Uy,metalnessmap_pars_fragment:ky,morphinstance_vertex:Fy,morphcolor_vertex:Oy,morphnormal_vertex:By,morphtarget_pars_vertex:zy,morphtarget_vertex:Vy,normal_fragment_begin:Gy,normal_fragment_maps:Hy,normal_pars_fragment:Wy,normal_pars_vertex:qy,normal_vertex:Xy,normalmap_pars_fragment:Yy,clearcoat_normal_fragment_begin:Zy,clearcoat_normal_fragment_maps:Jy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Ky,opaque_fragment:jy,packing:Qy,premultiplied_alpha_fragment:eb,project_vertex:tb,dithering_fragment:nb,dithering_pars_fragment:ib,roughnessmap_fragment:rb,roughnessmap_pars_fragment:sb,shadowmap_pars_fragment:ab,shadowmap_pars_vertex:ob,shadowmap_vertex:lb,shadowmask_pars_fragment:cb,skinbase_vertex:hb,skinning_pars_vertex:ub,skinning_vertex:fb,skinnormal_vertex:db,specularmap_fragment:pb,specularmap_pars_fragment:mb,tonemapping_fragment:gb,tonemapping_pars_fragment:vb,transmission_fragment:xb,transmission_pars_fragment:_b,uv_pars_fragment:yb,uv_pars_vertex:bb,uv_vertex:wb,worldpos_vertex:Sb,background_vert:Mb,background_frag:Tb,backgroundCube_vert:Ab,backgroundCube_frag:Eb,cube_vert:Rb,cube_frag:Cb,depth_vert:Ib,depth_frag:Pb,distance_vert:Lb,distance_frag:Db,equirect_vert:Nb,equirect_frag:Ub,linedashed_vert:kb,linedashed_frag:Fb,meshbasic_vert:Ob,meshbasic_frag:Bb,meshlambert_vert:zb,meshlambert_frag:Vb,meshmatcap_vert:Gb,meshmatcap_frag:Hb,meshnormal_vert:Wb,meshnormal_frag:qb,meshphong_vert:Xb,meshphong_frag:Yb,meshphysical_vert:Zb,meshphysical_frag:Jb,meshtoon_vert:$b,meshtoon_frag:Kb,points_vert:jb,points_frag:Qb,shadow_vert:ew,shadow_frag:tw,sprite_vert:nw,sprite_frag:iw},Sl=class extends Ri{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new rl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ho(5,5,5),s=new Mr({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Qs});s.uniforms.tEquirect.value=t;let a=new it(r,s),o=t.minFilter;return t.minFilter===Ar&&(t.minFilter=Vn),new uo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},pu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new uo(1,10,null),this._boxMesh=new it(new ho(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Yr||e.mapping===Ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mu(n,e,t){return new Sl(n,{minFilter:Ar,generateMipmaps:e,type:or,colorSpace:Js,depthBuffer:t})}function vo(n,e,t){return new Mr({name:n,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:si,blending:Qs,depthTest:!1,depthWrite:!1})}function cg(n){return vo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hg(n){return vo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rw=256,ug=256,sw=512,np=class{constructor(e){this._cubeMapGenerator=new pu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(uu(6/s),16),rw),o=Math.min(2*a,ug),c=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(s*s-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=mu(a,!1,!1),i.texture.minFilter=Vn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=aw());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Yr||e.mapping===Ss?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(uu(r),ug),sw);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function aw(){return vo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Cr={basic:{uniforms:ei([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:ei([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:ei([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:ei([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:ei([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Nt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:ei([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:ei([Re.points,Re.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:ei([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:ei([Re.common,Re.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:ei([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:ei([Re.sprite,Re.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:ei([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:ei([Re.lights,Re.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Cr.physical={uniforms:ei([Cr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var fu={r:0,b:0,g:0},ow=new Ot,Pg=new nt;Pg.set(-1,0,0,0,1,0,0,0,1);function lw(n,e,t,i,r,s){let a=new Nt(0),o=r===!0?0:1,c,h,f=null,d=0,u=null,p=new WeakMap,g=null;function S(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Yr||x===Ss||x===fl||x===dl)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=v(P):T=e.get(T)}return T}function v(P){let T=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let A=P.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==A){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new np(n)),x.renderTarget=g.fromTexture(T,A,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function m(P){let T=!1,x=S(P);x===null?I(a,o):x&&x.isColor&&(I(x,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(P,T){let x=S(T);x&&x.isCubeTexture?(h===void 0&&(h=new it(new ho(1,1,1),new Mr({name:"BackgroundCubeMaterial",uniforms:ia(Cr.backgroundCube.uniforms),vertexShader:Cr.backgroundCube.vertexShader,fragmentShader:Cr.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,B,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ow.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Pg),h.material.toneMapped=St.getTransfer(x.colorSpace)!==Vt,(f!==x||d!==x.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new it(new ol(2,2),new Mr({name:"BackgroundMaterial",uniforms:ia(Cr.background.uniforms),vertexShader:Cr.background.vertexShader,fragmentShader:Cr.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=St.getTransfer(x.colorSpace)!==Vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function I(P,T){P.getRGB(fu,qd(n)),t.buffers.color.setClear(fu.r,fu.g,fu.b,T,s)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,I(a,o)},render:m,addToRenderList:M,dispose:R}}function cw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(O,J,z,X,K){let ie=!1,Y=d(O,X,z,J);s!==Y&&(s=Y,h(s.object)),ie=p(O,X,z,K),ie&&g(O,X,z,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,R(O,J,z,X),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function d(O,J,z,X){let K=X.wireframe===!0,ie=i[J.id];ie===void 0&&(ie={},i[J.id]=ie);let Y=O.isInstancedMesh===!0?O.id:0,ae=ie[Y];ae===void 0&&(ae={},ie[Y]=ae);let $=ae[z.id];$===void 0&&($={},ae[z.id]=$);let oe=$[K];return oe===void 0&&(oe=u(c()),$[K]=oe),oe}function u(O){let J=[],z=[],X=[];for(let K=0;K<t;K++)J[K]=0,z[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:z,attributeDivisors:X,object:O,attributes:{},index:null}}function p(O,J,z,X){let K=s.attributes,ie=J.attributes,Y=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Ce=K[$],ke=ie[$];if(ke===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(ke=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(ke=O.instanceColor)),Ce===void 0||Ce.attribute!==ke||ke&&Ce.data!==ke.data)return!0;Y++}return s.attributesNum!==Y||s.index!==X}function g(O,J,z,X){let K={},ie=J.attributes,Y=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Ce=ie[$];Ce===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Ce=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Ce=O.instanceColor));let ke={};ke.attribute=Ce,Ce&&Ce.data&&(ke.data=Ce.data),K[$]=ke,Y++}s.attributes=K,s.attributesNum=Y,s.index=X}function S(){let O=s.newAttributes;for(let J=0,z=O.length;J<z;J++)O[J]=0}function v(O){m(O,0)}function m(O,J){let z=s.newAttributes,X=s.enabledAttributes,K=s.attributeDivisors;z[O]=1,X[O]===0&&(n.enableVertexAttribArray(O),X[O]=1),K[O]!==J&&(n.vertexAttribDivisor(O,J),K[O]=J)}function M(){let O=s.newAttributes,J=s.enabledAttributes;for(let z=0,X=J.length;z<X;z++)J[z]!==O[z]&&(n.disableVertexAttribArray(z),J[z]=0)}function I(O,J,z,X,K,ie,Y){Y===!0?n.vertexAttribIPointer(O,J,z,K,ie):n.vertexAttribPointer(O,J,z,X,K,ie)}function R(O,J,z,X){S();let K=X.attributes,ie=z.getAttributes(),Y=J.defaultAttributeValues;for(let ae in ie){let $=ie[ae];if($.location>=0){let oe=K[ae];if(oe===void 0&&(ae==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),ae==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let Ce=oe.normalized,ke=oe.itemSize,ct=e.get(oe);if(ct===void 0)continue;let ne=ct.buffer,we=ct.type,Fe=ct.bytesPerElement,Ye=we===n.INT||we===n.UNSIGNED_INT||oe.gpuType===Ch;if(oe.isInterleavedBufferAttribute){let Me=oe.data,st=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,fn=oe.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Je=0;Je<$.locationSize;Je++)m($.location+Je,Me.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Je=0;Je<$.locationSize;Je++)v($.location+Je);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Je=0;Je<$.locationSize;Je++)I($.location+Je,ke/$.locationSize,we,Ce,st*Fe,(fn+ke/$.locationSize*Je)*Fe,Ye)}else{if(oe.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)m($.location+Me,oe.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Me=0;Me<$.locationSize;Me++)v($.location+Me);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Me=0;Me<$.locationSize;Me++)I($.location+Me,ke/$.locationSize,we,Ce,ke*Fe,ke/$.locationSize*Me*Fe,Ye)}}else if(Y!==void 0){let Ce=Y[ae];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv($.location,Ce);break;case 3:n.vertexAttrib3fv($.location,Ce);break;case 4:n.vertexAttrib4fv($.location,Ce);break;default:n.vertexAttrib1fv($.location,Ce)}}}}M()}function P(){B();for(let O in i){let J=i[O];for(let z in J){let X=J[z];for(let K in X){let ie=X[K];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete X[K]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let J=i[O.id];for(let z in J){let X=J[z];for(let K in X){let ie=X[K];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete X[K]}}delete i[O.id]}function x(O){for(let J in i){let z=i[J];for(let X in z){let K=z[X];if(K[O.id]===void 0)continue;let ie=K[O.id];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete K[O.id]}}}function A(O){for(let J in i){let z=i[J],X=O.isInstancedMesh===!0?O.id:0,K=z[X];if(K!==void 0){for(let ie in K){let Y=K[ie];for(let ae in Y)f(Y[ae].object),delete Y[ae];delete K[ie]}delete z[X],Object.keys(z).length===0&&delete i[J]}}}function B(){U(),a=!0,s!==r&&(s=r,h(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:v,disableUnusedAttributes:M}}function hw(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function uw(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Pi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ii&&x!==Wi&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=c(h);f!==h&&(tt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:R,maxSamples:P,samples:T}}function fw(n){let e=this,t=null,i=0,r=!1,s=!1,a=new sr,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,S=d.clipIntersection,v=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!v)s?f(null):h();else{let M=s?0:i,I=M*4,R=m.clippingState||null;c.value=R,R=f(g,u,I,p);for(let P=0;P!==I;++P)R[P]=t[P];m.clippingState=R,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let S=d!==null?d.length:0,v=null;if(S!==0){if(v=c.value,g!==!0||v===null){let m=p+S*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<m)&&(v=new Float32Array(m));for(let I=0,R=p;I!==S;++I,R+=4)a.copy(d[I]).applyMatrix4(M,o),a.normal.toArray(v,R),v[R+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}var fg=256,dw=3,pw=20,Lg=256,Dg=16,mw=3,gw=new V,vw=new Nt,gu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new pu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=gw}=s,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(vw));let v=new uo(i,r,f);return v.position.copy(o),v.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fg,uu(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===Ss?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mu(e,!1,!1),i=Math.log2(e)-dw;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xw(),this._integrationMaterial=_w());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Dg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-mw)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Lg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=yw());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function xw(){return vo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Lg}u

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
	`)}function _w(){return vo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Dg}},`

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
	`)}function yw(){return vo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pw}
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
	`)}function bw(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===fl||p===dl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new Sl(g.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",h),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===fl||p===dl,S=p===Yr||p===Ss;if(g||S){let v=t.get(u),m=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new gu(n)),v=g?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{let M=u.image;return g&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new gu(n)),v=g?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function o(u,p){return p===fl?u.mapping=Yr:p===dl&&(u.mapping=Ss),u}function c(u){let p=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&p++;return p===g}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function ww(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&yr("WebGLRenderer: "+i+" extension not supported."),r}}}function Sw(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let S=s.get(g);S&&(e.remove(S),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function f(g){let S=g.attributes;for(let v in S)e.update(S[v],n.ARRAY_BUFFER)}function d(g){let S=g.index,v=g.attributes.position,m=0;if(v===void 0)return;let M=S!==null?S.count:v.count-1,I=v.count>=65535?nl:tl,R=new I(Math.ceil(M/3)*6,1),P=R.array;if(S!==null){let x=S.array;m=S.version;for(let A=0,B=0;A<M;A+=3){let U=x[A+0],O=x[A+1],J=x[A+2];P[B++]=U,P[B++]=O,P[B++]=O,P[B++]=J,P[B++]=J,P[B++]=U}}else{m=v.version;for(let x=0,A=0;x<M;x+=3){let B=x+0,U=x+1,O=x+2;P[A++]=B,P[A++]=U,P[A++]=U,P[A++]=O,P[A++]=O,P[A++]=B}}R.version=m;let T=s.get(g);T&&e.remove(T),s.set(g,R)}function u(g){let S=s.get(g);if(S){let v=g.index;v!==null&&S.version<v.version&&d(g)}else d(g);return s.get(g)}function p(){for(let g in r){let S=r[g].deref();S!==void 0&&c(S)}}return{get:h,update:f,getWireframeAttribute:u,dispose:p}}function Mw(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let S=0;for(let v=0;v<p;v++)S+=u[v];t.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function Tw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Aw(n,e,t){let i=new WeakMap,r=new Qt;function s(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let B=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),S===!0&&(I=3);let R=o.attributes.position.count*I,P=1;R>e.maxTextureSize&&(P=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let T=new Float32Array(R*P*4*d),x=new jo(T,R,P,d);x.type=Wi,x.needsUpdate=!0;let A=I*4;for(let U=0;U<d;U++){let O=v[U],J=m[U],z=M[U],X=R*P*4*U;for(let K=0;K<O.count;K++){let ie=K*A;p===!0&&(r.fromBufferAttribute(O,K),T[X+ie+0]=r.x,T[X+ie+1]=r.y,T[X+ie+2]=r.z,T[X+ie+3]=0),g===!0&&(r.fromBufferAttribute(J,K),T[X+ie+4]=r.x,T[X+ie+5]=r.y,T[X+ie+6]=r.z,T[X+ie+7]=0),S===!0&&(r.fromBufferAttribute(z,K),T[X+ie+8]=r.x,T[X+ie+9]=r.y,T[X+ie+10]=r.z,T[X+ie+11]=z.itemSize===4?r.w:1)}}u={count:d,texture:x,size:new Mt(R,P)},i.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<h.length;S++)p+=h[S];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Ew(n,e,t,i,r){let s=new WeakMap;function a(h){let f=r.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function o(){s=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var Rw={[Sd]:"LINEAR_TONE_MAPPING",[Md]:"REINHARD_TONE_MAPPING",[Td]:"CINEON_TONE_MAPPING",[Ad]:"ACES_FILMIC_TONE_MAPPING",[Rd]:"AGX_TONE_MAPPING",[Cd]:"NEUTRAL_TONE_MAPPING",[Ed]:"CUSTOM_TONE_MAPPING"};function Cw(n,e,t,i,r,s){let a=new Ri(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,f=new fi;f.setAttribute("position",new Hi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Hi([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(f,d),p=new Th(-1,1,1,-1,0,1),g=null,S=null,v=!1,m,M=null,I=[],R=!1,P=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),c!==null&&c.setSize(T,x);for(let A=0;A<I.length;A++){let B=I[A];B.setSize&&B.setSize(T,x)}},this.setEffects=function(T){I=T,R=I.length>0&&I[0].isRenderPass===!0;let x=a.width,A=a.height;I.length>0&&o===null&&(o=new Ri(x,A,{type:or,depthBuffer:!1,stencilBuffer:!1}),c=new Ri(x,A,{type:or,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&I.some(U=>U.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&h===null&&(h=new qr(x,A),s===!0&&(h.format=Er,h.type=na)),a.dispose(),a.depthTexture=B?h:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let U=0;U<I.length;U++){let O=I[U];O.setSize&&O.setSize(x,A),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(T,x){if(v||T.toneMapping===Tr&&I.length===0)return!1;if(M=x,x!==null){let A=x.width,B=x.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return R===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Tr,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,v=!0;let x=performance.now(),A=(x-P)/1e3;P=x;let B=a,U=o;for(let O=0;O<I.length;O++){let J=I[O];J.enabled!==!1&&(J.render(T,U,B,A),J.needsSwap!==!1&&(B=U,U=U===o?c:o))}if(g!==T.outputColorSpace||S!==T.toneMapping){g=T.outputColorSpace,S=T.toneMapping,d.defines={},St.getTransfer(g)===Vt&&(d.defines.SRGB_TRANSFER="");let O=Rw[S];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(M),T.render(u,p),M=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}var Ng=new Gn,Ug=new qr(1,1),kg=new sl(1),Fg=new jo,Og=new uh,Bg=new rl,dg=[],pg=[],mg=new Float32Array(16),gg=new Float32Array(9),vg=new Float32Array(4);function xo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=dg[r];if(s===void 0&&(s=new Float32Array(r),dg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function In(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xu(n,e){let t=pg[e];t===void 0&&(t=new Int32Array(e),pg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Iw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),In(t,e)}}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),In(t,e)}}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),In(t,e)}}function Nw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;vg.set(i),n.uniformMatrix2fv(this.addr,!1,vg),In(t,i)}}function Uw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;gg.set(i),n.uniformMatrix3fv(this.addr,!1,gg),In(t,i)}}function kw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;mg.set(i),n.uniformMatrix4fv(this.addr,!1,mg),In(t,i)}}function Fw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ow(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),In(t,e)}}function Bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),In(t,e)}}function zw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),In(t,e)}}function Vw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),In(t,e)}}function Hw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),In(t,e)}}function Ww(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),In(t,e)}}function _u(n){return n.version===0&&(n.compareFunction=Gd,n.needsUpdate=!0),n}function qw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=_u(Ug):s=Ng,t.setTexture2D(e||s,r)}function Xw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Og,r)}function Yw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=_u(kg):s=Bg,t.setTextureCube(e||s,r)}function Zw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Fg,r)}function Jw(n){switch(n){case 5126:return Iw;case 35664:return Pw;case 35665:return Lw;case 35666:return Dw;case 35674:return Nw;case 35675:return Uw;case 35676:return kw;case 5124:case 35670:return Fw;case 35667:case 35671:return Ow;case 35668:case 35672:return Bw;case 35669:case 35673:return zw;case 5125:return Vw;case 36294:return Gw;case 36295:return Hw;case 36296:return Ww;case 35678:case 36198:case 36298:case 36306:case 35682:return qw;case 35679:case 36299:case 36307:return Xw;case 35680:case 36300:case 36308:case 36293:return Yw;case 36289:case 36303:case 36311:case 36292:return Zw}}function $w(n,e){n.uniform1fv(this.addr,e)}function Kw(n,e){let t=xo(e,this.size,2);n.uniform2fv(this.addr,t)}function jw(n,e){let t=xo(e,this.size,3);n.uniform3fv(this.addr,t)}function Qw(n,e){let t=xo(e,this.size,4);n.uniform4fv(this.addr,t)}function eS(n,e){let t=xo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function tS(n,e){let t=xo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function nS(n,e){let t=xo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function iS(n,e){n.uniform1iv(this.addr,e)}function rS(n,e){n.uniform2iv(this.addr,e)}function sS(n,e){n.uniform3iv(this.addr,e)}function aS(n,e){n.uniform4iv(this.addr,e)}function oS(n,e){n.uniform1uiv(this.addr,e)}function lS(n,e){n.uniform2uiv(this.addr,e)}function cS(n,e){n.uniform3uiv(this.addr,e)}function hS(n,e){n.uniform4uiv(this.addr,e)}function uS(n,e,t){let i=this.cache,r=e.length,s=xu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=_u(Ug):a=Ng;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function fS(n,e,t){let i=this.cache,r=e.length,s=xu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Og,s[a])}function dS(n,e,t){let i=this.cache,r=e.length,s=xu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=_u(kg):a=Bg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function pS(n,e,t){let i=this.cache,r=e.length,s=xu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Fg,s[a])}function mS(n){switch(n){case 5126:return $w;case 35664:return Kw;case 35665:return jw;case 35666:return Qw;case 35674:return eS;case 35675:return tS;case 35676:return nS;case 5124:case 35670:return iS;case 35667:case 35671:return rS;case 35668:case 35672:return sS;case 35669:case 35673:return aS;case 5125:return oS;case 36294:return lS;case 36295:return cS;case 36296:return hS;case 35678:case 36198:case 36298:case 36306:case 35682:return uS;case 35679:case 36299:case 36307:return fS;case 35680:case 36300:case 36308:case 36293:return dS;case 36289:case 36303:case 36311:case 36292:return pS}}var ip=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jw(t.type)}},rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mS(t.type)}},sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},ep=/(\w+)(\])?(\[|\.)?/g;function xg(n,e){n.seq.push(e),n.map[e.id]=e}function gS(n,e,t){let i=n.name,r=i.length;for(ep.lastIndex=0;;){let s=ep.exec(i),a=ep.lastIndex,o=s[1],c=s[2]==="]",h=s[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===r){xg(t,h===void 0?new ip(o,n,e):new rp(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new sp(o),xg(t,d)),t=d}}}var go=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);gS(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function _g(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var vS=37297,xS=0;function _S(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var yg=new nt;function yS(n){St._getMatrix(yg,St.workingColorSpace,n);let e=`mat3( ${yg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Jo:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function bg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+_S(n.getShaderSource(e),o)}else return s}function bS(n,e){let t=yS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wS={[Sd]:"Linear",[Md]:"Reinhard",[Td]:"Cineon",[Ad]:"ACESFilmic",[Rd]:"AgX",[Cd]:"Neutral",[Ed]:"Custom"};function SS(n,e){let t=wS[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var du=new V;function MS(){St.getLuminanceCoefficients(du);let n=du.x.toFixed(4),e=du.y.toFixed(4),t=du.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wl).join(`
`)}function AS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ES(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wl(n){return n!==""}function wg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var RS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ap(n){return n.replace(RS,CS)}function CS(n,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ap(t)}var IS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mg(n){return n.replace(IS,PS)}function PS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var LS={[ul]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function DS(n){return LS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var NS={[Ss]:"ENVMAP_MODE_REFRACTION"};function US(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":NS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kS={[wd]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[W0]:"ENVMAP_BLENDING_ADD"};function FS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kS[n.combine]||"ENVMAP_BLENDING_NONE"}function OS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=DS(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=US(t),d=FS(t),u=TS(t),p=AS(s),g=r.createProgram(),S,v,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wl).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wl).join(`
`),v.length>0&&(v+=`
`)):(S=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wl).join(`
`),v=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?xt.tonemapping_pars_fragment:"",t.toneMapping!==Tr?SS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,bS("linearToOutputTexel",t.outputColorSpace),MS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wl).join(`
`)),a=ap(a),a=wg(a,t),a=Sg(a,t),o=ap(o),o=wg(o,t),o=Sg(o,t),a=Mg(a),o=Mg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",t.glslVersion===Ts?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ts?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=m+S+a,I=m+v+o,R=_g(r,r.VERTEX_SHADER,M),P=_g(r,r.FRAGMENT_SHADER,I);r.attachShader(g,R),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(U){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(g)||"",J=r.getShaderInfoLog(R)||"",z=r.getShaderInfoLog(P)||"",X=O.trim(),K=J.trim(),ie=z.trim(),Y=!0,ae=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,R,P);else{let $=bg(r,R,"vertex"),oe=bg(r,P,"fragment");$e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+$+`
`+oe)}else X!==""?tt("WebGLProgram: Program Info Log:",X):(K===""||ie==="")&&(ae=!1);ae&&(U.diagnostics={runnable:Y,programLog:X,vertexShader:{log:K,prefix:S},fragmentShader:{log:ie,prefix:v}})}r.deleteShader(R),r.deleteShader(P),x=new go(r,g),A=ES(r,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,vS)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=P,this}var BS=0,op=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lp(e),t.set(e,i)),i}},lp=class{constructor(e){this.id=BS++,this.code=e,this.usedTimes=0}};function zS(n){return n===Ms||n===xl||n===_l}function VS(n,e,t,i,r,s){let a=new ao,o=new op,c=new Set,h=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,A,B,U,O,J){let z=U.fog,X=O.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,ie=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||K,ie),ae=u[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&tt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ce=oe!==void 0?oe.length:0,ke=0;X.morphAttributes.position!==void 0&&(ke=1),X.morphAttributes.normal!==void 0&&(ke=2),X.morphAttributes.color!==void 0&&(ke=3);let ct,ne,we,Fe;if(ae){let Ee=Cr[ae];ct=Ee.vertexShader,ne=Ee.fragmentShader}else{ct=x.vertexShader,ne=x.fragmentShader;let Ee=o.getVertexShaderStage(x),vt=o.getFragmentShaderStage(x);o.update(x,Ee,vt),we=Ee.id,Fe=vt.id}let Ye=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),st=O.isInstancedMesh===!0,fn=O.isBatchedMesh===!0,Je=!!x.map,kt=!!x.matcap,Wt=!!Y,Et=Wt&&Y.isPMREMTexture===!0,Bn=!!x.aoMap,dn=!!x.lightMap,Fi=!!x.bumpMap&&x.wireframe===!1,nn=!!x.normalMap,ji=!!x.displacementMap,zn=!!x.emissiveMap,Mi=!!x.metalnessMap,Oi=!!x.roughnessMap,Bi=x.anisotropy>0,F=x.clearcoat>0,zi=x.diffuseRoughness>0,rn=x.dispersion>0,sn=x.retroreflectivity>0,xe=x.iridescence>0,En=x.sheen>0,Ke=x.transmission>0,at=Bi&&!!x.anisotropyMap,C=F&&!!x.clearcoatMap,b=F&&!!x.clearcoatNormalMap,G=F&&!!x.clearcoatRoughnessMap,le=zi&&!!x.diffuseRoughnessMap,re=xe&&!!x.iridescenceMap,ge=xe&&!!x.iridescenceThicknessMap,_e=En&&!!x.sheenColorMap,ee=En&&!!x.sheenRoughnessMap,te=!!x.specularMap,ve=!!x.specularColorMap,Oe=!!x.specularIntensityMap,N=Ke&&!!x.transmissionMap,j=Ke&&!!x.thicknessMap,ce=!!x.gradientMap,pe=!!x.alphaMap,Se=x.alphaTest>0,Ae=!!x.alphaHash,je=!!x.extensions,he=Tr;x.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(he=n.toneMapping);let mt=Et?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,qe={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:ct,fragmentShader:ne,defines:x.defines,customVertexShaderID:we,customFragmentShaderID:Fe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:fn,batchingColor:fn&&O._colorsTexture!==null,instancing:st,instancingColor:st&&O.instanceColor!==null,instancingMorph:st&&O.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Je,matcap:kt,envMap:Wt,envMapMode:Wt&&Y.mapping,envMapPMREM:Et,envMapMaxLod:Et?mt.length-1:null,envMapSize:Et?mt[0].width:null,aoMap:Bn,lightMap:dn,bumpMap:Fi,normalMap:nn,displacementMap:ji,emissiveMap:zn,normalMapObjectSpace:nn&&x.normalMapType===Y0,normalMapTangentSpace:nn&&x.normalMapType===Bd,packedNormalMap:nn&&x.normalMapType===Bd&&zS(x.normalMap.format),metalnessMap:Mi,roughnessMap:Oi,anisotropy:Bi,anisotropyMap:at,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:zi,diffuseRoughnessMap:le,dispersion:rn,retroreflection:sn,iridescence:xe,iridescenceMap:re,iridescenceThicknessMap:ge,sheen:En,sheenColorMap:_e,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ve,specularIntensityMap:Oe,transmission:Ke,transmissionMap:N,thicknessMap:j,gradientMap:ce,opaque:x.transparent===!1&&x.blending===po&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:Ae,combine:x.combine,mapUv:Je&&p(x.map.channel),aoMapUv:Bn&&p(x.aoMap.channel),lightMapUv:dn&&p(x.lightMap.channel),bumpMapUv:Fi&&p(x.bumpMap.channel),normalMapUv:nn&&p(x.normalMap.channel),displacementMapUv:ji&&p(x.displacementMap.channel),emissiveMapUv:zn&&p(x.emissiveMap.channel),metalnessMapUv:Mi&&p(x.metalnessMap.channel),roughnessMapUv:Oi&&p(x.roughnessMap.channel),anisotropyMapUv:at&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ee&&p(x.sheenRoughnessMap.channel),specularMapUv:te&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:Oe&&p(x.specularIntensityMap.channel),transmissionMapUv:N&&p(x.transmissionMap.channel),thicknessMapUv:j&&p(x.thicknessMap.channel),alphaMapUv:pe&&p(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(nn||Bi),vertexNormals:!!X.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Je||pe),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||X.attributes.normal===void 0&&nn===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:ke,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Je&&x.map.isVideoTexture===!0&&St.getTransfer(x.map.colorSpace)===Vt,decodeVideoTextureEmissive:zn&&x.emissiveMap.isVideoTexture===!0&&St.getTransfer(x.emissiveMap.colorSpace)===Vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||fn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function S(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)A.push(B),A.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(v(A,x),m(A,x)),A.push(x.customProgramCacheKey),A.join()}function v(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function m(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let A=u[x.type],B;if(A){let U=Cr[A];B=ag.clone(U.uniforms)}else B=x.uniforms;return B}function I(x,A){let B=f.get(A);return B!==void 0?++B.usedTimes:(B=new OS(n,A,x,r),h.push(B),f.set(A,B)),B}function R(x){if(--x.usedTimes===0){let A=h.indexOf(x);h[A]=h[h.length-1],h.pop(),f.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:M,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:T}}function GS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function HS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ag(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Eg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,S,v,m){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:v,group:m},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=v,M.group=m),e++,M}function c(u,p,g,S,v,m,M){M.reversedDepth===!0&&(v=-v);let I=o(u,p,g,S,v,m);g.transmission>0?i.push(I):g.transparent===!0?r.push(I):t.push(I)}function h(u,p,g,S,v,m){let M=o(u,p,g,S,v,m);g.transmission>0?i.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||HS),i.length>1&&i.sort(p||Ag),r.length>1&&r.sort(p||Ag)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:h,finish:d,sort:f}}function WS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Eg,n.set(i,[a])):r>=s.length?(a=new Eg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function qS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Nt};break;case"SpotLight":t={position:new V,direction:new V,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function XS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var YS=0;function ZS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function JS(n){let e=new qS,t=XS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Ot,a=new Ot;function o(h){let f=0,d=0,u=0,p=0,g=0,S=0,v=0,m=0,M=0,I=0,R=0,P=0,T=0,x=0,A=0,B=0;h.sort(ZS);for(let O=0,J=h.length;O<J;O++){let z=h[O],X=z.color,K=z.intensity,ie=z.distance,Y=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ms?Y=z.shadow.map.texture:Y=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=X.r*K,d+=X.g*K,u+=X.b*K;else if(z.isSunLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=oe,i.sunShadowMap[g]=Y;let Ce=$.getViewportCount();for(let ke=0;ke<Ce;ke++)i.sunShadowMatrix[S+ke]=$.getMatrix(ke),i.sunShadowCascade[S+ke]=$._cascadeData[ke];S+=Ce,g++}i.sun[p]=ae,p++}else if(z.isDirectionalLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.directionalShadow[v]=oe,i.directionalShadowMap[v]=Y,i.directionalShadowMatrix[v]=z.shadow.matrix,P++}i.directional[v]=ae,v++}else if(z.isSpotLight){let ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(X).multiplyScalar(K),ae.distance=ie,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,i.spot[M]=ae;let $=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,$.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[M]=$.matrix,z.castShadow){let oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.spotShadow[M]=oe,i.spotShadowMap[M]=Y,x++}M++}else if(z.isRectAreaLight){let ae=e.get(z);ae.color.copy(X).multiplyScalar(K),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),i.rectArea[I]=ae,I++}else if(z.isPointLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,oe.shadowCameraNear=$.camera.near,oe.shadowCameraFar=$.camera.far,i.pointShadow[m]=oe,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=z.shadow.matrix,T++}i.point[m]=ae,m++}else if(z.isHemisphereLight){let ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(K),ae.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[R]=ae,R++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==p||U.directionalLength!==v||U.pointLength!==m||U.spotLength!==M||U.rectAreaLength!==I||U.hemiLength!==R||U.numSunShadows!==g||U.numDirectionalShadows!==P||U.numPointShadows!==T||U.numSpotShadows!==x||U.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=v,i.spot.length=M,i.rectArea.length=I,i.point.length=m,i.hemi.length=R,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,U.sunLength=p,U.directionalLength=v,U.pointLength=m,U.spotLength=M,U.rectAreaLength=I,U.hemiLength=R,U.numSunShadows=g,U.numDirectionalShadows=P,U.numPointShadows=T,U.numSpotShadows=x,U.numSpotMaps=A,i.version=YS++)}function c(h,f){let d=0,u=0,p=0,g=0,S=0,v=0,m=f.matrixWorldInverse;for(let M=0,I=h.length;M<I;M++){let R=h[M];if(R.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),d++}else if(R.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),u++}else if(R.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),g++}else if(R.isRectAreaLight){let P=i.rectArea[S];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(R.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(R.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),p++}else if(R.isHemisphereLight){let P=i.hemi[v];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Rg(n){let e=new JS(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function $S(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Rg(n),e.set(r,[o])):s>=a.length?(o=new Rg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var KS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jS=`uniform sampler2D shadow_pass;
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
}`,QS=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],eM=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Cg=new Ot,bl=new V,tp=new V;function tM(n,e,t){let i=new js,r=new Mt,s=new Mt,a=new Qt,o=new dh,c=new ph,h={},f=t.maxTextureSize,d={[ws]:si,[si]:ws,[ai]:ai},u=new Mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:KS,fragmentShader:jS}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new fi;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new it(g,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ul;let m=this.type;this.render=function(T,x,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===M0&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ul);let B=n.getRenderTarget(),U=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),J=n.state;J.setBlending(Qs),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let z=m!==this.type;z&&x.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=T.length;X<K;X++){let ie=T[X],Y=ie.shadow;if(Y===void 0){tt("WebGLShadowMap:",ie,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ae=Y.getFrameExtents();r.multiply(ae),s.copy(Y.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ae.x),r.x=s.x*ae.x,Y.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ae.y),r.y=s.y*ae.y,Y.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===fo){if(ie.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Ri(r.x,r.y,{format:Ms,type:or,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),Y.map.texture.name=ie.name+".shadowMap",Y.map.depthTexture=new qr(r.x,r.y,Wi),Y.map.depthTexture.name=ie.name+".shadowMapDepth",Y.map.depthTexture.format=br,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ln,Y.map.depthTexture.magFilter=ln}else ie.isPointLight?(Y.map=new Sl(r.x),Y.map.depthTexture=new sl(r.x,ar)):(Y.map=new Ri(r.x,r.y),Y.map.depthTexture=new qr(r.x,r.y,ar)),Y.map.depthTexture.name=ie.name+".shadowMap",Y.map.depthTexture.format=br,this.type===ul?(Y.map.depthTexture.compareFunction=$?Vd:zd,Y.map.depthTexture.minFilter=Vn,Y.map.depthTexture.magFilter=Vn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=ln,Y.map.depthTexture.magFilter=ln);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let oe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();ie.isPointLight!==!0&&Y.updateMatrices(ie,A);let Ce=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:A.layers;for(let ke=0;ke<oe;ke++){let ct=Y.getCamera(ke);if(ie.isPointLight){let ne=Y.camera,we=Y.matrix,Fe=ie.distance||ne.far;Fe!==ne.far&&(ne.far=Fe,ne.updateProjectionMatrix()),bl.setFromMatrixPosition(ie.matrixWorld),ne.position.copy(bl),tp.copy(ne.position),tp.add(QS[ke]),ne.up.copy(eM[ke]),ne.lookAt(tp),ne.updateMatrixWorld(),we.makeTranslation(-bl.x,-bl.y,-bl.z),Cg.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Cg,ne.coordinateSystem,ne.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,ke),n.clear();else{ke===0&&(n.setRenderTarget(Y.map),n.clear());let ne=Y.getViewport(ke);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),J.viewport(a)}i=Y.getFrustum(ke),R(x,A,ct,ie,Ce,this.type)}Y.isPointLightShadow!==!0&&this.type===fo&&M(Y,A),Y.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(B,U,O)};function M(T,x){let A=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ri(r.x,r.y,{format:Ms,type:or}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,A,u,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,A,p,S,null)}function I(T,x,A,B){let U=null,O=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)U=O;else if(U=A.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let J=U.uuid,z=x.uuid,X=h[J];X===void 0&&(X={},h[J]=X);let K=X[z];K===void 0&&(K=U.clone(),X[z]=K,x.addEventListener("dispose",P)),U=K}if(U.visible=x.visible,U.wireframe=x.wireframe,B===fo?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:d[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let J=n.properties.get(U);J.light=A}return U}function R(T,x,A,B,U,O){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===fo)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let X=e.update(T),K=T.material;if(Array.isArray(K)){let ie=X.groups;for(let Y=0,ae=ie.length;Y<ae;Y++){let $=ie[Y],oe=K[$.materialIndex];if(oe&&oe.visible){let Ce=I(T,oe,B,O);T.onBeforeShadow(n,T,x,A,X,Ce,$),n.renderBufferDirect(A,null,X,Ce,T,$),T.onAfterShadow(n,T,x,A,X,Ce,$)}}}else if(K.visible){let ie=I(T,K,B,O);T.onBeforeShadow(n,T,x,A,X,ie,null),n.renderBufferDirect(A,null,X,ie,T,null),T.onAfterShadow(n,T,x,A,X,ie,null)}}let z=T.children;for(let X=0,K=z.length;X<K;X++)R(z[X],x,A,B,U,O)}function P(T){T.target.removeEventListener("dispose",P);for(let A in h){let B=h[A],U=T.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function nM(n,e){function t(){let N=!1,j=new Qt,ce=null,pe=new Qt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!N&&(n.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){N=Se},setClear:function(Se,Ae,je,he,mt){mt===!0&&(Se*=he,Ae*=he,je*=he),j.set(Se,Ae,je,he),pe.equals(j)===!1&&(n.clearColor(Se,Ae,je,he),pe.copy(j))},reset:function(){N=!1,ce=null,pe.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,ce=null,pe=null,Se=null;return{setReversed:function(Ae){if(j!==Ae){let je=e.get("EXT_clip_control");Ae?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),j=Ae;let he=Se;Se=null,this.setClear(he)}},getReversed:function(){return j},setTest:function(Ae){Ae?Me(n.DEPTH_TEST):st(n.DEPTH_TEST)},setMask:function(Ae){ce!==Ae&&!N&&(n.depthMask(Ae),ce=Ae)},setFunc:function(Ae){if(j&&(Ae=rg[Ae]),pe!==Ae){switch(Ae){case Qc:n.depthFunc(n.NEVER);break;case eh:n.depthFunc(n.ALWAYS);break;case th:n.depthFunc(n.LESS);break;case no:n.depthFunc(n.LEQUAL);break;case nh:n.depthFunc(n.EQUAL);break;case ih:n.depthFunc(n.GEQUAL);break;case rh:n.depthFunc(n.GREATER);break;case sh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Ae}},setLocked:function(Ae){N=Ae},setClear:function(Ae){Se!==Ae&&(Se=Ae,j&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){N=!1,ce=null,pe=null,Se=null,j=!1}}}function r(){let N=!1,j=null,ce=null,pe=null,Se=null,Ae=null,je=null,he=null,mt=null;return{setTest:function(qe){N||(qe?Me(n.STENCIL_TEST):st(n.STENCIL_TEST))},setMask:function(qe){j!==qe&&!N&&(n.stencilMask(qe),j=qe)},setFunc:function(qe,Ee,vt){(ce!==qe||pe!==Ee||Se!==vt)&&(n.stencilFunc(qe,Ee,vt),ce=qe,pe=Ee,Se=vt)},setOp:function(qe,Ee,vt){(Ae!==qe||je!==Ee||he!==vt)&&(n.stencilOp(qe,Ee,vt),Ae=qe,je=Ee,he=vt)},setLocked:function(qe){N=qe},setClear:function(qe){mt!==qe&&(n.clearStencil(qe),mt=qe)},reset:function(){N=!1,j=null,ce=null,pe=null,Se=null,Ae=null,je=null,he=null,mt=null}}}let s=new t,a=new i,o=new r,c={},h=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],S=null,v=!1,m=null,M=null,I=null,R=null,P=null,T=null,x=null,A=new Nt(0,0,0),B=0,U=!1,O=null,J=null,z=null,X=null,K=null,ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ae=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=ae>=2);let oe=null,Ce={},ke=n.getParameter(n.SCISSOR_BOX),ct=n.getParameter(n.VIEWPORT),ne=new Qt().fromArray(ke),we=new Qt().fromArray(ct);function Fe(N,j,ce,pe){let Se=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(N,Ae),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ce;je++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(j+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ae}let Ye={};Ye[n.TEXTURE_2D]=Fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=Fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(no),nn(!1),ji(vd),Me(n.CULL_FACE),dn(Qs);function Me(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function st(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function fn(N,j){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[N]===j?!1:(n.bindFramebuffer(N,j),u[N]=j,!0)}function Je(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function kt(N,j){let ce=g,pe=!1;if(N){ce=p.get(j),ce===void 0&&(ce=[],p.set(j,ce));let Se=N.textures;if(ce.length!==Se.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,je=Se.length;Ae<je;Ae++)ce[Ae]=n.COLOR_ATTACHMENT0+Ae;ce.length=Se.length,pe=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ce)}function Wt(N){return S!==N?(n.useProgram(N),S=N,!0):!1}let Et={[ta]:n.FUNC_ADD,[A0]:n.FUNC_SUBTRACT,[E0]:n.FUNC_REVERSE_SUBTRACT};Et[R0]=n.MIN,Et[C0]=n.MAX;let Bn={[I0]:n.ZERO,[P0]:n.ONE,[L0]:n.SRC_COLOR,[yd]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[k0]:n.DST_COLOR,[N0]:n.DST_ALPHA,[D0]:n.ONE_MINUS_SRC_COLOR,[bd]:n.ONE_MINUS_SRC_ALPHA,[F0]:n.ONE_MINUS_DST_COLOR,[U0]:n.ONE_MINUS_DST_ALPHA,[B0]:n.CONSTANT_COLOR,[z0]:n.ONE_MINUS_CONSTANT_COLOR,[V0]:n.CONSTANT_ALPHA,[G0]:n.ONE_MINUS_CONSTANT_ALPHA};function dn(N,j,ce,pe,Se,Ae,je,he,mt,qe){if(N===Qs){v===!0&&(st(n.BLEND),v=!1);return}if(v===!1&&(Me(n.BLEND),v=!0),N!==T0){if(N!==m||qe!==U){if((M!==ta||P!==ta)&&(n.blendEquation(n.FUNC_ADD),M=ta,P=ta),qe)switch(N){case po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.ONE,n.ONE);break;case xd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _d:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",N);break}else switch(N){case po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xd:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _d:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",N);break}I=null,R=null,T=null,x=null,A.set(0,0,0),B=0,m=N,U=qe}return}Se=Se||j,Ae=Ae||ce,je=je||pe,(j!==M||Se!==P)&&(n.blendEquationSeparate(Et[j],Et[Se]),M=j,P=Se),(ce!==I||pe!==R||Ae!==T||je!==x)&&(n.blendFuncSeparate(Bn[ce],Bn[pe],Bn[Ae],Bn[je]),I=ce,R=pe,T=Ae,x=je),(he.equals(A)===!1||mt!==B)&&(n.blendColor(he.r,he.g,he.b,mt),A.copy(he),B=mt),m=N,U=!1}function Fi(N,j){N.side===ai?st(n.CULL_FACE):Me(n.CULL_FACE);let ce=N.side===si;j&&(ce=!ce),nn(ce),N.blending===po&&N.transparent===!1?dn(Qs):dn(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let pe=N.stencilWrite;o.setTest(pe),pe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Mi(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):st(n.SAMPLE_ALPHA_TO_COVERAGE)}function nn(N){O!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),O=N)}function ji(N){N!==w0?(Me(n.CULL_FACE),N!==J&&(N===vd?n.cullFace(n.BACK):N===S0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):st(n.CULL_FACE),J=N}function zn(N){N!==z&&(Y&&n.lineWidth(N),z=N)}function Mi(N,j,ce){N?(Me(n.POLYGON_OFFSET_FILL),(X!==j||K!==ce)&&(X=j,K=ce,a.getReversed()&&(j=-j,ce=-ce),n.polygonOffset(j,ce))):st(n.POLYGON_OFFSET_FILL)}function Oi(N){N?Me(n.SCISSOR_TEST):st(n.SCISSOR_TEST)}function Bi(N){N===void 0&&(N=n.TEXTURE0+ie-1),oe!==N&&(n.activeTexture(N),oe=N)}function F(N,j,ce){ce===void 0&&(oe===null?ce=n.TEXTURE0+ie-1:ce=oe);let pe=Ce[ce];pe===void 0&&(pe={type:void 0,texture:void 0},Ce[ce]=pe),(pe.type!==N||pe.texture!==j)&&(oe!==ce&&(n.activeTexture(ce),oe=ce),n.bindTexture(N,j||Ye[N]),pe.type=N,pe.texture=j)}function zi(){let N=Ce[oe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function rn(){try{n.compressedTexImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function sn(){try{n.compressedTexImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function xe(){try{n.texSubImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function En(){try{n.texSubImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function at(){try{n.compressedTexSubImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function G(){try{n.texImage2D(...arguments)}catch(N){$e("WebGLState:",N)}}function le(){try{n.texImage3D(...arguments)}catch(N){$e("WebGLState:",N)}}function re(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ge(N,j){d[N]!==j&&(n.pixelStorei(N,j),d[N]=j)}function _e(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function ee(N){we.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),we.copy(N))}function te(N,j){let ce=h.get(j);ce===void 0&&(ce=new WeakMap,h.set(j,ce));let pe=ce.get(N);pe===void 0&&(pe=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,pe,pe),ce.set(N,pe))}function ve(N,j,ce){let Se=h.get(j).get(N);c[Se]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ce),c[Se]=ce)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},oe=null,Ce={},u={},c={},p=new WeakMap,g=[],S=null,v=!1,m=null,M=null,I=null,R=null,P=null,T=null,x=null,A=new Nt(0,0,0),B=0,U=!1,O=null,J=null,z=null,X=null,K=null,ne.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Me,disable:st,bindFramebuffer:fn,getBoundFramebuffer:Je,drawBuffers:kt,useProgram:Wt,setBlending:dn,setMaterial:Fi,setFlipSided:nn,setCullFace:ji,setLineWidth:zn,setPolygonOffset:Mi,setScissorTest:Oi,activeTexture:Bi,bindTexture:F,unbindTexture:zi,compressedTexImage2D:rn,compressedTexImage3D:sn,texImage2D:G,texImage3D:le,pixelStorei:ge,getParameter:re,updateUBOMapping:te,uniformBlockBinding:ve,texStorage2D:C,texStorage3D:b,texSubImage2D:xe,texSubImage3D:En,compressedTexSubImage2D:Ke,compressedTexSubImage3D:at,scissor:_e,viewport:ee,reset:Oe}}function iM(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,S=new FinalizationRegistry(C=>g.delete(C)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return v?new OffscreenCanvas(C,b):Ko("canvas")}function M(C,b,G){let le=1,re=at(C);if((re.width>G||re.height>G)&&(le=G/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(le*re.width),_e=Math.floor(le*re.height);u===void 0&&(u=m(ge,_e));let ee=b?m(ge,_e):u;return ee.width=ge,ee.height=_e,ee.getContext("2d").drawImage(C,0,0,ge,_e),tt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+_e+")."),ee}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function I(C){return C.type===Wi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function R(C){n.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,b,G,le,re,ge=!1){if(C!==null){if(n[C]!==void 0)return n[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=b;if(b===n.RED&&(G===n.FLOAT&&(ee=n.R32F),G===n.HALF_FLOAT&&(ee=n.R16F),G===n.UNSIGNED_BYTE&&(ee=n.R8),G===n.UNSIGNED_SHORT&&_e&&(ee=_e.R16_EXT),G===n.SHORT&&_e&&(ee=_e.R16_SNORM_EXT)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.R8UI),G===n.UNSIGNED_SHORT&&(ee=n.R16UI),G===n.UNSIGNED_INT&&(ee=n.R32UI),G===n.BYTE&&(ee=n.R8I),G===n.SHORT&&(ee=n.R16I),G===n.INT&&(ee=n.R32I)),b===n.RG&&(G===n.FLOAT&&(ee=n.RG32F),G===n.HALF_FLOAT&&(ee=n.RG16F),G===n.UNSIGNED_BYTE&&(ee=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(ee=_e.RG16_EXT),G===n.SHORT&&_e&&(ee=_e.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RG8UI),G===n.UNSIGNED_SHORT&&(ee=n.RG16UI),G===n.UNSIGNED_INT&&(ee=n.RG32UI),G===n.BYTE&&(ee=n.RG8I),G===n.SHORT&&(ee=n.RG16I),G===n.INT&&(ee=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),G===n.UNSIGNED_INT&&(ee=n.RGB32UI),G===n.BYTE&&(ee=n.RGB8I),G===n.SHORT&&(ee=n.RGB16I),G===n.INT&&(ee=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),G===n.UNSIGNED_INT&&(ee=n.RGBA32UI),G===n.BYTE&&(ee=n.RGBA8I),G===n.SHORT&&(ee=n.RGBA16I),G===n.INT&&(ee=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGB16_EXT),G===n.SHORT&&_e&&(ee=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),b===n.RGBA){let te=ge?Jo:St.getTransfer(re);G===n.FLOAT&&(ee=n.RGBA32F),G===n.HALF_FLOAT&&(ee=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ee=te===Vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(ee=_e.RGBA16_EXT),G===n.SHORT&&_e&&(ee=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function x(C,b){let G;return C?b===null||b===ar||b===na?G=n.DEPTH24_STENCIL8:b===Wi?G=n.DEPTH32F_STENCIL8:b===mo&&(G=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ar||b===na?G=n.DEPTH_COMPONENT24:b===Wi?G=n.DEPTH_COMPONENT32F:b===mo&&(G=n.DEPTH_COMPONENT16),G}function A(C,b){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==ln&&C.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function B(C){let b=new WeakRef(C);i.get(C).__ref=b,g.add(b),S.register(C,b,b)}function U(C){let b=i.get(C).__ref;b!==void 0&&(g.delete(b),S.unregister(b))}function O(C){z(C.target)}function J(C){X(C.target)}function z(C){C.removeEventListener("dispose",O),U(C),ie(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function X(C){C.removeEventListener("dispose",J),U(C),ae(C)}function K(){for(let C of g){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?X(b):z(b))}g.clear(),d.clear()}function ie(C){let b=i.get(C);if(b.__webglInit===void 0)return;let G=C.source,le=p.get(G);if(le){let re=le[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&Y(C),Object.keys(le).length===0&&p.delete(G)}i.remove(C)}function Y(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let G=C.source,le=p.get(G);delete le[b.__cacheKey],a.memory.textures--}function ae(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&z(G),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let ge=0;ge<b.__webglFramebuffer[re].length;ge++)n.deleteFramebuffer(b.__webglFramebuffer[re][ge]);else n.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)n.deleteFramebuffer(b.__webglFramebuffer[re]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let le=C.textures;for(let re=0,ge=le.length;re<ge;re++){let _e=i.get(le[re]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(le[re])}i.remove(C)}let $=0;function oe(){$=0}function Ce(){return $}function ke(C){$=C}function ct(){let C=$;return C>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,C}function ne(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function we(C,b){let G=i.get(C);if(C.isVideoTexture&&En(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let le=C.image;if(le===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{dn(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function Fe(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){dn(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function Ye(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){dn(G,C,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function Me(C,b){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Fi(G,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let st={[io]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[ah]:n.MIRRORED_REPEAT},fn={[ln]:n.NEAREST,[Rh]:n.NEAREST_MIPMAP_NEAREST,[Pd]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[q0]:n.LINEAR_MIPMAP_NEAREST,[Ar]:n.LINEAR_MIPMAP_LINEAR},Je={[J0]:n.NEVER,[Gd]:n.ALWAYS,[$0]:n.LESS,[zd]:n.LEQUAL,[K0]:n.EQUAL,[Vd]:n.GEQUAL,[j0]:n.GREATER,[Q0]:n.NOTEQUAL};function kt(C,b){let G=b.magFilter,le=b.minFilter;if(b.type===Wi&&b.format!==br&&b.format!==Er&&e.has("OES_texture_float_linear")===!1&&((G!==ln||le!==ln&&le!==Rh)&&yr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ln,le=le!==ln&&le!==Vn&&b.mipmaps.length>0?Rh:ln),n.texParameteri(C,n.TEXTURE_WRAP_S,st[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,st[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,st[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,fn[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,fn[le]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Je[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ln||b.minFilter!==Pd&&b.minFilter!==Ar||b.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Wt(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",O),B(b));let le=b.source,re=p.get(le);re===void 0&&(re={},p.set(le,re));let ge=ne(b);if(ge!==C.__cacheKey){re[ge]===void 0&&(re[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ge].usedTimes++;let _e=re[C.__cacheKey];_e!==void 0&&(re[C.__cacheKey].usedTimes--,_e.usedTimes===0&&Y(b)),C.__cacheKey=ge,C.__webglTexture=re[ge].texture}return G}function Et(C,b,G){return Math.floor(Math.floor(C/G)/b)}function Bn(C,b,G,le){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,le,b.data);else{ge.sort((Oe,N)=>Oe.start-N.start);let _e=0;for(let Oe=1;Oe<ge.length;Oe++){let N=ge[_e],j=ge[Oe],ce=N.start+N.count,pe=Et(j.start,b.width,4),Se=Et(N.start,b.width,4);j.start<=ce+1&&pe===Se&&Et(j.start+j.count-1,b.width,4)===pe?N.count=Math.max(N.count,j.start+j.count-N.start):(++_e,ge[_e]=j)}ge.length=_e+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Oe=0,N=ge.length;Oe<N;Oe++){let j=ge[Oe],ce=Math.floor(j.start/4),pe=Math.ceil(j.count/4),Se=ce%b.width,Ae=Math.floor(ce/b.width),je=pe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,Se,Ae,je,he,G,le,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function dn(C,b,G){let le=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(le=n.TEXTURE_3D);let re=Wt(C,b),ge=b.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+G);let _e=i.get(ge);if(ge.version!==_e.__version||re===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let he=St.getPrimaries(St.workingColorSpace),mt=b.colorSpace===qi?null:St.getPrimaries(b.colorSpace),qe=b.colorSpace===qi||he===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let te=M(b.image,!1,r.maxTextureSize);te=Ke(b,te);let ve=s.convert(b.format,b.colorSpace),Oe=s.convert(b.type),N=T(b.internalFormat,ve,Oe,b.normalized,b.colorSpace,b.isVideoTexture);kt(le,b);let j,ce=b.mipmaps,pe=b.isVideoTexture!==!0,Se=_e.__version===void 0||re===!0,Ae=ge.dataReady,je=A(b,te);if(b.isDepthTexture)N=x(b.format===Er,b.type),Se&&(pe?t.texStorage2D(n.TEXTURE_2D,1,N,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,N,te.width,te.height,0,ve,Oe,null));else if(b.isDataTexture)if(ce.length>0){pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,N,ce[0].width,ce[0].height);for(let he=0,mt=ce.length;he<mt;he++)j=ce[he],pe?Ae&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,Oe,j.data):t.texImage2D(n.TEXTURE_2D,he,N,j.width,j.height,0,ve,Oe,j.data);b.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(n.TEXTURE_2D,je,N,te.width,te.height),Ae&&Bn(b,te,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,N,te.width,te.height,0,ve,Oe,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,N,ce[0].width,ce[0].height,te.depth);for(let he=0,mt=ce.length;he<mt;he++)if(j=ce[he],b.format!==Pi)if(ve!==null)if(pe){if(Ae)if(b.layerUpdates.size>0){let qe=Zd(j.width,j.height,b.format,b.type);for(let Ee of b.layerUpdates){let vt=j.data.subarray(Ee*qe/j.data.BYTES_PER_ELEMENT,(Ee+1)*qe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ee,j.width,j.height,1,ve,vt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,te.depth,ve,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,N,j.width,j.height,te.depth,0,j.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,te.depth,ve,Oe,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,N,j.width,j.height,te.depth,0,ve,Oe,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,N,ce[0].width,ce[0].height);for(let he=0,mt=ce.length;he<mt;he++)j=ce[he],b.format!==Pi?ve!==null?pe?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(n.TEXTURE_2D,he,N,j.width,j.height,0,j.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ae&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,Oe,j.data):t.texImage2D(n.TEXTURE_2D,he,N,j.width,j.height,0,ve,Oe,j.data)}else if(b.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,N,te.width,te.height,te.depth),Ae)if(b.layerUpdates.size>0){let he=Zd(te.width,te.height,b.format,b.type);for(let mt of b.layerUpdates){let qe=te.data.subarray(mt*he/te.data.BYTES_PER_ELEMENT,(mt+1)*he/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,mt,te.width,te.height,1,ve,Oe,qe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,Oe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,te.width,te.height,te.depth,0,ve,Oe,te.data);else if(b.isData3DTexture)pe?(Se&&t.texStorage3D(n.TEXTURE_3D,je,N,te.width,te.height,te.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,Oe,te.data)):t.texImage3D(n.TEXTURE_3D,0,N,te.width,te.height,te.depth,0,ve,Oe,te.data);else if(b.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(n.TEXTURE_2D,je,N,te.width,te.height);else{let he=te.width,mt=te.height;for(let qe=0;qe<je;qe++)t.texImage2D(n.TEXTURE_2D,qe,N,he,mt,0,ve,Oe,null),he>>=1,mt>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==he){he.appendChild(te),d.add(b),he.onpaint=vt=>{let Mn=vt.changedElements;for(let Qi of d)Mn.includes(Qi.image)&&(Qi.needsUpdate=!0)},he.requestPaint();return}let mt;try{mt=he.getElementImageDefaultSize(te)}catch(vt){if(vt.name!=="InvalidStateError")throw vt;he.requestPaint();return}let qe=Math.ceil(mt.width),Ee=Math.ceil(mt.height);if(qe===0||Ee===0)return;(Se||C.__width!==qe||C.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,qe,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=qe,C.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:qe,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(pe&&Se){let he=at(ce[0]);t.texStorage2D(n.TEXTURE_2D,je,N,he.width,he.height)}for(let he=0,mt=ce.length;he<mt;he++)j=ce[he],pe?Ae&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ve,Oe,j):t.texImage2D(n.TEXTURE_2D,he,N,ve,Oe,j);b.generateMipmaps=!1}else if(pe){if(Se){let he=at(te);t.texStorage2D(n.TEXTURE_2D,je,N,he.width,he.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,te)}else t.texImage2D(n.TEXTURE_2D,0,N,ve,Oe,te);I(b)&&b.mipmapsAutoUpdate===!0&&R(le),_e.__version=ge.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Fi(C,b,G){if(b.image.length!==6)return;let le=Wt(C,b),re=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ge=i.get(re);if(re.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let _e=St.getPrimaries(St.workingColorSpace),ee=b.colorSpace===qi?null:St.getPrimaries(b.colorSpace),te=b.colorSpace===qi||_e===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Oe=b.image[0]&&b.image[0].isDataTexture,N=[];for(let Ee=0;Ee<6;Ee++)!ve&&!Oe?N[Ee]=M(b.image[Ee],!0,r.maxCubemapSize):N[Ee]=Oe?b.image[Ee].image:b.image[Ee],N[Ee]=Ke(b,N[Ee]);let j=N[0],ce=s.convert(b.format,b.colorSpace),pe=s.convert(b.type),Se=T(b.internalFormat,ce,pe,b.normalized,b.colorSpace),Ae=b.isVideoTexture!==!0,je=ge.__version===void 0||le===!0,he=re.dataReady,mt=A(b,j);kt(n.TEXTURE_CUBE_MAP,b);let qe;if(b.isDepthTexture){if(Se=x(b.format===Er,b.type),je)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,j.width,j.height,0,ce,pe,null)}else if(ve){Ae&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Se,j.width,j.height);for(let Ee=0;Ee<6;Ee++){qe=N[Ee].mipmaps;for(let vt=0;vt<qe.length;vt++){let Mn=qe[vt];b.format!==Pi?ce!==null?Ae?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,Mn.width,Mn.height,ce,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,Se,Mn.width,Mn.height,0,Mn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,0,0,Mn.width,Mn.height,ce,pe,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt,Se,Mn.width,Mn.height,0,ce,pe,Mn.data)}}}else{if(qe=b.mipmaps,Ae&&je){qe.length>0&&mt++;let Ee=at(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,mt,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Oe){Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,N[Ee].width,N[Ee].height,ce,pe,N[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,N[Ee].width,N[Ee].height,0,ce,pe,N[Ee].data);for(let vt=0;vt<qe.length;vt++){let Qi=qe[vt].image[Ee].image;Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,Qi.width,Qi.height,ce,pe,Qi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,Se,Qi.width,Qi.height,0,ce,pe,Qi.data)}}else{Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ce,pe,N[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ce,pe,N[Ee]);for(let vt=0;vt<qe.length;vt++){let Mn=qe[vt];Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,0,0,ce,pe,Mn.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,vt+1,Se,ce,pe,Mn.image[Ee])}}}I(b)&&b.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),ge.__version=re.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function nn(C,b,G,le,re,ge){let _e=s.convert(G.format,G.colorSpace),ee=s.convert(G.type),te=T(G.internalFormat,_e,ee,G.normalized,G.colorSpace),ve=i.get(b),Oe=i.get(G);if(Oe.__renderTarget=b,!ve.__hasExternalTextures){let N=Math.max(1,b.width>>ge),j=Math.max(1,b.height>>ge);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,te,N,j,b.depth,0,_e,ee,null):t.texImage2D(re,ge,te,N,j,0,_e,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,re,Oe.__webglTexture,0,sn(b)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,re,Oe.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ji(C,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let le=b.depthTexture,re=le&&le.isDepthTexture?le.type:null,ge=x(b.stencilBuffer,re),_e=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,sn(b),ge,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,sn(b),ge,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ge,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,C)}else{let le=b.textures;for(let re=0;re<le.length;re++){let ge=le[re],_e=s.convert(ge.format,ge.colorSpace),ee=s.convert(ge.type),te=T(ge.internalFormat,_e,ee,ge.normalized,ge.colorSpace);xe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,sn(b),te,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,sn(b),te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,te,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zn(C,b,G){let le=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(b.depthTexture);re.__renderTarget=b;let ge=le?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),le?Me(b.depthTexture,0):we(b.depthTexture,0);let _e=re.__webglTexture,ee=sn(b),te=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ve=b.depthTexture.format===Er?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===br)xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,te,_e,0);else if(b.depthTexture.format===Er)xe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,te,_e,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,ve,te,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mi(C){let b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),le){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=le}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)zn(b.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?zn(b.__webglFramebuffer[0],C,0):zn(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[le]),b.__webglDepthbuffer[le]===void 0)b.__webglDepthbuffer[le]=n.createRenderbuffer(),ji(b.__webglDepthbuffer[le],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ji(b.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oi(C,b,G){let le=i.get(C);b!==void 0&&nn(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Mi(C)}function Bi(C){let b=C.texture,G=i.get(C),le=i.get(b);C.addEventListener("dispose",J),B(C);let re=C.textures,ge=C.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=b.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0){G.__webglFramebuffer[ee]=[];for(let te=0;te<b.mipmaps.length;te++)G.__webglFramebuffer[ee][te]=n.createFramebuffer()}else G.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let ee=0;ee<b.mipmaps.length;ee++)G.__webglFramebuffer[ee]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ee=0,te=re.length;ee<te;ee++){let ve=i.get(re[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ee=0;ee<re.length;ee++){let te=re[ee];G.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ee]);let ve=s.convert(te.format,te.colorSpace),Oe=s.convert(te.type),N=T(te.internalFormat,ve,Oe,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),j=sn(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,G.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),ji(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),kt(n.TEXTURE_CUBE_MAP,b);for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)nn(G.__webglFramebuffer[ee][te],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else nn(G.__webglFramebuffer[ee],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);I(b)?R(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ee=0,te=re.length;ee<te;ee++){let ve=re[ee],Oe=i.get(ve),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Oe.__webglTexture),kt(N,ve),nn(G.__webglFramebuffer,C,ve,n.COLOR_ATTACHMENT0+ee,N,0),I(ve)&&R(N)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,le.__webglTexture),kt(ee,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)nn(G.__webglFramebuffer[te],C,b,n.COLOR_ATTACHMENT0,ee,te);else nn(G.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,ee,0);I(b)?R(ee):b.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Mi(C)}function F(C){let b=C.textures;for(let G=0,le=b.length;G<le;G++){let re=b[G];if(I(re)&&re.mipmapsAutoUpdate===!0){let ge=P(C),_e=i.get(re).__webglTexture;t.bindTexture(ge,_e),R(ge),t.unbindTexture()}}}let zi=[];function rn(C){if(C.samples>0){if(xe(C)===!1){let b=C.textures,G=C.width,le=C.height,re=n.COLOR_BUFFER_BIT,ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(C),ee=b.length>1;if(ee)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Oe=i.get(b[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,G,le,0,0,G,le,re,n.NEAREST),c===!0&&(zi.length=0,zi.push(n.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&zi.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Oe=i.get(b[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function sn(C){return Math.min(r.maxSamples,C.samples)}function xe(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function En(C){let b=a.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function Ke(C,b){let G=C.colorSpace,le=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Js&&G!==qi&&(St.getTransfer(G)===Vt?(le!==Pi||re!==Ii)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),b}function at(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=ct,this.resetTextureUnits=oe,this.getTextureUnits=Ce,this.setTextureUnits=ke,this.setTexture2D=we,this.setTexture2DArray=Fe,this.setTexture3D=Ye,this.setTextureCube=Me,this.rebindTextures=Oi,this.setupRenderTarget=Bi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Mi,this.setupFrameBufferTexture=nn,this.useMultisampledRTT=xe,this.dispose=K}function rM(n,e){function t(i,r=qi){let s,a=St.getTransfer(r);if(i===Ii)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ph)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ud)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ld)return n.BYTE;if(i===Dd)return n.SHORT;if(i===mo)return n.UNSIGNED_SHORT;if(i===Ch)return n.INT;if(i===ar)return n.UNSIGNED_INT;if(i===Wi)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===kd)return n.ALPHA;if(i===Fd)return n.RGB;if(i===Pi)return n.RGBA;if(i===br)return n.DEPTH_COMPONENT;if(i===Er)return n.DEPTH_STENCIL;if(i===Od)return n.RED;if(i===Lh)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===Dh)return n.RG_INTEGER;if(i===Nh)return n.RGBA_INTEGER;if(i===pl||i===ml||i===gl||i===vl)if(a===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===pl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===pl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ml)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uh||i===kh||i===Fh||i===Oh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Uh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===kh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bh||i===zh||i===Vh||i===Gh||i===Hh||i===xl||i===Wh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Bh||i===zh)return a===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Vh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gh)return s.COMPRESSED_R11_EAC;if(i===Hh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xl)return s.COMPRESSED_RG11_EAC;if(i===Wh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qh||i===Xh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh||i===eu||i===tu||i===nu||i===iu||i===ru)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===qh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$h)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===eu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===nu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===iu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ru)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===su||i===au||i===ou)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===su)return a===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ou)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===lu||i===cu||i===_l||i===hu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===lu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var sM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aM=`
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

}`,cp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new al(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mr({vertexShader:sM,fragmentShader:aM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new ol(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hp=class extends wr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,h=null,f=null,d=null,u=null,p=null,g=null,S=typeof XRWebGLBinding<"u",v=new cp,m={},M=t.getContextAttributes(),I=null,R=null,P=[],T=[],x=new Mt,A=null,B=null,U=new ri;U.viewport=new Qt;let O=new ri;O.viewport=new Qt;let J=[U,O],z=new Ah,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let we=P[ne];return we===void 0&&(we=new oo,P[ne]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ne){let we=P[ne];return we===void 0&&(we=new oo,P[ne]=we),we.getGripSpace()},this.getHand=function(ne){let we=P[ne];return we===void 0&&(we=new oo,P[ne]=we),we.getHandSpace()};function ie(ne){let we=T.indexOf(ne.inputSource);if(we===-1)return;let Fe=P[we];Fe!==void 0&&(Fe.update(ne.inputSource,ne.frame,h||a),Fe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Y(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ae);for(let ne=0;ne<P.length;ne++){let we=T[ne];we!==null&&(T[ne]=null,P[ne].disconnect(we))}X=null,K=null,v.reset();for(let ne in m)delete m[ne];if(e.setRenderTarget(I),p=null,u=null,d=null,r=null,R=null,ct.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),B!==null){let ne=B.camera;ne.fov=B.fov,ne.zoom=B.zoom,ne.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ne){h=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Fe=null,Ye=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Fe=M.stencil?Er:br,Ye=M.stencil?na:ar);let st={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(st),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new Ri(u.textureWidth,u.textureHeight,{format:Pi,type:Ii,depthTexture:new qr(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Fe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new Ri(p.framebufferWidth,p.framebufferHeight,{format:Pi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(o),ct.setContext(r),ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ae(ne){for(let we=0;we<ne.removed.length;we++){let Fe=ne.removed[we],Ye=T.indexOf(Fe);Ye>=0&&(T[Ye]=null,P[Ye].disconnect(Fe))}for(let we=0;we<ne.added.length;we++){let Fe=ne.added[we],Ye=T.indexOf(Fe);if(Ye===-1){for(let st=0;st<P.length;st++)if(st>=T.length){T.push(Fe),Ye=st;break}else if(T[st]===null){T[st]=Fe,Ye=st;break}if(Ye===-1)break}let Me=P[Ye];Me&&Me.connect(Fe)}}function $(ne,we){we===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(we.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let we=ne.near,Fe=ne.far;v.texture!==null&&(v.depthNear>0&&(we=v.depthNear),v.depthFar>0&&(Fe=v.depthFar)),z.near=O.near=U.near=we,z.far=O.far=U.far=Fe,(X!==z.near||K!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,K=z.far),z.layers.mask=ne.layers.mask|6,U.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let Ye=ne.parent,Me=z.cameras;$(z,Ye);for(let st=0;st<Me.length;st++)$(Me[st],Ye);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&ne.isPerspectiveCamera&&(B={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,z,Ye)};function oe(ne,we,Fe){Fe===null?ne.matrix.copy(we.matrixWorld):(ne.matrix.copy(Fe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(we.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(we.projectionMatrix),ne.projectionMatrixInverse.copy(we.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=lh*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ne){c=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(ne){return m[ne]};let Ce=null;function ke(ne,we){if(f=we.getViewerPose(h||a),g=we,f!==null){let Fe=f.views;p!==null&&(e.setRenderTargetFramebuffer(R,p.framebuffer),e.setRenderTarget(R));let Ye=!1;Fe.length!==z.cameras.length&&(z.cameras.length=0,Ye=!0);for(let Je=0;Je<Fe.length;Je++){let kt=Fe[Je],Wt=null;if(p!==null)Wt=p.getViewport(kt);else{let Bn=d.getViewSubImage(u,kt);Wt=Bn.viewport,Je===0&&(e.setRenderTargetTextures(R,Bn.colorTexture,Bn.depthStencilTexture),e.setRenderTarget(R))}let Et=J[Je];Et===void 0&&(Et=new ri,Et.layers.enable(Je),Et.viewport=new Qt,J[Je]=Et),Et.matrix.fromArray(kt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(kt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Je===0&&(z.matrix.copy(Et.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ye===!0&&z.cameras.push(Et)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Je=d.getDepthInformation(Fe[0]);Je&&Je.isValid&&Je.texture&&v.init(Je,r.renderState)}if(Me&&Me.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Je=0;Je<Fe.length;Je++){let kt=Fe[Je].camera;if(kt){let Wt=m[kt];Wt||(Wt=new al,m[kt]=Wt);let Et=d.getCameraImage(kt);Wt.sourceTexture=Et}}}}for(let Fe=0;Fe<P.length;Fe++){let Ye=T[Fe],Me=P[Fe];Ye!==null&&Me!==void 0&&Me.update(Ye,we,h||a)}Ce&&Ce(ne,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let ct=new Ig;ct.setAnimationLoop(ke),this.setAnimationLoop=function(ne){Ce=ne},this.dispose=function(){}}},oM=new Ot,zg=new nt;zg.set(-1,0,0,0,1,0,0,0,1);function lM(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,qd(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,M,I,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(v,m):m.isMeshLambertMaterial?(s(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(v,m),d(v,m)):m.isMeshPhongMaterial?(s(v,m),f(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(v,m),u(v,m),m.isMeshPhysicalMaterial&&p(v,m,R)):m.isMeshMatcapMaterial?(s(v,m),g(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),S(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?c(v,m,M,I):m.isSpriteMaterial?h(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===si&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===si&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let M=e.get(m),I=M.envMap,R=M.envMapRotation;I&&(v.envMap.value=I,v.envMapRotation.value.setFromMatrix4(oM.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(zg),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,M,I){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*M,v.scale.value=I*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,M){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function S(v,m){let M=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function cM(n,e,t,i){let r={},s={};function a(M,I){let R=I.program;i.uniformBlockBinding(M,R,r[M.id])}function o(M,I){let R=r[M.id];R===void 0&&(g(M),R=c(M),r[M.id]=R,M.addEventListener("dispose",v));let P=I.program;i.updateUBOMapping(M,P);let T=e.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function c(M){let I=n.createBuffer(),R=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function h(M){let I=r[M.id],R=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,x=R.length;T<x;T++){let A=R[T];if(Array.isArray(A))for(let B=0,U=A.length;B<U;B++)f(A[B],T,B,P);else f(A,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,I,R,P){if(u(M,I,R,P)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let A=0;for(let B=0;B<x.length;B++){let U=x[B],O=S(U,!0);d(U,M.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function d(M,I,R){typeof M=="number"||typeof M=="boolean"?I[R]=M:M.isMatrix3?(I[R]=M.elements[0],I[R+1]=M.elements[1],I[R+2]=M.elements[2],I[R+3]=0,I[R+4]=M.elements[3],I[R+5]=M.elements[4],I[R+6]=M.elements[5],I[R+7]=0,I[R+8]=M.elements[6],I[R+9]=M.elements[7],I[R+10]=M.elements[8],I[R+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-R),R):M.toArray(I,R)}function u(M,I,R,P){let T=M.value,x=I+"_"+R;if(Array.isArray(T)){P[x]===void 0&&(P[x]=[]);let A=P[x],B=!1;for(let U=0;U<T.length;U++)p(T[U],A,U)===!0&&(B=!0);return B}return p(T,P,x)}function p(M,I,R){if(I[R]===void 0)return typeof M=="number"||typeof M=="boolean"?I[R]=M:ArrayBuffer.isView(M)?I[R]=M.slice():I[R]=M.clone(),!0;{let P=I[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return I[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function g(M){let I=M.uniforms,R=0,P=16;for(let x=0,A=I.length;x<A;x++){let B=Array.isArray(I[x])?I[x]:[I[x]];for(let U=0,O=B.length;U<O;U++){let J=B[U],z=Array.isArray(J.value)?J.value:[J.value],X=Array.isArray(I[x])||Array.isArray(J.value),K=R;for(let Y=0,ae=z.length;Y<ae;Y++){let $=z[Y],oe=S($,X),Ce=R%P,ke=Ce%oe.boundary,ct=Ce+ke;R+=ke,ct!==0&&P-ct<oe.storage&&(R+=P-ct),Y===0&&(K=R),R+=oe.storage}let ie=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ie((R-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}let T=R%P;return T>0&&(R+=P-T),M.__size=R,M.__cache={},this}function S(M,I){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function v(M){let I=M.target;I.removeEventListener("dispose",v),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:m}}var hM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Rr=null;function uM(){return Rr===null&&(Rr=new co(hM,16,16,Ms,or),Rr.name="DFG_LUT",Rr.minFilter=Vn,Rr.magFilter=Vn,Rr.wrapS=_r,Rr.wrapT=_r,Rr.generateMipmaps=!1,Rr.needsUpdate=!0),Rr}var vu=class{constructor(e={}){let{canvas:t=tg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ii}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let S=p,v=new Set([Nh,Dh,Lh]),m=new Set([Ii,ar,mo,na,Ih,Ph]),M=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,x=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,O=!1,J=null,z=null,X=null,K=null;this._outputColorSpace=Ei;let ie=0,Y=0,ae=null,$=-1,oe=null,Ce=new Qt,ke=new Qt,ct=null,ne=new Nt(0),we=0,Fe=t.width,Ye=t.height,Me=1,st=null,fn=null,Je=new Qt(0,0,Fe,Ye),kt=new Qt(0,0,Fe,Ye),Wt=!1,Et=new js,Bn=new fh,dn=!1,Fi=!1,nn=new Ot,ji=new V,zn=new Qt,Mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oi=!1;function Bi(){return ae===null?Me:1}let F=i;function zi(w,k){return t.getContext(w,k)}let rn,sn,xe,En,Ke,at,C,b,G,le,re,ge,_e,ee,te,ve,Oe,N,j,ce,pe,Se,Ae;try{let w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let k="webgl2";if(F=zi(k,w),F===null)throw zi(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(w){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),$e("WebGLRenderer: "+w.message),w}function je(){rn=new ww(F),rn.init(),pe=new rM(F,rn),sn=new uw(F,rn,e,pe),xe=new nM(F,rn),sn.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),z=F.createFramebuffer(),X=F.createFramebuffer(),K=F.createFramebuffer(),En=new Tw(F),Ke=new GS,at=new iM(F,rn,xe,Ke,sn,pe,En),C=new bw(U),b=new M_(F),Se=new cw(F,b),G=new Sw(F,b,En,Se),le=new Ew(F,G,b,Se,En),N=new Aw(F,sn,at),te=new fw(Ke),re=new VS(U,C,rn,sn,Se,te),ge=new lM(U,Ke),_e=new WS,ee=new $S(rn),Oe=new lw(U,C,xe,le,g,c),ve=new tM(U,le,sn),Ae=new cM(F,En,sn,xe),j=new hw(F,rn,En),ce=new Mw(F,rn,En),En.programs=re.programs,U.capabilities=sn,U.extensions=rn,U.properties=Ke,U.renderLists=_e,U.shadowMap=ve,U.state=xe,U.info=En}S!==Ii&&(B=new Cw(S,t.width,t.height,o,r,s));let he=new hp(U,F);this.xr=he,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=rn.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=rn.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w===void 0||w===Me||(Me=w,this.setSize(Fe,Ye,!1))},this.getSize=function(w){return w.set(Fe,Ye)},this.setSize=function(w,k,Z=!0){if(he.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Fe=w,Ye=k,t.width=Math.floor(w*Me),t.height=Math.floor(k*Me),Z===!0&&(t.style.width=w+"px",t.style.height=k+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Fe*Me,Ye*Me).floor()},this.setDrawingBufferSize=function(w,k,Z){Fe=w,Ye=k,Me=Z,t.width=Math.floor(w*Z),t.height=Math.floor(k*Z),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(S===Ii){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Ce)},this.getViewport=function(w){return w.copy(Je)},this.setViewport=function(w,k,Z,H){w.isVector4?Je.set(w.x,w.y,w.z,w.w):Je.set(w,k,Z,H),xe.viewport(Ce.copy(Je).multiplyScalar(Bi()).round())},this.getScissor=function(w){return w.copy(kt)},this.setScissor=function(w,k,Z,H){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,k,Z,H),xe.scissor(ke.copy(kt).multiplyScalar(Bi()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){xe.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){st=w},this.setTransparentSort=function(w){fn=w},this.getClearColor=function(w){return w.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,Z=!0){let H=0;if(w){let q=!1;if(ae!==null){let ye=ae.texture.format;q=v.has(ye)}if(q){let ye=ae.texture.type,ze=m.has(ye),be=Oe.getClearColor(),Le=Oe.getClearAlpha(),Ze=be.r,et=be.g,Rt=be.b;ze?(M[0]=Ze,M[1]=et,M[2]=Rt,M[3]=Le,F.clearBufferuiv(F.COLOR,0,M)):(I[0]=Ze,I[1]=et,I[2]=Rt,I[3]=Le,F.clearBufferiv(F.COLOR,0,I))}else H|=F.COLOR_BUFFER_BIT}k&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),J=w},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),B!==null&&B.dispose(),Oe.dispose(),_e.dispose(),ee.dispose(),at.dispose(),Ke.dispose(),C.dispose(),le.dispose(),G.dispose(),Se.dispose(),Ae.dispose(),re.dispose(),he.dispose(),he.removeEventListener("sessionstart",zm),he.removeEventListener("sessionend",Vm),Vs.stop()};function mt(w){w.preventDefault(),Hd("WebGLRenderer: Context Lost."),O=!0}function qe(){Hd("WebGLRenderer: Context Restored."),O=!1;let w=En.autoReset,k=ve.enabled,Z=ve.autoUpdate,H=ve.needsUpdate,q=ve.type;je(),En.autoReset=w,ve.enabled=k,ve.autoUpdate=Z,ve.needsUpdate=H,ve.type=q}function Ee(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function vt(w){let k=w.target;k.removeEventListener("dispose",vt),Mn(k)}function Mn(w){Qi(w),Ke.remove(w)}function Qi(w){let k=Ke.get(w).programs;k!==void 0&&(k.forEach(function(Z){re.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,Z,H,q,ye){k===null&&(k=Mi);let ze=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=Nx(w,k,Z,H,q);xe.setMaterial(H,ze);let Le=Z.index,Ze=1;if(H.wireframe===!0){if(Le=G.getWireframeAttribute(Z),Le===void 0)return;Ze=2}let et=Z.drawRange,Rt=Z.attributes.position,He=et.start*Ze,wt=(et.start+et.count)*Ze;ye!==null&&(He=Math.max(He,ye.start*Ze),wt=Math.min(wt,(ye.start+ye.count)*Ze)),Le!==null?(He=Math.max(He,0),wt=Math.min(wt,Le.count)):Rt!=null&&(He=Math.max(He,0),wt=Math.min(wt,Rt.count));let pn=wt-He;if(pn<0||pn===1/0)return;Se.setup(q,H,be,Z,Le);let Yt,qt=j;if(Le!==null&&(Yt=b.get(Le),qt=ce,qt.setIndex(Yt)),q.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*Bi()),qt.setMode(F.LINES)):qt.setMode(F.TRIANGLES);else if(q.isLine){let $n=H.linewidth;$n===void 0&&($n=1),xe.setLineWidth($n*Bi()),q.isLineSegments?qt.setMode(F.LINES):q.isLineLoop?qt.setMode(F.LINE_LOOP):qt.setMode(F.LINE_STRIP)}else q.isPoints?qt.setMode(F.POINTS):q.isSprite&&qt.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(rn.get("WEBGL_multi_draw"))qt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let $n=q._multiDrawStarts,Ve=q._multiDrawCounts,ii=q._multiDrawCount,Ft=Le?b.get(Le).bytesPerElement:1,Gs=Ke.get(H).currentProgram.getUniforms();for(let Kn=0;Kn<ii;Kn++)Gs.setValue(F,"_gl_DrawID",Kn),qt.render($n[Kn]/Ft,Ve[Kn])}else if(q.isInstancedMesh)qt.renderInstances(He,pn,q.count);else if(Z.isInstancedBufferGeometry){let $n=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ve=Math.min(Z.instanceCount,$n);qt.renderInstances(He,pn,Ve)}else qt.render(He,pn)};function Bm(w,k,Z,H){J!==null&&w.isNodeMaterial&&J.setObject(H,w),dn===!0&&te.setState(w,Z,!1),w.transparent===!0&&w.side===ai&&w.forceSinglePass===!1?(w.side=si,w.needsUpdate=!0,Ho(w,k,H),w.side=ws,w.needsUpdate=!0,Ho(w,k,H),w.side=ai):Ho(w,k,H)}this.compile=function(w,k,Z=null){Z===null&&(Z=w),J!==null&&J.renderStart(w,k,Z),T=ee.get(Z),T.init(k),A.push(T),Z.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),w!==Z&&w.traverseVisible(function(q){q.isLight&&q.layers.test(k.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),J!==null&&J.updateLights(T.state.lightsArray),Fi=this.localClippingEnabled,dn=te.init(this.clippingPlanes,Fi),dn===!0&&te.setGlobalState(this.clippingPlanes,k),J!==null&&ve.render(T.state.shadowsArray,Z,k);let H=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let ze=0;ze<ye.length;ze++){let be=ye[ze];Bm(be,Z,k,q),H.add(be)}else Bm(ye,Z,k,q),H.add(ye)}),T=A.pop(),J!==null&&J.renderEnd(),H},this.compileAsync=function(w,k,Z=null){let H=this.compile(w,k,Z);return new Promise(q=>{function ye(){if(H.forEach(function(ze){let Le=Ke.get(ze).currentProgram;(Le===void 0||Le.isReady())&&H.delete(ze)}),H.size===0){q(w);return}setTimeout(ye,10)}rn.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Of=null;function Lx(w){Of&&Of(w)}function zm(){Vs.stop()}function Vm(){Vs.start()}let Vs=new Ig;Vs.setAnimationLoop(Lx),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(w){Of=w,he.setAnimationLoop(w),w===null?Vs.stop():Vs.start()},he.addEventListener("sessionstart",zm),he.addEventListener("sessionend",Vm),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;J!==null&&J.renderStart(w,k);let Z=he.enabled===!0&&he.isPresenting===!0,H=B!==null&&(ae===null||Z)&&B.begin(U,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),w.isScene===!0&&w.onBeforeRender(U,w,k,ae),T=ee.get(w,A.length),T.init(k),T.state.textureUnits=at.getTextureUnits(),A.push(T),nn.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Bn.setFromArrayCamera(k):Et.setFromProjectionMatrix(nn,Gi,k.reversedDepth),Fi=this.localClippingEnabled,dn=te.init(this.clippingPlanes,Fi),P=_e.get(w,x.length),P.init(),x.push(P),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ze=U.xr.getDepthSensingMesh();ze!==null&&Bf(ze,k,-1/0,U.sortObjects)}Bf(w,k,0,U.sortObjects),P.finish(),J!==null&&J.updateLights(T.state.lightsArray),U.sortObjects===!0&&P.sort(st,fn),Oi=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Oi&&Oe.addToRenderList(P,w),this.info.autoReset===!0&&this.info.reset(),dn===!0&&te.beginShadows();let q=T.state.shadowsArray;if(ve.render(q,w,k),dn===!0&&te.endShadows(),(H&&B.hasRenderPass())===!1){let ze=P.opaque,be=P.transmissive;if(T.setupLights(),k.isArrayCamera){let Le=k.cameras;if(be.length>0)for(let Ze=0,et=Le.length;Ze<et;Ze++){let Rt=Le[Ze];Hm(ze,be,w,Rt)}Oi&&Oe.render(w);for(let Ze=0,et=Le.length;Ze<et;Ze++){let Rt=Le[Ze];Gm(P,w,Rt,Rt.viewport)}}else be.length>0&&Hm(ze,be,w,k),Oi&&Oe.render(w),Gm(P,w,k)}ae!==null&&Y===0&&(at.updateMultisampleRenderTarget(ae),at.updateRenderTargetMipmap(ae)),H&&B.end(U),w.isScene===!0&&w.onAfterRender(U,w,k),Se.resetDefaultState(),$=-1,oe=null,A.pop(),A.length>0?(T=A[A.length-1],at.setTextureUnits(T.state.textureUnits),dn===!0&&te.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,J!==null&&J.renderEnd()};function Bf(w,k,Z,H){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let ze=k.isArrayCamera?Bn:Et;if(!w.frustumCulled||w.intersectsFrustum(ze)){H&&zn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nn);let be=le.update(w),Le=w.material;Le.visible&&P.push(w,be,Le,Z,zn.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let ze=k.isArrayCamera?Bn:Et;if(!w.frustumCulled||w.intersectsFrustum(ze)){let be=le.update(w),Le=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zn.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),zn.copy(be.boundingSphere.center)),zn.applyMatrix4(w.matrixWorld).applyMatrix4(nn)),Array.isArray(Le)){let Ze=be.groups;for(let et=0,Rt=Ze.length;et<Rt;et++){let He=Ze[et],wt=Le[He.materialIndex];wt&&wt.visible&&P.push(w,be,wt,Z,zn.z,He,k)}}else Le.visible&&P.push(w,be,Le,Z,zn.z,null,k)}}}let ye=w.children;for(let ze=0,be=ye.length;ze<be;ze++)Bf(ye[ze],k,Z,H)}function Gm(w,k,Z,H){let{opaque:q,transmissive:ye,transparent:ze}=w;T.setupLightsView(Z),dn===!0&&te.setGlobalState(U.clippingPlanes,Z),H&&xe.viewport(Ce.copy(H)),q.length>0&&Mc(q,k,Z),ye.length>0&&Mc(ye,k,Z),ze.length>0&&Mc(ze,k,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Hm(w,k,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let He=rn.has("EXT_color_buffer_half_float")||rn.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Ri(1,1,{generateMipmaps:!0,type:He?or:Ii,minFilter:Ar,samples:Math.max(4,sn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let ye=T.state.transmissionRenderTarget[H.id],ze=H.viewport||Ce;ye.setSize(ze.z*U.transmissionResolutionScale,ze.w*U.transmissionResolutionScale);let be=U.getRenderTarget(),Le=U.getActiveCubeFace(),Ze=U.getActiveMipmapLevel();U.setRenderTarget(ye),U.getClearColor(ne),we=U.getClearAlpha(),we<1&&U.setClearColor(16777215,.5),U.clear(),Oi&&Oe.render(Z);let et=U.toneMapping;U.toneMapping=Tr;let Rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),dn===!0&&te.setGlobalState(U.clippingPlanes,H),Mc(w,Z,H),at.updateMultisampleRenderTarget(ye),at.updateRenderTargetMipmap(ye),rn.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let wt=0,pn=k.length;wt<pn;wt++){let Yt=k[wt],{object:qt,geometry:$n,material:Ve,group:ii}=Yt;if(Ve.side===ai&&qt.layers.test(H.layers)){let Ft=Ve.side;Ve.side=si,Ve.needsUpdate=!0,Wm(qt,Z,H,$n,Ve,ii),Ve.side=Ft,Ve.needsUpdate=!0,He=!0}}He===!0&&(at.updateMultisampleRenderTarget(ye),at.updateRenderTargetMipmap(ye))}U.setRenderTarget(be,Le,Ze),U.setClearColor(ne,we),Rt!==void 0&&(H.viewport=Rt),U.toneMapping=et}function Mc(w,k,Z){let H=k.isScene===!0?k.overrideMaterial:null;for(let q=0,ye=w.length;q<ye;q++){let ze=w[q],{object:be,geometry:Le,group:Ze}=ze,et=ze.material;et.allowOverride===!0&&H!==null&&(et=H),be.layers.test(Z.layers)&&Wm(be,k,Z,Le,et,Ze)}}function Wm(w,k,Z,H,q,ye){J!==null&&q.isNodeMaterial&&J.setObject(w,q),w.onBeforeRender(U,k,Z,H,q,ye),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(U,k,Z,H,w,ye),q.transparent===!0&&q.side===ai&&q.forceSinglePass===!1?(q.side=si,q.needsUpdate=!0,U.renderBufferDirect(Z,k,H,q,w,ye),q.side=ws,q.needsUpdate=!0,U.renderBufferDirect(Z,k,H,q,w,ye),q.side=ai):U.renderBufferDirect(Z,k,H,q,w,ye),w.onAfterRender(U,k,Z,H,q,ye)}function qm(w){let k=0;for(let Z of w)Z.texture!==null&&k++;return k}function Ho(w,k,Z){k.isScene!==!0&&(k=Mi);let H=Ke.get(w),q=T.state.lights,ye=T.state.shadowsArray,ze=q.state.version,be=re.getParameters(w,q.state,ye,k,Z,T.state.lightProbeGridArray),Le=re.getProgramCacheKey(be),Ze=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,H.fog=k.fog;let et=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=C.get(w.envMap||H.environment,et),H.envMapRotation=H.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ze===void 0&&(w.addEventListener("dispose",vt),Ze=new Map,H.programs=Ze,H.programVariants=new Map);let Rt=Ze.get(Le);if(Rt!==void 0){if(H.currentProgram===Rt&&H.lightsStateVersion===ze)return Ym(w,be),Rt}else be.uniforms=re.getUniforms(w),J!==null&&w.isNodeMaterial&&J.build(w,Z,be),w.onBeforeCompile(be,U),Rt=re.acquireProgram(be,Le),Ze.set(Le,Rt),H.uniforms=be.uniforms;let He=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=te.uniform),Ym(w,be),H.needsLights=kx(w),H.lightsStateVersion=ze,H.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.sunLights.value=q.state.sun,He.sunLightShadows.value=q.state.sunShadow,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.sunShadowMatrix.value=q.state.sunShadowMatrix,He.sunShadowCascade.value=q.state.sunShadowCascade,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=qm(T.state.lightProbeGridArray),H.currentProgram=Rt,H.uniformsList=null,Rt}function Dx(w,k,Z,H,q){let ye=Ke.get(w),ze=ye.currentProgram.id+","+H+","+q,be=ye.programVariants.get(ze);return be===void 0?(be=Ho(w,k,Z),ye.programVariants.set(ze,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=q),be}function Xm(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=go.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function Ym(w,k){let Z=Ke.get(w);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function Nx(w,k,Z,H,q){k.isScene!==!0&&(k=Mi),at.resetTextureUnits();let ye=k.fog,ze=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?k.environment:null,be=ae===null?U.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:St.workingColorSpace,Le=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ze=C.get(H.envMap||ze,Le),et=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Rt=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),He=!!Z.morphAttributes.position,wt=!!Z.morphAttributes.normal,pn=!!Z.morphAttributes.color,Yt=Tr;H.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Yt=U.toneMapping);let qt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,$n=qt!==void 0?qt.length:0,Ve=Ke.get(H),ii=T.state.lights;if(dn===!0&&(Fi===!0||w!==oe)){let $t=w===oe&&H.id===$;te.setState(H,w,$t)}let Ft=!1,Gs=!1;H.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==ii.state.version||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Ze||H.fog===!0&&Ve.fog!==ye||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==te.numPlanes||Ve.numIntersection!==te.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==Rt||Ve.morphTargets!==He||Ve.morphNormals!==wt||Ve.morphColors!==pn||Ve.morphTargetsCount!==$n||Ve.numLightProbeGrids!==qm(T.state.lightProbeGridArray)?Ft=!0:(Ve.outputColorSpace!==be||Ve.toneMapping!==Yt)&&(Gs=!0):(Ft=!0,Ve.__version=H.version);let Kn=Ve.currentProgram;(Ft===!0||Gs===!0)&&(Kn=Gs===!0?Dx(H,k,q,be,Yt):Ho(H,k,q),J&&H.isNodeMaterial&&J.onUpdateProgram(H,Kn,Ve));let Tc=!1,us=!1,Hs=!1,Dt=Kn.getUniforms(),Nn=Ve.uniforms;if(xe.useProgram(Kn.program)&&(Tc=!0,us=!0,Hs=!0),H.id!==$&&($=H.id,us=!0),Tc||oe!==w){xe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Dt.setValue(F,"projectionMatrix",w.projectionMatrix),Dt.setValue(F,"viewMatrix",w.matrixWorldInverse);let Rn=Dt.map.cameraPosition;Rn!==void 0&&Rn.setValue(F,ji.setFromMatrixPosition(w.matrixWorld)),sn.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),oe!==w&&(oe=w,us=!0,Hs=!0)}if(Ve.needsLights&&(ii.state.sunShadowMap.length>0&&Dt.setValue(F,"sunShadowMap",ii.state.sunShadowMap,at),ii.state.directionalShadowMap.length>0&&Dt.setValue(F,"directionalShadowMap",ii.state.directionalShadowMap,at),ii.state.spotShadowMap.length>0&&Dt.setValue(F,"spotShadowMap",ii.state.spotShadowMap,at),ii.state.pointShadowMap.length>0&&Dt.setValue(F,"pointShadowMap",ii.state.pointShadowMap,at)),q.isSkinnedMesh){Dt.setOptional(F,q,"bindMatrix"),Dt.setOptional(F,q,"bindMatrixInverse");let $t=q.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Dt.setValue(F,"boneTexture",$t.boneTexture,at))}q.isBatchedMesh&&(Dt.setOptional(F,q,"batchingTexture"),Dt.setValue(F,"batchingTexture",q._matricesTexture,at),Dt.setOptional(F,q,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",q._indirectTexture,at),Dt.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",q._colorsTexture,at));let er=Z.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&N.update(q,Z,Kn),(us||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,Dt.setValue(F,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&k.environment!==null&&(Nn.envMapIntensity.value=k.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=uM()),us){if(Dt.setValue(F,"toneMappingExposure",U.toneMappingExposure),Ve.needsLights&&Ux(Nn,Hs),ye&&H.fog===!0&&ge.refreshFogUniforms(Nn,ye),ge.refreshMaterialUniforms(Nn,H,Me,Ye,T.state.transmissionRenderTarget[w.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let $t=R,Rn=0;for(let gr of T.state.lightProbeGridArray)gr.texture!==null&&($t.textures[Rn]=gr.texture,$t.min[Rn]=gr.boundingBox.min,$t.max[Rn]=gr.boundingBox.max,$t.resolution[Rn]=gr.resolution,$t.intensity[Rn]=gr.intensity,Rn++);for(let gr in $t)$t[gr].length=Rn;Nn.probesSH.value=$t.textures,Nn.probesMin.value=$t.min,Nn.probesMax.value=$t.max,Nn.probesResolution.value=$t.resolution,Nn.probesIntensity.value=$t.intensity}go.upload(F,Xm(Ve),Nn,at)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(go.upload(F,Xm(Ve),Nn,at),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Dt.setValue(F,"center",q.center),Dt.setValue(F,"modelViewMatrix",q.modelViewMatrix),Dt.setValue(F,"normalMatrix",q.normalMatrix),Dt.setValue(F,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let $t=H.uniformsGroups;for(let Rn=0,gr=$t.length;Rn<gr;Rn++){let Jm=$t[Rn];Ae.update(Jm,Kn),Ae.bind(Jm,Kn)}}return Kn}function Ux(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function kx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,k,Z){let H=Ke.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ke.get(w.texture).__webglTexture=k,Ke.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let Z=Ke.get(w);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,Z=0){ae=w,ie=k,Y=Z;let H=null,q=!1,ye=!1;if(w){let be=Ke.get(w);if(be.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),Ce.copy(w.viewport),ke.copy(w.scissor),ct=w.scissorTest,xe.viewport(Ce),xe.scissor(ke),xe.setScissorTest(ct),$=-1;return}else if(be.__webglFramebuffer===void 0)at.setupRenderTarget(w);else if(be.__hasExternalTextures)at.rebindTextures(w,Ke.get(w.texture).__webglTexture,Ke.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let et=w.depthTexture;if(be.__boundDepthTexture!==et){if(et!==null&&Ke.has(et)&&(w.width!==et.image.width||w.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);let Ze=Ke.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ze[k])?H=Ze[k][Z]:H=Ze[k],q=!0):w.samples>0&&at.useMultisampledRTT(w)===!1?H=Ke.get(w).__webglMultisampledFramebuffer:Array.isArray(Ze)?H=Ze[Z]:H=Ze,Ce.copy(w.viewport),ke.copy(w.scissor),ct=w.scissorTest}else Ce.copy(Je).multiplyScalar(Me).round(),ke.copy(kt).multiplyScalar(Me).round(),ct=Wt;if(Z!==0&&(H=z),xe.bindFramebuffer(F.FRAMEBUFFER,H)&&xe.drawBuffers(w,H),xe.viewport(Ce),xe.scissor(ke),xe.setScissorTest(ct),q){let be=Ke.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,be.__webglTexture,Z)}else if(ye){let be=k;for(let Le=0;Le<w.textures.length;Le++){let Ze=Ke.get(w.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,Ze.__webglTexture,Z,be)}}else if(w!==null&&Z!==0){let be=Ke.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,Z)}$=-1};function Zm(w){let k=Ke.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=sn.textureFormatReadable(w.format),k.__typeReadable=sn.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,Z,H,q,ye,ze,be=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ze=xe.getBoundFramebuffer(F.READ_FRAMEBUFFER);xe.bindFramebuffer(F.READ_FRAMEBUFFER,Le);try{let et=w.textures[be],Rt=et.format,He=et.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let wt=Zm(et);if(wt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-H&&Z>=0&&Z<=w.height-q&&F.readPixels(k,Z,H,q,pe.convert(Rt),pe.convert(He),ye)}finally{xe.bindFramebuffer(F.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(w,k,Z,H,q,ye,ze,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ke.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le)if(k>=0&&k<=w.width-H&&Z>=0&&Z<=w.height-q){let Ze=xe.getBoundFramebuffer(F.READ_FRAMEBUFFER);xe.bindFramebuffer(F.READ_FRAMEBUFFER,Le);let et=w.textures[be],Rt=et.format,He=et.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let wt=Zm(et);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pn),F.bufferData(F.PIXEL_PACK_BUFFER,ye.byteLength,F.STREAM_READ),F.readPixels(k,Z,H,q,pe.convert(Rt),pe.convert(He),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(F.READ_FRAMEBUFFER,Ze);let Yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ig(F,Yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ye),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pn),F.deleteSync(Yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,Z=0){let H=Math.pow(2,-Z),q=Math.floor(w.image.width*H),ye=Math.floor(w.image.height*H),ze=k!==null?k.x:0,be=k!==null?k.y:0;at.setTexture2D(w,0),xe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,ze,be,q,ye),xe.unbindTexture()},this.copyTextureToTexture=function(w,k,Z=null,H=null,q=0,ye=0){let ze,be,Le,Ze,et,Rt,He,wt,pn,Yt=w.isCompressedTexture?w.mipmaps[ye]:w.image;if(Z!==null)ze=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,Le=Z.isBox3?Z.max.z-Z.min.z:1,Ze=Z.min.x,et=Z.min.y,Rt=Z.isBox3?Z.min.z:0;else{let Dt=Math.pow(2,-q);ze=Math.floor(w.width*Dt),be=Math.floor(w.height*Dt),w.isDataArrayTexture?Le=Yt.depth:w.isData3DTexture?Le=Math.floor(Yt.depth*Dt):Le=1,Ze=0,et=0,Rt=0}H!==null?(He=H.x,wt=H.y,pn=H.z):(He=0,wt=0,pn=0);let qt=pe.convert(k.format),$n=pe.convert(k.type),Ve;k.isData3DTexture?(at.setTexture3D(k,0),Ve=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(at.setTexture2DArray(k,0),Ve=F.TEXTURE_2D_ARRAY):(at.setTexture2D(k,0),Ve=F.TEXTURE_2D),xe.activeTexture(F.TEXTURE0),xe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),xe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),xe.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let ii=xe.getParameter(F.UNPACK_ROW_LENGTH),Ft=xe.getParameter(F.UNPACK_IMAGE_HEIGHT),Gs=xe.getParameter(F.UNPACK_SKIP_PIXELS),Kn=xe.getParameter(F.UNPACK_SKIP_ROWS),Tc=xe.getParameter(F.UNPACK_SKIP_IMAGES);xe.pixelStorei(F.UNPACK_ROW_LENGTH,Yt.width),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Yt.height),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,Ze),xe.pixelStorei(F.UNPACK_SKIP_ROWS,et),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Rt);let us=w.isDataArrayTexture||w.isData3DTexture,Hs=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let Dt=Ke.get(w),Nn=Ke.get(k),er=Ke.get(Dt.__renderTarget),$t=Ke.get(Nn.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,er.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let Rn=0;Rn<Le;Rn++)us&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(w).__webglTexture,q,Rt+Rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.get(k).__webglTexture,ye,pn+Rn)),F.blitFramebuffer(Ze,et,Ze+ze,et+be,He,wt,He+ze,wt+be,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||Ke.has(w)){let Dt=Ke.get(w),Nn=Ke.get(k);xe.bindFramebuffer(F.READ_FRAMEBUFFER,X),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,K);for(let er=0;er<Le;er++)us?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,q,Rt+er):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,q),Hs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nn.__webglTexture,ye,pn+er):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Nn.__webglTexture,ye),q!==0?F.blitFramebuffer(Ze,et,Ze+ze,et+be,He,wt,He+ze,wt+be,F.COLOR_BUFFER_BIT,F.NEAREST):Hs?F.copyTexSubImage3D(Ve,ye,He,wt,pn+er,Ze,et,ze,be):F.copyTexSubImage2D(Ve,ye,He,wt,Ze,et,ze,be);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hs?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ve,ye,He,wt,pn,ze,be,Le,qt,$n,Yt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ve,ye,He,wt,pn,Yt.width,Yt.height,Le,qt,Yt.data):F.texSubImage3D(Ve,ye,He,wt,pn,ze,be,Le,qt,$n,Yt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ye,He,wt,ze,be,qt,$n,Yt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ye,He,wt,Yt.width,Yt.height,qt,Yt.data):F.texSubImage2D(F.TEXTURE_2D,ye,He,wt,ze,be,qt,$n,Yt);xe.pixelStorei(F.UNPACK_ROW_LENGTH,ii),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,Gs),xe.pixelStorei(F.UNPACK_SKIP_ROWS,Kn),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Tc),ye===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Ve),xe.unbindTexture()},this.initRenderTarget=function(w){Ke.get(w).__webglFramebuffer===void 0&&at.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?at.setTextureCube(w,0):w.isData3DTexture?at.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?at.setTexture2DArray(w,0):at.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){ie=0,Y=0,ae=null,xe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Li=Uint8Array,_o=Uint16Array,fM=Int32Array,Vg=new Li([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Gg=new Li([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),dM=new Li([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Hg=function(n,e){for(var t=new _o(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new fM(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Wg=Hg(Vg,2),qg=Wg.b,pM=Wg.r;qg[28]=258,pM[258]=28;var Xg=Hg(Gg,0),mM=Xg.b,HR=Xg.r,dp=new _o(32768);for(Bt=0;Bt<32768;++Bt)Zr=(Bt&43690)>>1|(Bt&21845)<<1,Zr=(Zr&52428)>>2|(Zr&13107)<<2,Zr=(Zr&61680)>>4|(Zr&3855)<<4,dp[Bt]=((Zr&65280)>>8|(Zr&255)<<8)>>1;var Zr,Bt,Ml=(function(n,e,t){for(var i=n.length,r=0,s=new _o(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new _o(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new _o(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var h=r<<4|n[r],f=e-n[r],d=a[n[r]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)o[dp[d]>>c]=h}else for(o=new _o(i),r=0;r<i;++r)n[r]&&(o[r]=dp[a[n[r]-1]++]>>15-n[r]);return o}),Tl=new Li(288);for(Bt=0;Bt<144;++Bt)Tl[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)Tl[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)Tl[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)Tl[Bt]=8;var Bt,Yg=new Li(32);for(Bt=0;Bt<32;++Bt)Yg[Bt]=5;var Bt;var gM=Ml(Tl,9,1);var vM=Ml(Yg,5,1),up=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},lr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},fp=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},xM=function(n){return(n+7)/8|0},_M=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Li(n.subarray(e,t))};var yM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],cr=function(n,e,t){var i=new Error(e||yM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,cr),!t)throw i;return i},bM=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Li(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Li(r*3));var h=function(Je){var kt=t.length;if(Je>kt){var Wt=new Li(Math.max(kt*2,Je));Wt.set(t),t=Wt}},f=e.f||0,d=e.p||0,u=e.b||0,p=e.l,g=e.d,S=e.m,v=e.n,m=r*8;do{if(!p){f=lr(n,d,1);var M=lr(n,d+1,3);if(d+=3,M)if(M==1)p=gM,g=vM,S=9,v=5;else if(M==2){var T=lr(n,d,31)+257,x=lr(n,d+10,15)+4,A=T+lr(n,d+5,31)+1;d+=14;for(var B=new Li(A),U=new Li(19),O=0;O<x;++O)U[dM[O]]=lr(n,d+O*3,7);d+=x*3;for(var J=up(U),z=(1<<J)-1,X=Ml(U,J,1),O=0;O<A;){var K=X[lr(n,d,z)];d+=K&15;var I=K>>4;if(I<16)B[O++]=I;else{var ie=0,Y=0;for(I==16?(Y=3+lr(n,d,3),d+=2,ie=B[O-1]):I==17?(Y=3+lr(n,d,7),d+=3):I==18&&(Y=11+lr(n,d,127),d+=7);Y--;)B[O++]=ie}}var ae=B.subarray(0,T),$=B.subarray(T);S=up(ae),v=up($),p=Ml(ae,S,1),g=Ml($,v,1)}else cr(1);else{var I=xM(d)+4,R=n[I-4]|n[I-3]<<8,P=I+R;if(P>r){c&&cr(0);break}o&&h(u+R),t.set(n.subarray(I,P),u),e.b=u+=R,e.p=d=P*8,e.f=f;continue}if(d>m){c&&cr(0);break}}o&&h(u+131072);for(var oe=(1<<S)-1,Ce=(1<<v)-1,ke=d;;ke=d){var ie=p[fp(n,d)&oe],ct=ie>>4;if(d+=ie&15,d>m){c&&cr(0);break}if(ie||cr(2),ct<256)t[u++]=ct;else if(ct==256){ke=d,p=null;break}else{var ne=ct-254;if(ct>264){var O=ct-257,we=Vg[O];ne=lr(n,d,(1<<we)-1)+qg[O],d+=we}var Fe=g[fp(n,d)&Ce],Ye=Fe>>4;Fe||cr(3),d+=Fe&15;var $=mM[Ye];if(Ye>3){var we=Gg[Ye];$+=fp(n,d)&(1<<we)-1,d+=we}if(d>m){c&&cr(0);break}o&&h(u+131072);var Me=u+ne;if(u<$){var st=s-$,fn=Math.min($,Me);for(st+u<0&&cr(3);u<fn;++u)t[u]=i[st+u]}for(;u<Me;++u)t[u]=t[u-$]}}e.l=p,e.p=ke,e.b=u,e.f=f,p&&(f=1,e.m=S,e.d=g,e.n=v)}while(!f);return u!=t.length&&a?_M(t,0,u):t.subarray(0,u)};var wM=new Li(0);var SM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&cr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},MM=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function yu(n,e){var t=SM(n);return t+8>n.length&&cr(6,"invalid gzip data"),bM(n.subarray(t,-8),{i:2},e&&e.out||new Li(MM(n)),e&&e.dictionary)}var TM=typeof TextDecoder<"u"&&new TextDecoder,AM=0;try{TM.decode(wM,{stream:!0}),AM=1}catch{}async function hr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let h=await a.blob();return clearTimeout(r),h}let o=[],c=a.body.getReader();for(;;){let{done:h,value:f}=await c.read();if(h)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function bu(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}St.enabled=!1;var $r=document.querySelector("canvas"),Hn=(()=>{try{return new vu({canvas:$r,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw bu("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Hn.outputColorSpace=Js;var ft=new Qo,me=new ri(66,.5,.012,60);me.rotation.order="YXZ";ft.add(me);var Di=(n=0,e=0,t=0)=>new V(n,e,t),De={lamp:{value:Di()},corr:{value:Di()},moon:{value:Di()},tube:{value:Di()},spill:{value:Di()},amb:{value:Di()},lampAt:{value:Di(1.162,1.07,.292)},torchAt:{value:Di()},torchTo:{value:Di(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:Di()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:Di(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:Di(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},Su=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,Mu=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,Tu=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,EM=Su+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Mu+`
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
#ifdef HUT
  if(torchAt.y>.9) spot*=mix(.025,14.*smoothstep(.993,.999,c),smoothstep(3.,7.,-P.z));
#endif
  irr+=vec3(1.,.86,.62)*spot*max(0.,dot(bn,L))/(d2*.55+.35);
  vec3 col=alb*irr;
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
  col*=1.-face*(.25*shade+.57*lip);
  col*=vec3(.87,.89,.92);
#ifdef RAVI_LEAN
  col/=1.+col*vec3(1.4,1.75,1.8);
#endif
#ifdef RAVI_SIT
  // Warm spill from the cigarette side, cool edge from the open range.
  float sideLight=smoothstep(-.36,.92,dot(bn,normalize(vec3(-.64,.23,.73))));
  float collar=smoothstep(-.18,-.117,features.y)*(1.-smoothstep(-.11,-.073,features.y));
  float falloff=smoothstep(.34,.99,P.y);
  col*=mix(vec3(.38,.44,.53),vec3(1.04,.94,.85),sideLight)*mix(.33,.95,falloff);
  col*=1.-.28*collar*(1.-smoothstep(.05,.115,abs(features.x)));
  col+=vec3(.013,.019,.026)*pow(1.-clamp(dot(n,V),0.,1.),3.)*falloff;
#endif
#ifdef RAVI_FALLEN
  col/=1.+col*vec3(2.25,2.55,2.85);
#endif
  col+=vec3(.007,.009,.014)*(.4+.6*max(0.,n.y));
#ifdef RECRUIT
  // Damp iris catchlight and shadow cast by the upper lid.
  if(anatomical.w>2.9 && anatomical.w<3.1 && abs(features.y)<.013){
    col*=.58+.27*smoothstep(-.001,.007,-features.y);
    vec2 pin=vec2(abs(features.x-.0016)-.029,features.y-.002);
    col+=vec3(.29,.26,.21)*(1.-smoothstep(.0002,.0019,length(pin)))*(1.-expression.x);
  }
#endif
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
#if defined(FIG) || defined(VCOL)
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
  o=vec4(grade(col*gain),1.);}`,RM=Su+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Mu+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,CM=Su+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Mu+`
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
  o=vec4(grade(c),1.);}`,Au=n=>{let e={};for(let t in De)e[t]=De[t];return Object.assign(e,n)};function An({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:c=n==="C",hut:h=n==="D"||n==="Q",gain:f=1,probe:d=[.1,.1,.3]}){let u={};i&&(u.FLOOR=1),r&&(u.FIG=1),s&&(u.VCOL=1),a&&(u.PIC=1),o&&(u.MORPH=1),c&&(u.OUT=1),h&&(u.HUT=1),n==="Q"&&(u.HFIG=1);let p=n?wu[n]:{};return new Xr({glslVersion:Ts,vertexShader:Tu,fragmentShader:EM,defines:u,side:ai,uniforms:Au({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:Di(...d)}})})}var IM=()=>new Xr({glslVersion:Ts,vertexShader:Tu,fragmentShader:RM,side:ai,uniforms:Au({})}),Al=n=>new Xr({glslVersion:Ts,vertexShader:Tu,fragmentShader:CM,side:ai,uniforms:Au({side:{value:n}})}),Jr=(n,e={},t={})=>new Xr({glslVersion:Ts,vertexShader:Tu,fragmentShader:Su+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Mu+n,side:ai,uniforms:Au(e),...t}),wu={};function El(n,e){return hr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Gn(t);return i.flipY=!1,i.colorSpace=qi,i.anisotropy=4,i.needsUpdate=!0,i})}function Jg(n){let e=new xs(n);return e.colorSpace=qi,e.anisotropy=8,e.minFilter=Ar,e}function PM(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let d=Float32Array.from({length:f*f},t);return(u,p,g=f)=>{u*=f,p*=g;let S=Math.floor(u),v=Math.floor(p),m=u-S,M=p-v;m=m*m*(3-2*m),M=M*M*(3-2*M);let I=(R,P)=>d[(R%f+f)%f+(P%g+g)%g*f];return(I(S,v)*(1-m)+I(S+1,v)*m)*(1-M)+(I(S,v+1)*(1-m)+I(S+1,v+1)*m)*M}},r=i(8),s=i(31),a=i(97),o=i(211),c=i(256);for(let f=0,d=0;f<512;f++)for(let u=0;u<512;u++,d+=4){let p=u/512,g=f/512,S=s(p,g)*.16+a(p,g)*.4+o(p,g)*.44;e[d]=255*Math.min(1,Math.max(0,.5+(S-.5)*1.5+(r(p,g)-.5)*.1));let v=Math.sin(u*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[d+1]=255*Math.min(1,Math.max(0,.5+v+(a(p,g)-.5)*.5+(s(p,g)-.5)*.3)),e[d+2]=255*Math.min(1,Math.max(0,.5+(o(p,g)-.5)*.5+(c(p,g,16)-.5)*.4+(a(p,g)>.84?.3:0))),e[d+3]=255*Math.min(1,Math.max(0,.5+(c(p,g,8)-.5)*.9+(o(p,g,13)-.5)*.5))}let h=new co(e,512,512,Pi);return h.wrapS=h.wrapT=io,h.minFilter=Ar,h.magFilter=Vn,h.generateMipmaps=!0,h.needsUpdate=!0,h}var se={},Kr={};function di(n,e,t,i,r){let s=new fi;return s.setAttribute("position",new Zt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Zt(e,4,!0):new Zt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Zt(t,2,!0):new Zt(t,2)),i&&s.setAttribute("prop",new Zt(i,4,!0)),s.setIndex(new Zt(r,1)),s}var pp=n=>n[0]===31&&n[1]===139?yu(n):n;function mp(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),c=new Float32Array(a.nv*3);for(let d=0;d<a.nv;d++)for(let u=0;u<3;u++)c[d*3+u]=a.min[u]+o[d*4+u]/65535*a.ext[u];let h=di(c,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new it(h,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,ft.add(f),se[a.name]=f}return r}async function $g(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([hr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>El(n+r,e))]);return wu.D={col:i[0],l1:i[1],l2:i[2]},wu.Q={col:i[3]},mp(pp(new Uint8Array(t)),r=>An({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function Kg(){let n=pp(new Uint8Array(await(await hr("assets/men.bin.gz")).arrayBuffer())),e={};return mp(n,()=>{let t=An({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=se[t],ft.remove(se[t]),delete se[t]}),e}var Zg={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function jg(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";De.tDet.value=PM();let s=hr(r+"bunk.bin.gz").then(c=>c.arrayBuffer()).then(c=>(i(),pp(new Uint8Array(c)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([c,h,f])=>{let d=await El(r+f,i);(wu[c]||={})[h]=d}));let o=mp(await s,c=>c.name in Zg?Jr(`void main(){o=vec4(grade(${Zg[c.name]}*2.6+vec3(.01)),1.);}`):c.atlas==="N"?c.name==="bulb"?Jr("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):IM():An({atlas:c.atlas,live:c.atlas==="P"?1:0,fig:c.atlas==="P",floor:c.name==="staticA"}));for(let c in o.pics)Kr[c]=o.pics[c]}function bn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),c=new Uint8Array(r*4).fill(255),h=[];for(let f=0,d=0;f<=i;f++)for(let u=0;u<=t;u++,d++)s.set([(u/t-.5)*n,(.5-f/i)*e,0],d*3),a.set([0,0,1],d*3),o.set([u/t,1-f/i],d*2),f<i&&u<t&&h.push(d,d+t+1,d+1,d+1,d+t+1,d+t+2);return di(s,a,o,c,new Uint16Array(h))}function Qg(n,e){let t=e.rot,i=new Ot().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var ht={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function yo(){let n=innerWidth,e=innerHeight;Hn.setPixelRatio(ht.scale),Hn.setSize(n,e,!1),me.aspect=n/e,me.userData.wide=n>e,De.res.value.set(Hn.domElement.width,Hn.domElement.height,1),me.updateProjectionMatrix()}function e1(n){if(n>.2||ht.lock)return;ht.ms+=(n*1e3-ht.ms)*.06,ht.fps=1e3/ht.ms;let e=ht.half?36:21.5,t=Math.abs(ht.ms-33.3)<1.6;if(ht.ms>e){if(ht.good=0,++ht.bad<46)return;if(ht.bad=0,t&&ht.step?.at30){ht.scale=ht.step.scale,ht.half=!0,ht.step=null,yo();return}ht.scale>.95?(ht.step={scale:ht.scale,at30:t},ht.scale=Math.max(.9,ht.scale*.84),yo()):ht.half||(ht.half=!0,ht.ms=33)}else ht.bad=0,!ht.half&&ht.ms<17.4&&ht.scale<ht.max&&++ht.good>600&&(ht.good=0,ht.scale=Math.min(ht.max,ht.scale*1.1),yo())}function t1(){Object.assign(ht,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:Ir,cos:QR,PI:Lr,abs:gp,min:n1,max:Rl,exp:As,hypot:vp,atan2:i1,asin:r1,sqrt:eC}=Math,yt=(n,e=0,t=1)=>Rl(e,n1(t,n)),gt=n=>(n=yt(n),n*n*(3-2*n)),Pr=(n,e,t)=>n+(e-n)*t,ot={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.8,.5,.8],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},xp=n=>i1(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),_p=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return r1(e[1]/vp(...e))},y={at:"cover",p:new V(...ot.cover.p),yaw:xp(ot.cover),pitch:_p(ot.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},s1=(n,e)=>{let t=(n-e)%(2*Lr);return e+(t>Lr?t-2*Lr:t<-Lr?t+2*Lr:t)};function ut(n,e){if(y.at===n&&y.t>=1)return y.ox*=.999,Promise.resolve(!0);y.glance=null;let t=ot[n],i=y.p.clone(),r=new V(...t.p),s=vp(i.x-r.x,i.z-r.z),a=y.yaw+y.ox,o=s1(xp(t),a);if(y.from={a:i,b:r,yaw:a,pitch:y.pitch+y.oy,y1:o,p1:_p(t),mid:null,d:s,fov:y.fov,f1:t.fov||0},t.hut)t.mid&&(y.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)y.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let c=i.clone().lerp(r,.5);c.x=Pr(c.x,.1,Rl(i.z,r.z)>1.9?.9:.25),c.y=Rl(i.y,r.y,1.5),y.from.mid=c}return y.dur=e||yt(.55+s*.62,.6,t.out?3.6:3),y.t=0,y.at=n,y.ox=y.oy=y.vx=y.vy=0,y.stepped=0,y.onArrive?.(!1),new Promise(c=>y.onArrive=c)}function yp(n,e){let t=1.55/innerHeight*1.25;y.vx=n*t,y.vy=e*t,y.ox+=y.vx,y.oy+=y.vy}function It(n,e,t,i=1){let[r,s,a]=ot[y.at].look,o=r<5,c=s1(i1(-(n-y.p.x),-(t-y.p.z)),y.yaw+y.ox)-y.yaw,h=r1(yt((e-y.p.y)/vp(n-y.p.x,e-y.p.y,t-y.p.z),-1,1))-y.pitch;o&&(c=yt(c,-r*.8,r*.8),h=yt(h,-a*.8,s*.8)),y.glance={yaw:c,pitch:h,k:i,t:o?1.2:3}}function a1(n){let e=ot[y.at];if(y.phase+=n,y.t<1){let I=y.from;y.t=n1(1,y.t+n/y.dur);let R=gt(y.t);if(I.mid){let T=1-R;y.p.set(0,0,0).addScaledVector(I.a,T*T).addScaledVector(I.mid,2*T*R).addScaledVector(I.b,R*R)}else y.p.lerpVectors(I.a,I.b,R);let P=gt(y.t*(I.mid?1.05:1.25));if(y.yaw=Pr(I.yaw,I.y1,P),y.pitch=Pr(I.pitch,I.p1,gt(y.t*1.1-.1))-(I.d>1?.1*Ir(Lr*y.t):0),y.fov=Pr(I.fov,I.f1,R),I.d>.8){let T=Rl(1,Math.round(I.d/.68)),x=y.t*T;y.bob=Ir(Lr*(x%1))*.026*Ir(Lr*yt(y.t*1.15)),Math.floor(x)>y.stepped&&(y.stepped=Math.floor(x),y.onStep?.())}if(y.t===1){let T=y.onArrive;y.onArrive=null,y.bob=0,T?.(!0)}}if(y.glance&&(y.glance.t-=n)<0&&(y.glance=null),y.glance&&!y.grab){let I=y.glance,R=1-As(-n*2.6*I.k);y.ox+=(I.yaw-y.ox)*R,y.oy+=(I.pitch-y.oy)*R,gp(I.yaw-y.ox)<.03&&(y.glance=null)}if(y.grab)y.glance=null;else{y.ox+=y.vx*n*60*.9,y.oy+=y.vy*n*60*.9;let I=As(-n*5.2);y.vx*=I,y.vy*=I}let[t,i,r]=e.look,s=1-As(-n*9),a=y.t<1?y.from.p1:y.pitch,o=t<5?-r:-r-a,c=t<5?i:i-a;if(t<5&&gp(y.ox)>t&&(y.ox=Pr(y.ox,Math.sign(y.ox)*t,s)),y.oy>c&&(y.oy=Pr(y.oy,c,s)),y.oy<o&&(y.oy=Pr(y.oy,o,s)),t<5){let I=As(-n*(y.grab?0:.9));y.ox*=I,y.oy*=I}let h=y.at==="upper"?0:y.breath,f=y.phase,d=Ir(f*1.45)*h,u=Ir(f*.61+1)*.6+Ir(f*.37)*.4;y.shake*=As(-n*4.2),y.jolt*=As(-n*7),y.roll+=(y.rollTo-y.roll)*(1-As(-n*3));let p=y.shake,g=y.yaw+y.ox+.0065*u+p*.02*Ir(f*47),S=y.pitch+y.oy+.0042*d+p*.024*Ir(f*53)-y.jolt*.03;me.position.copy(y.p).add(y.extra),me.position.y+=.0042*d-y.bob+p*.006*Ir(f*61),me.position.x+=.004*u+Ir(Lr*y.stepped)*y.bob,me.rotation.set(S,g,y.roll+.004*u-y.vx*.22,"YXZ");let v=me.aspect>1,m=y.fov||(v?48:yt(66+(.46-me.aspect)*60,60,74));v&&y.fov&&(m=y.fov*.8),y.scanZoom=(y.scanZoom||0)+((y.at==="field"||y.at==="choice"?1:0)-(y.scanZoom||0))*(1-As(-n*5));let M=360/Lr*Math.atan(.405/me.aspect);m+=Rl(0,M-m)*y.scanZoom,gp(me.fov-m)>.01&&(me.fov=m,me.updateProjectionMatrix()),me.updateMatrixWorld(),De.eye.value.copy(me.position)}function pi(n){let e=ot[n];y.at=n,y.t=1,y.p.set(...e.p),y.yaw=xp(e),y.pitch=_p(e),y.ox=y.oy=y.vx=y.vy=y.bob=0,y.fov=e.fov||0,y.roll=y.rollTo=0,y.glance=null,y.onArrive=null,y.extra.set(0,0,0)}var Tt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new jt,tips:{},tap:0},Xi,jr,Es;async function u1(){let n=new Uint8Array(await(await hr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=yu(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Es=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Es.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Es.poses.length*i*6/4)*4+i*4,Es.tri*3),Xi={},jr={},Es.poses.forEach((c,h)=>{let f=new Int16Array(e,s+h*i*6,i*3),d=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)d[p]=f[p]/32767*Es.scale;for(let p=0;p<r.length;p+=3){let g=r[p]*3,S=r[p+1]*3,v=r[p+2]*3,m=d[S]-d[g],M=d[S+1]-d[g+1],I=d[S+2]-d[g+2],R=d[v]-d[g],P=d[v+1]-d[g+1],T=d[v+2]-d[g+2],x=M*T-I*P,A=I*R-m*T,B=m*P-M*R;for(let U of[g,S,v])u[U]+=x,u[U+1]+=A,u[U+2]+=B}for(let p=0;p<i*3;p+=3){let g=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=g,u[p+1]/=g,u[p+2]/=g}Xi[c]=d,jr[c]=u});let a=new Uint8Array(e,s+Math.ceil(Es.poses.length*i*6/4)*4,i*4);[a,r]=LM(a,r),i=a.length/4;let o=di(Xi.relax.slice(),jr.relax.slice(),new Float32Array(i*2),a,r);Tt.mesh=new it(o,An({vcol:!0,live:1,probe:[.12,.08,.3]})),Tt.mesh.frustumCulled=!1,Tt.mesh.visible=!1,Tt.tips=Es.tips,ft.add(Tt.mesh)}function LM(n,e){let t=n.length/4,i=Xi.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let m=0;m<t;m++){let M=[0,1,2].map(I=>Math.round(i[m*3+I]*2e4)).join();r.has(M)||r.set(M,m),s[m]=r.get(M)}for(let m=0;m<e.length;m+=3)for(let M=0;M<3;M++){let I=e[m+M],R=e[m+(M+1)%3],P=s[I]<s[R]?s[I]+"_"+s[R]:s[R]+"_"+s[I];a.has(P)?a.set(P,null):a.set(P,[I,R])}let c=[...a.values()].filter(Boolean),h=Math.max(...c.map(([m])=>i[m*3+2]));c=c.filter(([m,M])=>i[m*3+2]>h-.065&&i[M*3+2]>h-.065);let f=[...new Set(c.flat())],d=new Map(f.map((m,M)=>[m,M])),u=Tt.ring=f.length,p=[[.1,1.12],[.62,1.7]],g=t+u*p.length,S=[...e];c.forEach(([m,M])=>{let I=[m,M],R=P=>P;p.forEach((P,T)=>{let x=U=>t+T*u+d.get(U),A=T?t+(T-1)*u+d.get(m):m,B=T?t+(T-1)*u+d.get(M):M;S.push(B,A,x(m),B,x(m),x(M))})});for(let m in Xi){let M=new Float32Array(g*3),I=new Float32Array(g*3),R=[0,0,0];M.set(Xi[m]),I.set(jr[m]);for(let P of f)for(let T=0;T<3;T++)R[T]+=Xi[m][P*3+T]/u;p.forEach(([P,T],x)=>f.forEach((A,B)=>{let U=(t+x*u+B)*3;for(let O=0;O<3;O++)M[U+O]=R[O]+(Xi[m][A*3+O]-R[O])*(O<2?T:0)+(O===2?P:0),I[U+O]=jr[m][A*3+O]})),Xi[m]=M,jr[m]=I}let v=new Uint8Array(g*4);return v.set(n),p.forEach((m,M)=>f.forEach((I,R)=>v.set(n.subarray(I*4,I*4+4),(t+M*u+R)*4))),[v,new Uint16Array(S)]}var o1=new V,Cl=new V,Rs=new V,l1=new Ot,ra=new V,c1=new V,Eu=new jt,h1=new V;function mn(n,e,t="i"){Tt.mesh&&(Tt.pose!==e&&(DM(),Tt.pose=e,Tt.blend=0),Tt.target=n,Tt.tip=t,!Tt.on&&Tt.k<.02&&(Tt.k=0,Tt.fresh=!0),Tt.on=!0)}Tt.gripPose=()=>({p:Xi.grip,n:jr.grip});Tt.poses=()=>({P:Xi,N:jr});var mi=()=>{Tt.on=!1},Ru,bp;function DM(){let n=Tt.mesh.geometry;Ru=n.attributes.position.array.slice(),bp=n.attributes.normal.array.slice()}function f1(n){let e=Tt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Ru){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,c=a.attributes.normal.array,h=Xi[e.pose],f=jr[e.pose],d=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<o.length;u++)o[u]=Ru[u]+(h[u]-Ru[u])*d,c[u]=bp[u]+(f[u]-bp[u])*d;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();ra.copy(t.at),h1.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(me.matrixWorld),t.arm?Rs.copy(t.arm):Rs.copy(h1).sub(ra),Rs.normalize(),Cl.copy(t.up||me.up),Cl.addScaledVector(Rs,-Cl.dot(Rs)).normalize(),o1.crossVectors(Cl,Rs),l1.makeBasis(o1,Cl,Rs),Eu.setFromRotationMatrix(l1);let i=e.tips[e.pose][e.tip];c1.set(i[0],i[1],i[2]).applyQuaternion(Eu),ra.sub(c1);let r=1-e.k;ra.addScaledVector(Rs,r*.34+e.tap*.035),ra.y-=r*.16,e.fresh&&(e.pos.copy(ra),e.q.copy(Eu),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(ra,s),e.q.slerp(Eu,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var NM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},p1=[],m1=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{p1[e]=await createImageBitmap(await hr(`assets/${n}.jpg`))})),g1=()=>Promise.all(Object.entries(NM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),d1=11,en=()=>(d1=Math.imul(d1,1664525)+1013904223>>>0)/4294967296,Du="#1b2450";var Pu="#8c2420";function bo(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let c=en()*n,h=en()*e,f=(.05+en()*.3)*n,d=s.createRadialGradient(c,h,0,c,h,f);d.addColorStop(0,`rgba(${en()<.5?"96,70,36":"225,215,185"},${.05*i})`),d.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=d,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${en()*.22})`,s.beginPath(),s.arc(en()*n,en()*e,en()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function Qe(n,e,t,i,r,s="lee",a=Du,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(en()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let c=0;for(let h of e.split(" "))n.globalAlpha=.82+en()*.18,n.fillText(h,c,(en()-.5)*r*.07),c+=n.measureText(h+" ").width}n.restore()}var Yi=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Lu(n,e,t,i,r=Du,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(en()+.3)+(a/9%s-s/2)*2);n.stroke()}function Pl(n,e,t,i=1,r=Du,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var Wn=768,Il=1040,Sp=[Wn,Il],UM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Qr=n=>330+n*62;function Ll(n,e,t=!0){let[i,r]=bo(Wn,Il);if(t)for(let s of[Wn*.3,Wn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return Qe(r,n,56,122,40,"form","#22262c"),Qe(r,e,56,164,25,"form","#3b3f45"),Yi(r,50,182,Wn-50,182,4),[i,r]}function v1(n=[],e=!1){let[t,i]=Ll("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return Qe(i,"DATE",56,232,24,"form","#3b3f45"),Qe(i,e?"29 Aug 96":"28 Aug 96",134,232,36),Qe(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),Qe(i,e?"0600 h":"2230 h",582,232,36),Qe(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),Qe(i,"PRESENT",596,282,23,"form","#3b3f45"),UM.forEach((r,s)=>{Yi(i,50,Qr(s)+18,Wn-50,Qr(s)+18,1.5,"rgba(40,50,60,.35)"),Qe(i,s+1+"",66,Qr(s),29,"form","#22262c"),Qe(i,"REC "+r,126,Qr(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Qr(s)-32,40,40)}),Yi(i,50,840,Wn-50,840,4),Qe(i,"STRENGTH",56,898,28,"form","#22262c"),Qe(i,"PRESENT",300,898,28,"form","#22262c"),Qe(i,"ABSENT",540,898,28,"form","#22262c"),Qe(i,"8",212,902,50),Qe(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),Yi(i,250,984,Wn-60,984,1.5),Qe(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&Pl(i,650,Qr(s)-12)),t}var Mp=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[c,...h]=Array.isArray(o)?o:[o];if(Qe(n,c,60,t,r,i,a),h[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(c).width;Lu(n,56,t-r*.28,f,a),Lu(n,60,t-r*.18,f-10,a,3)}}t+=s});function x1(){let[n,e]=Ll("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let t=0;t<12;t++)Yi(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return Mp(e,["2230  Last parade. 8 present.","2240  Lights out.",["2245  Call for stretcher.","x"],"2245  Guardroom. No report.","2246  Ravi back in bed."],244,"lee",37,62,Du),n}function _1(){let[n,e]=Ll("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)Yi(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");Mp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)Qe(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return Qe(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",Pu,-.05),n}function y1(){let[n,e]=Ll("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)Yi(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return Mp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function Dl(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Ll(n,e);for(let r=0;r<12;r++)Yi(i,50,250+r*62,Wn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function b1(){let[n,e]=bo(Wn,Il,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(en()*Wn,en()*Il,1+en()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),Qe(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),Qe(e,"A COY",160,700,27,"form","#3b3f45"),Qe(e,"P. TEKONG",430,700,27,"form","#3b3f45"),Qe(e,"From  Jan 87",160,768,40),Qe(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Wn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Wn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${en()*.7})`,e.beginPath(),e.ellipse(en()*Wn,en()*Il*.5,en()*9,en()*3,en()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var ur=(n,e,t,i,r=1)=>{let[s,a]=bo(n,e,t,r);return i(a,n,e),s},qn={p_orders:n=>ur(512,708,"#d2ccb8",(e,t)=>{Qe(e,"STANDING ORDERS",60,70,43,"form","#20242a"),Qe(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),Yi(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])Qe(e,r,36,i,31,"form","#262a30"),i+=53;Yi(e,86,i-40,470,i-40,4,Pu)}),p_card:()=>ur(512,711,"#d8d2bd",(n,e)=>{Qe(n,"TELEPHONE",120,84,50,"form",Pu),Yi(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{Qe(n,t,40,220+r*118,47,"form","#22262c"),Qe(n,i+"",418,226+r*118,72,"form","#22262c"),Yi(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>ur(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=Pu,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>Iu("REC RAVI"),p_nameLee:()=>Iu("REC LEE W M"),p_bunk1:()=>Iu("LEE"),p_bunk2:()=>Iu("RAVI"),p_torch:()=>ur(384,82,"#b9ae8c",n=>Qe(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>ur(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Cu(44),p_out42:()=>Cu(42),p_out43:()=>Cu(43),p_out44:()=>Cu(44),p_str42:()=>wp(42,"7","1"),p_str43:()=>wp(43,"8","-"),p_str44:()=>wp(44,"8","-"),p_note:()=>ur(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>Qe(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),Qe(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>ur(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),Qe(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),Qe(e,"Amma",128,396,64,"ravi","#5b1f2c"),Qe(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?Qe(e,"Lee",236,488,46,"lee","#1b2450"):Qe(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>ur(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Cu=n=>ur(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),wp=(n,e,t)=>ur(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let c=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,c),i.fillRect(34,c+26,r-68,2),Qe(i,a,262,c+8,78,"lee","#e9e6da")}),t==="1"&&Qe(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(en()*r,100+en()*340),i.rotate(-.4+en()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Iu=n=>ur(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function w1(){let[n,e]=bo(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function S1(){let[n,e]=bo(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Cs(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Cs=n=>(62+n*29.5)*Math.PI/180;function M1(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Cs(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Cs(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Dr=n=>Jg(n);function T1(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function A1(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+en()*.3})`,e.fillRect(0,t,64,1);return n}function Nu(n){let[e,t]=bo(360,522,"#e4dfd0",.4),i=p1[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),Qe(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Ip={};zf(Ip,{V:()=>fe,W:()=>_,book:()=>Ge,build:()=>Ep,closeBook:()=>BM,dialAt:()=>Vl,dialPoint:()=>Cp,fig:()=>Ut,flip:()=>is,hitBox:()=>Ni,holdPencil:()=>fa,onPlane:()=>da,pagePoint:()=>ns,pages:()=>ua,pic:()=>cn,rayAt:()=>li,screen:()=>zl,track:()=>Hu,update:()=>Rp});var{sin:an,cos:vi,PI:xi,abs:Bl,min:wo,max:ts,exp:ti,atan2:kM,hypot:I1}=Math,fe=(n,e,t)=>new V(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},cn={},Ul={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},Ge={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Xn(n,e,t,i=1,r=!1){let s=Kr[n],a=new it(bn(s.w,s.h),An({tex:Dr(e),pic:!0,live:i,probe:t,out:r}));return Qg(a,s),n==="p_dial"&&a.translateZ(.0032),ft.add(a),cn[n]=a,a}var Gu=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Dr(e),this.mesh=new it(bn(Ge.w*(i?1.04:1),Ge.h*(i?1.03:1),1,r),An({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(Ge.x,Ge.y+.013-t*.0012,Ge.z-Ge.h/2),this.mesh.frustumCulled=!1,ft.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=Ge.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=Ge.w/2*(this.stiff?1.04:1),c=this.stiff?0:.012*(this.l||0);for(let h=0;h<=s;h++){let f=h/s,d=this.stiff?this.f*xi*.985:xi*.985*gt(yt(this.f*1.7-.7*(1-f)))+c*f*f*3;for(let u=0;u<2;u++)e.position.setXYZ(h*2+u,u?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(h*2+u,0,vi(d),-an(d));i+=an(d)*a,r+=vi(d)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&Ge.top===this.i?1:0;t!==(this.l||0)&&(this.l=Bl(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-ti(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-ti(-e*30)):Bl(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-ti(-e*7.5)),this.bend())}},ns=(n,e,t=.002)=>fe(Ge.x+(n-.5)*Ge.w,Ge.y+.013+t,Ge.z-Ge.h/2+e*Ge.h),Vu,ha,P1,L1,oa,Is,Uu,Ap,la;function FM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,c,h=0)=>{e.beginPath(),e.ellipse(s,a,o,c,h,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Hu(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,c,h=.3],f)=>{let d=s===3?.2:.125,u=vi(c),p=an(c);for(let[g,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let v=g*d,m=S*h;e.push(a-v*u+m*p,.003+f*2e-5,o+v*p+m*u),t.push(0,1,0),i.push((s+.5+g*.98)/4,.5+S)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),la.geometry.dispose(),la.geometry=di(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),la.visible=n.length>0}function OM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let c=e.createRadialGradient(r,s,0,r,s,a);c.addColorStop(0,`rgba(0,0,0,${o})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new it(bn(.78,1.05),new Ks({map:new xs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-xi/2,i.visible=!1,ft.add(i),i}function Ep(){let n=new it(bn(34,14),Al(1));n.position.set(0,3,13),n.rotation.y=xi,ft.add(n);let e=new it(bn(150,40),Al(-1));e.position.set(0,3,-7),ft.add(e),Xn("p_orders",qn.p_orders(),[.35,.08,.4]),Xn("p_card",qn.p_card(),[.25,.05,.4]),Xn("p_calendar",qn.p_calendar(),[.3,.1,.4]),Xn("p_44",qn.p_44(),[.05,.15,.4]),Xn("p_nameRavi",qn.p_nameRavi(),[.12,.2,.4]),Xn("p_nameLee",qn.p_nameLee(),[.12,.2,.4]),Xn("p_bunk1",qn.p_bunk1(),[.05,.25,.4]),Xn("p_bunk2",qn.p_bunk2(),[.05,.25,.4]),Xn("p_torch",qn.p_torch(),[.2,.05,.4]),Xn("p_cig",qn.p_cig(),[.02,.1,.2]),Xn("p_clock",w1(),[.6,.2,.5]),Xn("p_note",qn.p_note(),[.1,.1,.2]),Xn("p_birthday",qn.p_birthday(),[.02,.08,.15]),Xn("p_photo",Nu(),[.1,.1,.2]),Kr.p_bag&&(Xn("p_bag",qn.p_bag(),[.05,.15,.5]),se.kitbag.attach(cn.p_bag),cn.p_bag.rotateZ(xi),_.bagY=se.kitbag.position.y);let t=(u,p,g)=>{let S=bn(u,p);S.translate(0,p*.42,0);let v=new it(S,Jr("void main(){o=vec4(grade(vec3(.004)),1.);}"));return v.position.set(.2,2.79,.0445+g),ft.add(v),v};P1=t(.01,.058,0),L1=t(.007,.086,6e-4);let i=(u,p,g,S)=>{se[p].attach(u),u.position.set(g,S,-.0112),u.rotation.set(0,xi,0)};i(cn.p_note,"lockRavi",-.155,.47),i(cn.p_photo,"lockRavi",-.125,.28),se.lockRavi.attach(cn.p_nameRavi),se.lockLee.attach(cn.p_nameLee),cn.p_nameRavi.position.set(-.138,.63,.0092),cn.p_nameLee.position.set(-.138,.63,.0092),se.door.attach(se.bolt),se.door.attach(se.handle),se.door.attach(cn.p_44),se.torch.attach(cn.p_torch),_.boltX=se.bolt.position.x;let r=Xn("p_dial",S1(),[.2,.04,.4]);Vu=new it(bn(.114,.114),An({tex:Dr(M1()),pic:!0,live:1,probe:[.2,.04,.4]})),Vu.position.z=.0022,r.add(Vu),Uu=new it(bn(.03,.006),An({tex:Dr(T1()),pic:!0,live:1})),Uu.position.set(vi(-.24)*.048,an(-.24)*.048,.0034),Uu.rotation.z=-.24,r.add(Uu),ha=new it(GM(),Jr("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),ha.frustumCulled=!1,ft.add(ha);let s=new it(zM(Ge.w*1.04,.012,Ge.h*1.03),An({tex:Dr(A1()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(Ge.x,Ge.y+2e-4,Ge.z),ft.add(s),Ge.board=s,oa=new Hr;let a=new it(VM(),An({vcol:!0,live:1}));oa.add(a),oa.visible=!1,ft.add(oa);let o=Tt.mesh.geometry.clone(),c=Tt.gripPose(),h=o.attributes.position.array,f=o.attributes.normal.array;for(let u=0;u<h.length;u+=3)h[u]=-c.p[u],h[u+1]=c.p[u+1],h[u+2]=c.p[u+2],f[u]=-c.n[u],f[u+1]=c.n[u+1],f[u+2]=c.n[u+2];let d=o.index.array;for(let u=0;u<d.length;u+=3){let p=d[u];d[u]=d[u+1],d[u+1]=p}Is=new it(o,An({vcol:!0,live:1,probe:[.11,.07,.24]})),Is.frustumCulled=!1,Is.visible=!1,ft.add(Is);for(let u of[42,43,44])for(let p of["p_out","p_str"]){let g=Xn(p+u,qn[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&se.door.attach(g)}la=new it(bn(.01,.01),new Ks({map:new xs(FM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),la.frustumCulled=!1,la.visible=!1,ft.add(la),se.strayboot.visible=!1,_.home={recv:{p:se.receiver.position.clone(),q:se.receiver.quaternion.clone()},torch:{p:se.torch.position.clone(),q:se.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])se[u].visible=!1;Ap=OM()}function ua(n){for(let e of Ge.sheets)ft.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();Ge.top=0,Ge.sheets=[new Gu(b1(),0,!0),...n.map((e,t)=>new Gu(e,t+1))],Ge.top=0}function is(n){let e=Ge,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function BM(){for(let n of Ge.sheets)n.to=0;Ge.top=0}function zM(n,e,t){let i=bn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([h,f,d,u],p)=>{for(let[g,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(h[0]+f[0]*g+d[0]*S,h[1]+f[1]*g+d[1]*S,h[2]+f[2]*g+d[2]*S),s.push(...u),a.push(g+.5,S+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),di(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function VM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,c],h)=>{for(let f=0;f<s;f++){let d=f/s*2*xi;if(e.push(a*vi(d),o,a*an(d)),t.push(vi(d),0,an(d)),i.push(...c.map(u=>(u/255)**2*255),255),h){let u=(h-1)*s+f,p=(h-1)*s+(f+1)%s;r.push(u,u+s,p,p,u+s,p+s)}}}),di(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var aa=300,oi=5;function GM(){let n=[];for(let e=0;e<aa-1;e++)for(let t=0;t<oi;t++){let i=e*oi+t,r=e*oi+(t+1)%oi;n.push(i,i+oi,r,r,i+oi,r+oi)}return di(new Float32Array(aa*oi*3),new Float32Array(aa*oi*3),new Float32Array(aa*oi*2),new Uint8Array(aa*oi*4),new Uint16Array(n))}var ku=fe(),Fu=fe(),kl=fe(),Ou=fe(),E1=fe(),Fl=fe(),Bu=fe(),zu=fe(),Tp=fe(),sa=fe();function HM(){ku.set(1.625+.235*gt(_.recv),.778,.19+.05*_.recv),Fu.set(-.098,-.03,0).applyQuaternion(se.receiver.quaternion).add(se.receiver.position);let n=ku.distanceTo(Fu);kl.addVectors(ku,Fu).multiplyScalar(.5),kl.y-=ts(.02,.42-n*.5),kl.z-=.02,kl.x-=.16-.26*_.recv;let e=ha.geometry.attributes.position,t=ha.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(ku,(1-a)*(1-a)).addScaledVector(kl,2*a*(1-a)).addScaledVector(Fu,a*a),r=.0068,s=40;for(let a=0;a<aa;a++){let o=a/(aa-1);i(o,Ou),i(wo(1,o+.01),E1),Bu.subVectors(E1,i(ts(0,o-.01),Fl)).normalize(),zu.set(0,0,1).cross(Bu).normalize(),Tp.crossVectors(Bu,zu);let c=o*s*2*xi,h=r*gt(o*14)*gt((1-o)*14);Ou.y=ts(Ou.y,.7725),Fl.copy(Ou).addScaledVector(zu,vi(c)*h).addScaledVector(Tp,an(c)*h);for(let f=0;f<oi;f++){let d=f/oi*2*xi;sa.set(0,0,0).addScaledVector(zu,vi(c)*vi(d)).addScaledVector(Tp,an(c)*vi(d)).addScaledVector(Bu,an(d)),e.setXYZ(a*oi+f,Fl.x+sa.x*.0021,Fl.y+sa.y*.0021,Fl.z+sa.z*.0021),t.setXYZ(a*oi+f,sa.x,sa.y,sa.z)}}e.needsUpdate=t.needsUpdate=!0}var Ol=new jt,es=fe(),D1=new Ot,Nr=fe(),ca=fe(),So=fe(),WM=(n,e,t,i)=>(Nr.copy(e).normalize(),ca.copy(t).addScaledVector(Nr,-t.dot(Nr)).normalize(),So.crossVectors(Nr,ca),n.setFromRotationMatrix(D1.makeBasis(Nr,ca,So))),Ut={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},gi=0;function Rp(n,e){gi+=n,De.time.value=gi;for(let x in _.L)_.L[x]+=(_.T[x]-_.L[x])*(1-ti(-n*(x==="spill"?9:5)));let t=_.L,i=1-.05*(an(gi*31)>.93?1:0)-.02*an(gi*7.3),r=_.flicker>0?an(gi*43)+an(gi*71)>.1?1:.12:1;_.flicker=ts(0,_.flicker-n),De.lamp.value.set(...Ul.lamp).multiplyScalar(t.lamp*(1+.012*an(gi*13))*r),De.corr.value.set(...Ul.corr).lerp(es.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=ts(0,(_.dip||0)-n);let s=De.flash.value;De.moon.value.set(...Ul.moon).lerp(es.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),De.tube.value.set(...Ul.tube).multiplyScalar(t.tube*(_.tubeF??1)),De.spill.value.set(...Ul.spill).multiplyScalar(t.spill*i),De.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(De.moon.value,.012),De.dawn.value=_.dawn,De.away.value.set(ts(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),ts(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),gt(Bl(_.door)/1.2)),De.gap.value=t.corr*.95*i*(1-gt(_.door*3)),De.flash.value*=ti(-n*7);let a=-an(me.rotation.y)*vi(me.rotation.x),o=-vi(me.rotation.y)*vi(me.rotation.x),c=1.35-me.position.x,h=.25-me.position.z,f=I1(c,h),d=gt(((a*c+o*h)/f-.35)/.5)*gt((3.2-f)/2)*wo(1,t.lamp);d=ts(d,gt(-me.rotation.x*1.4-.5)*(f<1?1:0),wo(1,t.tube),wo(1,t.spill*1.4)*(y.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),me.position.z<-.1&&(d=.3+.55*wo(1,me.position.x>-3.6?_.corrF??1:me.position.x>-9?_.midF??1:_.farF??1));let u=_.hut?_.hut*_.expo:_.expo*Pr(4.1,1,d)*(!_.torch&&["lockRavi","lockLee","low"].includes(y.at)?1.7:1);De.expo.value+=(u-De.expo.value)*(1-ti(-n*(u<De.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-ti(-n*3.4)),_.rattle*=ti(-n*7),se.door.material?.uniforms&&(se.door.material.uniforms.gain.value=Pr(1,.26,gt(Bl(_.door)/1.2))),se.door.rotation.y=_.door+_.rattle*.012*an(gi*58),se.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*an(gi*77),se.bolt.rotation.x=-_.boltTurn||0,se.handle.rotation.z=-_.handle*.62-_.rattle*.03*an(gi*49);for(let x of["lockRavi","lockLee"])_[x]+=(_[x+"To"]-_[x])*(1-ti(-n*5)),se[x].rotation.y=_[x];_.fanV+=(_.fan-_.fanV)*(1-ti(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,se.fan0.rotation.y=_.fanA,se.fan1.rotation.y=-_.fanA*.93+1;let p=_.home.recv,g=se.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-ti(-n*7));let S=gt(_.recv),v=me.aspect>1,m=y.at==="dial"?.022:0;es.set((v?.125:.07)+m,-.047-m,-.128).applyMatrix4(me.matrixWorld),WM(Ol,Nr.set(-.2,-.62,-.74).transformDirection(me.matrixWorld).clone(),ca.set(.85,-.42,.1).transformDirection(me.matrixWorld).clone()),g.position.lerpVectors(p.p,es,S),g.position.y+=an(S*xi)*.05,g.quaternion.slerpQuaternions(p.q,Ol,S),_.ring&&!_.held&&(g.position.y+=Bl(an(gi*95))*.0016*_.ring,g.rotation.z+=an(gi*88)*.006*_.ring),g.material.uniforms.live.value=S,g.material.uniforms.probe.value.set(.15,.08,.3),(S>.002||_.ring||!ha.done)&&(HM(),ha.done=S<=.002&&!_.ring),cn.p_dial.material.uniforms.live.value=1,Vu.rotation.z=-_.dial;for(let x of Ge.sheets)x.step(n);L1.rotation.z=-_.minutes/60*2*xi,P1.rotation.z=-_.minutes/720*2*xi;let M=se.torch,I=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-ti(-n*6));let R=gt(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(y.at)||_.stow?1:0)-(_.low||0))*(1-ti(-n*5)),es.set((v?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*an(gi*1.4),-.335).applyMatrix4(me.matrixWorld);let P=ca.set(.02,.1,-1).transformDirection(me.matrixWorld).clone();if(_.aim||=P.clone(),_.aim.lerp(P,1-ti(-n*9)).normalize(),So.copy(_.aim),Nr.set(0,1,0).cross(So).normalize(),ca.crossVectors(So,Nr),Ol.setFromRotationMatrix(D1.makeBasis(Nr,ca,So)),R>.001){let x=_.torchFix||=XM();Ol.multiply(x),M.position.lerpVectors(I.p,es,R),M.quaternion.slerpQuaternions(I.q,Ol,R)}M.material.uniforms.live.value=R,M.material.uniforms.probe.value.set(.04,.03,.12),De.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-De.torch.value)*(1-ti(-n*22)),_.torchSelf&&!_.torch?(De.torch.value+=(.9*(_.torchF??1)-De.torch.value)*(1-ti(-n*30)),De.torchAt.value.set(1.93,.83,.6),De.torchTo.value.set(-.02,-.015,1).normalize()):(De.torchTo.value.copy(_.aim),De.torchAt.value.copy(es.set(-.1,-.09,-.34).applyMatrix4(me.matrixWorld))),Is.visible=R>.5,Is.visible&&(Is.position.set((v?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*an(gi*1.4),-.215).applyMatrix4(me.matrixWorld),Is.quaternion.copy(me.quaternion).multiply(qM));let T=Ut.it.on?Ut.it:Ut.ravi.on?Ut.ravi:null;Ap.visible=!!T&&T.z>-2,T&&Ap.position.set(T.x,.006,T.z+.27);for(let x in Ut){let A=Ut[x],B=se["fig_"+x];B.visible=A.on,A.on&&(B.position.set(A.x,A.y||0,A.z),B.rotation.set(A.rx||0,A.yaw,A.rz||0),B.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),B.material.uniforms.gain.value=x==="it"?.07:.5)}}var qM=new jt().setFromAxisAngle(fe(1,0,0),.38).multiply(new jt().setFromAxisAngle(fe(0,0,1),.95)).multiply(new jt().setFromAxisAngle(fe(0,1,0),-.22));function XM(){return new jt().setFromAxisAngle(fe(0,1,0),34*xi/180).multiply(new jt().setFromAxisAngle(fe(1,0,0),xi/2)).invert()}function fa(n,e,t=!0){oa.visible=t,n&&(oa.position.copy(n),oa.quaternion.setFromUnitVectors(es.set(0,1,0),Nr.copy(e).normalize()))}var R1=new hl,C1=new Mt,vC=fe();function li(n,e){return C1.set(n/innerWidth*2-1,1-e/innerHeight*2),R1.setFromCamera(C1,me),R1.ray}function da(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,fe()):null}function Ni(n,[e,t,i,r,s,a]){let o=0,c=99;for(let[h,f,d,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),g=(d-u/2-h)*p,S=(d+u/2-h)*p;if(g>S&&([g,S]=[S,g]),o=ts(o,g),c=wo(c,S),o>c)return null}return o}function zl(n){let e=n.clone().project(me);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function Vl(n,e,t=li(n,e)){let i=cn.p_dial,r=fe(0,0,1).applyQuaternion(i.quaternion),s=es.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,fe()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:kM(o.y,o.x),r:I1(o.x,o.y),p:a}}var Cp=(n,e)=>{let t=Cs(n)-e;return fe(vi(t)*.0383,an(t)*.0383,.004).applyQuaternion(cn.p_dial.quaternion).add(cn.p_dial.position)};var Mo=[],Q={now:0},E=n=>new Promise(e=>Mo.push({at:Q.now+n,ok:e})),Ne=(n,e=1/0)=>new Promise(t=>Mo.push({test:n,at:Q.now+e,ok:t}));function N1(n){Q.now+=n;let e=Mo;Mo=[];for(let t of e)t.test?.()?t.ok(!0):Q.now>=t.at?t.ok(!1):Mo.push(t)}var Pp=()=>{Mo=[]};var k1=["present","wrong","nobody","two","seven"],F1=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",U1=2,YM=()=>{try{return JSON.parse(localStorage.getItem(F1))||{}}catch{return{}}},Lp=()=>({nights:0,found:[],resume:null,met:!1}),Gl=new URLSearchParams(location.search),O1=Gl.has("range")||Gl.has("bunk")||Gl.has("roll"),Dp=YM();O1&&Object.assign(Dp,Lp(),{rhythm:null});var We=Object.assign({captions:2,bright:1,sound:1,sway:1},Lp(),Dp,Dp.edition===U1?null:Lp(),{edition:U1});Gl.has("bunk")?We.resume={real:"range"}:Gl.has("roll")&&(We.atRoll=!0);var fr=()=>{try{O1||localStorage.setItem(F1,JSON.stringify(We))}catch{}};function Hl(){let n=We.rhythm;return Array.isArray(n)&&n.length===2&&n.every(e=>Number.isFinite(e)&&e>=.06&&e<=.96)?n:null}var l={};function Np(n){for(let e in l)delete l[e];Object.assign(l,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}Np("range");var B1={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Be,rs,Xl,ql,Op,Ps,va,To,Up,xa={},qu={},Wu=new Set,Un={ready:!1,vol:1,muffle:0,inside:0},kp={},z1=["voice","fx","rain","air","night","fan","dread","zinc"],ZM={rain(){pa("rain",.19,{at:[0,2,9]}),pa("rain",.11,{via:Op,at:[0,1.5,-2.4],rate:.93})},night(){pa("night",.1,{at:[0,1.5,10]})},zinc(){pa("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){pa("air",.1,{})},fan(){pa("fan",.07,{at:[0,2.7,2.6]})},dread(){pa("dread",0,{},"dread")}},V1=n=>Promise.all(z1.map(e=>hr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{kp[e]=t,n?.(),G1(e)}).catch(()=>{Un.missing=!0})));async function G1(n){let e=kp[n];!Be||!e||(kp[n]=null,await new Promise(t=>{Be.decodeAudioData(e,r=>{xa[n]=r,t()},t)?.catch?.(t)}),xa[n]&&ZM[n]?.())}async function Xu(){if(Be){Be.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Be=new(window.AudioContext||window.webkitAudioContext),Un.ctx=Be,Be.resume();let n=Be.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,rs=Be.createGain(),rs.gain.value=0,rs.gain.linearRampToValueAtTime(1,Be.currentTime+1.2),rs.connect(n);let e=Be.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Be.destination),Un.out=n,Xl=Be.createGain(),Xl.connect(rs),ql=Be.createConvolver(),ql.buffer=JM(1.25,3.1,3600);let t=Be.createGain();t.gain.value=.55,ql.connect(t),t.connect(rs),Ps=Be.createBiquadFilter(),Ps.type="lowpass",Ps.frequency.value=900,Ps.Q.value=.3,va=Be.createGain(),va.gain.value=.8,Op=Ps,Ps.connect(va),va.connect(Xl);let i=Be.createGain();i.gain.value=.5,va.connect(i),i.connect(ql),To=Be.createBiquadFilter(),To.type="highpass",To.frequency.value=420;let r=Be.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Be.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Be.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,h)=>Math.tanh((h/512-1)*2.6)*.7),Up=Be.createGain();let o=Be.createStereoPanner?Be.createStereoPanner():Be.createGain();o.pan&&(o.pan.value=.72),To.connect(r),r.connect(s),s.connect(a),a.connect(Up),Up.connect(o),o.connect(rs),z1.forEach(G1),Un.ready=!0}function JM(n,e,t){let i=Be.sampleRate*n|0,r=Be.createBuffer(2,i,Be.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let c=0;c<i;c++){let h=c/i,f=Math.exp(-2*Math.PI*(t*(1-.75*h))/Be.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[c]=o*Math.pow(1-h,e)*(c<300?c/300:1)*2.4}for(let c of[.011,.019,.027,.036])a[c*(1+s*.13)*Be.sampleRate|0]+=.22}return r}function H1(n,e=1.1,t=1.15){let i=Be.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,W1(i,n),i}var W1=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function D(n,e={}){let t=B1[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Be||!t||!xa[t[0]?"fx":"voice"])return r;let s=Be.createBufferSource(),a=Be.createGain(),o=a,c,h=Be.currentTime+(e.delay||0)+.003;if(s.buffer=xa[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let d=Be.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,a.connect(d),o=d}if(e.at&&(c=H1(e.at,e.ref,e.roll),o.connect(c),o=c),e.via==="phone")o.connect(To);else if(e.via==="out")o.connect(Op);else{o.connect(Xl);let d=e.wet??(e.via==="head"?0:.5);if(d){let u=Be.createGain();u.gain.value=d,(e.at?c:o).connect(u),u.connect(ql)}}s.start(h,t[1],t[2]+.03);let f={len:i,stop(d=.08){try{a.gain.setTargetAtTime(0,Be.currentTime,d/3),s.stop(Be.currentTime+d)}catch{}},move(d){c&&W1(c,d)},gain(d,u=.1){a.gain.setTargetAtTime(d,Be.currentTime,u)}};if(e.face&&s.buffer.copyFromChannel){let d=new Float32Array(960),u=s.buffer;f.energy=()=>{let p=Be.currentTime-h;if(p<0||p>=i||!Wu.has(f))return 0;let g=Math.floor((t[1]+p)*u.sampleRate);if(g+d.length>u.length)return 0;u.copyFromChannel(d,0,g);let S=0;for(let v=0;v<d.length;v+=4)S+=d[v]**2;return Math.min(1,Math.sqrt(S/(d.length/4))*7)}}return Wu.add(f),s.onended=()=>{Wu.delete(f),s.disconnect(),a.disconnect(),c?.disconnect()},f}function pa(n,e,t,i){if(!xa[n])return;let r=Be.createBufferSource(),s=Be.createGain(),a=s;if(r.buffer=xa[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let c=H1(t.at,3,.8);s.connect(c),a=c}a.connect(t.via||Xl),r.start(0,Math.random()*xa[n].duration);let o=i||n+(t.via?"Out":"");Fp[o]!=null&&(s.gain.value=e*Fp[o]),qu[o]={v:s,g:e,s:r}}var Fp={zinc:0},dt=(n,e,t=.8)=>{Fp[n]=e;let i=qu[n];i&&i.v.gain.setTargetAtTime(e*i.g,Be.currentTime,t)},Pt=(n,e=1.6)=>{let t=qu.dread;t&&t.v.gain.setTargetAtTime(n,Be.currentTime,e)};function Xt(n=0,e=.25,t=0){if(!Be)return;let i=Be.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=qu[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Wl;function zt(n){if(!Be)return;if(Wl){let h=Wl;Wl=null,h.g.gain.setTargetAtTime(0,Be.currentTime,.01),setTimeout(()=>{h.o.stop(),h.n?.stop()},90)}if(!n)return;let e=Be.createGain(),t=Be.createOscillator();t.frequency.value=425;let i=Be.currentTime,r=Be.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(To),n==="ring"){r.gain.setValueAtTime(0,i);for(let h=0;h<12;h++)for(let[f,d]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+h*3+f),r.gain.setValueAtTime(0,i+.5+h*3+d)}if(n==="busy")for(let h=0;h<40;h++)r.gain.setValueAtTime(.055,i+h*1.5),r.gain.setValueAtTime(0,i+h*1.5+.75);t.start(),Wl={g:e,o:t};let s=Be.createBufferSource(),a=Be.sampleRate*2,o=Be.createBuffer(1,a,Be.sampleRate),c=o.getChannelData(0);for(let h=0;h<a;h++)c[h]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Wl.n=s}var ma=new V,ga=new V;function q1(n){if(!Be)return;let e=Be.listener,t=me.position;ma.set(0,0,-1).applyQuaternion(me.quaternion),ga.set(0,1,0).applyQuaternion(me.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=ma.x,e.forwardY.value=ma.y,e.forwardZ.value=ma.z,e.upX.value=ga.x,e.upY.value=ga.y,e.upZ.value=ga.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(ma.x,ma.y,ma.z,ga.x,ga.y,ga.z));let i=850+1700*Un.muffle+9e3*Un.inside,r=1-Math.exp(-n*8);Ps.frequency.value+=(i-Ps.frequency.value)*r,va.gain.value+=(.8+.55*Un.muffle+.3*Un.inside-va.gain.value)*r}var Yu=n=>{Be&&(n?Be.suspend():Be.resume())},Bp=()=>{for(let n of Wu)n.stop(.05);zt(null)},Zu=n=>{Un.vol=n,rs&&rs.gain.setTargetAtTime(n,Be.currentTime,.1)};var Ds=n=>document.querySelector(n),Ls=Ds("#cap"),Zl=Ds("#hint"),Yl=Ds("#card"),_a=Ds("#mark"),ya=Ds("#form"),Y1=0,Vp=0;function ue(n,e="",t=2.6,i=1){if(We.captions<i)return;if(Ls.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Ls.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ls.append(r),Ls.className="on",Y1=Q.now+t}async function Ie(n,e=4){ue(n,"",e-.25,0),await E(e)}function rt(n,e=6){Zl.textContent=n,Zl.className="on",Vp=Q.now+e}var pt=()=>{Vp=0,Zl.className=""};async function Ui(n,e,t=4.2){Yl.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Yl.append(s)}Yl.className="on",await E(t),Yl.className="",await E(1.1)}var _i=null;function At(n,e=1.2){return _i={a:De.shut.value,b:n,t:0,d:e},E(e)}function Ju(n){let e=innerHeight<510&&innerWidth>innerHeight&&(y.at==="book"||y.at==="orders");if(e!==Ju.reading&&(Ju.reading=e,Ls.style.top=e?"env(safe-area-inset-top, 0px)":"",Ls.style.bottom=e?"auto":""),Q.now>Y1&&(Ls.className=""),Q.now>Vp&&(Zl.className=""),_i){_i.t=Math.min(1,_i.t+n/_i.d);let t=_i.t*_i.t*(3-2*_i.t);De.shut.value=_i.a+(_i.b-_i.a)*t,_i.t===1&&(_i=null)}}var Z1=()=>{Ds("#glint").hidden=!0,Ls.className=Zl.className=Yl.className="",_i=null},X1=0,J1=n=>{clearTimeout(X1),_a.classList.remove("rest"),X1=setTimeout(()=>_a.classList.add("rest"),n)},Ns=n=>{_a.hidden=!n,n&&J1(9e3)};addEventListener("pointerdown",n=>{!_a.hidden&&n.clientY<innerHeight*.16&&J1(4e3)},!0);var ba={on:!1},Jl={again(){}},$M=[["Captions",()=>["off","voices","voices and sounds"][We.captions],()=>{We.captions=(We.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((We.bright-.75)/.25)]||"normal",()=>{We.bright=We.bright>=1.5?.75:We.bright+.25}],["Sound",()=>["off","half","full"][Math.round(We.sound*2)],()=>{We.sound=We.sound>=1?0:We.sound+.5,Zu(We.sound)}],["Head movement",()=>We.sway?"natural":"steady",()=>{We.sway=We.sway?0:1}]];function $1(){Ds("#task").textContent=Jl.task?.()||"Listen to Ravi.";let n=ya.querySelector("ul");n.innerHTML="";for(let[e,t,i]of $M){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),fr(),$1()},r.append(s),n.append(r)}ya.querySelector("#found").textContent=`Nights on record: ${We.found.length} of ${k1.length}`}function Ao(n){ba.on!==n&&(ba.on=n,ya.hidden=!n,Yu(n),n&&$1())}_a.onclick=()=>Ao(!0);ya.querySelector("#back").onclick=()=>Ao(!1);ya.querySelector("#again").onclick=()=>{Ao(!1),Jl.again()};ya.addEventListener("click",n=>{n.target===ya&&Ao(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!_a.hidden?Ao(!0):document.hidden?Yu(!0):ba.on||Yu(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!_a.hidden&&Ao(!ba.on)});var zp=/[?&]fps/.test(location.search)?Ds("#fps"):null;zp&&(zp.hidden=!1,setInterval(()=>{zp.textContent=`${Math.round(ht.fps)} fps  ${ht.ms.toFixed(1)} ms  x${ht.scale.toFixed(2)}${ht.half?"  steady 30":""}`},400));var sm={};zf(sm,{FOOT:()=>$p,SLEEPERS:()=>Os,addTargets:()=>Qp,bookPoint:()=>Ta,boxAt:()=>pr,buzz:()=>Pe,cancel:()=>cf,coverAt:()=>ss,down:()=>em,drawRoll:()=>Zi,hangUp:()=>kn,holeMax:()=>nc,inspect:()=>ec,lift:()=>Ma,move:()=>tm,newRoll:()=>No,on:()=>Te,pen:()=>Ue,penHold:()=>Fs,penRest:()=>wi,pencilAt:()=>uv,pick:()=>vv,putBack:()=>Ra,resetTouch:()=>rm,rollPage:()=>Ln,stepTouch:()=>im,touch:()=>Pn,up:()=>nm,walk:()=>Jn,writeTick:()=>Uo});var{PI:tv,cos:Kl,sin:Ro,exp:KM}=Math,Us=(n,e,t)=>new V(n,e,t);function K1([n,e],t,i){let r=[],s=[],a=[],o=[],c=6;for(let[h,f]of[[n[1],0],[e[1],c]])for(let d=0;d<c;d++){let u=d/c*2*tv;if(r.push(Kl(u)*t,h,Ro(u)*t),s.push(Kl(u),0,Ro(u)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(d+1)%c;o.push(d,d+c,p,p,d+c,p+c)}}return new it(di(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),An({vcol:!0,live:1}))}var Qu=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Ku(){let n=K1([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=K1([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Gp=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Xe={on:!1,at:Us(0,0,0),arm:Us(0,0,-1),up:Us(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},Yn,Xp,wa,Yp,$u,nv,$l=[],jl=[];function jM(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([o,c,h],f)=>{for(let d=0;d<s;d++){let u=d*2*tv/s,p=Kl(u),g=Ro(u),S=Ro(5*u+14*o)*.003+Kl(8*u-6*o)*.001;e.push(.009+.16*(o-.09)+p*(c+S),-.007-.06*(o-.09)+g*(c+S),o+.003*Ro(3*u)),t.push(p,g,f<2?-.9:0);let v=h*(.94+S*40);if(i.push(20*v,24*v,14*v,255),f){let m=f*s+d,M=f*s+(d+1)%s;r.push(m-s,M-s,m,M-s,M,m)}}});let a=di(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new it(a,An({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function iv(){let{P:n,N:e}=Tt.poses(),t=Tt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Hp[0],i[o+1]*=Hp[1],i[o+2]*=Hp[2];for(let o=0;o<r.length;o+=3){let c=r[o];r[o]=r[o+1],r[o+1]=c}let s=(o,c)=>{o=o.slice();let h=0,f=0,d=0;if(c)for(let u=0;u<o.length;u+=3)Math.abs(o[u+2]-Wp+.006)<.006&&(h-=o[u],f+=o[u+1],d++);for(let u=0;u<o.length;u+=3)if(o[u]=-o[u],c&&o[u+2]>Wp){let p=o[u]-h/d,g=o[u+1]-f/d,S=Math.min(1,.02/Math.hypot(p,g));o[u+2]=Wp,o[u]=h/d+p*S,o[u+1]=f/d+g*S}return o},a=o=>{o=s(o);let c=Tt.ring*3;return o.copyWithin(o.length-c,o.length-2*c,o.length-c),o};wa=[s(n.fist,!0),s(e.fist),a(n.fist)],Yp=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(wa[0]),t.attributes.normal.array.set(wa[1]),nv=An({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),$u=An({vcol:!0,live:1}),Qu($u),Yn=Gp(new it(t,$u)),Yn.visible=!1,ft.add(Yn),Xp=jM(),Yn.add(Xp);for(let o=0;o<2;o++){let c=Gp(Ku());Gp(c.head),c.visible=!1,ft.add(c),$l.push(c)}for(let o=0;o<2;o++){let c=Ku();c.visible=!1,c.frustumCulled=!1,ft.add(c),jl.push(c)}}var j1=-1,Hp=[.4,.47,.58],Wp=.045,Q1=Us(),qp=Us(),Eo=Us(),ev=new Ot,Sa=Us(),ju=Us(0,1,0),QM=[[.04,-.026,-.047],[.04,-.012,-.05]],e2=[.018,-.033,-.062];function rv(n){Xp.visible=!!Xe.bare,Yn.visible=Xe.on||Xe.k>.02,Xe.k+=((Xe.on?1:0)-Xe.k)*(1-KM(-n*5));for(let e of $l)e.visible=!1;if(Yn.visible){Yn.material=De.bare.value?$u:nv;for(let e of $l)e.material=e.head.material=Yn.material;if(Xe.hold?.(),Xe.open+(Xe.bare?2:0)!==j1){j1=Xe.open+(Xe.bare?2:0);let e=Xe.bare?2:0,t=Yn.geometry.attributes.position,i=Yn.geometry.attributes.normal,r=Xe.open*Xe.open*(3-2*Xe.open);for(let s=0;s<t.array.length;s++)t.array[s]=wa[e][s]+(Yp[e][s]-wa[e][s])*r,i.array[s]=wa[1][s]+(Yp[1][s]-wa[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Eo.copy(Xe.arm).normalize(),qp.copy(Xe.up).addScaledVector(Eo,-Xe.up.dot(Eo)).normalize(),Q1.crossVectors(qp,Eo),ev.makeBasis(Q1,qp,Eo),Yn.quaternion.setFromRotationMatrix(ev),Yn.position.copy(Xe.at).addScaledVector(Eo,Xe.hold?0:(1-Xe.k)*.3),Yn.updateMatrixWorld(),$l.forEach((e,t)=>{if(!Xe.show[t])return;if(e.visible=!0,Xe.open>.5){e.position.copy(Sa.set(...e2)).applyMatrix4(Yn.matrixWorld),e.quaternion.setFromUnitVectors(ju,Sa.set(-.9,0,-.42).normalize().transformDirection(Yn.matrixWorld));return}let i=Sa.set(1,.1*(t?1:-1),-.12).normalize().transformDirection(Yn.matrixWorld).clone();e.quaternion.setFromUnitVectors(ju,i),e.position.copy(Sa.set(...QM[t])).applyMatrix4(Yn.matrixWorld).addScaledVector(i,-.03+.016+.034*Xe.pull[t])})}}var ef=n=>$l[n].head.localToWorld(Sa.set(0,.042,0)).clone(),Co=[1.585,.7735,.545],sv=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(ju,Sa.set(Ro(r),0,Kl(r)))};function dr(n){for(let e of jl)e.visible=!1;n==="desk"&&sv(jl[0],...Co,2.2)}function av(n,e){let t=jl[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(ju,Sa.copy(e).normalize())}function ks(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=jl[s];a.visible=s<n,s<n&&sv(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Gt,min:Aa,max:Ea,exp:Po,hypot:Do,PI:af,floor:YC}=Math,Te={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){}},Pe=n=>{try{navigator.vibrate?.(n)}catch{}},Kp=fe(0,1,0),jp={sx:.2,sy:-.42,sz:-.3},ci=0;function Pn(n,e,t,i=.55,r=Kp){mn(()=>({at:n,up:r}),e,t),ci=Q.now+i}var bi=(n=.12)=>{ci=Q.now+n};async function Jn(n){l.hunt&&n==="d42"&&y.at!=="d43"&&(n="d43");let e=ot[y.at].out,t=ot[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(y.at)&&!await Jn("d44")||n!=="open"&&!await Jn("open"))||t&&!e&&!["door","open"].includes(y.at)&&!await Jn("open"))return!1;_.held&&!["desk","dial"].includes(n)&&kn(),l.lifted&&Ra(),y.at!==n&&((ot[n].stand||ot[y.at].stand)&&D("cloth",{g:.25}),mi(),Te.look(n));let i=await ut(n);return i&&e&&n==="open"&&y.at==="open"&&l.phase==="night"&&Te.returned(),i&&n==="book"&&y.at==="book"&&l.phase==="night"&&Te.page(Ge.top),i}var t2=n=>!n.at||n.at.includes(y.at)&&y.t>.8;function Ma(){_.held||(_.held=!0,_.ring=0,D("pick",{at:[1.72,.9,.25],g:.8}),Pe(12),mn(()=>({at:fe(.012,.012,.022).applyQuaternion(se.receiver.quaternion).add(se.receiver.position),up:fe(1,.3,.55).transformDirection(me.matrixWorld)}),"grip","m"),ci=1/0,Te.lift())}function kn(){_.held&&(_.held=!1,zt(null),D("clack",{at:[1.72,.85,.25],g:.7}),bi(.4),Te.hang())}var kr=null,nc=n=>Cs(n)+.24;function n2(n,e){return kr={i:n,turn:0,full:!1,back:!1,last:0},ci=1/0,mn(()=>({at:Cp(n,_.dial),up:fe(0,1,.3),...jp}),"point","i"),{move(t,i){let{a:r,r:s}=Vl(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));hv(yt(kr.turn+a,0,nc(n)))}e=r},up(t){if(t.cancelled)kr.full=!1;else if(!t.moved){kr.auto=!0;return}kr.back=!0,bi(.2)}}}function hv(n){let e=kr;e.turn=n,_.dial=n,Gt(n-e.last)>.13&&(e.last=n,D("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>nc(e.i)-.07&&(e.full=!0,D("tap",{at:[1.71,.85,.33],g:.9}),Pe(10))}function i2(n){let e=kr;if(e&&(e.auto&&(hv(Aa(nc(e.i),e.turn+n*7)),e.full&&e.turn>=nc(e.i)-.001&&(e.auto=!1,e.back=!0,bi(.1))),e.back&&(e.turn=Ea(0,e.turn-n*5.6),_.dial=e.turn,Gt(e.turn-e.last)>.24&&(e.last=e.turn,D("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;kr=null,e.full&&Te.digit(t)}}var of=Sp[0],Lo=Sp[1],pr=n=>({x:650,y:Qr(n)-12}),Ta=n=>{let e=da(n,1,Ge.y+.015);return e&&{u:(e.x-Ge.x)/Ge.w+.5,v:(e.z-Ge.z)/Ge.h+.5,p:e}},Ln={base:null,page:null,ticks:[],smudge:0,seven:0},r2=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function No(n,e=!1){let t=Ln;return t.base=v1([],e),t.total=n.every(i=>i),t.page=r2(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,Zi(),t.page}function Zi(n=-1,e=1){let t=Ln,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),l.deciding&&(i.save(),i.fillStyle="rgba(172,65,20,.15)",i.fillRect(102,599,400,56),i.strokeStyle="#872f1b",i.lineWidth=4,i.strokeRect(617,600,66,55),i.restore()),l.phase==="roll"&&l.verdict==="missing"&&Qe(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=pr(a);Pl(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=pr(5);Pl(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Pl(i,s.x,s.y)}t.total&&(Qe(i,"8",440,904,54,"lee","#1b2450"),t.seven||Qe(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&Lu(i,432,886,44,"#3a3836",5),Qe(i,"7",486,904,54,"lee","#3a3836"),Qe(i,"1",658,904,50,"lee","#3a3836"));let r=Ge.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var rf=fe(.8,.46,.6).normalize();function uv(n,e,t=.002,i=!1){let r=ns(n,e,t);return i?fa(r.clone().addScaledVector(rf,.1695),rf.clone().negate()):fa(r,rf),r}var Ue={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Fs(n=!0){Ue.on=n,n?(Ue.lay=!1,mn(()=>({at:Ue.p.clone().addScaledVector(rf,Ue.rub?.07:.06),up:fe(-.45,1,.25),...jp}),"pinch","i"),ci=1/0):bi(0)}function wi(){Ue.on=!1,Ue.lay=!0,bi(0)}var tc=null;function s2(){let n=l.phase==="night"&&!l.busy&&!l.corrected&&y.at==="book"&&y.t>=1&&Ge.top===1&&Ge.sheets[1]?.f<.05&&(l.reveal||l.read.has("faizal"))&&!yi?.h&&!Zn;if(n&&!Ue.on){let e=pr(5);Ue.offer=Ue.rub=!0,Ue.tu=e.x/of+.02,Ue.tv=e.y/Lo+.03,Ue.tup=.012,Fs()}else!n&&Ue.offer&&(Ue.offer=!1,yi?.h?l.rubbing||(Ue.on=Ue.rub=!1,Ue.lay=!0):(Ue.rub=!1,wi()))}function Uo(n){tc={i:n,k:0},D("tick",{at:[1.46,.78,.45],g:.8})}function a2(n){Zn?.alone&&(y.at==="book"&&Ge.top===1?dv(n):lf()),s2();let e=1-Po(-n*13);if(Ue.u+=(Ue.tu-Ue.u)*e,Ue.v+=(Ue.tv-Ue.v)*e,Ue.up+=(Ue.tup-Ue.up)*e,tc){let t=tc;t.k=Aa(1,t.k+n*2.6);let i=pr(t.i),r=Aa(1,t.k*2.6),s=Ea(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Ue.u=Ue.tu=a/of,Ue.v=Ue.tv=o/Lo,Ue.up=6e-4,Ue.tup=6e-4,Zi(t.i,t.k),t.k===1&&(Ln.ticks[t.i]=1,Zi(),tc=null,Ue.tup=.018)}if(Ue.on)Ue.p=uv(Ue.u,Ue.v,Ue.up,Ue.rub);else if(Ue.lay){let t=Ge.sheets[Ge.top];t&&t.canvas===Ln.page&&t.f<.05?fa(ns(.93,.86,.005),fe(-.04,.012,-1)):fa(ns(1.1,.86,-.012),fe(.06,.01,-1))}else fa(null,Kp,!1)}var Zn=null;function o2(n){let e=n.x0,t=n.y0,i=Q.now,r=0,s=null,a=pr(5),o={u:a.x/of,v:a.y/Lo};return Ue.offer=!1,Zn={at:{...o},home:o,begun:!1,sound:0,alone:!1},l.rubbing=Ue.rub=!0,Fs(),Ue.tup=.001,Ue.tu=o.u,Ue.tv=o.v,{step(c){!s&&(Zn?.begun||Q.now-i>.4)&&dv(c)},move(c,h){if(s)return s.move(c,h);if(!Zn)return;let f=Ta(li(c,h)),d=Do(c-e,h-t);if(e=c,t=h,r+=d,!f)return;let u=Gt(f.u-o.u)>.15||Gt(f.v-o.v)>.075;if(u&&!Zn.begun)return Zn=null,l.rubbing=Ue.rub=!1,wi(),s=pv(n),s.move(c,h);Zn.at.u=yt(f.u,o.u-.05,o.u+.05),Zn.at.v=yt(f.v,o.v-.03,o.v+.03),!u&&(Zn.begun||r+(l.scrubs||0)>(Gt(c-n.x0)>Gt(h-n.y0)?12:42))&&fv(Aa(d,40)/700)},up(c){if(s)return s.up(c);Zn&&(Zn.begun||(l.scrubs=(l.scrubs||0)+r,D("tap",{at:[1.46,.78,.47],g:.3}),Te.dab()),l.rub>.5&&!l.corrected&&!c?.cancelled?Zn.alone=!0:lf())}}}function lf(){Zn=null,l.rubbing=Ue.rub=!1,l.corrected||wi()}function fv(n){if(l.corrected||l.busy||l.phase!=="night")return;let e=Zn;e.begun||(e.begun=!0,Te.pull("rub")),l.rub=Aa(l.rubMax??1,l.rub+n),Ln.ticks[5]=0,Ln.smudge=Ea(.1,l.rub),Zi(),Q.now>e.sound&&(e.sound=Q.now+.17,D("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),l.rub>=1&&(l.corrected=!0,lf(),Te.rubbed())}function dv(n){let e=Zn;if(!e)return;if(l.busy||l.phase!=="night"){lf();return}let t=Q.now*15;Ue.tu=e.at.u+.03*Math.sin(t),Ue.tv=e.at.v+.012*Math.sin(t+.5),fv(n*(e.alone?.36:.27))}function pv(n){let e=Ge,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Gt(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,D("page",{at:[1.4,.78,.45],g:.55,rate:.95}),mn(()=>({at:ns(.8,yt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(af*yt(r.f))),up:fe(-.2,1,.2),...jp}),"pinch","i"),ci=1/0}r&&(r.to=i>0?yt(o):yt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(is(i),Te.page(e.top)):r.to=i>0?0:1,bi(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Ta(li(s.x,s.y));a&&a.v>.55&&e.top<t?(is(1),D("page",{at:[1.4,.78,.45],g:.55}),Te.page(e.top)):a&&a.v<.2&&e.top>1&&(is(-1),D("page",{at:[1.4,.78,.45],g:.55}),Te.page(e.top))}}}}var lt=null,Jp=new V,ov=new jt;function ec(n){let e=cn[n];if(lt)return;lt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},ft.attach(e),lt.p1=e.position.clone(),lt.q1=e.quaternion.clone(),l.lifted=n,D("page",{g:.35,rate:1.25});let t=Kr[n].w,i=Kr[n].h,r=Math.tan(me.fov*af/360);lt.d=Ea(t/(2*r*me.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),mn(()=>({at:fe(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:fe(.5,.45,.7).transformDirection(me.matrixWorld)}),"pinch","t"),ci=1/0,Te.find(n)}function Ra(){!lt||!lt.to||(lt.to=0,bi(.05),D("page",{g:.25,rate:1.1}))}function l2(n){if(!lt)return;lt.k+=(lt.to-lt.k)*(1-Po(-n*8));let e=gt(lt.k),t=lt.m;Jp.set(0,.012+.002*Math.sin(Q.now*1.3),-lt.d).applyMatrix4(me.matrixWorld),ov.copy(me.quaternion),lt.to||(lt.parent.updateWorldMatrix(!0,!1),lt.p1.copy(lt.p0).applyMatrix4(lt.parent.matrixWorld),lt.parent.getWorldQuaternion(lt.q1),lt.q1.multiply(lt.q0)),t.position.lerpVectors(lt.p1,Jp,e),t.quaternion.slerpQuaternions(lt.q1,ov,e),!lt.to&&lt.k<.02&&(lt.parent.add(t),t.position.copy(lt.p0),t.quaternion.copy(lt.q0),t.material.uniforms.probe.value.copy(lt.pr),lt=null,l.lifted=null)}var c2=(n,e)=>{let t=da(li(n,e),2,.006);return t?fe(yt(t.x,-.4,.42),yt(t.y,.5,1.95),.004):fe(0,1.3,.004)};function h2(n){let e=c2(n.x0,n.y0),t=Q.now,i=!1,r=!1;return mn(()=>({at:e,up:Kp,sx:.22,sy:-.34}),"fist","k"),ci=1/0,{step(){if(!i&&!r&&Q.now-t>.34){i=!0,l.pressing=!0,ot.press.p[0]=yt(e.x+.14,-.26,.3),ot.press.at[0]=yt(e.x-.12,-.45,.3);let s=fe(yt(e.x,-.36,.3),yt(e.y,1.12,1.42),.032);mn(()=>({at:s,up:fe(0,.25,1),arm:fe(.42,-.75,.55)}),"palm","p"),D("cloth",{g:.3}),ut("press",.7),Te.press(!0)}},move(s,a,o,c){if(i)yp(o*.5,c*.5);else if(Do(s-n.x0,a-n.y0)>22&&Q.now-t<.3)return r=!0,mi(),"look"},up(s){r=!0,i?(l.pressing=!1,Te.press(!1),bi(.05),y.at==="press"&&(l.choiceReady&&!l.opened&&!l.corrected?ut("choice",1.35):ut("door",.6))):y.at==="door"&&!s.cancelled&&(Tt.tap=1,D("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=Ea(_.rattle,.12),Pe(14),bi(.5),Te.knock(Q.now))}}}var u2=()=>fe(-.385+_.bolt*.083,1.15,.058),Io={at:[-.38,1.15,.05]};function f2(n){let e=da(li(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=Q.now;l.bolting=!0,mn(()=>({at:u2(),up:fe(.1,1,.25)}),"pinch","i"),ci=1/0,D("bolt_move",{...Io,g:.35,rate:1.2});let c=f=>{let d=_.bolt;_.bolt=f,Gt(f-r)>.16&&(r=f,D("bolt_move",{...Io,g:.7,rate:.92+Math.random()*.16}),Pe(8)),(f===0&&d>0||f===1&&d<1)&&(D("bolt_clack",{...Io,g:1}),Pe(22))},h=!1;return{step(f){if(h||!l.siege||!_.bolt||i>.97||Q.now-o<.15)return;let d=Ea(0,_.bolt-.42*f);t-=_.bolt-d,c(d),a=d},move(f){Gt(f-n.x0)>6&&(h=!0);let d=da(li(f,n.y0),2,.05);if(!d||!h)return;let u=t+(d.x-e)/.083*.82;!l.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=yt(u,0,l.allowBolt?1:Ea(.46,i)),s*(u-a)>0?a=u:Gt(u-a)>.07&&(s=Math.sign(u-a),a=u),c(u)},up(f){if(l.bolting=!1,bi(.15),!h&&!f?.cancelled&&l.checkDoor&&!l.doorKnows&&!l.reveal&&Q.now-o<.34){D("knock_me",{...Io,g:1}),Pe(14),_.rattle=.12,Te.knock(Q.now);return}!l.allowBolt&&h&&_.bolt>i&&!f?.cancelled&&(D("rattle",{...Io,g:.6}),Te.locked("bolt"));let d=_.bolt,u=!l.allowBolt||f?.cancelled?d>.95&&l.allowBolt?1:0:d>.97?1:d<.1||s<=0?0:d>.4?1:0;u!==d&&(D("bolt_clack",{...Io,g:.9}),Pe(18)),_.bolt=u,u||(_.creep=0),u===1&&i<.97&&Te.unbolt()}}}function d2(n){let e=0,t=!1,i=()=>{t||(t=!0,bi(.25),Pe(10),Te.push())},r=()=>{ks(1,.3,.16,e)};return r(),mn(()=>({at:fe(-.022,.012,.335-.14*e),up:fe(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),ci=1/0,D("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=yt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function p2(){let n=Q.now,e=_.bolt>.9&&l.allowBolt,t=!1,i=0;mn(()=>({at:fe(-.33,.995-.03*_.handle,.05),up:fe(0,.5,1)}),"grip","m"),ci=1/0;let r=()=>{t||(t=!0,Te.open())};return{step(){t||(_.handle=Aa(1,_.handle+.2),e?Q.now-n>.3&&r():Q.now>i&&(i=Q.now+1.1,_.rattle=.7,D("rattle",{at:[-.35,1,.04],g:.7}),Pe([10,40,10]),Te.locked()))},move(){},up(s){bi(.3),e&&!s.cancelled&&r()}}}var Ur=null,$p=.98;function ss(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=$p+(t-$p)*n.scale.x,n.scale.y=1+.1*Math.sin(e*af),n===se.ravicover&&m2(n.visible,e)}function m2(n,e){let t=se.kitbag;t.position.y=_.bagY-(n?.1*(1-gt(yt(e*1.3))):0),n&&(t.visible=e>.08)}function g2(n){Ur=null;let e=se.ravishape.visible?se.ravishape:se.ravicover,t=0,i=!1;mn(()=>({at:fe(2.38-1.2*t,.9-.12*t,2.42),up:fe(0,1,0)}),"grip","m"),ci=1/0;let r=0;return{move(s,a){i||(t=yt(Do(s-n.x0,a-n.y0)/(innerHeight*.24)),Gt(t-r)>.3&&(r=t,D("blanket",{at:[1.7,.8,2.5],g:.6})),ss(e,gt(t)*.9),t>=1&&(i=!0,bi(.1),ss(e,0),Te.pull(e===se.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.45,Te.tug?.(),D("blanket",{at:[1.7,.8,2.5],g:.55}),ss(e,gt(t)*.9),Pe(9)),bi(.1),Ur={o:e,k:gt(t)*.9})}}}var gn=(...n)=>e=>Ni(e,n),Zp=new jt,tf=new V,nf=new V,Ql=(n,e=.012)=>t=>{let i=cn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Zp).invert(),tf.copy(t.origin).sub(Jp.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Zp),nf.copy(t.direction).applyQuaternion(Zp);let r=-tf.z/nf.z;if(!(r>0))return null;let s=tf.x+nf.x*r,a=tf.y+nf.y*r;return Gt(s)>=Kr[n].w/2+e||Gt(a)>=Kr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},Os=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),v2=()=>l.phase!=="hut"&&l.phase!=="title"&&l.phase!=="roll"&&l.phase!=="last"&&l.phase!=="end",bt=()=>v2()&&!l.busy,mv=()=>bt()&&_.door<.15,lv=()=>mv()||l.morning===1&&_.door<.15,gv=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function x2(n,e,t){let i=n>=4,r="padlock"+n;if(ot[r]||(ot[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await Jn(r)||!bt())return;Pn(fe(e,.99,t),"pinch","i",.54),D("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Pe(14),Te.find("padlock"+n);let s=l.triedLocks||=new Set;if(s.add(n),s.size!==2||l.lockEcho||(l.lockEcho=!0,await E(1.3),!bt()||y.at!==r||l.ringing||l.siege))return;let[a,o]=gv[[...s][0]];D("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),ue("(The first padlock rattles again.)","",2.5,2)}async function _2(){if(!(!await Jn("drawer")||!bt())&&(Pn(fe(1.72,.655,.69),"grip","m",.6),D("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Pe([15,65,18]),Te.find("drawer"),y.shake=.12,ue("(The drawer sticks.)","",1.6,2),await E(.82),!(!bt()||y.at!=="drawer"||l.ringing||l.siege)&&!l.drawerEcho)){l.drawerEcho=!0;for(let n=0;n<2;n++)D("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await E(.4);ue("(Two knocks from inside the drawer.)","",2.8,2)}}var sf=[{id:"drawer",when:bt,hit:gn(1.72,.65,.675,.43,.13,.055),tap:_2},...gv.map(([n,e],t)=>({id:"padlock"+t,when:bt,hit:gn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>x2(t,n,e)})),{id:"checkHand",when:()=>l.checkHand,hit:()=>.001,grab:()=>(l.openingHand=!0,{move(){},up(){l.openingHand=!1}})},{id:"answerLee",when:()=>l.answerNow,hit:()=>0,tap:()=>{l.triedAnswer=!0,l.answerNow=!1,Pe(12)}},{id:"watchPhone",when:()=>l.watch==="lift"||l.watch==="drop",hit:gn(1.72,.87,.26,.36,.28,.34),tap:()=>{l.watch==="lift"?Ma():kn()}},{id:"tapping",when:()=>l.tapping&&_.held,hit:()=>.001,tap:()=>{Tt.tap=.8,D("tap",{via:"phone",g:1.6,rate:.8}),Pe(12),Te.tapped(Q.now)}},{id:"match",when:()=>bt()&&l.phase==="night"&&l.match==="desk"&&(l.tested||["desk","book","dial"].includes(y.at)),hit:n=>Ni(n,[Co[0],Co[1],Co[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(y.at)&&!await Jn("desk")||l.opened||l.reveal||l.match!=="desk"||(Pn(fe(...Co),"pinch","i",.5,fe(.3,1,.2)),Te.take())}},{id:"push",when:()=>bt()&&l.match==="pocket",at:["gap"],hit:()=>.001,grab:d2},{id:"title",when:()=>l.phase==="title",hit:()=>0,tap:()=>Te.title()},{id:"putback",when:()=>lt&&lt.to,hit:()=>0,tap:Ra},{id:"decision",when:()=>l.deciding&&!l.verdict,at:["book"],hit:n=>{let e=Ta(n);return e&&Math.abs(e.v*Lo-628)<49&&e.u>0&&e.u<=1?.001:null},tap:n=>{let e=Ta(li(n.x0,n.y0));e&&(l.verdict=e.u<.68?"missing":"present",Pe(18))}},{id:"tick",when:()=>l.phase==="roll"||l.phase==="last"&&y.at==="book",at:["book"],hit:n=>{let e=Ta(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Lo+12-Qr(0))/62);return t<0||t>7||e.v<.26?null:(sf.row=t,.01)},tap:()=>Te.tick(sf.row)},{id:"rub",when:()=>l.phase==="night"&&bt()&&!l.corrected&&Ge.sheets[Ge.top]?.canvas===Ln.page&&Ge.sheets[Ge.top].f<.05,at:["book"],hit:n=>{let e=Ta(n),t=pr(5);return e&&Gt(e.u-t.x/of)<.12&&Gt(e.v-t.y/Lo)<.052?.01:null},grab:o2},{id:"page",when:()=>bt()&&l.phase!=="last",at:["book"],hit:gn(1.4,.78,.475,.26,.04,.36),grab:pv},{id:"book",when:()=>bt()&&y.at!=="book",hit:n=>y.at==="choice"?Ni(n,[1.39,.78,.48,.62,.36,.52]):Ni(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(bt()||l.watch==="dial")&&!kr&&!(l.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=Vl(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Vl(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Gt(e.a-Cs(r));s=Aa(s,Gt(s-2*af)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||Ma(),n2(t,e.a))}},{id:"phone",when:bt,hit:gn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){kn();return}if(y.at==="dial"||l.ringing&&y.at==="desk")Ma();else{let n=l.ringing;await Jn(n?"desk":"dial")&&(n||l.ringing)&&Ma()}}},{id:"torch",when:()=>bt()&&!_.torch,hit:gn(1.94,.77,.48,.17,.12,.22),tap:async()=>{y.at!=="desk"&&y.at!=="dial"&&!await Jn("desk")||(_.torch=!0,_.torchOn=!0,D("torch",{g:.7}),D("cloth",{g:.3}),Pe(12),Te.find("torch"))}},{id:"leaf",when:()=>bt()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:gn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Pn(fe(.4,1,.8),"palm","p",.5),Te.shut()}},{id:"follow",at:["hall"],when:()=>bt()&&l.hunt?.state==="lure",hit:n=>Ni(n,[l.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>bt()&&_.door>.7,at:["open","door"],hit:gn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>bt()&&_.door>.7&&ot[y.at].out,hit:gn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:bt,at:["d"+n],hit:Ql("p_str"+n,.02),tap:()=>{let e=cn["p_str"+n].position;Pn(fe(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),D("tap",{at:[e.x,e.y,e.z],g:.4}),Te.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>bt()&&ot[y.at].out,hit:gn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(y.at!=="d"+n){Jn("d"+n);return}let e=ot[y.at].at[0]+.5;Pn(fe(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)D("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Te.other(n)}})),{id:"bolt",when:lv,at:["door"],hit:n=>{let e=Ni(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:f2},{id:"handle",when:lv,at:["door"],hit:n=>{let e=Ni(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:p2},{id:"switch",when:bt,at:["door","lockRavi","orders"],hit:gn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Pn(fe(-.65,1.32,.035),"point","i",.5),D("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Te.switch()}},{id:"gap",when:mv,at:["door"],hit:gn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:bt,at:["door"],hit:n=>_.door<.1?Ni(n,[0,1.15,0,.92,1.8,.03]):null,grab:h2},{id:"knockout",when:()=>l.shutOut,hit:n=>Ni(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=fe(yt(li(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Pn(e,"fist","k",.5),D("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,Pe(14),Te.knock(Q.now)}},{id:"door",when:()=>bt()&&y.at!=="door"&&!ot[y.at].out&&_.door<.7,hit:gn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>bt()&&!["door","open"].includes(y.at)&&!ot[y.at].out&&_.door>.7,hit:gn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>bt()&&!_.held,at:["desk","dial"],hit:Ql("p_card",.012),tap:()=>ec("p_card")},{id:"lever",when:bt,at:["desk","dial"],hit:gn(1.575,1.66,.02,.12,.26,.08),tap:()=>{D("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Pe(8),Te.lever()}},{id:"orders",when:bt,hit:gn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>bt()&&Gt(_.lockRavi)>1,at:["lockRavi"],hit:Ql(n,.026),tap:()=>ec(n)})),{id:"p_birthday",when:()=>bt()&&Gt(_.lockRavi)>1,at:["lockRavi"],hit:Ql("p_birthday",.03),tap:()=>ec("p_birthday")},{id:"p_cig",when:()=>bt()&&Gt(_.lockLee)>1,at:["lockLee"],hit:Ql("p_cig",.03),tap:()=>ec("p_cig")},{id:"boots",when:()=>bt()&&Gt(_.lockLee)>1,at:["lockLee","low"],hit:gn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{y.at!=="low"&&!await Jn("low")||(Pn(fe(-1.52,.2,.46),"point","i",.9),D("drip",{at:[-1.5,.2,.4],g:.8}),Te.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:bt,hit:gn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(y.at!==n){let t=!["lockRavi","lockLee","low"].includes(y.at);if(!await Jn(n))return;if(Gt(_[n+"To"])>1||t&&l.found.size<1){n==="lockRavi"&&Gt(_.lockRaviTo)>1&&It(-.76,1.27,.5,.9);return}}Gt(_[n+"To"])<1?y2(n,e):n==="lockRavi"&&(D("page",{g:.25}),It(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>bt()&&!l.bare,at:["bed"],hit:gn(1.95,.68,2.55,1.95,.6,1),grab:g2},{id:"bedRavi",when:bt,hit:gn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...Os.map(n=>({id:"sleep",when:bt,hit:gn(...n.box),tap:async()=>{Do(me.position.x-n.at[0],me.position.z-n.at[2])>2.9?await Jn(n.at[2]>4?"aisle":"bed")&&It(...n.at):Te.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:bt,hit:gn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Qp=n=>sf.unshift(...n);function y2(n,e){let t=Gt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,Pn(fe(e+.22,1.15,.56),"pinch","i",.5),D(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Pe(12),t&&(Te.find(n),n==="lockRavi"&&It(-.76,1.27,.5,.9))}var b2=["door","lockRavi","lockLee","bed","aisle","window","desk"];function w2(n,e){let t=da(li(n,e),1,0);if(t&&ot[y.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Gt(t.x)>2.9)return null;let i=null,r=9;for(let s of b2){let a=Do(ot[s].p[0]-t.x,ot[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var S2=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function vv(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=li(n+r,e+s);for(let c of sf){if(l.phase==="night"&&ot[y.at].out&&!S2.has(c.id)||c.when&&!c.when()||c.at&&!t2(c))continue;let h=c.hit(o);h==null||h!==h||h+a<i&&(i=h+a,t=c)}if(t&&!r&&!s)break}return t}function cv(n){_.held&&kn(),Jn(n)}var yi=null;function em(n,e,t,i){if(Te.any(),yi){if(!i)return;cf(yi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:Q.now,moved:!1,h:null,target:null};if(yi=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(y.at)){r.target={tap(){_.torchOn=!_.torchOn,D("torch",{g:.6,rate:_.torchOn?1:.92}),Pe(8)}};return}r.target=vv(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function tm(n,e,t){let i=yi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Do(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&l.phase!=="title"&&(y.grab=!0,yp(r,s))}function nm(n){let e=yi;if(!e||e.id!==n)return;if(yi=null,y.grab=!1,!e.moved&&!e.h&&!l.opened&&["d42","d43"].includes(y.at)&&(l.hunt?.calls||l.hunt?.state==="retreat"||Q.now<l.backBy)&&!e.target?.id?.startsWith("count")){Jn("open");return}if(e.h){e.h.up(e);return}if(e.moved){let i=ot[y.at].up;i&&y.t>=1&&bt()&&Gt(e.x-e.x0)>innerWidth*.3&&Gt(e.x-e.x0)>Gt(e.y-e.y0)*1.3&&cv(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==y.at&&Jn(t.go);else if(bt()){let i=w2(e.x,e.y),r=ot[y.at].up;r?cv(r):_.held?kn():i&&i!==y.at&&Jn(i)}}}var cf=n=>{if(yi&&(n==null||n===yi.id)){let e=yi;yi=null,y.grab=!1,e.cancelled=!0,e.h?.up(e)}};function im(n){yi?.h?.step?.(n),i2(n),a2(n),l2(n),_.handle>.01&&(_.handle*=Po(-n*5)),Ur&&(Ur.k*=Po(-n*7),ss(Ur.o,Ur.k),Ur.k<.01&&(ss(Ur.o,0),Ur=null)),_.boltTurn=(_.boltTurn||0)+((l.bolting?.5:0)-(_.boltTurn||0))*(1-Po(-n*12)),Un.muffle+=((l.pressing?1:y.at==="gap"?.7:y.at==="door"?.25:0)-Un.muffle)*(1-Po(-n*6)),Un.inside=gt(Gt(_.door)/1.2),Q.now>ci&&(mi(),ci=1/0)}function rm(){yi=null,kr=null,tc=null,Ur=null,ci=0,dr(""),Ue.on=Ue.lay=Ue.rub=Ue.offer=!1,Zn=null,_.dial=0,lt&&(lt.m.material.uniforms.probe.value.copy(lt.pr),lt.parent.add(lt.m),lt.m.position.copy(lt.p0),lt.m.quaternion.copy(lt.q0),lt=null),l.lifted=null,mi(),_.held=!1}var{abs:Ca,sign:xv,max:M2,min:T2,exp:_v,random:A2,sin:E2}=Math,de={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},ko=()=>de.kind==="ravi",yv={it:.7,ravi:.46};function Ia(n,e){Object.assign(de,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),de.speed=n==="it"?1.12:.52}var Ji=()=>{de.on=!1,Ut.it.on=Ut.ravi.on=!1,De.sil.value.y=0,De.feet.value.z=0},am=async(n,e)=>{de.tx=n,e&&(de.speed=e),await Ne(()=>Ca(de.x-de.tx)<.02)};function R2(){let n=[de.x,.1,-1],e=de.quiet?.35:.9;ko()?de.foot++%2?D("drag",{at:n,via:"out",g:e*.8,rate:.95+A2()*.1}):D("boot"+de.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):D("boot"+de.foot++%3,{at:n,via:"out",g:e,rate:1})}function bv(n){let e=de,t=De.sil.value,i=De.feet.value;if(e.on){let r=e.tx-e.x;if(Ca(r)>(l.hunt?1e-4:.02)){let d=T2(Ca(r),e.speed*n);e.x+=xv(r)*d,e.stride+=d,e.stride>yv[e.kind]&&(e.stride=0,R2())}else e.x=e.tx;let s=Ca(r)>(l.hunt?1e-4:.02),a=ko()?E2(e.stride/yv.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*gt((9-Ca(e.x))/4),.16);let o=s?.06:0,c=e.down?.26:.11;i.set(e.x-c+o,e.x+c-o,Ca(e.x)<1.3?1:0);let h=Ut[e.kind],f=Ut[e.kind==="it"?"ravi":"it"];if(f.on=!1,h.lit=e.kind==="it"&&ot[y.at].out?.4:void 0,h.on=Ca(e.x)<(ot[y.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&y.at!=="gap"),ot[y.at].out&&!ko()&&s&&!l.hunt){let d=Math.floor(e.x/.8)*.8;d!==e.q&&(e.q=d,_.dip=.13)}else e.q=e.x;h.x=e.q+.02,h.z=e.z??(ot[y.at].out?-1.15:-.78)-(e.back||0)-(ko()&&y.at==="gap"?.16:0),h.yaw=s?xv(r)*1.57:e.face??(e.away?3.14:0),h.y=ko()?-.03:0,h.rz=ko()?y.at==="gap"?.28:.12:0}else t.y*=_v(-n*6),i.z*=_v(-n*8)}async function as(n=[.55,.55],e={}){let t=n.length+1;e.silent||ue(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)D(e.sound||"knock"+i%3,{at:[de.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=M2(_.rattle,.22*(e.g??1)),Pe(y.at==="press"||y.at==="door"?18:0),i<t-1&&await E(n[i])}function hf(n=1){D("thump",{at:[de.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,y.shake=y.at==="press"?.8*n:y.at==="door"?.4*n:.12,Pe([30,30,40])}var vn=(...n)=>new V(...n),uf={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},ff={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function cm([n,e,t,i]){let r=vn(...t).normalize(),s=vn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:vn(...n),pivot:vn(...e),axes:new nt().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var hi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function C2(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=c=>{for(;i[c]!==c;)c=i[c]=i[i[c]];return c};for(let c=0;c<e.count;c++){let h=Math.round(e.getX(c)*1e4)+","+Math.round(e.getY(c)*1e4)+","+Math.round(e.getZ(c)*1e4);r.has(h)||r.set(h,c),i[c]=r.get(h)}for(let c=0;c<t.length;c+=3){let h=s(t[c]);i[s(t[c+1])]=h,i[s(t[c+2])]=h}let a=new Map;for(let c=0;c<e.count;c++){let h=s(c);a.has(h)||a.set(h,{count:0,at:vn()});let f=a.get(h);f.count++,f.at.add(vn().fromBufferAttribute(e,c))}for(let c of a.values())c.at.divideScalar(c.count);let o=[...a.values()].sort((c,h)=>h.count-c.count);return{at:c=>a.get(s(c)),cloth:o[0],head:o[1]}}var wv={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},om=vn(0,1,0);function I2(n,e){let[t,i,r]=wv[e],s=vn(...t),a=i*Math.PI/180,o=g=>g.clone().sub(s).applyAxisAngle(om,-a);if(e==="slump")return o;let c=[],h=[],f=[],d=[];for(let g of[-1,1]){let S=c.length/3;for(let v=0;v<=6;v++)for(let m=0;m<=6;m++){let M=v/6,I=m/6,R=g*(.01+.049*M+I*(.052-.018*M)),P=.032*M-.062*I*(1-M)-.018*I*M,T=r-.076*M*M+.011*Math.sin(I*Math.PI)-.014*I*M+.002,x=vn(R,P,T).applyAxisAngle(om,a).add(s);if(c.push(...x.toArray()),h.push(I,M),d.push(R,P,T,4),v&&m){let A=S+v*7+m;f.push(A-8,A-7,A,A-8,A,A-1)}}}let u=new fi;u.setAttribute("position",new Zt(new Float32Array(c),3)),u.setAttribute("uv",new Zt(new Float32Array(h),2)),u.setAttribute("prop",new Zt(new Float32Array(c.length/3*4),4)),u.setAttribute("anatomy",new Zt(new Float32Array(d),4)),u.setIndex(f),u.computeVertexNormals();let p=new it(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var P2=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:vn(...n),x:vn(...e),y:vn(...t),z:vn(...e).cross(vn(...t)).normalize()}));function L2(n,e,t){let{c:i,x:r,y:s,z:a}=P2[e],o=n.clone().sub(i),c=o.dot(s),h=hi(-.006,.075,o.dot(r)),f=t*h*(e?1:.16+.84*hi(.012,.043,c));n.addScaledVector(a,-.034*f).addScaledVector(r,-.021*f).addScaledVector(s,-.26*c*h);let d=(1-hi(-.061,-.034,c))*(1-hi(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*d*t).addScaledVector(r,.012*d*t)}var lm=new WeakMap;function hm(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(lm.has(r))throw Error("Use makeRecruit for a second character");lm.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:c}=cm(ff[e]),h=c.clone().transpose(),f=I2(n,e),d=C2(r),u=new Float32Array(a.count*4),p=vn(),g=vn(),S=vn();for(let v=0;v<a.count;v++){p.fromBufferAttribute(a,v),g.copy(p).sub(o).applyMatrix3(h);let{x:m,y:M,z:I}=g,R=Math.abs(m),P=d.at(v),T=0;if(P===d.head){T=1;let x=hi(.04,.096,-M),A=hi(-.068,.008,I),B=1-hi(.009,.023,R),U=x*(1-hi(.012,.048,R)),O=(t.jaw-1)*x+(t.cheek-1)*(1-hi(.015,.062,Math.abs(M+.033)));S.set(m*O,-t.chin*U,t.chin*U+(t.nose-1)*Math.max(0,I-.018)*B*(1-hi(.03,.05,Math.abs(M+.032)))+t.brow*(1-hi(.006,.021,Math.abs(M-.02)))),p.addScaledVector(S.applyMatrix3(c),A*hi(-.142,-.112,M))}else if(P===d.cloth){T=2,g.copy(f(p));let x=(1-hi(.12,.22,Math.abs(g.y+.09)))*(1-hi(.16,.25,Math.abs(g.x)))*(1-hi(.13,.21,g.z)),A=.0028*Math.sin(162*g.y+19*g.x+1.5*Math.sin(44*g.x));S.set(g.x*(t.build-1),0,A),p.addScaledVector(S.applyAxisAngle(om,wv[e][1]*Math.PI/180),x)}else e==="sit"&&P.count>550&&P.at.z>.32?(T=5,L2(p,P.at.y<.3?1:0,t.fingerCurl)):P.count>500&&P.count<1300&&e!=="slump"?T=5:P.count<100&&Math.abs(M)<.042&&R<.068&&I>-.02&&(T=3);a.setXYZ(v,p.x,p.y,p.z),u.set([g.x,g.y,g.z,T],4*v)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Zt(u,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:vn(...t.eyes)},mouthMap:{value:vn(...t.mouth)},complexion:{value:vn(...t.skin)},crop:{value:vn(...t.hair)},hairline:{value:t.hairline},fabric:{value:vn(...t.shirt)}}),s.needsUpdate=!0}function Sv(n,e={},t=n.material.uniforms.portrait?.value){let i=lm.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let c of["gaze","gesture","focus","expression","offer"])a.uniforms[c]&&(a.uniforms[c]={value:new Float32Array(a.uniforms[c].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new it(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),hm(o,i.pose,{...uf,...e},t),o}var{sin:Fn,cos:D2,exp:Pa,random:df,max:v5,min:x5,PI:pf,abs:_5}=Math,ni=(n,e,t)=>new V(n,e,t),Mv=["lean","sit","fallen","slump"],L={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ni(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ni(4.42,-1.22,-1.46),beamAim:ni(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},ic={lean:ni(),sit:ni()},xn={},gf=[];async function Cv(n,e={}){if(!ff[n])throw Error("Unknown recruit pose");if(!await La())throw Error("Character assets unavailable");let t=se[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await El(e.texture,()=>{}):void 0;return Sv(t,e,i)}var La=()=>L.ready||=Promise.all([$g(),El(uf.texture,()=>{}).catch(()=>null)]).then(([n,e])=>(gf=n,N2(e),L.ok=!0,!0)).catch(n=>(console.warn("hut",n),L.ready=null,!1));function os(n,e){return n.layers.set(1),n.frustumCulled=!1,ft.add(n),xn[e]=n,n}var Fo=(n,e)=>Jr(n,e,{transparent:!0,depthWrite:!1,blending:ea});function N2(n){for(let o of gf)se[o].layers.set(1),se[o].visible=!0;Tt.mesh.layers.enable(1);for(let[o,c,h]of[[0,-26,0],[24,0,-pf/2],[-24,0,pf/2]]){let f=new it(bn(90,40),Al(-1));f.position.set(o,6,c),f.rotation.y=h,os(f,"sky"+h)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,c,h]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let f=new it(bn(h,7),Fo(o<-3?e.replace("i<3","i<2"):e,{dense:{value:c}}));f.position.set(0,2.6,o),os(f,"rain"+o)}let t=new it(bn(9,7),Fo(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=pf/2,t.position.set(7.5,2.4,-2),os(t,"rainside");let i=Ku();Qu(i.material),Qu(i.head.material),os(i,"stick"),i.head.layers.set(1),os(new it(bn(.13,.17),Fo("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),os(new it(bn(.05,.05),Fo("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new it(O2(.053,.015,.036),An({tex:Dr(F2()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,os(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,c,h,f]of s){let d=new it(bn(2.6*f,2.6*f),Fo("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));d.position.set(o,c,h),os(d,"camp"+o).face=!0}let a=new it(bn(.07,.07),Fo("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-pf/2,os(a,"lens");for(let o of["lean","sit"]){let c=se["ravi_"+o];c.userData.q=c.quaternion.clone(),c.userData.y=c.position.y}se.extra.userData.far=se.extra.position.clone(),se.extra.material.defines.RANGE_VISITOR=1;for(let[o,c]of Object.entries(ff)){let h=se[o==="door"?"fig_ravi":"ravi_"+o];if(n&&hm(h,o,uf,n),o==="slump"||o==="door")continue;let f=h.material;f.defines.RAVI=f.defines["RAVI_"+o.toUpperCase()]=1;let{origin:d,pivot:u,axes:p}=cm(c);Object.assign(f.uniforms,{eyeMid:{value:d},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}U2(se.ravi_sit.geometry,Tv(se.ravi_sit.geometry,[.432,.15,.44])),Tv(se.ravi_slump.geometry,[-.346,-.048,-.21]),ic.lean.set(...Ev.lean),ic.sit.set(...Ev.sit)}var Iv={sit:!0,lean:!0,fallen:!0};function Tv(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let p=0;p<r;p++){let g=[0,1,2].map(S=>Math.round(t[p*3+S]*2e3)).join();a.has(g)||(a.set(g,o.length),o.push(o.length)),s[p]=a.get(g)}let c=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let g=c(s[i[p]]);o[c(s[i[p+1]])]=g,o[c(s[i[p+2]])]=g}let h=1,f=0;for(let p=0;p<r;p++){let g=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);g<h&&(h=g,f=c(s[p]))}let d=[],u=[];for(let p=0;p<i.length;p+=3)(c(s[i[p]])===f?u:d).push(i[p],i[p+1],i[p+2]);return i.set([...d,...u]),n.index.needsUpdate=!0,n.parts=[i.length,d.length],{p:t,n:r,id:s,par:o,rest:d}}function U2(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,c=new Float32Array(r.length).fill(9);for(let g=0;g<t;g++)a[i[g]]=ni(e[g*3],e[g*3+1],e[g*3+2]);let h=new Map;for(let g=0;g<s.length;g+=3)for(let S=0;S<3;S++){let v=i[s[g+S]],m=i[s[g+(S+1)%3]],M=Math.min(v,m)*65536+Math.max(v,m);h.set(M,(h.get(M)||0)+1),o.has(v)||o.set(v,[]),o.has(m)||o.set(m,[]),o.get(v).push(m),o.get(m).push(v)}let f=[],d=ni(.43,.24,.305);for(let[g,S]of h)if(S===1)for(let v of[g%65536,g/65536|0])a[v].distanceTo(d)<.075&&c[v]&&(c[v]=0,f.push(v));for(;f.length;){let g=f.shift();for(let S of o.get(g)){let v=c[g]+a[g].distanceTo(a[S]);v<c[S]-1e-6&&v<.34&&(c[S]=v,f.push(S))}}let u=n.attributes.prop,p=u.array;for(let g=0;g<t;g++)p[g*4+3]=255*gt((.3-c[i[g]])/.14);u.needsUpdate=!0,n.cuffs=c.filter(g=>!g).length}var k2=ni(.35,.32,.07),um=ni(.314,-.275,.909),Pv=ni(.32,.585,.74).normalize(),mf=um.clone().cross(Pv).normalize(),Av=Math.acos(um.clone().normalize().dot(Pv)),vf=(n,e)=>{let t=se["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function xf(n,e){let t=se.ravi_sit,i=t.material.uniforms.offer.value;i[0]=mf.x,i[1]=mf.y,i[2]=mf.z,i[3]=Av*n,vf("sit",e);let r=um.clone().normalize().applyAxisAngle(mf,Av*n);return t.updateMatrixWorld(),{at:k2.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var Ev={lean:[.31,.895,.23],sit:[.3,.99,.31]};function F2(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function O2(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([c,h,f,d,u,p,g,S,v],m)=>{let M=ni(d,u,p).cross(ni(g,S,v)).normalize(),I=m===2||m===3;for(let[R,P]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c+d*R+g*P,h+u*R+S*P,f+p*R+v*P),s.push(M.x,M.y,M.z),a.push(I?R+.5:.5+R*.02,I?P+.5:.06);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),di(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Da(n){L.on=n,_.hut=n?L.expo:0,me.layers.set(n?1:0),me.far=60,De.bare.value=n?1:0,De.lampAt.value.set(1.162,1.07,.292),Tt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Ut.it.on=Ut.ravi.on=!1,De.gap.value=0)}function mr(n){if(L.pose=n,L.voice=null,L.glance=L.nod=L.tilt=L.brow=L.smile=L.clasp=0,L.arm=-.12,L.blinkAt=on+1.35,L.shiftAt=on+.6,L.eyeX=L.eyeY=0,Iv[n]){let e=se["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&xf(0)}}function B2(n){let e=se["ravi_"+L.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=L.pose==="fallen",o=L.pose==="sit",c=on-L.blinkAt;i[0]=gt(c/.065)*(1-gt((c-.075)/.115)),c>.19&&(L.blinkAt=on+(a?1.2:2.4)+df()*2.6),on>=L.shiftAt&&(L.shiftAt=on+.55+df()*1.8,L.eyeX=(df()-.5)*.003,L.eyeY=(df()-.7)*.002);let h=1-Pa(-n*4.6),f=1-Pa(-n*21),d=L.voice?.energy?.()||0;if(i[1]+=(d-i[1])*(1-Pa(-n*(d>i[1]?32:16))),i[2]+=(L.brow+.32*d-i[2])*h,i[3]+=(L.smile-i[3])*h,s[0]+=(L.eyeX+yt(L.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(L.eyeY-.008*L.nod-s[1])*f,t[0]+=(L.glance+.02*Fn(on*1.6)-t[0])*h,t[1]+=(L.nod+.017*Fn(on*2.3)+.044*i[1]-t[1])*h,r[0]+=(L.arm+.035*Fn(on*1.9)-r[0])*(1-Pa(-n*3.2)),r[1]+=((L.clasp?.05:.52+.27*Fn(on*4.3))-r[1])*h,r[2]+=(L.tilt+(a?.013:.009)*Fn(on*1.23)-r[2])*h,o){let u=D2(r[0]),p=Fn(r[0]);ic.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),ic.sit.applyQuaternion(se.ravi_sit.quaternion).add(se.ravi_sit.position)}}var z2=ni(0,1,0),Lv=ni(),Rv=ni(),V2=new jt,on=0,Na=(n,e,t)=>Lv.set(n,e,t).applyMatrix4(me.matrixWorld).clone();function Dv(n){if(!L.on)return;on+=n;for(let i of Mv){let r=se["ravi_"+i];if(r.visible=L.pose===i,r.visible&&r.userData.q){let s=.006*Fn(on*1.3)+.003*Fn(on*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*Fn(on*1.3)}if(i==="fallen"&&r.visible){let s=.01*Fn(on*2.1)+.006*Fn(on*5.3);r.rotation.set(s,.5*s,s)}}Iv[L.pose]&&B2(n),L.near?se.extra.position.set(-.18,-.12,-5.4):se.extra.position.copy(se.extra.userData.far),se.extra.visible=L.extra,se.hutphone.visible=L.handset,se.morningphone.visible=!L.handset,se.huttorch.visible=L.torch,xn.lens.visible=L.torch;for(let i in xn)i.startsWith("rain")&&(xn[i].visible=L.rain>.02);for(let i in xn)xn[i].face&&(xn[i].quaternion.copy(me.quaternion),xn[i].visible=!L.morning);L.flame+=(L.flameTo-L.flame)*(1-Pa(-n*(L.flameTo>L.flame?16:9)));let e=L.flame*(.9+.07*Fn(on*19)+.05*Fn(on*31+1)+.03*Fn(on*47));_.L.lamp=_.T.lamp=0,De.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),De.lampAt.value.copy(L.at).add(Lv.set(.002*Fn(on*23),.022,.002*Fn(on*17))),xn.stick.visible=L.stick>0,xn.stick.visible&&(xn.stick.position.copy(L.base||=ni(1,1,.5)),xn.stick.quaternion.setFromUnitVectors(z2,Rv.copy(L.at).sub(L.base).normalize())),xn.flame.visible=L.flame>.02,xn.flame.position.copy(L.at).y+=.021,xn.flame.quaternion.copy(me.quaternion),xn.box.visible=L.box,L.box&&(xn.box.position.copy(Na(-.068,-.145-.2*(1-gt(L.boxK??1)),-.44)),xn.box.quaternion.copy(me.quaternion).multiply(V2.setFromAxisAngle(Rv.set(1,.25,.1).normalize(),.75)));let t=ic[L.pose];L.ember+=(L.emberTo-L.ember)*(1-Pa(-n*2.4)),xn.ember.visible=!!t&&L.ember>.02,t&&(xn.ember.position.copy(t),xn.ember.quaternion.copy(me.quaternion),xn.ember.material.uniforms.k.value=L.ember*(.8+.2*Fn(on*9))),L.beam+=(L.beamTo-L.beam)*(1-Pa(-n*6)),De.torch.value=(L.pose==="fallen"?.52:1)*L.beam*(.94+.06*Fn(on*27)),De.torchAt.value.copy(L.beamAt),De.torchTo.value.copy(L.beamAim).sub(L.beamAt).normalize();for(let i of Mv)se["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);De.amb.value.multiplyScalar(1.4),_.hut=L.expo,De.gap.value=0}var _f=()=>{let n=me.layers.mask,e={};me.layers.set(1);for(let t of gf)e[t]=se[t].visible,se[t].visible=!0;Hn.compile(ft,me),Hn.render(ft,me);for(let t of gf)se[t].visible=e[t];me.layers.mask=n};var{random:gm,hypot:N5,min:dm,max:sc,PI:G2,sin:H2}=Math,Nv=fe(0,1,0),Oo=[.2,1,.15],yf=[.8,.45,-.06],pm=[11,1.5,-6],W={},ac;W.hold=()=>Fv();var kv=n=>{ac=n};async function wn(n,e=.5,t={}){let i=await ac(n,"Ravi",{at:W.voice||Oo,g:2.1,wet:.15,ref:1.2,face:!!L.pose,...t},e);return L.voice=i,await E(i.len+e),L.voice=null,!0}var Bo=async(n,e=.4)=>{let t=await ac(n,"You",{via:"head",g:1},e);await E(t.len+e)},mm=(n,e=!0)=>{De.flash.value=n,E(.1).then(()=>{De.flash.value=n*.75}),E(.22).then(()=>{De.flash.value=sc(De.flash.value,n*.9)}),e&&D("thunder"+(gm()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},W2=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},fm=()=>Na(-.068+.03*W.k,-.132+.007*W.k,-.43);function Fv(){let n=()=>(W.lit?fe(-.42,.9,-.05):fe(-.92,.34,-.12)).normalize().transformDirection(me.matrixWorld);L.stick=1,mn(()=>{let e=L.at.clone().addScaledVector(n(),-.046);return L.base=e,{at:e,up:W.lit?fe(.75,.55,.35).transformDirection(me.matrixWorld):fe(-.3,1,.2),sx:W.lit?.44:.3,sy:W.lit?-.56:-.46,sz:W.lit?-.12:-.02}},"pinch","i")}var q2=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!W.strike||(i=sc(i,Math.hypot(s-n.x0,a-n.y0)/e),W.k=.8-1.65*yt(i),!r&&i>.18&&(r=!0,D("strike",{at:[.95,.95,.45],g:1,rate:.95+gm()*.1}),Pe(10)),i>=1&&(t=!0,W.struck=!0))},up(s){t||!W.strike||(W.k=.8,!(s?.cancelled||!r)&&(W.tries++,L.flame=.95,Pe(12),rt("Swipe across the box",3)))}}};function Uv(n,e){if(!W.scan)return;let t=li(n,e);L.beamAt.copy(t.origin),t.at(12,L.beamAim),W.aimed||(W.aimed=!0,pt(),Pe(9))}function bf(n){W.scan=n,n?(W.aimed=!1,L.beamAt.copy(y.p),L.beamAim.set(-5,1,-9),L.beamTo=3.5,D("torch",{via:"head",g:.44}),ut("field",.88)):(pt(),ut("talk",.86),L.beam=L.beamTo=0,L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78))}Qp([{id:"hutLine",when:()=>L.on&&W.prank&&!W.checked,hit:n=>{let e=se.hutphone.position;return Ni(n,[e.x,e.y,e.z,.44,.56,.35])},tap:()=>{W.checked=!0;let n=se.hutphone.position.clone();Pn(n,"grip","m",.58),Pe(12),D("pick",{at:n.toArray(),g:.6}),D("ring",{via:"phone",delay:.22,g:.3}),D("clack",{at:n.toArray(),delay:.74,g:.5})}},{id:"sweep",when:()=>L.on&&W.scan,hit:()=>.001,grab:n=>(Uv(n.x0,n.y0),{move:Uv,up(){}})},{id:"strike",when:()=>L.on&&W.strike,hit:()=>.001,grab:q2},{id:"crate",when:()=>L.on&&W.knock,hit:()=>.001,tap:n=>{W.taps.push(Q.now);let e=li(n.x0,n.y0),t=(yf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,fe()):fe(...yf);Pn(fe(yt(i.x,.62,.98),yf[1],yt(i.z,-.16,.08)),"fist","k",.5),D("knock1",{at:yf,g:1.2,rate:1.15}),Pe(14)}},{id:"draw",when:()=>L.on&&W.draw,hit:()=>.001,grab:n=>{let e=a=>{let o=ef(a),c=zl(o);return Math.hypot(c.x-n.x0,c.y-n.y0)};W.pick=e(0)<e(1)?0:1;let t=W.pick;Ov(t),Pe(8);let i=0,r=!1,s=a=>{W.pulled=sc(W.pulled,a),Xe.pull[t]=W.pulled};return W.pulled=0,Xe.pull[1-t]=0,{step(a){r&&s(dm(1,W.pulled+a*1.6))},move(a,o){i=sc(i,Math.hypot(a-n.x0,o-n.y0)),s(yt(i/(innerHeight*.13)))},up(){if(W.pulled<1&&W.draw){let a=()=>{W.pulled<1&&W.draw&&(s(dm(1,W.pulled+.08)),E(.03).then(a))};a()}}}}},{id:"signal",when:()=>L.on&&W.signal,hit:()=>.001,tap:()=>{W.count>=3||(W.count++,Pe(15),Pn(fe(4.48,.06,-2.15),"fist","k",.24),D("knock_me",{via:"head",g:.92}),rt(["","Two more knocks","One more knock","Listen"][W.count],90))}},{id:"run",when:()=>L.on&&W.run,hit:()=>.001,tap:()=>{W.gone=!0}},{id:"hold",when:()=>L.on&&W.reach,hit:()=>.001,grab:()=>(W.holding=!0,D("grip",{at:[4.4,-.4,-1.8],g:1}),Pe([18,30,18]),{move(){},up(){W.holding=!1}})},{id:"receiver",when:()=>L.on&&W.receiver,hit:()=>.001,tap:()=>{W.lifted=!0}}]);async function Sf(){for(let o in W)delete W[o];Object.assign(W,{k:.8,tries:0,taps:[]}),l.phase="hut";let n=La(),e=!1;if(await Ui("2150","Pulau Tekong \xB7 Firing range. I\u2019m Lee. My buddy Ravi and I had sneaked out for a smoke.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ne(()=>e,14),e!=="yes")return;_f(),Da(!0),Object.assign(L,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),mr("lean"),W2({moon:.3,spill:.22}),Object.assign(_.L,_.T),pi("hut"),dt("fan",0,.1),dt("zinc",1,1.2),dt("rain",.7,1),dt("rainOut",0,.1),dt("night",.8,1),y.onStep=()=>L.on&&D("mud"+(W.step=((W.step||0)+1)%3),{at:[y.p.x,.05,y.p.z],g:.9}),await At(0,1.8),await E(.5),await wn("h_lee",.5),mm(.22),await E(.5),await wn("h_light",.3),L.box=!0;for(let o=0;o<=12;o++)L.boxK=o/12,await E(.03);L.at.copy(fm()),W.lit=!1,Fv(),W.strike=!0;let t=Q.now,i=!1;for(;!W.struck&&Q.now-t<24;)L.at.copy(fm()),!i&&Q.now-t>1.6&&!W.tries&&(i=!0,rt("Swipe across the box",9)),await Ne(()=>W.struck,.001);W.strike=!1,pt(),D("flare",{at:[.9,1,.45],g:1.1}),Pe([10,20,30]),L.flame=1.6,L.flameTo=1,W.lit=!0,L.expo=2;let r=fm(),s=fe(.375,.925,.285);await E(.45);for(let o=1;o<=40;o++)L.at.lerpVectors(r,s,gt(o/40)).y+=.05*H2(o/40*G2),o===8&&(L.box=!1),await E(.028);await E(.35),L.emberTo=1,D("puff",{at:Oo,g:.5,rate:1.5}),await E(1.1),L.emberTo=.5;let a=fe(.6,1,.33);for(let o=1;o<=24;o++)L.at.lerpVectors(s,a,gt(o/24)),await E(.03);D("puff",{at:Oo,g:.8}),await wn("h_last",.9),L.flameTo=.55,await E(.7),L.flame=0,L.flameTo=0,D("fizz",{at:[.6,1,.3],g:.8}),L.stick=0,mi(),await E(.35),mr(""),await E(.75),mr("sit"),L.expo=2.5,D("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await E(.07);D("tap",{at:[-.3,.6,.5],g:.9}),await E(.4),_.tubeF=1,await E(1),$2(),L.smile=.35,L.tilt=.035,L.arm=-.22,L.brow=.5,L.glance=-.3,bf(!0),rt("Drag to aim the torch",3.5),await wn("h_paint",.35),L.glance=0,await Bo("y_what",.25),bf(!1),L.smile=1,L.brow=.95,L.arm=-.6,L.tilt=-.07,await wn("h_smile",.8),L.arm=-.12,L.emberTo=1,D("puff",{at:Oo,g:.5}),await E(1.1),L.emberTo=.45,L.arm=-.5,L.brow=0,L.glance=.38,L.smile=.8,y.grab||It(...se.hutphone.position.toArray(),1.3),W.prank=!0,await wn("h_prank",.7),W.prank=!1,L.glance=0,wf(),await E(.3),L.smile=.55,L.tilt=-.05,L.arm=-.4,await wn("h_sunday",.5),L.arm=-.68,L.smile=.95,L.brow=.5,await wn("h_cook",.3),await Bo("y_come",.5),l.sawTin=!0,await Ie("First week here, I got a parcel from his mum. Six pineapple tarts in a Milo tin.",4.6),L.smile=.65,L.glance=-.24,await Ie("I\u2019d never met her. Ravi had told her I never got any mail.",3.8),L.glance=0,await X2(),await Y2(),L.brow=.6,L.tilt=.045,L.smile=.2,await wn("h_ans",.5),await Bo("h_can",.4),L.smile=.8,L.nod=.12,await wn("h_thank",1),L.nod=0,await Ie("I\u2019d have to let him in after lights out. \u201CHow do I know it\u2019s you?\u201D",4),L.tilt=-.08,L.brow=-.35,L.arm=-.36,await wn("h_knock",.3),It(.62,.55,0,.9),await E(.3),await wn("h_try",.1),L.nod=.2,L.arm=-.67,await K2(),L.nod=0,L.smile=.75,L.tilt=.055,wf(),await wn("h_see",1.1),await j2()}async function X2(){W.listening=!0,L.smile=0,L.arm=-.12,L.tilt=0,L.glance=.17,dt("zinc",.3,.5),dt("rain",.25,.5),dt("night",.2,.4),await E(1.7),L.brow=.8,await wn("h_who",.9),L.glance=0,await Bo("y_nobody",.6),L.glance=-.42,L.brow=-.3,bf(!0),await E(1.3);let n=se.extra.userData.far.clone().add(fe(0,1.03,0)),e=fe(),t=fe(),i=()=>W.aimed&&e.subVectors(L.beamAim,L.beamAt).normalize().dot(t.subVectors(n,L.beamAt).normalize())>.994;L.extra=!0,mm(1),await E(.6),W.sawExtra=await Ne(i,4.2),W.sawExtra&&await E(.45),L.extra=!1,L.beamTo=0,D("torch",{via:"head",g:.35}),await E(.38),L.near=W.sawExtra;let r=L.near?[-.18,0,-5.4]:n.toArray();D("mud1",{at:r,ref:5,g:1.35}),ue(L.near?"(A wet step. Much closer.)":"(A footstep at the end of the row.)","",2,2),W.aimed||L.beamAim.copy(n),await E(.33),L.extra=!0,L.beamTo=2.4,mm(.85,!1),L.near&&Pe(22),await E(L.near?.82:1.3),L.extra=L.near=!1,await E(.62),bf(!1),await E(.55),L.glance=0,L.brow=.2,wf(),dt("zinc",1,.8),dt("rain",.7,.8),dt("night",.8,.8),await wn("h_rain",.5),L.smile=.3,W.listening=!1,await E(.5)}async function Y2(){W.listening=!0,L.smile=0,L.arm=-.7,L.brow=-.8,L.glance=.65,D("mud0",{at:[6,0,-4],g:1.4,ref:4}),ue("(Boots in the mud.)","",2,2),await E(.65),D("torch",{at:[-.3,.6,.5],g:.8}),_.tubeF=.025,L.emberTo=.03,y.grab||It(4,1.1,-5,1.3),_.T.spill=1,await Ie("Sergeant. Ten metres away. Neither of us said a word.",3.4),_.T.spill=.22,await Z2();for(let n=0;n<5;n++)D("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await E(.5);wf(),L.glance=0,_.tubeF=.7,L.emberTo=.45,W.listening=!1,await E(.7)}async function Z2(){let n=fe(.62,.84,.16),e=0;L.glance=0,L.brow=.2,_.tubeF=.42,ut("draw",1.5),Object.assign(Xe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Xe.hold=()=>{let s=xf(e,!0);Xe.at.copy(s.at).addScaledVector(s.arm,-.018),Xe.arm.copy(s.arm),Xe.up.copy(s.arm).cross(Nv).normalize().lerp(Nv,1-e)},D("cloth",{at:Oo,g:.5});for(let s=1;s<=24;s++)e=gt(s/24),await E(.03);if(await E(.4),W.draw=!0,W.pick=-1,W.pulled=0,Ie("We couldn\u2019t risk being seen together. Long match goes first. Short one waits.",4),E(4.6).then(()=>{W.draw&&W.pick<0&&rt("Pull one out",8)}),await Ne(()=>W.pulled>=1,17),W.draw=!1,pt(),W.pulled<1)for(W.pick=sc(0,W.pick),Ov(W.pick);W.pulled<1;)W.pulled=dm(1,W.pulled+.07),Xe.pull[W.pick]=W.pulled,await E(.03);let t=W.pick,i=ef(t);Xe.show[t]=!1,Pe(16),D("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Na(.015,-.055,-.38);L.at.copy(i),L.base=null,J2();for(let s=1;s<=20;s++)L.at.lerpVectors(i,r,gt(s/20)),await E(.03);Xe.pull[1-t]=-.9,await E(.5),D("cloth",{at:Oo,g:.4});for(let s=23;s>=0;s--)e=gt(s/24),await E(.03);await Ie("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)L.at.lerpVectors(r,Na(.12,-.42,-.3),gt(s/14)),await E(.03);L.stick=0,mi(),D("cloth",{via:"head",g:.3}),Xe.show=[!1,!1],Xe.on=!1,Xe.k=0,Xe.hold=null,xf(0),await ut("hut",1.2)}var Ov=n=>mn(()=>({at:ef(n).add(fe(0,.001,0)),up:fe(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),J2=()=>{L.stick=1,mn(()=>{let n=fe(-.3,.95,.05).normalize().transformDirection(me.matrixWorld);return L.base=L.at.clone().addScaledVector(n,-.046),{at:L.base,up:fe(1,.25,.35).transformDirection(me.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},wf=()=>{y.grab||It(.19,.99,.2,1.25)};async function $2(){for(;L.on&&L.pose==="sit"&&_.T.tube&&(await E(5+gm()*6),!!_.T.tube);)W.listening||(_.tubeF=.25,await E(.07),_.tubeF=1,await E(.09),_.tubeF=.5,await E(.05),_.tubeF=1)}async function K2(){let n=0;for(let e=0;e<4;e++){W.taps=[],W.knock=!0;let t=Q.now;if(e||E(3.5).then(()=>{W.knock&&!W.taps.length&&rt("Knock on the crate",8)}),await Ne(()=>W.taps.length&&Q.now-W.taps[W.taps.length-1]>.95,11),W.knock=!1,pt(),W.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)D("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await E(.4);if(ue("(He knocks. One, two, three.)","",2.4,2),!W.taps.length&&n>1)break;await E(.7)}We.rhythm=W.taps.length===3?[W.taps[1]-W.taps[0],W.taps[2]-W.taps[1]]:null,await E(.25);for(let e=0;e<2;e++)D("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await E(.36);ue("(Ravi knocks twice.)","",2,2),await E(.7)}async function j2(){D("whistle",{at:pm,g:1.3,ref:4}),ue("(A whistle.)","",2,2),await E(.6);let n=ac("s_who","Sergeant",{at:pm,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,y.grab||It(4,1.1,-5,1.6),await n,await E(.7),_.T.tube=0,_.tubeF=0,D("torch",{at:[-.3,.6,.5],g:.9}),L.emberTo=L.ember=0,L.torch=!1,mr(""),W.run=!0,wn("h_run",.1,{at:[1.2,1.4,-1.4]}),rt("Tap to run",6),await Ne(()=>W.gone,5),W.run=!1,pt();for(let e=0;e<8;++e)D("mud"+e%3,{at:[-1+e*.58,.1,1-e*.34],delay:.2+e*.31,g:.45+e*.09,ref:2.1,rate:.82});Pt(.25,.5),y.breath=3,L.expo=3,await ut("hutout",.95),dt("zinc",.35,.6),dt("rain",1.6,.4),Pe(10),await ut("plank",1.25),D("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),ut("across",.9),await E(.35),ue("(The plank. Something heavy, behind you.)","",2.6,2),y.shake=.5,Pe([30,40,60]),await Ne(()=>y.t>=1,2),await E(.5),mr("fallen"),L.brow=-.9,L.tilt=-.12,W.voice=[4.1,-.8,-1.8],await Bo("y_ravi",.1),L.beamTo=1.5,_.T.spill=.5,await ut("edge",1.7),Pt(0,1),await E(.4),await wn("h_leg",.6),await Q2()}async function Q2(){let n=Q.now,e=!1;W.reach=!0;let t=0,i=0,r=!1,s=Q.now,a=[()=>wn("h_go",.5),()=>wn("h_come",.4),()=>Bo("h_prom",.9)],o=!1,c=!1,h=()=>mn(()=>({at:fe(...rc),up:fe(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>mn(()=>({at:fe(rc[0]+.17,rc[1]+.17,rc[2]+.03),up:fe(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(E(.9).then(()=>{W.reach&&!W.holding&&f()});;){await E(.05);let p=Q.now-n,g=!r&&!W.holding&&p>20;if(!r&&!W.holding&&t&&!o&&i<3&&p>2&&!e&&(e=!0,rt("Hold on until he finishes",6),Pe([12,70,12])),!!W.holding!==r)if(r=!!W.holding,L.clasp=r,L.tilt=r?-.035:-.12,L.brow=r?.65:-.9,r)pt(),t++,y.shake=.12,h();else{if(i>=3&&!o)break;n=Q.now,e=!1,f(),o||(o=!0,wn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&Q.now-s>2.6&&!c&&(c=!0,rt("Hold his hand",9)),(r||g)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(g||!r)break;if(!W.whistled)W.whistled=Q.now,D("whistle",{at:pm,g:.8,ref:4}),ue("(Last parade.)","",2.4,2);else if(Q.now-W.whistled>3.4&&!W.tipped)W.tipped=!0,rt("Let go",9);else if(Q.now-W.whistled>26)break}}W.reach=!1,pt(),mi(),Pe(24),D("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await E(.5),D("torch",{at:[4.6,-.6,-1.7],g:.6}),L.beamTo=0,y.oy+=.1,await E(.7),await ut("across",1.1),await wn("h_dont",.2,{g:1.6}),dt("rain",.16,.35),dt("night",.05,.35),await E(.7);let d=[7,1.5,-6];D("mud1",{at:d,g:1.2,ref:5}),y.grab||It(...d,1.2),await E(.88);let u=await ac("h_lee","Ahead, in the trees",{at:d,g:2,ref:6},.2);await E(u.len+.45),await ut("edge",1.15),L.brow=.9,L.glance=-.55,L.beamTo=.95,await Ie("Ravi was still below me. He was staring at the same trees.",4),L.beamTo=0,L.glance=0,await At(1,.9);for(let p=0;p<6;p++)D("mud"+p%3,{via:"head",g:.7-p*.07}),await E(.27);Mf(),await E(.5),await Ui("2230","Bunk 44 \xB7 Roll call. I made it back alone. I was the one keeping count.",4.8),await Ie("Ravi was still in the drain. I had to get him help.",3.4)}var rc=[4.39,-.36,-1.67];async function Bv(){W.reach=!0,W.holding=!1,W.rescuing=!0;let n=()=>mn(()=>({at:fe(...rc),up:fe(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),e=()=>rt("Hold Ravi\u2019s hand while they slide the stretcher under him",9999);e();let t=0,i=Q.now,r=!1,s=!1;for(;t<5;){await E(.04);let a=Q.now;W.holding?(L.clasp||(L.clasp=!0,n(),pt()),t+=a-i,!s&&t>.6&&(s=!0,D("drag",{at:[4.35,-.5,-1.6],g:1.3}),ue("(The stretcher scrapes against the concrete.)","",2.5,2)),!r&&t>2&&(r=!0,L.glance=-.6,Pe([25,80,30]),y.shake=.14,D("h_dont",{at:[6,1,-3],ref:4,g:1.9}),ue("Don\u2019t leave me here!","Behind you, in Ravi\u2019s voice",2.7,0))):L.clasp&&(L.clasp=!1,mi(),e()),i=a}W.reach=W.rescuing=!1,L.clasp=!1,L.glance=0,pt(),mi()}var zv=()=>{L.on&&Mf()};function Mf(){Xe.on=!1,Xe.k=0,Da(!1),y.onStep=null,y.breath=1,zt(null),mi(),L.stick=0,L.box=!1,L.beam=L.beamTo=0,_.tubeF=1,mr(""),dt("zinc",0,.4),dt("rain",1,.6),dt("rainOut",1,.4),dt("night",1,.6),dt("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}var vm={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var Ht=[1.95,.75,2.55],ui=[1.72,.88,.24],oc=0,hn=()=>Q.now>=oc,xm=()=>{oc=0};async function Sn(n,e,t,i=.3){for(;!hn();)await Ne(hn);let r=D(n,t),s=r.len||1.5;return oc=Q.now+s+i,ue(vm[n],e,s+.7),r}var _n=async(n,e=.3)=>{let t=await Sn(n,"",{via:"head",g:.95},e);await E(t.len+e)},On=async(n,e=.3)=>{let t=await Sn(n,"You",{via:"head",g:1,wet:.35},e);await E(t.len+e)},yn=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Sn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await E(r.len+t)};async function un(n,e=.5,t={}){if(!_.held)return!1;let i=await Sn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await Ne(()=>!_.held,i.len+e);return r&&(i.stop(),oc=Q.now),!r}var Ua=async(n,e=.4)=>_.held?(await On(n,e),_.held):!1;async function ka(n,e=.4,t={}){for(;!hn();)await Ne(hn);let i=D(n,_.held?{via:"phone",g:1.15}:{at:ui,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;oc=Q.now+r+e,ue(vm[n],t.who||"Phone",r+.7),await E(r+e)}var ls=async(n=.8,e=.6)=>{D("crackle",_.held?{via:"phone",g:e}:{at:ui,g:e}),await E(n)},Fa=()=>{_.held&&zt("tone")};async function lc(n,e,t){for(await E(Math.random()*3);;)if(t()){let i=D("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});l.breaths.push(i),await E(i.len+.3+Math.random()*1.4)}else await E(.4)}var Bs=()=>{for(let n of l.breaths)n.stop(.25);l.breaths=[]},Jt=async(n,e)=>{await E(n),e()};function Vv(){return{x:-9.8,target:-13.7,speed:.74,state:"lure",age:0,calls:0,listen:0,quiet:0}}function _m(n,e,t=!1){!n||n.state==="gone"||n.state==="caught"||n.state==="lure"&&!t&&e>-3.4||(t&&!n.calls&&(n.calls++,n.state="turn",n.event="turn",n.listen=2.8),n.target=e,n.quiet=0,n.state!=="rush"&&n.state!=="turn"&&(n.state="turn",n.listen=2.15,n.event="turn"))}function Gv(n,e,t,i){if(n.age+=e,n.quiet+=e,!(n.state==="gone"||n.state==="caught")){if(i&&n.state!=="retreat"&&_m(n,t),n.state==="turn"){if(n.listen-=e,n.listen>0)return;n.state="rush",n.event="rush"}if(n.state==="rush"){if(Math.abs(n.x-t)<1.1&&(i||n.calls>0&&n.quiet<6)){n.state="caught",n.event="caught";return}(!n.calls||n.quiet>6)&&n.quiet>1.1&&Math.abs(n.x-n.target)<2.1&&(n.state="listen",n.listen=3.6,n.event="listen")}if(n.state==="listen"){if(n.listen-=e,n.listen>0)return;n.target=-16,n.state="retreat",n.event="safe"}n.speed=n.state==="rush"?Math.min(3.4,2.02+.6*n.calls):n.state==="retreat"?1.95:.74,n.state==="lure"&&n.age>11&&(n.target=-16,n.state="retreat"),n.x+=Math.sign(n.target-n.x)*Math.min(Math.abs(n.target-n.x),e*n.speed),n.state==="retreat"&&n.x<=-15.8&&(n.state="gone",n.event="gone")}}var{PI:eT,random:tT}=Math,Oa={42:-12.5,43:-6.4,44:0},tn=()=>!!ot[y.at].out,Fr=()=>_.doorTo>.5,cc=eT/2;function nT(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),cc+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function iT(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),cc+.12]),t.push([3,i+.16,-.62-.04*(r%3),cc-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,cc-.5]);return[...t,[3,e,-.46,cc,.5],[0,e-.2,-.52,.5]]}var rT=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,o=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(o),a-(i++%2?.1:-.1)*Math.sin(o),o])}return n},hc=[null,0,!1];function Ba(n,e,t=hc[2]){hc=[n,e,t];let i=n==="it"?nT:iT,r=[-15.4,Oa[42],Oa[43],Oa[44]],s=t?rT():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));Hu(s),se.strayboot.visible=n==="ravi"&&e>1}async function za(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await E(.05+tT()*.11);_[n]=e,Math.abs(y.p.z)>0&&D("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var Hv=()=>Ba(hc[0]||"it",hc[1],!0);function Wv(){hc=[null,0,!1],_.farF=_.midF=1,_.dip=0,Hu([]),se.strayboot.visible=!1}async function qv(n){await E(1),D("sleep"+(n===42?0:2),{at:[Oa[n],1,.6],g:1.1,lp:900}),await E(.5),D("sleep1",{at:[Oa[n]+1,1,1.2],g:.8,lp:800}),ue(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:sT,PI:ym,sin:aT}=Math,uc=null,zo=!1;function oT(){let n=se.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=h=>{let f=t[h*3],d=t[h*3+1],u=t[h*3+2],p=Math.abs(f),g=Math.abs(u-5.55)<.56,S=Math.abs(u-2.55)<.56&&f<0;return(g||S)&&p>1.085&&p<2.94&&(d>.522&&d<1.02||d>1.452&&d<2.05)};for(let h=0;h<i.length;h+=3)(a(i[h])&&a(i[h+1])&&a(i[h+2])?s:r).push(i[h],i[h+1],i[h+2]);let o=h=>{let f=new fi;for(let d in e.attributes)f.setAttribute(d,e.attributes[d]);return f.setIndex(new Zt(new i.constructor(h),1)),f},c=new it(o(s),n.material);c.position.copy(n.position),n.geometry=o(r),ft.add(c),se.sleepers=c}var Xv=()=>Kg().then(n=>{oT(),uc=Os.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},ft.add(a),a})}).catch(n=>console.warn("men",n));function cs(n){if(zo=n&&!!uc,!!uc){se.sleepers.visible=!zo;for(let e of uc){if(e.visible=zo,!zo)continue;let{top:t,side:i}=e.userData,r=sT(me.position.x-e.position.x,me.position.z-e.position.z),s=-i*ym/2,a=r-s;a-=Math.round(a/(2*ym))*2*ym,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var Yv=()=>zo;function Zv(n){if(zo)for(let e of uc)e.rotation.z=.006*aT(n*.9+e.position.z)}var Am={};zf(Am,{allPresent:()=>fc,nobodyLooked:()=>wm,rescueMorning:()=>Tf,setTitle:()=>Tm,strengthSeven:()=>Mm,twoOfUs:()=>Sm,wrongRavi:()=>bm});var{random:Jv,max:bI,PI:lT}=Math;function cT(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.corrF=1,_.minutes=360,_.creep=0,l.still=!1,l.siege=!1,l.ringing=!1,De.hut.value=0,_.torch=!1,Dn.on=!1,cs(!1),Ji(),Xt(.35,1),dt("night",.3),Pt(0)}async function Kv(n,e,t){if(!L.ok&&!await Promise.race([La(),E(8)]))return!1;for(let r in W)typeof W[r]!="function"&&delete W[r];let i=l.phase;return l.phase="hut",hT(),_f(),Da(!0),Object.assign(L,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),mr(t),_.dawn=e?0:1,_.tubeF=1,Object.assign(_.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),pi(n),y.onStep=()=>L.on&&D("mud"+(W.step=((W.step||0)+1)%3),{at:[y.p.x,.05,y.p.z],g:.5}),()=>{Mf(),l.phase=i}}var hT=()=>{dt("fan",0,.1),dt("rain",.08,.4),dt("rainOut",0,.1),dt("zinc",0,.1),dt("night",.5,.5)};async function jv(n,e,t){let i=fe(...n),r=fe(...e).normalize(),s=fe(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=h=>{Xe.arm.copy(r),Xe.at.copy(i).addScaledVector(r,-.018),Xe.up.copy(s).applyAxisAngle(r,h)};Object.assign(Xe,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await E(1.4),D("cloth",{at:n,g:.5});for(let h=1;h<=26;h++)a(lT*.94*gt(h/26)),await E(.03);await E(.35),Xe.show=[!0,!1],l.checkHand=!0,l.openingHand=!1,rt("Hold his fist to see what he kept",10);let o=Q.now,c=0;for(;Xe.open<1;){await E(.025);let h=Q.now-o;if(o=Q.now,c=l.openingHand?0:c+h,l.openingHand||c>8){let f=Xe.open;Xe.open=Math.min(1,f+h*.65),f<.5&&Xe.open>=.5&&(Pe(14),D("cloth",{at:n,g:.65}))}}l.checkHand=l.openingHand=!1,pt(),await E(.8)}async function fc(n){if(n!=="caught"){if(l.opened)return;pc(),_.corrF=.5,ut("open",1.2),await E(n==="early"?1.4:.4),_.doorTo=1.5,D("door_open",{at:[0,1,0],g:.9}),Object.assign(Dn,{on:!0,x:.34,y:1.44,z:-.62}),_.T.spill=1.6,Xt(.2,.2),Pe(24),await E(1.7),Ut.it.on=!0,Object.assign(Ut.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await On("y_yes",.5);for(let i=0;i<=50;i++)Dn.x=.34-.72*gt(i/50),_.T.spill=1.6-.5*gt(i/50),await E(.03);ue("(The torch goes over you. It does not stop.)","",3,2),await E(2.4),Dn.on=!1,_.T.spill=.2,await E(.7),At(1,1.1),await E(.5),Ut.it.on=!1,await Em("(Boots. Past you, and on.)","(Your bed takes a weight.)"),D("door_open",{at:[0,1,0],g:.7,rate:1.2}),await E(1.2)}await E(.45),_.doorTo=0,_.T.spill=0,_.T.lamp=.7;let e=n==="caught";l.lockedOutside=e,e?await At(0,1):(nx(),_.T.tube=.22,_.tubeF=1,await At(0,1.1),await ut("turn",1.45),It(1.95,1.6,2.55,1.4)),await Ie(e?"I pounded on the door until my hands hurt. Inside, Sergeant started counting.":"Sergeant stepped past me. He opened my book and started calling names.",4.1);let t=[2.24,1.66,2.55];e||(D("blanket",{at:t,g:1,ref:2}),await ut("upper",1.6),await Ie("I held my breath. My blanket kept moving.",3.1)),await yn("s_lee",[.2,1.6,.65],.2),l.answerNow=!0,rt(e?"Tap to call out to Sergeant":"Tap to answer your name",5),await Ne(()=>l.triedAnswer,5),l.answerNow=!1,pt(),l.stolenAt=Q.now,D("bed2",{at:t,g:1.2}),await E(.28),D("present",{at:t,g:1.8,ref:2,wet:.45}),ue("Present, Sergeant.",e?"Your voice, inside Bunk 44":"Your voice, from the top bunk",2.6,0),Pe([18,60,20]),await E(2.8),l.triedAnswer&&await On("y_yes",.35),await yn("s_lim",[.2,1.6,.65],.2),D("r_lim",{at:[-1.95,1.5,5.55],g:1.6,ref:3}),ue("Present, Sergeant.","Lim",2),await E(2.4),D("tick",{at:[1.46,.78,.45],g:1.3,ref:3}),await Ie(l.triedAnswer?"I shouted until my throat hurt. He\u2019d already moved on to Lim.":"I never opened my mouth. He ticked my name anyway.",4),await At(1,1.2),dc("present")}async function bm(){De.shut.value<.9&&await At(1,1),await Qv(!0),dc("wrong")}async function Qv(n){await Ie(n?"At dawn I checked the bed. The uniform was there. Nobody in it.":"I held the door until dawn. Only then did I tell Sergeant where I\u2019d left Ravi.",4.5),await Ie(n?"I told Sergeant about the drain. He sent me to lead the search.":"Sergeant gave me a stretcher and told me to show him the way.",4);for(let t=0;t<5;t++)D("mud"+t%3,{via:"head",delay:t*.39,g:.5});await Ui("0640","Firing range \xB7 Search party. We followed the drag marks from the drain to the hut.",4.6);let e=await Kv("back",!1,"slump");if(!e){await Ie("We found Ravi under the field phone. We were too late.",4);return}if(D("koel",{at:[6,5,-14],g:.5,ref:5}),await At(0,2.4),await E(1.2),await ut("found",3.2),await E(1),W.receiver=!0,W.lifted=!1,D("crackle",{at:[.45,.2,1],g:.5}),Jt(4,()=>{W.receiver&&!W.lifted&&rt("Tap the receiver in Ravi\u2019s hand",8)}),await Ne(()=>W.lifted,12),W.receiver=!1,pt(),Pn(fe(.47,.24,.98),"grip","m",2.8,fe(0,1,.3)),D("cloth",{g:.4}),await E(.9),D("crackle",{via:"phone",g:.35}),await Ie("The line was still open. I could hear our fan turning in Bunk 44.",4.2),await Ie("The medic checked Ravi\u2019s wrist. Then he took off his beret.",4.3),l.found.has("p_birthday")&&await Ie("I kept seeing that line in his card. Home on Sunday. I promise.",4.4),n){vf("slump",!0);let t=jv([.117,.112,1.107],[.62,.42,.62]);ut("otherhand",1.6),await Ie("His other hand was shut.",2.6),await t,await Ie("His match was as long as mine. He\u2019d made sure I got away first.",4.8),await Ie("I\u2019d let something else sleep in his bed.",3.8)}await At(1,1.8),Xe.on=!1,Xe.k=0,vf("slump",!1),e()}async function wm(){l.opened||l.ended||(l.opened=l.busy=!0,l.ringing=!1,_.held&&kn(),await At(1,2),await E(.8),await Qv(!1),await Ie("I\u2019d spent the night keeping something out. Ravi had spent it waiting for me.",4.6),dc("nobody"))}async function Sm(){De.shut.value<.9&&await At(1,1),await Ui("0600","Bunk 44 \xB7 First parade. I had slipped Ravi into bed without reporting the fall.",4.3),await ex(),await yn("s_lee",$v),await On("present",.6),await yn("s_ravi",$v,.3);let n=(e,t)=>D("r_ravi",{at:e,g:t,wet:.5,ref:1.4});n(Ht,1.5),ue("Present, Sergeant.","Ravi",2.2),await E(1.5),n([-.1,1.5,.5],1.7),ue("Present, Sergeant.","Ravi, behind you",2.4),Pe([16,60,16]),Pt(.3,.3),await E(1.2),y.grab||It(.9,.9,1.6,.9),await E(1.4),l.expect=5,Fs(),Ef(5),Jt(3,()=>{l.expect===5&&rt("Tick the box",6)}),await Ne(()=>l.done===5,12),pt(),l.expect=-1,wi(),await E(.8),await Ie("Sergeant looked up. He looked at his book. He wrote eight.",4),await Ie("Ravi was back. Last night\u2019s false tick was still in the book.",4.5),l.ringing=!0,await E(5.2),await At(1,1.8),l.ringing=!1,_.ring=0,dc("two")}var $v=[.3,1.65,3.6];async function ex(){cT(),l.phase="last",l.done=l.expect=-1,l.bare=!0,Vo("shape"),l.shape=!1,l.breath=!0,lc(Ht,1,()=>l.phase==="last"),ua([No([1,1,1,1,1,0,1,1],!0),Dl()[0]]),Af(),wi(),pi("book"),D("koel",{at:[2,4,14],g:.5,ref:5}),await E(1),await At(0,2.4),await E(1)}async function Mm(){if(l.opened)return;let n=l.real==="range";pc(),["door","open"].includes(y.at)?ut("open",.9):await ut("open",1.4),_.corrF=.8,_.doorTo=1.5,Object.assign(Dn,{on:!0,x:.16,y:1.46,z:-.66}),_.T.spill=1.7,Xt(.6,.3),await E(1.4);let e=[.2,1.6,-.4];n?(await yn("s_seven",e,.5),await yn("x_who",e,.6),await _n("truth",.4),await On("y_name",.7),await yn("x_go",e,.3)):(Ut.ravi.on=!0,Object.assign(Ut.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),It(-.24,.62,-.62,1.2),await E(1.2),await On("y_ravi",.7),await yn("s_seven",e,.5),await _n("truth",.5)),D("buzz",{at:[0,3,3.7],g:.6}),_.T.tube=.95;for(let t of[.3,1,.2])_.tubeF=t,await E(.09);_.tubeF=1,Dn.on=!1;for(let t=0;t<8;t++)D("boot"+t%3,{at:[-1+Jv()*2,.1,2+Jv()*3],g:.7,delay:.3+t*.17});return await E(1.4),await At(1,1.5),Ut.ravi.on=!1,_.T.tube=0,_.doorTo=_.door=0,Tf()}async function uT(){await Ui("2255","Firing range \xB7 I rode back with the medic. Sergeant had heard Ravi in the trees. He was searching the wrong side.",4.8);let n=await Kv("across",!0,"fallen");if(!n){await Ie("Sergeant found Ravi at the broken plank. The medic took over.",4);return}dt("rain",.8,.7),dt("fan",0,.2),L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78),L.brow=-.8,L.tilt=-.1;let e=[7,1.5,-6];await At(0,1.5);let t=await Sn("h_lee","In the trees",{at:e,ref:5,g:2},.3);await E(t.len+.3),await Ie("I knew that voice. It had called to me from those trees before. I tried our signal.",4),L.beamAt.set(5.22,1.35,-2.42),L.beamAim.set(4.4,.07,-2.21),L.beamTo=1.6,await ut("signal",1.4),W.count=0,W.signal=!0,rt("Tap three times on the plank to signal Ravi",9999),await Ne(()=>W.count===3),W.signal=!1,pt(),await E(.9);for(let r of[e,[4.1,-.55,-1.8]]){for(let s=0;s<2;s++)D("knock2",{at:r,g:1.4,ref:6}),await E(.39);ue(r===e?"Two knocks from the trees.":"Two more. Under my knees.","",2.2,0),r!==e&&(Pe([22,130,22]),y.shake=.16),await E(2)}L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78),await ut("edge",1.6),await On("y_ravi",.4),await Bv(),D("clack",{at:[4,-.3,-1.7],g:.75}),await Ie("Ravi squeezed my hand. His mouth hadn\u2019t moved.",3.4),await At(1,1);for(let r=0;r<5;r++)D("mud"+r%3,{via:"head",delay:.42*r,g:.55});await Ie("We carried him to the jeep. Halfway there, we heard a third voice.",4);let i=await Sn("h_prom","At the drain, in my voice",{at:[4,-.5,-1.78],g:1.7,ref:3},.4);await E(i.len+1.2),n()}async function Tf(n){n==="honest"&&await uT(),l.rescue=n,await Ui("0600",n==="honest"?"Bunk 44 \xB7 After the medic dressed his leg, Ravi asked to see my match.":n==="evidence"?"Bunk 44 \xB7 The search party found Ravi on the track from the range.":l.real==="range"?"Bunk 44 \xB7 The search party brought Ravi back in the jeep.":"Bunk 44 \xB7 The medic dressed Ravi\u2019s leg. He slept in his own bed.",3.2),await ex(),l.phase="epilogue",pi("bed"),y.pitch+=.04,await E(.6),ut("bedside",2.4),await jv([1.417,.915,2.61],[.82,-.37,.28],!0);let e=await Sn("e_long","Ravi",{at:Ht,g:1.7,wet:.35,ref:1.3},.3);await E(e.len+1.1),await Ie("I asked him why he\u2019d let me go first.",3.2),e=await Sn("e_why","Ravi",{at:Ht,g:1.7,wet:.35,ref:1.3},.3),await E(e.len+1.6),Xt(.05,.1),l.breath=!1,de.x=0,await Ie("Sergeant made me read both entries out loud.",4.2),await Ie("Seven at last parade. Eight only when Ravi came back.",4.3),await At(1,1.4),Xe.on=Xe.bare=!1,Xe.k=0,dc("seven")}var fT={present:["All present","The book still said eight. When Sergeant called my name, the voice in my bed answered first.","On Sunday I stood outside Ravi\u2019s flat. His mum called my name. From inside, I heard myself answer."],wrong:["The wrong Ravi","I opened the door for the voice I knew. The real Ravi died waiting for help at the range.","On Sunday his mum rang to thank me for bringing him home. Behind her I heard it again. \u201CThank you, Lee.\u201D"],nobody:["Nobody went looking","I kept the door shut. I never corrected the count. The search began at first light, too late for Ravi.","I took his birthday card to his mum. She asked if he\u2019d been alone. That was the last time I lied for him."],two:["Two of us","I brought my buddy inside. I kept the accident out of the book. At parade, two voices answered to his name.","On Sunday the phone rang halfway through lunch. When his mum reached for it, we both grabbed her wrist."],seven:["Strength seven","I crossed out the lie. Sergeant accounted for seven men and sent help for the eighth. Ravi and I got two weeks\u2019 confinement.","His mum brought cake to the camp gate. Ravi lit the candle with his match. She\u2019d brought me another Milo tin."]},tx=()=>{},Tm=n=>{tx=n};async function dc(n){if(l.ended)return;l.ended=l.busy=!0,l.phase="end",We.resume=null,We.nights++,We.found.includes(n)||We.found.push(n),fr(),Ns(!1),document.querySelector("#glint").hidden=!0,pt(),De.shut.value<.9&&await At(1,1),Bs(),l.breath=l.ringing=!1,Xt(0,.65),zt(null);let e=document.querySelector("#outcome"),[t,i,r]=fT[n];if(e.querySelector("#archive").textContent="BUNK 44   /   ENDING   \xB7   "+We.found.length+" OF 5 FOUND",e.querySelector("h1").textContent=t,e.querySelector("p").textContent=n==="present"&&l.lockedOutside?"I was locked outside. When Sergeant called my name, someone inside answered in my voice.":n==="seven"&&l.real==="door"?"I corrected the count and told Sergeant what happened. He found Ravi against our door and called the medic. Two weeks\u2019 confinement for both of us.":i,n==="wrong"&&l.slid){let o=l.slid==="ajar"?"I left the door open.":l.slid==="unlocked"?"I shut the door but left it unlocked.":"I watched the bolt slide back on its own.";e.querySelector("p").textContent=o+" It walked in. The real Ravi died waiting for help at the range."}l.rescue&&(e.querySelector("p").textContent=l.rescue==="honest"?"I left Ravi\u2019s box empty. Sergeant got to him before he had to crawl out. We both got two weeks\u2019 confinement.":l.byCount?"Eight listed on the door. Seven in the room. I corrected the roll and sent the jeep for Ravi. We both lost book-out.":"Faizal\u2019s entry showed me how to stop it. I corrected the count and called for help. We both got two weeks\u2019 confinement."),e.querySelector("#retry").textContent=l.rescue==="honest"?"What if I\u2019d covered for Ravi? \xB7 22:58":"Replay from 22:58 \xB7 Bunk 44",e.querySelector("aside").textContent=n==="seven"&&!l.sawTin?"His mum brought cake to the camp gate. Ravi lit the candle with his match. I\u2019ve still got mine.":r;let s=e.querySelector("#againDoor");s.hidden=!l.result;let a=(o,c=!1)=>{l.turnable&&(l.turnable=!1,e.hidden=!0,We.resume=o?null:c?{real:l.real,atDoor:!0,sawTin:l.sawTin,readOld:l.read.has("faizal"),askedForHelp:l.askedForHelp,minutes:l.testMinutes}:{real:l.rescue==="honest"?"range":l.real==="range"?"door":"range"},We.met=!o,fr(),tx(),De.shut.value=0,Te.title())};s.onclick=()=>a(!1,!0),e.querySelector("#retry").onclick=()=>a(!1),e.querySelector("#full").onclick=()=>a(!0),l.turnable=!0,e.hidden=!1,e.scrollTop=0}async function hs(n){l.reveal||l.opened||l.ended||(l.reveal=!0,l.ringing=!1,l.call=l.recall=null,_.creep=0,l.tapping=!1,pt(),l.siege||(l.siege=l.still=!0,Bs(),l.breath=!1,_.fan=0,dt("fan",0,1)),l.real==="range"&&de.on&&(Xt(.4,.6),Ji()),n==="dial"?(zt("ring"),ue("(It rings.)","",2.4,2),await Ne(()=>!_.held,3.2)):(await E(2.2),ue(l.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await E(1.4),l.ringing=!0,Jt(5,()=>{l.ringing&&!_.held&&rt("Lift the receiver",8)}),await Ne(()=>_.held,17),l.ringing=!1,pt()),_.held&&zt("open"),l.busy=!0,await ls(.6),_.held||(D("pick",{at:[1.72,.9,.25],g:.9}),ue("(The receiver lifts off by itself.)","",2.2,2),await E(1.6)),await ka("g_1",.4,{who:"Guardroom"}),await On("y_missing",.5),await Ie("I gave him my name. Lee. Duty recruit, Bunk 44.",3.5),dt("rain",.2,.6),dt("night",0,.4),await ka("x_lee",1.1,{who:"Sergeant"}),await On("y_yes",1.2),await ka("x_hell",.1,{who:"Sergeant"}),Xt(.04,.12),Pe([20,50,20]),l.lifted&&Ra(),await E(1),await ls(1.7,.45),await ka("present",.5,{who:"On the line, in your voice"}),_.held&&kn(),await dT(),await _n("t_answered",.3),await ut("choice",2.05),y.at!=="book"&&Cf(1),await Ie("Sergeant was bringing the other Lee upstairs for a head count.",4),await Ie(l.read.has("faizal")?"Faizal\u2019s last entry. He rubbed out the false tick. The knocking stopped.":"I could keep that door shut. Or I could cross out Ravi\u2019s tick and tell the truth.",4.5),l.busy=!1,l.choiceReady=!0,pT())}async function dT(){await E(.5);let n=!ot[y.at].out;n&&ut("turn",1.7),await E(1.5),_.T.lamp=.25,Xt(0,.2),D("buzz",{at:[0,3,3.7],g:.8}),cs(!0),_.T.tube=_.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])_.tubeF=e,await E(t);_.tubeF=1,Pt(.9,.08),Pe([30,30,90]),y.shake=.25,await E(1.2),y.grab||It(-1.5,1.35,3.3,.8),await E(1.5),y.grab||It(.7,1.45,5.5,.8),await E(1.3),n&&(y.grab||It(2.05,1.55,2.55,1.5),await E(.8),await Ie("The top bunk above Ravi\u2019s was mine. Still empty.",3.3));for(let e of[.2,1,.1])_.tubeF=e,await E(.05);_.tubeF=0,_.T.tube=_.L.tube=0,D("ping",{at:[0,3,3.7],g:.5}),cs(!1),Pt(.1,.5),await E(1.1),_.T.lamp=1.5,Xt(.6,1),await E(.6)}async function pT(){l.allowBolt=!0,l.atDoor=!0,_.corrF=.7,ue("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;Jt(5,()=>{!l.corrected&&!l.confessing&&y.at!=="book"&&rt(y.at==="door"?"Hold the wood to keep them out":"Tap the door to brace it or the book to correct the count",6)});for(let t=0;t<n&&!l.corrected&&!l.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])D("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await Ne(()=>l.corrected||l.opened,.6)}if(!(l.corrected||l.opened)&&(l.arrived=!0,await mc(l.real==="range"?"x_open":"x_here"),!zs())){await Rm(),Rf(15),l.waiting=!0,Jt(3,()=>{!zs()&&!l.confessing&&y.at!=="book"&&rt("Hold it shut, or put it right",7)});for(let t=0;t<7&&!zs();t++){if(await Ne(()=>zs()||l.heldOut>8,6.5),zs())return;if(l.heldOut>8){if(l.waiting=!1,l.real==="range"){mT();return}_.creep=0,D("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),gc(!0);return}if(!l.confessing){if(t%2?await mc("x_open"):await Rm(),zs())return;!_.creep&&!l.pressing&&Rf(11)}}zs()||gc(!0)}}var zs=()=>l.corrected||l.opened||l.ended,mc=async n=>{for(;!hn();)await Ne(hn);if(zs()&&!l.corrected)return;let e=await Sn(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await Ne(()=>l.opened,e.len+.3)};async function Rm(){for(let n=0;n<4;n++)D("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),_.rattle=1,Pe(y.at==="press"?40:20),await E(.34)}var gc=async()=>{l.opened||l.corrected||l.ended||fc(l.arrived?"door":"early")};async function mT(){_.creep=0,await mc("s_out");for(let n=0;n<10;n++){for(let e of[0,1])D("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&ue("(The boots go away. Two pairs.)","",3,2),await E(.58)}l.corrected||l.opened||(await E(1.5),wm())}async function ix(){if(l.confessing)return;l.confessing=!0;let n=Q.now;Ne(()=>(l.rubMax=yt(.45+(Q.now-n)/9,0,.96),l.rubMax>=.96)),await _n("scared",.25),await _n("present",.3),l.rubMax=1}Te.rubbed=async()=>{if(l.early)return ax();if(l.corrected=!0,_.creep=0,l.waiting=!1,pt(),Ue.rub=!1,Va("p_orders",0),Xt(0,.05),Pt(0,.2),_.corrF=1,ue("(Everything stops.)","",2.4,2),await E(.3),D("write",{at:[1.44,.78,.52],g:.9}),Ue.tu=502/768,Ue.tv=890/1040,Ue.tup=.001,await E(.45),Ln.seven=1,Zi(),Pe(18),await E(.6),wi(),await E(1.3),Xt(1,1.4),_.fan=1,dt("fan",1,1),l.still=!1,l.breath=!0,!l.arrived){ue("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)D("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await E(.3)}await mc(l.real==="range"?"x_gone":"x_here"),l.allowBolt=!0,Jt(2.5,()=>{l.letIn||rt("Open the door",9)});let n=0;for(;!await Ne(()=>l.letIn,9)&&n++<2;)await Rm(),await mc("x_open");Mm()};var Dn={on:!1,x:.1,y:1.45,z:-.7,k:0},$i;function rx(n){$i||($i=new it(bn(3.4,3.4),Jr("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:ea})),$i.frustumCulled=!1,$i.visible=!1,ft.add($i)),Dn.k+=((Dn.on?1:0)-Dn.k)*(1-Math.exp(-n*9)),$i.visible=Dn.k>.01,$i.visible&&($i.position.set(Dn.x,Dn.y,Dn.z),$i.quaternion.copy(me.quaternion),$i.material.uniforms.k.value=Dn.k*(.93+.07*Math.sin(Q.now*23)))}var sx=()=>{Dn.on=!1,Dn.k=0,$i&&($i.visible=!1)};var{random:If,abs:Go,max:Pf,min:vc,sin:Lf}=Math,Si=Symbol("cut"),_t=()=>l.phase!=="night"||l.opened||l.ended||l.reveal;async function Lt(n){if(await Ne(_t,n)||_t())throw Si}async function ki(n,e=1,t=.3){if(_t())throw Si;let i=await Sn(n,"Door",{at:[de.x,de.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await Ne(_t,i.len+t))throw i.stop(.05),Si}var gT=n=>(...e)=>n(...e).catch(t=>{if(t!==Si)throw t}),Cm=gT(async()=>{if(l.siege||l.reveal)return;l.siege=!0,l.allowBolt=!1;let n=l.real==="range";if(l.breath=!1,Bs(),_.fan=0,dt("fan",0,1.2),dt("night",.1,.8),dt("rain",.55,1),Pt(.18,3),l.still=!0,await Lt(l.hurry?.8:2.2),l.doorReplay)return _.farF=_.midF=0,Ia(n?"it":"ravi",n?-.02:.03),de.down=n?0:1,Ba(n?"it":"ravi",3),Va("p_orders",1),l.allowBolt=l.atDoor=!0,await as([.45],{low:!n}),Im(n);let e=tn()||Fr();if(e){(!tn()||!n)&&za("farF"),ue(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)D(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Lt(n?.62:.9);(!tn()||!n)&&za("midF"),await Lt(.6),e=tn()||Fr()}else _.farF=_.midF=0;if(Ia(n?"it":"ravi",e?n?-13.6:-7.6:n?l.hurry?-4.4:-7:-4.2),ue(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),Ba(n?"it":"ravi",2),await am(n&&!l.hurry&&!e?3.4:n?-.02:.03,n&&(l.hurry||e)?1.35:0),_t())throw Si;if(Ba(n?"it":"ravi",3),Fr()&&(l.atDoor=!0,await Lt(.5),Fr())){n?Df("ajar"):xc();return}if(n&&de.x>.5&&(l.hurry||await Lt(1.6),ue("(The boots come back.)","",2.4,2),await am(-.02,l.hurry?1.5:.95)),n&&_.bolt>.5&&(await Lt(1.4),_.handle=1,D("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),ue("(The handle. The bolt is open.)","",3,2),await Lt(l.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,Df("unlocked");return}return vT(),y.at!=="orders"&&Va("p_orders",1),await Lt(l.hurry?.5:1.4),l.allowBolt=!0,l.atDoor=!0,n?_T():bT()});async function vT(){for(let n=0;n<7;n++)_.corrF=.25+If()*.6,await E(.05+If()*.09);_.corrF=.82}var xT=n=>{_.held?l.recall=()=>Jt(1.6,()=>{_t()||l.busy||(l.ringing=!0,l.call=n)}):(l.ringing=!0,l.call=n)};async function ux(n,e=26){let t=!1;xT(async()=>{await n(),t=!0}),We.nights||Jt(9,()=>{l.ringing&&!_.held&&rt("Lift the receiver",7)});let i=Q.now;if(await Ne(()=>_t()||t||l.talking||!l.recall&&Q.now-i>e,90),_t())throw Si;if(!t&&!l.talking)return l.ringing=!1,l.call=null,!1;if(await Ne(()=>_t()||t,90),_t())throw Si;return!0}function Rf(n,e=1){if(l.pressing){hf(.7);return}let t=Pf(.3,1-_.bolt);_.creep=t/n,_.creepCap=Pf(e,_.bolt),_.creepWarn=1-t*.4,ue("(The bolt is sliding open.)","",3.4,2)}async function _T(){let n=Hl();if(n?await as(n,{sound:"knock1",rate:1.15,text:"(The same three knocks I made on the crate.)"}):await as([.62,.62]),await Lt(1.8),await _n("ours"),await Lt(.6),await ki("h_lee"),await Lt(2.4),l.hurry){await ki("h_dont",1.1),await Lt(2.4),hs("ring");return}return await ki("h_come"),await Lt(4),await ux(yT),await Lt(2.5),Im(!0)}async function Im(n){if(l.doorReplay?await dx(!1):await MT(),!n)return wT();await Lt(l.result?4:1.5),await ki("h_dont",1.05),await Lt(3),Rf(12,.86),await Lt(l.result?13:10),hf(.9),await Lt(2.5),!l.result&&l.tested&&await px(18),hs("ring")}async function yT(){if(zt("open"),await E(.6),!(!await un("p_still",.4)||!await un("p_follow",.5)||!await Ua("y_door",.4))&&!(de.on&&!_t()&&(await ki("h_dont",1.1,.1).catch(()=>0),!await un("p_notme",.6)))&&await fx()){if(de.on&&!_t()&&_.held){let n=await Sn("y_door","Outside, in your voice",{at:[0,1.45,-.2],via:"out",g:2.2},.2);if(await Ne(_t,n.len+.75)){n.stop(.05);return}}await un("p_nine",.4)&&(l.askedForHelp=!0,await ls(.7),Fa())}}async function bT(){if(await as([.9,1.15],{g:.7,low:!0}),await Lt(2),await _n("ours"),await ki("d_lah",.95),await Lt(4),l.hurry){await ki("d_cold",.85),await Lt(2.4),hs("ring");return}return await as([.95,1.2],{g:.6,low:!0}),await Lt(2.4),await ki("d_cold",.85),de.down=1,D("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,ue("(Something slides down the door.)","",3,2),await Lt(4),await ux(Pm)&&(_.held&&(rt("Put the receiver down",5),await Ne(()=>!_.held||_t(),6),pt()),!_t()&&!_.held&&await ST()),l.found.has("p_birthday")&&(await ki("d_sunday"),await Lt(1.4)),await Lt(1.5),await ki("d_hear",.8),await Lt(2.5),Im(!1)}async function wT(){await Lt(5),await as([1,1.35],{g:.5,low:!0}),await Lt(5),await ki("d_leave",.75),await Lt(l.result?16:11),!l.result&&l.tested&&await px(18),hs("ring")}async function Pm(){zt("open"),await E(.6),!(!await un("p_lee",.35)||!await un("p_hut",.5)||!await Ua("y_door",.9))&&await un("y_door",.9,{who:"Phone, in your voice"})&&(Xt(.25,.1,4),await fx()&&await un("h_dont",.3)&&(await ls(.8,.8),Fa()))}async function ST(){await Lt(1.6);let n=Hl();if(n&&!_.held){ue("(My three knocks. Inside the receiver.)","",2.4,2);for(let e of[...n,1.2]){if(_.held)return;D("knock1",{at:ui,g:1.1,rate:1.15}),Pe(12),await Lt(e)}}_.held||(D("crackle",{at:ui,g:.6}),ue("(The phone is on its cradle.)","",2.4,2),await Lt(1.3),!_.held&&(await ka("h_come",.3,{who:"Phone, hung up"}),Pt(.35,.4),Jt(3,()=>_t()||Pt(.15))))}async function fx(){for(let n=0;n<2;n++){l.taps=[],l.tapping=!0;let e=Q.now;if(n||E(1).then(()=>{l.tapping&&!l.taps.length&&rt("Tap three times to send the signal",8)}),await Ne(()=>!_.held||l.taps.length&&Q.now-l.taps[l.taps.length-1]>.95||!l.taps.length&&Q.now-e>9,14),l.tapping=!1,pt(),!_.held)return!1;if(!l.taps.length){for(let t=0;t<3;t++)D("tap",{via:"phone",g:1.6,rate:.8}),Pe(12),await E(.42);ue("(You tap it. One, two, three.)","",2.2,2),l.taps.length=3}if(await E(.8),!_.held)return!1;if(l.taps.length===3){for(let t=0;t<2;t++)D("knock2",{via:"phone",g:.9}),t||ue("(Two knocks, on the line.)","",2.4,2),await E(.4);return l.phoneKnows=!0,await E(1.1),_.held}if(D("knock2",{via:"phone",g:.7}),ue("(One knock. Then he waits.)","",2.4,2),await E(1.4),!_.held)return!1}return!0}var ox=0;Te.knock=async n=>{if(l.shutOut){l.outs=(l.outs||0)+1;return}l.knocks.push(n),l.touchedDoor=!0;let e=++ox;if(await E(1),e!==ox)return;let t=l.knocks;if(l.knocks=[],!de.on||!l.atDoor||_t()||Go(de.x)>.6)return;hn()||await Ne(hn);let i=l.real==="door";await E(i?.4:.15),t.length===3?(await as([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),l.doorKnows=!0):await as([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function MT(){if(l.askedForHelp&&(await Ie("Nine would get Sergeant. But if I walked away and that was Ravi outside\u2026",4),_t()))throw Si;l.checkDoor=!0;let n=We.nights<2;if(!l.doorKnows&&(y.at==="desk"&&It(0,1.25,0,.9),await Ne(()=>_t()||l.doorKnows,6),_t()||!l.doorKnows&&(rt(["door","press"].includes(y.at)?"Knock three times":"Knock on the door, three times",9),await Ne(()=>_t()||l.doorKnows,15),pt(),_t()))||(l.checkDoor=!1,await Lt(.9),l.doorKnows&&l.phoneKnows?(await Ie("Two back from the phone. Two back from the door.",3.2),await _n("t_loud",.8)):(l.doorKnows||l.phoneKnows)&&await Ie("Anyone listening at the range would know the answer.",3.3),_t())||(await _n("t_never",.3),!l.result&&l.match!=="under"&&await Ie("The match. Ravi kept the other one. We\u2019d never said a word about it.",4.6),_t()))throw Si;return dx(n)}async function dx(n){if(l.testMinutes=_.minutes,l.tested=!0,l.match==="desk"&&(_.flicker=.5),await Ne(()=>_t()||l.result,l.match==="under"?8:n?48:36),_t())throw Si;l.result&&await Lt(4)}async function px(n){if(l.match==="pocket"||l.match==="under"){if(await Ne(()=>_t()||l.result,n),_t())throw Si;await Lt(8)}}Te.push=async()=>{l.match="under",D("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)ks(1,.16,-.34,t,.3),await E(.03);if(dr(""),l.touchedDoor=!0,await E(2.2),!(de.on&&l.atDoor&&!_t()&&Go(de.x)<.6)){ue("(Nobody takes it.)","",2.4,2),await E(.8);for(let t=0;t<=1;t+=.12)ks(1,-.2,.2,t),await E(.03);l.match="pocket",await E(.6),dr("");return}let e=l.real==="door";D("cloth",{at:[de.x,.2,-.3],via:"out",g:1.2}),await E(1.5),D("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)ks(e?2:1,-.32,.19,t,.5),await E(.035);Pe(e?[12,80,12]:12),l.match="back",ue(e?"(Two matches.)":"(One match.)","",2.6,2),await E(1.5),l.result=e?"two":"one",!_t()&&(e?(ki("d_kept",.9).catch(()=>0),await E(2.4),_t()||await Ie("I\u2019d sent one. He\u2019d added his. Ravi was outside.",3)):(Pt(.4,.3),await Ie("Just mine. Whatever was outside didn\u2019t have Ravi\u2019s match.",3.8),_t()||Pt(.18,2)))};Te.press=n=>{l.touchedDoor=!0,n&&(l.ear=Q.now,!de.on&&!l.reveal&&l.phase==="night"&&!(Q.now<l.earSaid)&&Jt(.9,()=>{l.pressing&&!de.on&&hn()&&(l.earSaid=Q.now+9,ue(lx[vc(l.ears=(l.ears||0)+1,lx.length)-1],"",3,2))}),l.siege&&!_t()&&TT())};var lx=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function TT(){let n=++l.listened;if(await E(1.5),!l.pressing||_t()||n!==l.listened||(l.atDoor||(await Ne(()=>!l.pressing||_t()||l.atDoor),await E(2)),!l.pressing||_t()||n!==l.listened))return;let e=l.real==="range",t=[de.x,de.down?.6:1.42,-.1],i;e?(i=D("sleep1",{at:t,via:"out",g:1.5,rate:.8}),ue("(Slow breathing, right against the wood.)","",3,2)):(i=D("gasp",{at:t,via:"out",g:1.2}),ue("(Short, shaking breaths.)","",3,2)),await Ne(()=>!l.pressing||_t(),4.2),i.stop(.2),!(!l.pressing||_t()||!e)&&(await E(1.4),l.pressing&&!_t()&&hn()&&ki("h_lee",.8).catch(()=>0))}function mx(){if(!l.opened){if(l.corrected){l.letIn=!0;return}if(l.reveal){l.busy||gc(!0);return}if(!l.siege||!l.atDoor){AT();return}l.real==="range"?Df():xc()}}Te.unbolt=async()=>{if(l.corrected||!l.atDoor||l.reveal){l.corrected&&(l.letIn=!0);return}Pe(30),l.real==="door"&&(_.handle=1,D("drag",{at:[0,.5,-.2],via:"out",g:.9}),ue("(He pulls himself up by the handle.)","",2.6,2)),await E(l.real==="range"?1.3:2.6),_.bolt>.9&&!_t()&&mx()};Te.open=()=>{if(l.morning){l.morning=2;return}mx()};async function AT(){Fr()||l.busy||(_.held&&kn(),D("latch",{at:[-.3,1,0],g:.8}),D("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,ut("open",1),await E(1.7),Fr()&&!de.on&&ue("(Rain. Nobody.)","",2.4,2))}Te.shut=async()=>{Fr()&&(_.doorTo=0,_.T.spill=0,D("door_open",{at:[0,1,0],g:.6,rate:1.25}),await E(.75),D("latch",{at:[0,1,0],g:1}),Pe(18),!tn()&&!l.opened&&y.at==="open"&&ut("door",.7),await E(2.2),_.bolt>.5&&!Fr()&&!l.opened&&!l.boltTold&&(l.boltTold=!0,ue("(The bolt is still back.)","",2.6,2)))};Te.locked=n=>{if(n==="bolt"){l.talking||ue(l.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}ue(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function pc(){l.opened=!0,Ns(!1),l.lifted&&Ra(),l.busy=!0,l.ringing=!1,_.creep=0,pt(),_.held&&kn(),Fr()||(D("latch",{at:[-.3,1,0],g:1}),D("door_open",{at:[0,1,0],g:1})),Xt(.25,.2)}var ET=()=>{y.at==="low"?ut("lockLee",.6).then(()=>It(0,1.4,-.5,1.6)):["door","open"].includes(y.at)?It(0,1.4,-.5,1.6):ut("away",1.5)};async function Df(n){l.opened||l.busy||(pc(),l.slid=n,n?(_.corrF=.03,await E(.2),ET()):["door","open"].includes(y.at)||ut("open",1.1),await E(.35),de.inside=!0,_.doorTo=1.5,_.T.spill=n?.06:.7,_.T.lamp=.35,_.corrF=n?.5:.7,Pt(.4,.8),await E(1.5),D("drip",{at:[0,.1,-.6],g:.8}),ue("(Nobody.)","",1.6,2),await E(1.7),await RT(),await E(.9),D("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),ue("Thank you, Lee.","Ravi",2.6),await E(1.7),await IT(),bm())}async function RT(){D("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await E(.32),de.away=de.inside=!1,de.back=0,de.on=!0,de.kind="it",de.x=de.tx=-.02,_.T.spill=.5,Pt(.8,.1),Pe([20,30,60]),CT()}async function CT(){let n=-1.02;de.z=n;for(let e=0;e<26&&l.phase!=="end";e++)e%6===5&&(_.corrF=.02,D("buzz",{at:[0,2.7,-1.7],g:.5}),await E(.13),de.z=n=vc(-.4,n+.16),await E(.09)),_.corrF=.5+If()*.12,await E(.1+If()*.12)}async function IT(){_.corrF=.2;for(let n=0;n<2;n++)D("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await E(.5);At(1,.75);for(let n=0,e=de.z??-.6;n<40;n++)de.z=e+n*.03,await E(.02);de.z=void 0,Ji(),_.corrF=1,_.torchF=1,await Em("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function Em(n,e){ue(n,"",2,2);for(let t=0;t<4;t++)D("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await E(.52);D("bed",{at:Ht,g:1}),ue(e,"",1.9,2),await E(1.7),D("sleep1",{at:Ht,g:.9}),await E(1.5)}async function xc(){if(l.opened||l.busy)return;pc();let n=tn();!n&&!["door","open"].includes(y.at)&&ut("open",1.1),await E(.4),de.down=0,Ut.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(de.tx=de.x,de.face=1.4,Go(y.p.x-de.x)>3&&(ut("d44",yt(Go(y.p.x)*.28,1,3.4)),await Ne(()=>y.t>=1,4)),de.face=y.p.x>de.x?1.4:-1.4);let e=n&&Go(y.p.x-de.x)<1.3,[t,i]=n?[de.x,-1.15]:[0,-.72];await E(.7),It(t-.12,.42,e?i+.2:i,1.7),await E(1.5),It(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await E(.8),await _n("wasravi",.1),(n||y.at!=="open")&&await ut("open",1.3),Ia("ravi",0),de.face=0;let r=fe(.08,1.04,0);_.T.spill=.32,_.corrF=.28,It(0,1.28,0,1.4),D("drag",{at:[0,.1,-.3],g:.8});for(let s=0;s<=48;s++){let a=s/48;de.z=-.72+1.47*(a*a*(3-2*a)),de.x=de.tx=.06*Lf(a*6.28),r.set(de.x+.08,1.08+.04*Lf(a*6.28),de.z+.14),s===25&&(D("blanket",{at:[0,1,.2],g:.8}),Pn(r,"grip","m",1.25),Pe(20)),s===30&&(_n("pulled",.5),y.shake=.17),s===40&&At(1,.55),await E(.045)}await E(.22),de.z=void 0,D("door_open",{at:[0,1,0],g:.7,rate:1.2}),Ji(),_.doorTo=0,_.T.spill=0,await E(1.8),D("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await E(1),D("ring",{at:ui,g:.6}),await _n("secondlater",.6),Sm()}async function Nf(){if(l.opened||l.busy)return;l.opened=l.busy=l.siege=!0,Ns(!1),pt(),_.creep=0,l.ringing=!1,_.held&&kn();let n=de.x;D("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,de.inside=!0,Xt(.3,.1),Pe([20,30,60]),Pt(.7,.2),y.shake=.5,await E(.5),ue("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=vc(n,y.p.x-.6);i<5;i++)D("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await E(.5);_.doorTo=0,_.T.spill=0,D("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await E(.55),D("latch",{at:[0,1,-.1],g:1.3}),y.shake=.4,Ji(),ut("shut",Pf(1,vc(3.2,Go(y.p.x)*.3))),await E(.7),D("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await E(.35),D("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),ue("(The bolt, from the inside.)","",2.8,2),_.bolt=0,Pe(30),Pt(.15,1),await Ne(()=>y.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await E(.09);Xt(1,2),l.knocks=[],l.shutOut=!0;let e=async i=>{let r=l.outs||0;if(await Ne(()=>(l.outs||0)>r,i),(l.outs||0)===r){ue("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)D("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,Pe(14),await E(.42)}await E(1.5)},t=async(i,r,s="Inside")=>{let a=await Sn(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await E(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await E(.9);for(let i=0;i<4;i++)D("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await E(.5);D("bed",{at:Ht,via:"out",g:2}),ue("(Somebody gets into your bed.)","",2.6,2),await E(2.2),_.corrF=.05,await E(.1),_.corrF=.4,await E(.12),l.shutOut=!1,await At(1,.5),_.corrF=1,fc("caught")}var cx=0,hx=!1;function gx(n){if(_.creep&&!l.opened)if(l.bolting)_.bolt<.02&&(_.creep=0);else if(l.pressing)l.held=(l.held||0)+n,l.held>2.4&&(l.held=0,_.creep=0,hf(.9));else{let t=Lf(Q.now*5.1)+Lf(Q.now*8.3)>-.5?1.45:.1;["book","gap"].includes(y.at)&&(t*=.5),_.bolt=vc(_.creepCap,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,ue("(The bolt is nearly out.)","",3,2),D("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),Pe(20)),Q.now>cx&&(cx=Q.now+1.6,D("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),l.reveal?gc(!0):Df(!0))}l.siege&&l.pressing&&!l.bolting&&!l.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=Pf(0,_.bolt-.15*n),_.bolt||(_.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),Pe(22))),l.waiting&&(l.pressing||l.bolting)&&(l.heldOut=(l.heldOut||0)+n);let e=tn()&&y.t>.5;e!==hx&&(hx=e,dt("rainOut",e?3:1,.5)),e&&de.on&&l.siege&&!l.opened&&!l.busy&&!l.reveal&&de.x>y.p.x-(l.real==="range"?1.1:1.6)&&de.x<y.p.x+1.2&&(l.real==="range"?Nf():xc()),de.on&&l.siege&&l.real==="range"&&!l.busy&&!l.reveal&&(de.x>-10.4&&de.x<-6&&_.farF>.9&&za("farF"),de.x>-5&&de.x<0&&_.midF>.9&&za("midF")),l.phase==="night"&&(_.T.amb=["low","lockLee","lockRavi"].includes(y.at)?y.at==="low"?3.4:2.2:1),y.breath+=((l.pressing?.35:l.siege?1.9:1)*(We.sway?1:.15)-y.breath)*.02}var{random:Ki,abs:_c,max:_4,min:y4,sin:PT,floor:b4,PI:LT}=Math;kv(Sn);async function DT(){let n=0;for(;;){if(!l.ringing||_.held){n=0,_.ring=0,await E(.15);continue}let e=l.call===Fm&&!l.siege;++n;let t=e&&n>=6&&n%3===0;if(l.hunt&&!["retreat","lure"].includes(l.hunt.state)){await E(.5);continue}D("ring",{at:ui,g:.85,wet:.6}),t&&D("ring",{at:Ht,g:.78,ref:2,lp:950,delay:.33}),ue(t?"(A second ring, from Ravi\u2019s bed.)":"(The duty phone.)","",2,2),_.ring=1;let i=()=>_.held||!l.ringing;await Ne(i,1.65),_.ring=0,e&&n===4&&!i()&&D("bed2",{at:Ht,g:1}),await Ne(i,e&&n>=9?.55:1.2)}}async function NT(){for(;;)await E(7),l.phase!=="title"&&l.phase!=="roll"&&(_.minutes++,l.breaths.length>20&&l.breaths.splice(0,10))}async function UT(){for(;;)await E(24+Ki()*38),l.phase==="night"&&!l.still&&bc(Ki()<.5?.5:.9)}function bc(n=1){De.flash.value=n,Jt(.11,()=>{De.flash.value=n*.8}),D("thunder"+(Ki()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var vx={},Va=(n,e)=>{vx[n]||=[cn[n].material.uniforms.tCol.value,Dr(n==="p_photo"?Nu(!0):qn[n](!0))],cn[n].material.uniforms.tCol.value=vx[n][e]};function kT(){zv(),Bp(),Pp(),Z1(),rm(),Ji(),xm(),cs(!1),sx(),Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),Wv(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(de,{z:void 0,back:0,quiet:!1,inside:!1}),Ut.ravi.warm=0,se.leeCover&&(se.leeCover.visible=!1),Vo("cover"),De.sat.value=1,De.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])Va(n,0);l.breaths=[],Pt(0),Xt(1,.5)}function Vo(n){se.ravicover.visible=n==="cover",se.ravioff.visible=n==="bare",se.kitbag.visible=n!=="shape",se.ravishape.visible=n==="shape",ss(se.ravicover,0),ss(se.ravishape,0)}function wc(){kT();let n=We.resume;Np(n?.real||(We.nights===0?"range":We.nights===1?"door":Ki()<.5?"range":"door")),l.breaths=[],l.phase="title",Ns(!1),document.querySelector("#outcome").hidden=!0,ua([bx(),Dl()[0]]),pi("cover"),Ue.on=Ue.lay=!1,rt(We.atRoll?"Tap to begin \xB7 Roll call, 2230":We.resume?"Tap to resume \xB7 Bunk 44, 2258":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),(async()=>{for(;l.phase==="title";)await E(4+Ki()*5),l.phase==="title"&&(_.flicker=.12+Ki()*.3)})()}Tm(wc);var bx=()=>No(We.resume?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),Af=()=>{let n=Ge.sheets[0];n.f=n.to=1,n.bend(),Ge.top=1},wx=async()=>{},Sx=n=>{wx=n};Te.title=async()=>{if(!(l.phase!=="title"||l.opening)){if(l.opening=!0,pt(),wx(),Ne(()=>Un.missing,40).then(n=>n&&rt("Some sounds could not load. Captions are on.",6)),D("cover",{at:[1.4,.78,.5],g:.9}),Pe(14),is(1),Ns(!0),DT(),NT(),UT(),We.resume?.atDoor){await At(1,.7),await Ui("Bunk 44","The voice on the phone and the one outside both knew our knock. Only Ravi has the other match.",4.5),Dm(We.resume);return}if(We.resume){await E(1),await At(1,.8),await Ui("2258","Bunk 44 \xB7 I marked Ravi present while he was still at the range. Then I heard him climb into bed.",5.8),Dm();return}l.eve=!0,await E(1.1),await At(1,.9),We.atRoll?(delete We.atRoll,await Ui("2230","Bunk 44 \xB7 Ravi broke his leg at the range. I promised to bring help.",4.3),await Ie("Before he fell, he\u2019d asked me to cover for him. It was his mum\u2019s birthday on Sunday.",4.8)):await Sf(),l.phase="roll",ua([bx(),Dl()[0]]),Af(),pi("cover"),At(0,1.6),FT()}};Jl.again=()=>{We.resume=null,We.met=!1,fr(),wc()};Jl.task=()=>l.checkHand?"Hold his fist to see what he kept.":l.watch?{lift:"Lift the duty phone to call for help.",dial:"Tap 9 on the dial for the guardroom.",drop:"Tap the phone to hang up."}[l.watch]:l.phase==="hut"?W.signal?"At the drain \xB7 Tap the plank three times and listen.":W.rescuing?"Hold Ravi\u2019s hand until the stretcher is in place.":W.receiver?"Search party \xB7 Tap the receiver in Ravi\u2019s hand.":W.reach?W.whistled?"Let go. Go back for help.":"Hold Ravi\u2019s hand until he finishes speaking.":W.run?"Tap to run from the patrol.":W.knock?"Tap the crate three times. Listen to his reply.":W.draw?"Pull one match. The long one goes back first.":W.scan?"Drag the torch across the seven targets.":W.strike?"Swipe across the matchbox to light a match.":"Firing range \xB7 You\u2019re Lee. Stay quiet and listen to your buddy Ravi.":l.deciding?"Tap Ravi\u2019s name to report him missing. Tap his box to cover for him.":l.phase==="roll"||l.phase==="last"?"Roll call \xB7 Tap the row when Sergeant calls a name.":l.tapping?"Tap the receiver three times. Listen for two taps back.":l.corrected?km()?.[0]||"You reported seven. Listen for Sergeant.":l.confessing?"Keep holding Ravi\u2019s tick until the count changes to seven.":l.reveal&&!l.choiceReady?l.ringing?"Answer the guardroom phone on the desk.":"Listen to Sergeant. Who is he speaking to?":l.talking?l.siege?"Listen to the call. Is the same voice outside?":"Listen to the call. Find out where Ravi is.":l.opened?"Watch what happens to the count.":km()?.[0]||(l.siege?"Listen at the door. Check who is outside before you let him in.":"Find Ravi. The range is extension 5. The guardroom is 9.");var Ef=n=>{let e=pr(n);Ue.tu=(e.x+4)/768,Ue.tv=(e.y+2)/1040,Ue.tup=.016};async function Uf(n,e){l.expect=n,Ef(n);let t=0;for(;!Ln.ticks[n]&&t<e&&!await Ne(()=>l.done===n,1.7);)t+=1.7,Ue.up=.001,D("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});l.expect=-1,l.done!==n&&Uo(n),await Ne(()=>Ln.ticks[n]),l.done=-1}Te.tick=n=>{l.deciding||(l.expect>=0&&_c(n-l.expect)<=1?(l.done=l.expect,l.expect=-1,Uo(l.done),Pe(10)):Ue.on&&(Ue.up=.001,D("tap",{at:[1.46,.78,.45],g:.25,rate:1.5})))};async function FT(){_.minutes=1350,l.phase="roll",l.expect=l.done=-1,ut("book",1.7),D("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await E(.18),_.tubeF=1.1,await E(.09),_.tubeF=.2,await E(.16),_.tubeF=1;let n=!!l.eve||!We.nights;if(n||l.eve){for(let i=0;i<3;i++)D("drip",{at:[1.3,.1,.9],g:.7,delay:.4+i*.8});await E(.9),await yn("s_wet",void 0,.35),await On("y_toilet",.5),await yn("s_mud",void 0,.9)}await E(n?.4:1),Ef(2),Ue.u=.95,Ue.v=.7,Fs(),await E(.25);let e=i=>Sn(i,"",{at:Os.find(r=>r.n===i.slice(2)).at.map((r,s)=>s===1?1.5:s===0?r*.5:r),g:2,wet:.7},.05);n&&(yn("s_hafiz"),await E(.75),await e("r_hafiz"),await E(.25),Uo(2),await E(1),yn("s_lee"),await E(.65),On("present",.05),Jt(1.6,()=>{Ln.ticks[3]||rt("Tick the box",5)}),await E(.5),await Uf(3,14),pt(),await E(.35),yn("s_lim"),await E(.6),await e("r_lim"),await Uf(4,9)),await Ie("Report him and we\u2019d lose Sunday. Cover for him and I could still call the medic once Sergeant left.",5.8),await yn("s_ravi"),dt("fan",.3,.6),wi(),l.deciding=!0,l.expect=5,Zi(),rt("Tap Ravi\u2019s name to report him missing, or tick his box to cover for him",9999);let t=()=>!!l.verdict;if(!await Ne(t,4)){for(let i=0;i<3&&!t();i++)D("boot"+i,{at:[.35,.1,4-i*.7],g:.8}),await Ne(t,.62);t()||await yn("s_ravi2",[.4,1.65,2.2])}if(await Ne(t),l.deciding=!1,l.expect=-1,pt(),Zi(),dt("fan",1),l.verdict==="missing")return await On("y_missing",.4),await Ie("I told him about the drain. The broken plank just before the range hut.",4),Ln.seven=1,Ln.ticks[6]=Ln.ticks[7]=1,Zi(),await yn("s_seven"),await yn("x_go"),await At(1,1),_.T.tube=0,Lm("honest");Fs(),Uo(5),await Ne(()=>Ln.ticks[5]),await E(.55),await On("present",.5),bc(.25),await E(.8),n&&(yn("s_tan"),await E(.55),await e("r_tan"),await Uf(6,9),await E(.25),yn("s_wee"),await E(.55),await e("r_wee"),await Uf(7,9)),await E(.4),wi(),await yn("s_out"),D("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let i=n?0:2;i<4;i++)D("boot"+i%3,{at:[.2,.1,1.5-i*.8],g:.7-i*.12}),await E(.55);D("door_open",{at:[0,1,0],g:.5,rate:1.15}),await E(.5),await At(1,n?1.6:.9),D("latch",{at:[0,1,0],g:.6}),Xt(.25,.8),await E(.6),await Lm(),await Ui("2258","Bunk 44 \xB7 I thought Ravi had made it back. I could hear him breathing.",4.8),Dm()}async function Lm(n){if(n!=="evidence"&&(_.minutes=1365),pi("desk"),Xt(.85,1),await At(0,1.5),n?await Ie(n==="honest"?"Sergeant ran for the drain. He left me one job. Get a stretcher.":"Seven present. One missing. I had to get the guardroom to send help.",4.6):(await _n("promised",.4),await Ie("The guardroom had a jeep. One call and they could bring him back.",4)),l.watch="lift",Jt(3,()=>{l.watch==="lift"&&rt("Lift the receiver",7)}),await Ne(()=>_.held,13),pt(),_.held||Ma(),l.watch="dial",l.dialled=null,ut("dial",.9),await E(1.1),Jt(3.2,()=>{l.watch==="dial"&&l.dialled==null&&rt("Nine for the guardroom",7)}),await Ne(()=>l.dialled===9||l.dialled===4,17),pt(),l.watch="",l.dialled===4?(zt("ring"),ue("(Medical centre. Two rings.)","",2.4,2),await E(2.6),D("clack",{via:"phone",g:.7}),await Ie("After lights out, the guardroom took the medical calls.",3.2)):l.dialled!==9&&(zt(null),await Ie("I tried the guardroom. Nine.",2.5),D("ratchet",{via:"phone",g:.55})),zt("ring"),ue("(It rings.)","",2,2),await E(2.6),zt("open"),await E(.4),await un("g_1",.9),n){await On("y_missing",.4),await Ie("I gave him the location. Then he asked me to count the men again.",4),D("blanket",{at:Ht,g:.9});let t=await Sn("present","My voice, from Ravi\u2019s bed",{at:Ht,g:1.7,ref:2},.2);return await E(t.len+.5),await un("g_again",.4),await Ie("\u201CIgnore that. It\u2019s seven. Send the stretcher.\u201D",3.6),n==="honest"?(D("clack",{via:"phone",g:.6}),await Ie("The guardroom sent a jeep for the medic.",3)):await un("g_go",.4),kn(),await Ie(n==="honest"?"The medic needed someone who knew the way. I went down to meet the jeep.":"I kept my thumb over his empty box until I heard the jeep.",4),await At(1,1),Tf(n)}D("latch",{at:[0,1,0],g:.9});for(let t=0;t<4;t++)D("boot"+t%3,{at:[.5*t,.1,.75*t],g:.65}),await E(.55);D("bed2",{at:Ht,g:1.2}),await Ie("Wet boots across the floor. I knew that squeak. Ravi\u2019s bed.",3.8),Xt(.12,.8);let e=Hl();if(e&&l.eve){await E(1.2),ue("(My three knocks. From Ravi\u2019s bed.)","",2.2,2);for(let t of[...e,1.25])D("knock1",{at:Ht,g:1.5,rate:1.15,ref:2}),Pe(14),await E(t)}else await E(3);await Sn("h_thank","Ravi\u2019s bed",{at:Ht,g:1.5,wet:.5,ref:1.6},.2),y.grab||It(...Ht,1.5),Pe([14,60,14]),await E(1.7),await Ie("He\u2019d made it. I could keep us both out of trouble.",3.6),ut("desk",1),await E(1.1),l.watch="drop",rt("Put the receiver down",12),await Ne(()=>!_.held,12),pt(),l.watch="",_.held&&kn(),D("ping",{at:[1.16,1.07,.29],g:.5}),_.T.lamp=0,_.flicker=.25,Pt(.6,.15),await E(1.5),await At(1,.5),Pt(0,1.5),_.T.lamp=1.5,Xt(.25,.6),l.eve&&(We.met=!0,fr()),await E(.7)}async function Dm(n){l.phase="night",We.resume={real:l.real},fr(),_.minutes=1378,_.tubeF=1,De.sat.value=.9,De.hut.value=l.real==="range"?1:0,De.hutman.value=l.real==="range"?.6:0,_.T.lamp=1.5,ua([No([1,1,1,1,1,1,1,1]),x1(),y1(),_1()]),Af();for(let t of Ge.sheets)t.bend();if(wi(),pi("desk"),y.oy=-.06,l.match="desk",dr("desk"),Xt(1,1.6),Os.forEach((t,i)=>{i!==1&&i!==4&&lc(t.at,i%3,()=>l.breath)}),lc(Ht,1,()=>l.breath&&l.bedBreath),l.breath=l.bedBreath=!0,n?.atDoor){Object.assign(l,{doorReplay:!0,sawTin:n.sawTin,askedForHelp:n.askedForHelp,rang:!0,answered:!0,match:"pocket",bare:!0,bedBreath:!1,lastTouch:Q.now,t0:Q.now}),n.readOld&&l.read.add("faizal"),_.minutes=n.minutes??_.minutes,Vo("bare"),dr(""),pi("door"),Ex(),Cm(),await At(0,1);return}let e=!We.nights;await E(e?.4:.3),await At(0,e?2:1.2),HT()}var Mx=async n=>{l.talking=!0,await n(),l.talking=l.out=!1;let e=l.wish;l.wish=null,e!=null&&_.held&&Te.digit(e)};Te.lift=()=>{if(l.dialDone=!1,pt(),l.ringing){l.ringing=!1;let n=l.call;l.call=null,n&&Mx(n)}else l.reveal||zt("tone")};Te.hang=()=>{if(l.recall){let n=l.recall;l.recall=null,n()}};async function Fm(n=!1){l.rang=!0,zt("open"),await E(.6);let e=(n||await Ua("y_hello",.4))&&await un("p_lee",.35)&&await Ua("y_where",.3)&&await un("p_hut",.5);e&&l.bare&&!tn()&&!l.siege&&!yc(...Ht,1.5)&&!l.returnedShape&&(Um.bed.do(),await E(1.65)),e&&await un("p_said",.8)&&await Ua("y_count",.8)&&await un("p_who",1)&&await un("p_crawl",.3),_.held&&(await ls(.9,.5),Fa(),await Ne(()=>!_.held,3.5),_.held&&kn()),OT(),!e&&!l.siege?(D("ring",{at:ui,g:.85}),await E(1.8),D("pick",{at:ui,g:.8}),await Ie("They rang back. Hafiz took it. \u201CLee, it\u2019s Ravi. He\u2019s still at the range.\u201D",4.6),l.message=!0):!l.siege&&l.shape&&!tn()?(!y.grab&&y.at==="desk"&&It(...Ht,1.3),D("bed2",{at:Ht,g:1.15}),Pe(18),await Ie("I\u2019d pulled that blanket off. Someone had tucked it back in.",3.8)):l.siege||await Ie(l.found.has("bed")?"I\u2019d pulled that blanket back myself. Nobody there. So who had thanked me?":"If Ravi was calling from the range, who had climbed into his bed?",4.6),l.answered=!0}async function OT(){if(!(_.torch||_.torchSelf)){_.torchSelf=!0,D("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Ki()<.5?.15:1,await E(.05+Ki()*.12);for(_.torchF=.85;!_.torch&&(await E(4+Ki()*5),!_.torch);)_.torchF=.1,await E(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var BT={boots:async()=>{await E(.6),!l.remembered&&(l.remembered=!0,l.eve||(await _n("smoke"),await _n("couldnt",.5),await _n("promised",.4),await Ie("The guardroom had a jeep. One call and they could bring him back.",4)),await _n("nobody",.5))},p_birthday:()=>{if(!l.siege)return Ie("He\u2019d borrowed my blue pen for that last line.",3.6)}};Te.find=async n=>{let e=!l.found.has(n);if(l.found.add(n),l.foundAt=Q.now,l.changed?.has(n)){l.changed.delete(n),await E(.7),l.lifted===n&&(Pt(.3,.4),await Ie(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Pt(0,2));return}e&&BT[n]?.()};Te.pull=n=>{if(n==="rub"){zT();return}pt(),l.bare=!0,l.shape=!1,l.bareAt=Q.now,Vo("bare"),D("blanket",{at:[1.7,.7,2.5],g:.9}),l.found.add("bed"),l.bedBreath=!1,Bs(),n==="cover"&&!l.siege&&!l.talking&&!l.ringing&&(l.bedCheckedAt=Q.now,Jt(1.3,()=>{!l.siege&&!l.talking&&!l.ringing&&hn()&&ue("Just his kitbag. I\u2019d heard someone thank me from under there.","",3.8,0)})),n==="cover"&&(l.breath=!1,Xt(.35,.1,3),ue("(The breathing stops.)","",3,2),Pt(.35,.4),Jt(5,()=>{l.breath=!l.still,Pt(.1)})),n==="shape"&&(l.checkedTwice=!0,!l.talking&&!l.siege&&(D("h_thank",{at:[1.95,1.6,2.55],g:1.5,ref:2}),ue("Thank you, Lee.","Above me, in my bunk",2.8,0),Jt(.45,()=>{y.at==="bed"&&!y.grab&&!l.siege&&It(2,1.65,2.55,1.6)})),Xt(.2,.08,3),y.shake=.5,Pe([20,30,60]),Pt(.8,.1),Jt(2.5,()=>Pt(.1)))};var Om=()=>l.found.has("bed")&&l.found.has("count44"),Nm=()=>!l.siege&&!l.reveal&&(l.answered||l.message)&&(l.read.has("faizal")||Om());async function ax(){return Pp(),Bp(),xm(),pt(),wi(),document.querySelector("#glint").hidden=!0,Object.assign(l,{phase:"roll",siege:!1,ringing:!1,talking:!1,busy:!1,watch:"",expect:-1,call:null,recall:null,breath:!1}),Ln.seven=1,Zi(),await Ie("The tick came off. The breathing stopped.",3.2),await At(1,.8),Lm("evidence")}function zT(){if(l.early=Nm(),l.early&&(l.byCount=!l.read.has("faizal")),l.early){l.rubMax=1;return}if(l.reveal&&l.choiceReady){ix();return}l.rubMax=.3,!l.smeared&&(l.smeared=!0,Jt(1.4,()=>{!l.corrected&&!l.reveal&&!l.talking&&ue(l.answered||l.message?"The mark kept coming back. I needed to check the old entries.":"The tick smeared. I needed proof. Was Ravi still out at the range?","",4.4,0)}))}var VT=["m_bed","m_back"];async function Tx(n){let e=VT.find(t=>!l["said_"+t]);return!e||l.siege?!1:(l["said_"+e]=!0,D("blanket",{at:n.at,g:.3}),await E(.4),await Sn(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Te.murmur=async n=>{(n.t||0)>Q.now||(n.t=Q.now+7,!(hn()&&await Tx(n))&&(D("blanket",{at:n.at,g:.3}),await E(.5),D("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),ue("Present, Sergeant\u2026","Asleep",2.2)))};Te.switch=async()=>{_.T.tube=.35,_.tubeF=1,D("buzz",{at:[0,3,3.7],g:.5}),await E(.12),_.tubeF=.1,await E(.2),_.tubeF=1.2,await E(.1),_.tubeF=0,_.T.tube=0,D("ping",{at:[0,3,3.7],g:.3})};async function Ax(){let n=Ge.sheets[2];if(!n||l.relief||!l.answered&&!l.message||l.siege)return;l.relief=!0;let e=n.canvas.getContext("2d");for(let[t,i]of["2258   Handed over by     Lee W. M.","2258   Taken over by       Lee W. M."].entries()){y.at==="book"&&Ge.top===2&&D("write",{at:[1.4,.78,.45],g:1.1});let r=document.createElement("canvas");r.width=768,r.height=70,Qe(r.getContext("2d"),i,55,52,37,"lee","#1b2450");for(let s=0;s<24;s++)e.drawImage(r,32*s,0,32,70,32*s,564+76*t,32,70),n.tex.needsUpdate=!0,await E(.04);await E(.35)}y.at==="book"&&Ge.top===2&&!l.siege&&!l.talking&&!l.ringing&&(Pe([14,90,14]),await Ie("I\u2019d handed duty over to myself.",3.3))}Te.page=n=>{n===2&&Ax();let e=["","roll","tonight","faizal","yeo"][n];e&&(l.read.add(e),e!=="roll"&&(l.found.add(e),l.foundAt=Q.now))};Te.any=()=>{l.lastTouch=Q.now};Te.other=n=>{if(l.found.add("d"+n),l.hunt&&!l.opened){_m(l.hunt,y.p.x,!0);return}qv(n)};Te.dust=n=>{ue({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),l.found.add("count"+n)};Te.lever=()=>ue("(Rusted open.)","",2,2);Te.tug=()=>rt("Pull it off",4);Te.dab=()=>{l.confessing||rt("Rub it out",4)};Te.look=n=>{l.phase==="night"&&!l.hunt&&pt(),ot[n].out&&l.found.add(n==="d44"?"hall":n),n==="gap"&&l.siege&&(l.looks++,de.on&&l.real==="range"&&(de.away=l.looks===2,de.back=l.looks===1?0:l.looks===2?.25:-.42),de.on&&l.looks===3&&D("heart",{via:"head",g:.5}))};Te.take=async()=>{l.match="pocket",dr(""),D("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),l.found.add("match"),l.siege?y.at!=="gap"&&(await E(.6),rt("Push it under the door",7)):(await E(.3),hn()&&Ie("The match. I\u2019d kept it.",2.8))};var kf=fe(),yc=(n,e,t,i=1.2)=>(kf.set(n,e,t).project(me),kf.z<1&&_c(kf.x)<i&&_c(kf.y)<i),Um={bed:{when:()=>!l.returnedShape&&l.bare&&!l.shape&&y.at!=="bed"&&Q.now-l.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>yc(...n)),do(){l.returnedShape=!0,Vo("shape"),l.shape=!0,l.bare=!1,l.bedBreath=!0,D("bed2",{at:Ht,g:1}),ue("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>l.found.has("p_birthday")&&xx("p_birthday"),do(){_x("p_birthday")}},photo:{when:()=>l.found.has("p_photo")&&xx("p_photo"),do(){_x("p_photo")}},floor:{when:()=>Q.now-l.t0>26&&!tn()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!yc(...n)),do(){Hv(),l.wet=!0;for(let n=0;n<3;n++)D("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});ue("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>Q.now-l.t0>38&&hn()&&!l.ringing&&!_.held&&!l.lifted&&!tn()&&y.t>=1,do(){let n=Ki()<.5?"goh":"lim";Tx(Os.find(e=>e.n===n))}}},xx=n=>l.lifted!==n&&!["lockRavi","lockLee","low"].includes(y.at)&&Q.now-(l.foundAt||0)>5&&!yc(-.9,1.2,.5,1.1);function _x(n){Va(n,1),(l.changed||=new Set).add(n),_c(_.lockRaviTo)<1&&(_.lockRaviTo=2.6),D("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),ue("(Ravi\u2019s locker door swings.)","",2.6,2)}async function GT(){let n=["card","photo","floor","mate"].sort(()=>Ki()-.5);We.nights||(n=["card","photo","floor","mate"]),n=["bed",...n];let e=0;for(;!l.siege&&!l.reveal&&l.phase==="night";){if(await E(.35),!l.hunt&&!l.talking&&!l.ringing&&!l.busy&&!l.siege&&l.wet&&!l.wetSeen&&!tn()&&yc(.3,0,1.4,.8)&&hn()&&(l.wetSeen=!0,Pt(.3,.4),Ie("Wet boots. Coming in. None going out.",3.4).then(()=>Pt(0,2)),l.found.add("wet")),l.hunt||tn()||y.at==="open"||Q.now-e<11||l.talking||l.ringing||l.recheck||l.siege||l.busy||l.opened)continue;let t=n.find(i=>Um[i].when());t&&(e=Q.now,n.splice(n.indexOf(t),1),Um[t].do())}}Te.returned=()=>{l.opened||l.ended||l.reveal||l.atDoor||(l.returnedAt=Q.now,Te.shut(),!l.siege&&!l.talking&&hn()&&ue(l.stayedQuiet?"It lost me when I stopped moving. I needed to call the range.":l.found.has("count44")?"Eight on the door. Only seven of us inside.":"I\u2019d left Ravi at the range. I could still call for help.","",3.5,0))};function km(){if(!(l.busy||l.opened||l.ended||l.rubbing||l.bolting||l.pressing||l.tapping)){if(l.lifted)return l.ringing?["Tap to put it down. The phone is ringing."]:null;if(!(l.hunt&&l.hunt.state!=="lure")){if(y.at==="open"&&_.doorTo>.5)return["Tap through the doorway to step out, or tap the door to close it",[0,1,-.6]];if(tn())return Q.now<l.backBy&&y.at==="d43"?["Tap to go back to Bunk 44"]:l.hunt?.state==="lure"?["Tap the figure to follow, or turn back to 44."]:y.at==="d44"||y.at==="hall"?["Tap the open doorway to go back inside",[0,1,-.12]]:[l.ringing?"Phone in Bunk 44. Tap the floor towards it.":"Tap the corridor floor towards Bunk 44",[y.p.x+4,.15,-1.2]];if(l.corrected&&l.allowBolt&&!l.letIn)return y.at==="door"?["Slide the bolt right for Sergeant",[-.38,1.15,.05]]:y.at==="book"?["Tap beside the book to step back"]:["Tap the door to meet Sergeant",[0,1,0]];if(!(l.corrected||l.talking||l.rang&&!l.answered&&!l.siege)){if(y.at==="dial"&&!l.ringing&&!l.recall&&!l.talking&&!l.reveal&&!l.out&&!l.dialDone)return[l.siege||l.answered?"Tap 9 to report Ravi missing":"Tap 5 to ring the firing range"];if(_.held)return[l.recall?"Put the receiver down to take the call":"Tap the phone to hang up",ui];if(!(y.at==="open"&&!_.doorTo)){if(l.returnedAt&&(!l.ringing||Q.now-l.returnedAt<10)&&y.at==="door"&&_.bolt>.5&&!_.doorTo&&!l.atDoor&&!l.reveal)return["Slide the bolt left to lock the door",[-.31,1.15,.04]];if(l.ringing)return ot[y.at].up&&y.at!=="dial"?["Tap away from the close-up to reach the ringing phone"]:["Tap the ringing phone on the desk",ui];if(ot[y.at].up&&y.at!=="book"&&y.at!=="gap"&&(l.choiceReady||l.tested))return["Tap beside the object to step back"];if(l.reveal&&l.choiceReady&&l.allowBolt&&!l.confessing){if(y.at==="gap")return["Swipe sideways to stand up"];if(y.at==="choice")return["Tap the door to brace it or the book to correct the count"];if(y.at==="door")return["Hold the wood to keep them out. Release to go back to the book."];if(y.at!=="book")return["Tap the strength book on the desk",[1.4,.78,.48]];let n=pr(5);return Ge.top>1?["Swipe down to the roll call"]:["Hold your finger on Ravi\u2019s tick to erase it",ns(n.x/768,n.y/1040).toArray()]}if(l.checkDoor&&!l.doorKnows&&!l.reveal)return ot[y.at].up&&y.at!=="press"?["Tap away from the close-up to step back"]:y.at==="door"?["Tap the wood three times"]:[l.askedForHelp?"Dial 9 for help or tap the door to test the signal":"Tap the door to get closer",[0,1,0]];if(l.tested&&!l.result&&!l.reveal){if(y.at==="gap"&&l.match==="desk")return["Swipe sideways to stand up"];if(y.at==="book")return["Tap beside the book to step back to the desk"];if(l.match==="desk")return[l.askedForHelp?"Tap the phone for help or take the match to test him":"Take the match beside the book",[1.585,.78,.55]];if(l.match==="pocket")return y.at==="gap"?["Slide the match under the door"]:y.at!=="door"?["Tap the door to get closer",[0,1,0]]:["Tap the gap at the foot of the door",[0,.12,.1]]}if(l.result&&!l.reveal&&y.at==="gap")return["Swipe sideways to stand up"];if(l.result&&!l.reveal)return l.result==="two"?["Slide the bolt right to let him in, or dial 9 for help",[-.38,1.15,.05]]:["Keep the bolt shut. Tap the phone and dial 9.",ui];if(!(l.siege||l.reveal)){if(Nm()&&Om()&&!l.read.has("faizal")&&y.at!=="book")return["Eight on the door. Seven inside. Tap the book to fix the count.",[1.4,.78,.48]];if(Nm()&&y.at==="book"){let n=pr(5);return Ge.top===1?["Hold Ravi\u2019s tick to correct the count now",ns(n.x/768,n.y/1040).toArray()]:["Swipe down to correct the roll, or tap beside the book to listen"]}return l.smeared&&!l.answered&&!l.message?y.at==="book"?["Tap beside the book to reach the phone"]:["Tap the desk phone to call the range",ui]:l.recheck&&l.shape&&!l.checkedTwice&&y.at!=="book"?y.at==="bed"?["Drag the blanket off again",Ht]:["Check what moved in Ravi\u2019s bunk",Ht]:l.answered||l.message?y.at!=="book"?l.read.has("faizal")?y.at==="door"?["Hold the wood to listen down the corridor"]:["Tap the door to listen for Ravi",[0,1,0]]:["Check the old entries in the strength book",[1.4,.78,.48]]:Ge.top===2&&l.relief&&!l.read.has("faizal")?["Swipe up to the previous duty recruit\u2019s entry"]:Ge.top<3?["Swipe up through the book to March 1987"]:Ge.top>3?["Swipe down to March 1987"]:["Tap beside the book to look up"]:ot[y.at].up?["Swipe sideways to step back"]:y.at==="bed"&&!l.found.has("bed")?["Pull the blanket off the lower bunk",Ht]:l.missed||l.found.has("bed")||Q.now-l.t0>28?["Tap the desk phone. Dial 5 for the range.",ui]:["Tap Ravi\u2019s lower bunk to check who\u2019s breathing",Ht]}}}}}}async function Ex(){let n,e=0,t,i,r=document.querySelector("#glint");for(;l.phase==="night"&&!l.ended&&!l.opened;){await E(.35);let s=km();if(r.hidden=!0,i&&(s?.[0]!==i||y.grab||y.t<1?i=null:!y.glance&&hn()&&(rt(i,7),i=null,e=Q.now)),t&&s?.[0]===n&&!y.grab&&y.t===1&&Q.now-e>1.1&&Q.now-e<6.7&&document.querySelector("#hint.on")?.textContent===n){let{x:h,y:f,front:d}=zl(t);y.t===1&&!y.glance&&d&&h>10&&f>10&&h<innerWidth-10&&f<innerHeight-10&&(r.hidden=!1,r.style.left=h+"px",r.style.top=f+"px")}if(n&&n!==s?.[0]&&(document.querySelector("#hint").textContent===n&&pt(),n=null),!s||y.t<1||y.grab||!hn()||Q.now-l.lastTouch<1.2||n&&Q.now-e<12||!l.ringing&&!l.returnedAt&&!l.reveal&&Q.now-l.lastTouch<3.2)continue;let[a,o]=s;t=o&&!tn()?fe(...o):null;let c=n!==a;n=a,e=Q.now,c&&o&&y.at!=="open"&&!ot[y.at].up&&!l.lifted&&!_.held&&!l.pressing?(It(...o,1.18),i=a):rt(a,7)}r.hidden=!0}async function HT(){l.t0=l.lastTouch=Q.now,l.allowBolt=!0;let n=!We.nights,e=()=>Q.now-l.t0,t=()=>_.held||l.busy||l.talking;if(Ex(),WT(),GT(),l.real==="range"&&Jt(20+Ki()*10,qT),Jt(n?1.4:.8,()=>{ue("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),y.at==="desk"&&!y.grab&&It(...Ht,.8)}),n&&Jt(6.5,()=>{y.at==="desk"&&Q.now-l.lastTouch>4&&rt("Drag to look around. Touch what you want to reach.",9)}),await Ne(()=>l.rang||l.smeared||l.bedCheckedAt&&Q.now-l.bedCheckedAt>6||l.returnedAt&&Q.now-l.returnedAt>4||e()>17&&l.found.size>=2||e()>32),await Ne(()=>l.rang||!l.lifted&&hn()&&!tn(),14),l.opened||l.ended||l.reveal)return;if(!l.rang){let s=48,a=Q.now;for(l.call=Fm;!l.rang&&!l.opened&&!l.reveal&&s>0;)l.ringing=!_.held,await E(.25),!tn()&&!_.held&&!l.talking&&!l.lifted&&y.t>=1&&(s-=Q.now-a),a=Q.now;if(l.opened||l.ended||l.reveal)return;l.rang||(l.ringing=!1,l.call=null,l.missed=!0,await Ie("Hafiz picked it up. He went very quiet.",3.8),await Ie("\u201CLee. It\u2019s Ravi. He dragged himself to the hut. Why did you tell Sergeant he was here?\u201D",5.6),l.message=!0)}if(l.missed||await Ne(()=>l.answered||l.opened,90),l.opened||l.reveal||l.ended)return;l.shape&&!l.checkedTwice&&!l.smeared&&!tn()&&!l.read.has("faizal")&&(l.recheck=!0,await Ne(()=>l.checkedTwice||l.smeared||tn()||l.read.has("faizal")||l.pressing,14),l.recheck=!1,l.checkedTwice&&await E(3.4)),!l.read.has("faizal")&&!Om()&&!tn()&&!l.lifted&&!l.talking&&(y.at!=="book"?(Cf(2),D("write",{at:[1.4,.78,.45],g:1.35,delay:1.4})):Ge.top===2&&Ax(),await E(1.5),!l.talking&&y.at!=="book"&&await Ie("My pen was on the desk. I could still hear it writing.",3.5));let i=async s=>{let a=Q.now,o=()=>l.siege||l.opened||l.ear>a&&Q.now-l.ear>1.6&&l.pressing;await Ne(o,n?s:s*.7),await Ne(()=>o()||Q.now-(l.foundAt||0)>8&&!l.lifted,14)},r=()=>l.siege||l.opened||l.ended;await i(9),r()||(await yx(42,["first"]),!r()&&!t()&&await Ie("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await yx(43,["second"]),await E(1.5),!r()&&!t()&&(await Ie("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await Ie("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),y.at==="book"&&await Ne(()=>y.at!=="book"||Q.now-l.lastTouch>20,45),await Ne(()=>!l.peek&&!l.talking,30),await Ne(()=>!l.rubbing,6),Cm()}async function WT(){let n=Q.now,e=0,t=new Set,i=(r,s,a)=>{Q.now-l.lastTouch>3&&!l.lifted&&y.at==="desk"&&It(r,s,a,.7)};for(;!l.siege&&!l.reveal&&l.phase==="night";)if(await E(1.5),l.found.size!==e&&(e=l.found.size,n=l.foundAt=Q.now),!(l.hunt||tn()||y.at==="open"||Q.now-n<14||!hn()||_.held||l.ringing||l.rang||l.siege||l.lifted||y.at==="book")){if(n=Q.now,!l.found.has("bed")&&!t.has("bed"))t.add("bed"),D("bed2",{at:Ht,g:.9}),ue("(Ravi\u2019s bed creaks.)","",2.6,2),i(...Ht);else if(!l.found.has("lockRavi")&&!t.has("r"))t.add("r"),D("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),ue("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!l.found.has("faizal")&&!t.has("p"))t.add("p"),y.at!=="book"&&Cf();else if(!l.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),ue("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)D("drip",{at:[-1.5,.3,.4],g:1.1}),await E(.9)}else if(!l.found.has("hall")&&!t.has("o")){t.add("o"),ue("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)D("drip",{at:[-.4,.1,-1],via:"out",g:2}),await E(.8)}}}async function yx(n,e){let t=Oa[n],i=n===42?"farF":"midF",r=()=>y.at==="d42"||n===43&&y.at==="d43",s=l.real==="range";if(r()){D("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,ue(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)D(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await Ne(()=>!r(),s?.62:.95);if(r()&&s){de.on=!0,de.x=de.tx=y.p.x-1,Nf();return}if(r()){l.siege=!0,_[i]=.85,Ia("ravi",y.p.x-1),de.tx=de.x,xc();return}}await za(i),D("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),ue("(Far down the corridor, a door handle.)","",2.6,2),await E(1.4),D("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(.5),D("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(1.1),Ba(s?"it":"ravi",n-41);for(let a of e)await _n(a);_[i]=.3,await E(.12),_[i]=.02,await E(.2),_[i]=.5}async function qT(){l.phase!=="night"||de.on||l.siege||l.hunted||tn()||(Ut.it.on=!0,Object.assign(Ut.it,{x:-.95,z:8.6,y:-.12,yaw:LT,lit:0}),bc(1),await E(.42),de.on||(Ut.it.on=!1),Ut.it.y=0,delete Ut.it.lit)}function Cf(n=3){if(y.at!=="book"){for(_.flicker=.7,D("page",{at:[1.4,.8,.45],g:.9}),ue("(A page turns on the desk.)","",2.6,2);Ge.top<n&&is(1););for(;Ge.top>n&&is(-1););y.at==="desk"&&It(1.4,.78,.45)}}Te.tapped=n=>{l.taps?.push(n)};Te.digit=async n=>{if(_.held){if(l.dialDone=!0,l.watch==="dial"){l.dialled=n,n!==9&&n!==4&&(zt("busy"),ue("(Engaged.)","",2,2),rt("Tap 9 for the guardroom or 4 for Medical",9));return}if(!l.reveal){if(l.talking){l.wish=n;return}zt(null),l.out=!0,Mx(async()=>{if(await E(.35),!!_.held){if(n===9)return YT();if(n===5)return XT();if(n===2||n===4){zt("ring"),ue("(It rings. Nobody picks up.)","",3,2);return}zt("busy"),ue("(Engaged.)","",2,2)}})}}};var Rx=()=>!_.held||l.wish!=null;async function XT(){zt("ring"),ue("(It rings.)","",2.4,2);let n=!l.rang||l.real==="range"||l.siege;if(!await Ne(Rx,n?4.6:11)){if(!n){D("crackle",{via:"phone",g:.5}),zt("tone"),ue("(Nobody picks up.)","",3,2);return}if(!l.rang&&!l.siege)return l.missed=!1,l.ringing=!1,l.call=null,Fm(!0);if(l.real!=="range")return Pm();zt("open"),await E(.8),l.found.add("hut"),await un("p_lee",.6)&&await un(l.siege?"p_notme":"p_nine",.6)&&(await ls(.7,.5),Fa())}}async function YT(){if(l.siege)return hs("dial");zt("ring"),ue("(It rings.)","",2.4,2),!await Ne(Rx,3.4)&&(zt("open"),await E(.4),await un("g_1",.5)&&(l.told&&!await un("g_again",.4)||(await On("y_missing",.5),_.held&&(l.told=!0,await un("g_book",.4),Fa()))))}function nx(){if(!se.leeCover){let n=se.ravishape.clone();n.geometry=se.ravishape.geometry.clone();let e=n.geometry.attributes.position,t=new Float32Array(e.count),i=new Float32Array(e.count);for(let r=0;r<e.count;r++){let s=e.getX(r),a=e.getY(r),o=e.getZ(r);t[r]=a+.075*Math.exp(-((s+.36)**2/.12))*Math.max(0,Math.min(1,a/.05)),i[r]=.044*Math.min(1,Math.max(0,a/.21))*Math.exp(-((s-.23)**2/.105+o*o/.078))}n.userData={base:t,rise:i},n.scale.set(1,1,1),n.position.set(2.01,1.46,2.55),se.leeCover=n,ft.add(n)}se.leeCover.visible=!0,l.occupiedAt=Q.now}function ZT(){let n=se.leeCover;if(!n?.visible||l.ended)return;let{base:e,rise:t}=n.userData,i=n.geometry.attributes.position,r=Q.now-l.occupiedAt,s=l.stolenAt==null?.5-.5*Math.cos(1.75*r):.5-.5*Math.cos(1.75*(l.stolenAt-l.occupiedAt)),a=l.stolenAt==null?s:s*Math.exp(-5*(Q.now-l.stolenAt));for(let o=0;o<i.count;o++)i.setY(o,e[o]+t[o]*a);i.needsUpdate=!0}function JT(n){!l.hunt&&!l.hunted&&!l.rang&&!l.missed&&!l.siege&&!l.opened&&l.phase==="night"&&y.at==="hall"&&y.t===1&&(l.hunted=!0,l.hunt=Vv(),Ia("it",l.hunt.x),pt(),D("h_lee",{at:[l.hunt.x,1.5,-1.14],ref:8,g:1.8}),ue("Lee. Hey, Lee.","Beyond Bunk 43",2.8,0),rt("Tap the figure to follow, or turn back to 44.",6),l.hunt.lastX=y.p.x);let e=l.hunt;if(!e)return;if(!tn()||l.opened||l.siege||l.rang||l.phase!=="night"){l.hunt=null,!l.siege&&!l.opened&&(Ji(),Pt(0,.8),pt());return}Gv(e,n,y.p.x,Math.abs(y.p.x-e.lastX)>.001),e.lastX=y.p.x,de.tx=e.x,de.speed=e.speed,de.face=e.state==="lure"||e.state==="retreat"?-1.57:1.57,e.state==="turn"&&y.t===1&&!e.looked&&!y.grab&&(e.looked=!0,It(e.x,1.42,-1.12,2.35));let t=e.event;t&&(e.event=null,t==="turn"?(e.looked=!1,_.dip=.17,Pe(25),Pt(.6,.25),D("boot2",{at:[e.x,.1,-1.15],ref:5,g:1.4}),ue(e.calls?"(The footsteps break into a run.)":"It turned when my boots scraped the floor.","",2,0),rt(e.calls?"It heard the knock. Tap to run back to 44.":"Stay still. Let it turn away.",6)):t==="rush"?(y.shake=.17,e.calls?rt("It heard the knock. Tap to run back to 44.",6):rt("Stay still. You can look around.",5)):t==="listen"?(D("sleep1",{at:[e.x,1.5,-1.1],ref:3,g:1.3}),ue("(Breathing. Close enough to touch.)","",2.5,2)):t==="safe"?(l.stayedQuiet=!0,l.backBy=Q.now+9,Pt(.05,1.5),rt("It\u2019s turning away. Tap to get back to 44.",7)):t==="gone"?(l.hunt=null,Ji(),Pt(.05,1)):t==="caught"&&(l.hunt=null,Nf()))}var Cx=n=>{JT(n),gx(n),$T(),ZT()};function $T(){let n=se.ravishape.visible?se.ravishape:se.ravicover;l.phase!=="night"||!n.visible||_c(n.scale.x-1)>.001||(n.scale.y=1+(l.bedBreath&&!l.still?.055*(.5+.5*PT(Q.now*1.55)):0))}var Ix=n=>document.querySelector(n);function Sc(n){N1(n),Cx(n),bv(n),im(n),_.expo=We.bright,a1(n),Rp(n),Dv(n),Zv(Q.now),rv(n),rx(n),f1(n),Ju(n),q1(n)}var Ff=0;function Px(n){if(requestAnimationFrame(Px),window.HOLD){Ff=n;return}let e=(n-Ff)/1e3;ht.half&&e<.0265||(Ff=n,!ba.on&&(Sc(Math.min(.05,e)),Hn.render(ft,me),e1(e)))}function KT(){$r.addEventListener("pointerdown",n=>{n.preventDefault();try{$r.setPointerCapture(n.pointerId)}catch{}Xu(),em(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),$r.addEventListener("pointermove",n=>tm(n.pointerId,n.clientX,n.clientY)),$r.addEventListener("pointerup",n=>nm(n.pointerId)),$r.addEventListener("pointercancel",n=>cf(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Un.ctx&&Xu(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||t1());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])$r.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function jT(){let n=Ix("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Hn.getContext())throw Error("webgl");V1(),await Promise.all([jg(i=>t(i*.95)),u1(),g1(),m1()]),Ep(),iv(),addEventListener("resize",()=>{yo(),ba.on&&Hn.render(ft,me)}),yo(),Sx(async()=>{await Xu(),Zu(We.sound)}),wc(),Sc(1/60),Hn.compile(ft,me);for(let i in se)se[i].userData.v=se[i].visible,se[i].visible=!0;Hn.render(ft,me);for(let i in se)se[i].visible=se[i].userData.v;Sc(1/60),Hn.render(ft,me),t(1),KT(),$r.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),Ix("#load").classList.add("gone"),requestAnimationFrame(i=>{Ff=i,Px(i)}),La(),Xv()}catch(i){console.error(i),bu("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:L,E:W,wake:cs,awake:Yv,fist:Xe,match:{lay:dr,slide:ks,carry:av},hut:{show:Da,pose:mr,chest:Na,evening:Sf,recruit:Cv},endings:Am,reveal:hs,glare:Dn,reach:mn,drop:mi,G:l,W:_,U:De,V:de,rig:y,reset:pi,ST:ot,world:Ip,obj:se,hand:Tt,cam:me,perf:ht,clock:Q,touch:sm,saved:We,save:fr,play:D,A:Un,fig:Ut,lightning:bc,frame:Sc,title:wc,gl:Hn,scene:ft,async run(n,e=1/30){for(let t=0;t<n;t+=e)Sc(e),await 0,await 0,await 0,await 0},draw:()=>Hn.render(ft,me)});jT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
