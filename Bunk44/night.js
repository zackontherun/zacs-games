(()=>{var I1=Object.defineProperty;var kf=(n,e)=>{for(var t in e)I1(n,t,{get:e[t],enumerable:!0})};var v0=0,pd=1,x0=2;var ll=1,_0=2,co=3,bs=0,si=1,ai=2,Qs=0,ho=1,ea=2,md=3,gd=4,y0=5;var ta=100,b0=101,w0=102,S0=103,M0=104,T0=200,A0=201,E0=202,R0=203,vd=204,xd=205,C0=206,I0=207,P0=208,L0=209,D0=210,N0=211,U0=212,F0=213,k0=214,Kc=0,jc=1,Qc=2,Qa=3,eh=4,th=5,nh=6,ih=7,_d=0,O0=1,B0=2,wr=0,yd=1,bd=2,wd=3,Sd=4,Md=5,Td=6,Ad=7;var Ed=300,Yr=301,ws=302,cl=303,hl=304,eo=1e3,gr=1001,rh=1002,on=1003,Ah=1004;var Rd=1005;var Vn=1006,z0=1007;var Sr=1008;var Ei=1009,Cd=1010,Id=1011,uo=1012,Eh=1013,rr=1014,Gi=1015,sr=1016,Rh=1017,Ch=1018,na=1020,Pd=35902,Ld=35899,Dd=1021,Nd=1022,Ri=1023,xr=1026,Mr=1027,Ud=1028,Ih=1029,Ss=1030,Ph=1031;var Lh=1033,ul=33776,fl=33777,dl=33778,pl=33779,Dh=35840,Nh=35841,Uh=35842,Fh=35843,kh=36196,Oh=37492,Bh=37496,zh=37488,Vh=37489,ml=37490,Gh=37491,Hh=37808,Wh=37809,qh=37810,Xh=37811,Yh=37812,Zh=37813,Jh=37814,$h=37815,Kh=37816,jh=37817,Qh=37818,eu=37819,tu=37820,nu=37821,iu=36492,ru=36494,su=36495,au=36283,ou=36284,gl=36285,lu=36286;var qo=2300,sh=2301,Jc=2302,od=2303,ld=2400,cd=2401,hd=2402;var V0=3200;var Fd=0,G0=1,Hi="",Mi="srgb",Js="srgb-linear",Xo="linear",zt="srgb";var $c=7680;var H0=519,W0=512,q0=513,X0=514,kd=515,Y0=516,Z0=517,Od=518,Bd=519,J0=35044;var Ms="300 es",zi=2e3,Yo=2001;function P1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var L1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(L1.Float16Array=Float16Array);function D1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Zo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $0(){let n=Zo("canvas");return n.style.display="block",n}var qm={},to=null;function zd(...n){let e="THREE."+n.shift();to?to("log",e,...n):console.log(e,...n)}function K0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function tt(...n){n=K0(n);let e="THREE."+n.shift();if(to)to("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=K0(n);let e="THREE."+n.shift();if(to)to("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vr(...n){let e=n.join(" ");e in qm||(qm[e]=!0,tt(...n))}function j0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Q0={[Kc]:Kc,[Qc]:nh,[eh]:eh,[Qa]:th,[jc]:jc,[nh]:Qc,[ih]:ih,[th]:Qa},_r=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Of=Math.PI/180,ah=180/Math.PI;function vl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function Rt(n,e,t){return Math.max(e,Math.min(t,n))}function N1(n,e){return(n%e+e)%e}function Bf(n,e,t){return(1-t)*n+t*e}function cu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Vd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function U1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function F1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Vd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Xd=class Xd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xd.prototype.isVector2=!0;var Mt=Xd,jt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],h=i[r+1],f=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],S=s[a+3];if(d!==S||c!==u||h!==p||f!==g){let v=c*u+h*p+f*g+d*S;v<0&&(u=-u,p=-p,g=-g,S=-S,v=-v);let m=1-o;if(v<.9995){let M=Math.acos(v),I=Math.sin(M);m=Math.sin(m*M)/I,o=Math.sin(o*M)/I,c=c*m+u*o,h=h*m+p*o,f=f*m+g*o,d=d*m+S*o}else{c=c*m+u*o,h=h*m+p*o,f=f*m+g*o,d=d*m+S*o;let M=1/Math.sqrt(c*c+h*h+f*f+d*d);c*=M,h*=M,f*=M,d*=M}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],c=i[r+1],h=i[r+2],f=i[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*d+c*p-h*u,e[t+1]=c*g+f*u+h*d-o*p,e[t+2]=h*g+f*p+o*u-c*d,e[t+3]=f*g-o*d-c*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,h=o(i/2),f=o(r/2),d=o(s/2),u=c(i/2),p=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"YZX":this._x=u*f*d+h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d-u*p*g;break;case"XZY":this._x=u*f*d-h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d+u*p*g;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],h=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+r*h-s*c,this._y=r*f+a*c+s*o-i*h,this._z=s*f+a*h+i*c-r*o,this._w=a*f-i*o-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yd=class Yd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,h=2*(a*r-o*i),f=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+c*h+a*d-o*f,this.y=i+c*f+o*h-s*d,this.z=r+c*d+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zf.copy(this).projectOnVector(e),this.sub(zf)}reflect(e){return this.sub(zf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yd.prototype.isVector3=!0;var V=Yd,zf=new V,Xm=new jt,Zd=class Zd{constructor(e,t,i,r,s,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h)}set(e,t,i,r,s,a,o,c,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],S=r[0],v=r[3],m=r[6],M=r[1],I=r[4],R=r[7],P=r[2],T=r[5],x=r[8];return s[0]=a*S+o*M+c*P,s[3]=a*v+o*I+c*T,s[6]=a*m+o*R+c*x,s[1]=h*S+f*M+d*P,s[4]=h*v+f*I+d*T,s[7]=h*m+f*R+d*x,s[2]=u*S+p*M+g*P,s[5]=u*v+p*I+g*T,s[8]=u*m+p*R+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*s*f+i*o*c+r*s*h-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],d=f*a-o*h,u=o*c-f*s,p=h*s-a*c,g=t*d+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return e[0]=d*S,e[1]=(r*h-f*i)*S,e[2]=(o*i-r*a)*S,e[3]=u*S,e[4]=(f*t-r*c)*S,e[5]=(r*s-o*t)*S,e[6]=p*S,e[7]=(i*c-h*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*o)+a+e,-r*h,r*c,-r*(-h*a+c*o)+o+t,0,0,1),this}scale(e,t){return vr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vf.makeScale(e,t)),this}rotate(e){return vr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vf.makeRotation(-e)),this}translate(e,t){return vr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Zd.prototype.isMatrix3=!0;var nt=Zd,Vf=new nt,Ym=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zm=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k1(){let n={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===zt&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(r.r=ja(r.r),r.g=ja(r.g),r.b=ja(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Hi?Xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Js]:{primaries:e,whitePoint:i,transfer:Xo,toXYZ:Ym,fromXYZ:Zm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mi},outputColorSpaceConfig:{drawingBufferColorSpace:Mi}},[Mi]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Ym,fromXYZ:Zm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mi}}}),n}var wt=k1();function Wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ja(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ba,oh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ba===void 0&&(Ba=Zo("canvas")),Ba.width=e.width,Ba.height=e.height;let r=Ba.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ba}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Zo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Wr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wr(t[i]/255)*255):t[i]=Wr(t[i]);return{data:t,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},O1=0,no=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=vl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Gf(r[a].image)):s.push(Gf(r[a]))}else s=Gf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}var B1=0,Hf=new V,Gn=class n extends _r{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gr,r=gr,s=Vn,a=Sr,o=Ri,c=Ei,h=n.DEFAULT_ANISOTROPY,f=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B1++}),this.uuid=vl(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hf).x}get height(){return this.source.getSize(Hf).y}get depth(){return this.source.getSize(Hf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case rh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case rh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Ed;Gn.DEFAULT_ANISOTROPY=1;var Jd=class Jd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],f=c[4],d=c[8],u=c[1],p=c[5],g=c[9],S=c[2],v=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-S)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+S)<.1&&Math.abs(g+v)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,R=(p+1)/2,P=(m+1)/2,T=(f+u)/4,x=(d+S)/4,A=(g+v)/4;return I>R&&I>P?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=T/i,s=x/i):R>P?R<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(R),i=T/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=x/s,r=A/s),this.set(i,r,s,t),this}let M=Math.sqrt((v-g)*(v-g)+(d-S)*(d-S)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(v-g)/M,this.y=(d-S)/M,this.z=(u-f)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Jd.prototype.isVector4=!0;var Qt=Jd,lh=class extends _r{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new no(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends lh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Jo=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ch=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Th=class Th{constructor(e,t,i,r,s,a,o,c,h,f,d,u,p,g,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,h,f,d,u,p,g,S,v)}set(e,t,i,r,s,a,o,c,h,f,d,u,p,g,S,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=c,m[2]=h,m[6]=f,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=S,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Th().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/za.setFromMatrixColumn(e,0).length(),s=1/za.setFromMatrixColumn(e,1).length(),a=1/za.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),h=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,S=o*d;t[0]=c*f,t[4]=-c*d,t[8]=h,t[1]=p+g*h,t[5]=u-S*h,t[9]=-o*c,t[2]=S-u*h,t[6]=g+p*h,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,g=h*f,S=h*d;t[0]=u+S*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=S+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,g=h*f,S=h*d;t[0]=u-S*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=S-u*o,t[2]=-a*h,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,S=o*d;t[0]=c*f,t[4]=g*h-p,t[8]=u*h+S,t[1]=c*d,t[5]=S*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*h,g=o*c,S=o*h;t[0]=c*f,t[4]=S-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=p*d+g,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,p=a*h,g=o*c,S=o*h;t[0]=c*f,t[4]=-d,t[8]=h*f,t[1]=u*d+S,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*f,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z1,e,V1)}lookAt(e,t,i){let r=this.elements;return wi.subVectors(e,t),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),us.crossVectors(i,wi),us.lengthSq()===0&&(Math.abs(i.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),us.crossVectors(i,wi)),us.normalize(),Mc.crossVectors(wi,us),r[0]=us.x,r[4]=Mc.x,r[8]=wi.x,r[1]=us.y,r[5]=Mc.y,r[9]=wi.y,r[2]=us.z,r[6]=Mc.z,r[10]=wi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],S=i[6],v=i[10],m=i[14],M=i[3],I=i[7],R=i[11],P=i[15],T=r[0],x=r[4],A=r[8],B=r[12],U=r[1],O=r[5],J=r[9],z=r[13],X=r[2],K=r[6],ie=r[10],Y=r[14],ae=r[3],$=r[7],oe=r[11],Ce=r[15];return s[0]=a*T+o*U+c*X+h*ae,s[4]=a*x+o*O+c*K+h*$,s[8]=a*A+o*J+c*ie+h*oe,s[12]=a*B+o*z+c*Y+h*Ce,s[1]=f*T+d*U+u*X+p*ae,s[5]=f*x+d*O+u*K+p*$,s[9]=f*A+d*J+u*ie+p*oe,s[13]=f*B+d*z+u*Y+p*Ce,s[2]=g*T+S*U+v*X+m*ae,s[6]=g*x+S*O+v*K+m*$,s[10]=g*A+S*J+v*ie+m*oe,s[14]=g*B+S*z+v*Y+m*Ce,s[3]=M*T+I*U+R*X+P*ae,s[7]=M*x+I*O+R*K+P*$,s[11]=M*A+I*J+R*ie+P*oe,s[15]=M*B+I*z+R*Y+P*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],h=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],S=e[7],v=e[11],m=e[15],M=c*p-h*u,I=o*p-h*d,R=o*u-c*d,P=a*p-h*f,T=a*u-c*f,x=a*d-o*f;return t*(S*M-v*I+m*R)-i*(g*M-v*P+m*T)+r*(g*I-S*P+m*x)-s*(g*R-S*T+v*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],h=e[6],f=e[10];return t*(a*f-o*h)-i*(s*f-o*c)+r*(s*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],h=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],S=e[13],v=e[14],m=e[15],M=t*o-i*a,I=t*c-r*a,R=t*h-s*a,P=i*c-r*o,T=i*h-s*o,x=r*h-s*c,A=f*S-d*g,B=f*v-u*g,U=f*m-p*g,O=d*v-u*S,J=d*m-p*S,z=u*m-p*v,X=M*z-I*J+R*O+P*U-T*B+x*A;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/X;return e[0]=(o*z-c*J+h*O)*K,e[1]=(r*J-i*z-s*O)*K,e[2]=(S*x-v*T+m*P)*K,e[3]=(u*T-d*x-p*P)*K,e[4]=(c*U-a*z-h*B)*K,e[5]=(t*z-r*U+s*B)*K,e[6]=(v*R-g*x-m*I)*K,e[7]=(f*x-u*R+p*I)*K,e[8]=(a*J-o*U+h*A)*K,e[9]=(i*U-t*J-s*A)*K,e[10]=(g*T-S*R+m*M)*K,e[11]=(d*R-f*T-p*M)*K,e[12]=(o*B-a*O-c*A)*K,e[13]=(t*O-i*B+r*A)*K,e[14]=(S*I-g*P-v*M)*K,e[15]=(f*P-d*I+u*M)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,h=s*a,f=s*o;return this.set(h*a+i,h*o-r*c,h*c+r*o,0,h*o+r*c,f*o+i,f*c-r*a,0,h*c-r*o,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,h=s+s,f=a+a,d=o+o,u=s*h,p=s*f,g=s*d,S=a*f,v=a*d,m=o*d,M=c*h,I=c*f,R=c*d,P=i.x,T=i.y,x=i.z;return r[0]=(1-(S+m))*P,r[1]=(p+R)*P,r[2]=(g-I)*P,r[3]=0,r[4]=(p-R)*T,r[5]=(1-(u+m))*T,r[6]=(v+M)*T,r[7]=0,r[8]=(g+I)*x,r[9]=(v-M)*x,r[10]=(1-(u+S))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=za.set(r[0],r[1],r[2]).length(),o=za.set(r[4],r[5],r[6]).length(),c=za.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Qi.copy(this);let h=1/a,f=1/o,d=1/c;return Qi.elements[0]*=h,Qi.elements[1]*=h,Qi.elements[2]*=h,Qi.elements[4]*=f,Qi.elements[5]*=f,Qi.elements[6]*=f,Qi.elements[8]*=d,Qi.elements[9]*=d,Qi.elements[10]*=d,t.setFromRotationMatrix(Qi),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,r,s,a,o=zi,c=!1){let h=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),g,S;if(c)g=s/(a-s),S=a*s/(a-s);else if(o===zi)g=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Yo)g=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=zi,c=!1){let h=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),g,S;if(c)g=1/(a-s),S=a/(a-s);else if(o===zi)g=-2/(a-s),S=-(a+s)/(a-s);else if(o===Yo)g=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Th.prototype.isMatrix4=!0;var Ot=Th,za=new V,Qi=new Ot,z1=new V(0,0,0),V1=new V(1,1,1),us=new V,Mc=new V,wi=new V,Jm=new Ot,$m=new jt,ms=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],h=r[5],f=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Rt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $m.setFromEuler(this),this.setFromQuaternion($m,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},G1=0,Km=new V,Va=new jt,Or=new Ot,Tc=new V,Vo=new V,H1=new V,W1=new jt,jm=new V(1,0,0),Qm=new V(0,1,0),e0=new V(0,0,1),t0={type:"added"},q1={type:"removed"},Ga={type:"childadded",child:null},Wf={type:"childremoved",child:null},qf=!0,Xf=!0,yr=class n extends _r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=vl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ms,i=new jt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=qf,this.matrixWorldAutoUpdate=Xf,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.multiply(Va),this}rotateOnWorldAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.premultiply(Va),this}rotateX(e){return this.rotateOnAxis(jm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(e0,e)}translateOnAxis(e,t){return Km.copy(e).applyQuaternion(this.quaternion),this.position.add(Km.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(e0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Tc.copy(e):Tc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(Vo,Tc,this.up):Or.lookAt(Tc,Vo,this.up),this.quaternion.setFromRotationMatrix(Or),r&&(Or.extractRotation(r.matrixWorld),Va.setFromRotationMatrix(Or),this.quaternion.premultiply(Va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(t0),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q1),Wf.child=e,this.dispatchEvent(Wf),Wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Or.multiply(e.parent.matrixWorld)),e.applyMatrix4(Or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(t0),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,H1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,W1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let d=c[h];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let c=[];for(let h in o){let f=o[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Xf=e}};yr.DEFAULT_UP=new V(0,1,0);var Hr=class extends yr{constructor(){super(),this.isGroup=!0,this.type="Group"}},X1={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let S of e.hand.values()){let v=t.getJointPose(S,i),m=this._getHandJoint(h,S);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(X1)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Hr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},er={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Yf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Dt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=wt.workingColorSpace){if(e=N1(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Yf(a,s,e+1/3),this.g=Yf(a,s,e),this.b=Yf(a,s,e-1/3)}return wt.colorSpaceToWorking(this,r),this}setStyle(e,t=Mi){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mi){let i=eg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=ja(e.r),this.g=ja(e.g),this.b=ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mi){return wt.workingToColorSpace(Kn.copy(this),e),Math.round(Rt(Kn.r*255,0,255))*65536+Math.round(Rt(Kn.g*255,0,255))*256+Math.round(Rt(Kn.b*255,0,255))}getHexString(e=Mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Kn.copy(this),t);let i=Kn.r,r=Kn.g,s=Kn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,h,f=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=f<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=Mi){wt.workingToColorSpace(Kn.copy(this),e);let t=Kn.r,i=Kn.g,r=Kn.b;return e!==Mi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(er),this.setHSL(er.h+e,er.s+t,er.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(er),e.getHSL(Ws),er.s===0&&(er.h=Ws.h),Ws.s===0&&(Ws.h=er.h);let i=Bf(er.h,Ws.h,t),r=Bf(er.s,Ws.s,t),s=Bf(er.l,Ws.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Dt;Dt.NAMES=eg;var $o=class extends yr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},tr=new V,Br=new V,Zf=new V,zr=new V,Ha=new V,Wa=new V,n0=new V,Jf=new V,$f=new V,Kf=new V,jf=new Qt,Qf=new Qt,ed=new Qt,Ko=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),tr.subVectors(e,t),r.cross(tr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){tr.subVectors(r,t),Br.subVectors(i,t),Zf.subVectors(e,t);let a=tr.dot(tr),o=tr.dot(Br),c=tr.dot(Zf),h=Br.dot(Br),f=Br.dot(Zf),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*c-o*f)*u,g=(a*f-o*c)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,zr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,zr.x),c.addScaledVector(a,zr.y),c.addScaledVector(o,zr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return jf.setScalar(0),Qf.setScalar(0),ed.setScalar(0),jf.fromBufferAttribute(e,t),Qf.fromBufferAttribute(e,i),ed.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(jf,s.x),a.addScaledVector(Qf,s.y),a.addScaledVector(ed,s.z),a}static isFrontFacing(e,t,i,r){return tr.subVectors(i,t),Br.subVectors(e,t),tr.cross(Br).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tr.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),tr.cross(Br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Ha.subVectors(r,i),Wa.subVectors(s,i),Jf.subVectors(e,i);let c=Ha.dot(Jf),h=Wa.dot(Jf);if(c<=0&&h<=0)return t.copy(i);$f.subVectors(e,r);let f=Ha.dot($f),d=Wa.dot($f);if(f>=0&&d<=f)return t.copy(r);let u=c*d-f*h;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(i).addScaledVector(Ha,a);Kf.subVectors(e,s);let p=Ha.dot(Kf),g=Wa.dot(Kf);if(g>=0&&p<=g)return t.copy(s);let S=p*h-c*g;if(S<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(Wa,o);let v=f*g-p*d;if(v<=0&&d-f>=0&&p-g>=0)return n0.subVectors(s,r),o=(d-f)/(d-f+(p-g)),t.copy(r).addScaledVector(n0,o);let m=1/(v+S+u);return a=S*m,o=u*m,t.copy(i).addScaledVector(Ha,a).addScaledVector(Wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(nr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(nr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=nr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,nr):nr.fromBufferAttribute(s,a),nr.applyMatrix4(e.matrixWorld),this.expandByPoint(nr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ac.copy(i.boundingBox)),Ac.applyMatrix4(e.matrixWorld),this.union(Ac)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,nr),nr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Go),Ec.subVectors(this.max,Go),qa.subVectors(e.a,Go),Xa.subVectors(e.b,Go),Ya.subVectors(e.c,Go),!td(Y1,qa,Xa,Ya,Ec)))return!1;fs.subVectors(Xa,qa),ds.subVectors(Ya,Xa),qs.subVectors(qa,Ya);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-qs.z,qs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,qs.z,0,-qs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-qs.y,qs.x,0];return td(t,qa,Xa,Ya,Ec)?(Rc.crossVectors(fs,ds),t=[Rc.x,Rc.y,Rc.z],td(t,qa,Xa,Ya,Ec)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,nr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(nr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vr=[new V,new V,new V,new V,new V,new V,new V,new V],nr=new V,Ac=new gs,qa=new V,Xa=new V,Ya=new V,fs=new V,ds=new V,qs=new V,Go=new V,Ec=new V,Rc=new V,Xs=new V,Y1=[1,0,0,0,1,0,0,0,1];function td(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xs.fromArray(n,s);let o=r.x*Math.abs(Xs.x)+r.y*Math.abs(Xs.y)+r.z*Math.abs(Xs.z),c=e.dot(Xs),h=t.dot(Xs),f=i.dot(Xs);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>o)return!1}return!0}var Tn=new V,Cc=new Mt,Z1=0,Zt=class extends _r{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=J0,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?Vd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Cc.fromBufferAttribute(this,t),Cc.applyMatrix3(e),this.setXY(t,Cc.x,Cc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):U1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):F1(e,this.array)}};var jo=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vi=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},J1=new gs,Ho=new V,nd=new V,so=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):J1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ho,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(nd)),this.expandByPoint(Ho.copy(e.center).sub(nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$1=0,Bi=new Ot,id=new yr,Za=new V,Si=new gs,Wo=new gs,pr=new V,Ic=new V,Pc=new V,fi=class n extends _r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=vl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P1(e)?Qo:jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,i){return Bi.makeTranslation(e,t,i),this.applyMatrix4(Bi),this}scale(e,t,i){return Bi.makeScale(e,t,i),this.applyMatrix4(Bi),this}lookAt(e){return id.lookAt(e),id.updateMatrix(),this.applyMatrix4(id.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Za).negate(),this.translate(Za.x,Za.y,Za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Si.setFromBufferAttribute(s),this.morphTargetsRelative?(Ic.addVectors(this.boundingBox.min,Si.min),Pc.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ic),this.boundingBox.expandByPoint(Pc)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Wo.setFromBufferAttribute(o),this.morphTargetsRelative?(Ic.addVectors(Si.min,Wo.min),Pc.addVectors(Si.max,Wo.max),Si.expandByPoint(Ic),Si.expandByPoint(Pc)):(Si.expandByPoint(Wo.min),Si.expandByPoint(Wo.max))}Si.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)pr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],c=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)pr.fromBufferAttribute(o,h),c&&(Za.fromBufferAttribute(e,h),pr.add(Za)),r=Math.max(r,i.distanceToSquared(pr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,c[B]=new V;let f=new V,d=new V,u=new V,p=new Mt,g=new Mt,S=new Mt,v=new V,m=new V;function M(B,U,O){h[B]=h[U]=h[O]=1,f.fromBufferAttribute(i,B),d.fromBufferAttribute(i,U),u.fromBufferAttribute(i,O),p.fromBufferAttribute(s,B),g.fromBufferAttribute(s,U),S.fromBufferAttribute(s,O),d.sub(f),u.sub(f),g.sub(p),S.sub(p);let J=1/(g.x*S.y-S.x*g.y);isFinite(J)&&(v.copy(d).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(J),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-S.x).multiplyScalar(J),o[B].add(v),o[U].add(v),o[O].add(v),c[B].add(m),c[U].add(m),c[O].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let B=0,U=I.length;B<U;++B){let O=I[B],J=O.start,z=O.count;for(let X=J,K=Math.min(e.count,J+z);X<K;X+=3)M(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let R=new V,P=new V,T=new V,x=new V;function A(B){T.fromBufferAttribute(r,B),x.copy(T);let U=o[B];R.copy(U),R.sub(T.multiplyScalar(T.dot(U))).normalize(),R.lengthSq()===0&&(Math.abs(x.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(x,R).normalize()),P.crossVectors(x,U);let J=P.dot(c[B])<0?-1:1;a.setXYZW(B,R.x,R.y,R.z,J)}for(let B=0,U=i.count;B<U;++B)h[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,o=new V,c=new V,h=new V,f=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),S=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,v),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,v),o.add(f),c.add(f),h.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(v,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pr.fromBufferAttribute(e,t),pr.normalize(),e.setXYZ(t,pr.x,pr.y,pr.z)}toNonIndexed(){function e(o,c){let h=o.array,f=o.itemSize,d=o.normalized,u=new h.constructor(c.length*f),p=0,g=0;for(let S=0,v=c.length;S<v;S++){o.isInterleavedBufferAttribute?p=c[S]*o.data.stride+o.offset:p=c[S]*f;for(let m=0;m<f;m++)u[g++]=h[p++]}return new Zt(u,f,d)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let c=r[o],h=e(c,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let c=[],h=s[o];for(let f=0,d=h.length;f<d;f++){let u=h[f],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],d=s[h];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var rd=new V,K1=new V,j1=new nt,ir=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=rd.subVectors(i,t).cross(K1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(rd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j1.getNormalMatrix(e),r=this.coplanarPoint(rd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Q1=0,$s=class extends _r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=vl(),this.name="",this.type="Material",this.blending=ho,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vd,this.blendDst=xd,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=H0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$c,this.stencilZFail=$c,this.stencilZPass=$c,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){tt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ir().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gr=new V,sd=new V,Lc=new V,Dc=new V,el=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){sd.copy(e).add(t).multiplyScalar(.5),Lc.copy(t).sub(e).normalize(),Dc.copy(this.origin).sub(sd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Lc),o=Dc.dot(this.direction),c=-Dc.dot(Lc),h=Dc.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*c-o,u=a*o-c,g=s*f,d>=0)if(u>=-g)if(u<=g){let S=1/f;d*=S,u*=S,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+h}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+h;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+h;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+h):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(sd).addScaledVector(Lc,u),p}intersectSphere(e,t){if(e.radius<0)return null;Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),r=Gr.dot(Gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,c=o.x,h=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,S=t.y-a.y,v=t.z-a.z,m=i.x-a.x,M=i.y-a.y,I=i.z-a.z,R=Math.abs(c),P=Math.abs(h),T=Math.abs(f),x,A,B,U,O,J,z,X,K,ie,Y,ae;if(R>=P&&R>=T?(B=c,J=d,K=g,ae=m,c>=0?(x=h,A=f,U=u,O=p,z=S,X=v,ie=M,Y=I):(x=f,A=h,U=p,O=u,z=v,X=S,ie=I,Y=M)):P>=T?(B=h,J=u,K=S,ae=M,h>=0?(x=f,A=c,U=p,O=d,z=v,X=g,ie=I,Y=m):(x=c,A=f,U=d,O=p,z=g,X=v,ie=m,Y=I)):(B=f,J=p,K=v,ae=I,f>=0?(x=c,A=h,U=d,O=u,z=g,X=S,ie=m,Y=M):(x=h,A=c,U=u,O=d,z=S,X=g,ie=M,Y=m)),B===0)return null;let $=x/B,oe=A/B,Ce=1/B,Fe=U-$*J,lt=O-oe*J,te=z-$*K,we=X-oe*K,ke=ie-$*ae,Ye=Y-oe*ae,Me=ke*we-Ye*te,rt=Fe*Ye-lt*ke,un=te*lt-we*Fe;if(r){if(Me<0||rt<0||un<0)return null}else if((Me<0||rt<0||un<0)&&(Me>0||rt>0||un>0))return null;let Je=Me+rt+un;if(Je===0)return null;let Ut=Ce*(Me*J+rt*K+un*ae);return(Je>0?Ut<0:Ut>0)?null:this.at(Ut/Je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ks=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},i0=new Ot,Ys=new el,Nc=new so,r0=new V,Uc=new V,Fc=new V,kc=new V,s0=new V,a0=new V,o0=new V,Oc=new Mt,Bc=new Mt,zc=new Mt,ad=new Qt,Vc=new Qt,l0=new V,Gc=new V,it=class extends yr{constructor(e=new fi,t=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(a&&c){Vc.setScalar(0);for(let h=0,f=a.length;h<f;h++){let d=c[h];d!==0&&(ad.fromBufferAttribute(a[h],t),o?Vc.addScaledVector(ad,d):Vc.addScaledVector(ad.sub(i),d))}i.add(Vc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nc.copy(i.boundingSphere),Nc.applyMatrix4(s),Ys.copy(e.ray).recast(e.near),!(Nc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Nc,r0)===null||Ys.origin.distanceToSquared(r0)>(e.far-e.near)**2))&&(i0.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(i0),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let v=u[g],m=a[v.materialIndex],M=Math.max(v.start,p.start),I=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let R=M,P=I;R<P;R+=3){let T=o.getX(R),x=o.getX(R+1),A=o.getX(R+2);r=Hc(this,m,e,i,h,f,d,T,x,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),S=Math.min(o.count,p.start+p.count);for(let v=g,m=S;v<m;v+=3){let M=o.getX(v),I=o.getX(v+1),R=o.getX(v+2);r=Hc(this,a,e,i,h,f,d,M,I,R),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){let v=u[g],m=a[v.materialIndex],M=Math.max(v.start,p.start),I=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let R=M,P=I;R<P;R+=3){let T=R,x=R+1,A=R+2;r=Hc(this,m,e,i,h,f,d,T,x,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let v=g,m=S;v<m;v+=3){let M=v,I=v+1,R=v+2;r=Hc(this,a,e,i,h,f,d,M,I,R),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function e_(n,e,t,i,r,s,a,o){let c;if(e.side===si?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===bs,o),c===null)return null;Gc.copy(o),Gc.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Gc);return h<t.near||h>t.far?null:{distance:h,point:Gc.clone(),object:n}}function Hc(n,e,t,i,r,s,a,o,c,h){n.getVertexAttribute("position",o,Uc),n.getVertexAttribute("position",c,Fc),n.getVertexAttribute("position",h,kc);let f=e_(n,e,t,i,Uc,Fc,kc,l0);if(f){let d=new V;Ko.getBarycoord(l0,Uc,Fc,kc,d),r&&(n.getVertexAttribute("uv",o,Oc),n.getVertexAttribute("uv",c,Bc),n.getVertexAttribute("uv",h,zc),f.uv=new Mt().addScaledVector(Oc,d.x).addScaledVector(Bc,d.y).addScaledVector(zc,d.z)),s&&(n.getVertexAttribute("uv1",o,Oc),n.getVertexAttribute("uv1",c,Bc),n.getVertexAttribute("uv1",h,zc),f.uv1=new Mt().addScaledVector(Oc,d.x).addScaledVector(Bc,d.y).addScaledVector(zc,d.z)),a&&(n.getVertexAttribute("normal",o,s0),n.getVertexAttribute("normal",c,a0),n.getVertexAttribute("normal",h,o0),f.normal=new V().addScaledVector(s0,d.x).addScaledVector(a0,d.y).addScaledVector(o0,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:c,c:h,normal:new V,materialIndex:0};Ko.getNormal(Uc,Fc,kc,u.normal),f.face=u,f.barycoord=d}return f}var ao=class extends Gn{constructor(e=null,t=1,i=1,r,s,a,o,c,h=on,f=on,d,u){super(null,a,o,c,h,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=new so,t_=new Mt(.5,.5),Wc=new V,js=class{constructor(e=new ir,t=new ir,i=new ir,r=new ir,s=new ir,a=new ir){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],h=s[3],f=s[4],d=s[5],u=s[6],p=s[7],g=s[8],S=s[9],v=s[10],m=s[11],M=s[12],I=s[13],R=s[14],P=s[15];if(r[0].setComponents(h-a,p-f,m-g,P-M).normalize(),r[1].setComponents(h+a,p+f,m+g,P+M).normalize(),r[2].setComponents(h+o,p+d,m+S,P+I).normalize(),r[3].setComponents(h-o,p-d,m-S,P-I).normalize(),i)r[4].setComponents(c,u,v,R).normalize(),r[5].setComponents(h-c,p-u,m-v,P-R).normalize();else if(r[4].setComponents(h-c,p-u,m-v,P-R).normalize(),t===zi)r[5].setComponents(h+c,p+u,m+v,P+R).normalize();else if(t===Yo)r[5].setComponents(c,u,v,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=t_.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Wc.x=r.normal.x>0?e.max.x:e.min.x,Wc.y=r.normal.y>0?e.max.y:e.min.y,Wc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},c0=new Ot,hh=class n{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];c0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new js),i[r].setFromProjectionMatrix(c0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new js),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var tl=class extends Gn{constructor(e=[],t=Yr,i,r,s,a,o,c,h,f){super(e,t,i,r,s,a,o,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vs=class extends Gn{constructor(e,t,i,r,s,a,o,c,h){super(e,t,i,r,s,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qr=class extends Gn{constructor(e,t,i=rr,r,s,a,o=on,c=on,h,f=xr,d=1){if(f!==xr&&f!==Mr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,c,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new no(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nl=class extends qr{constructor(e,t=rr,i=Yr,r,s,a=on,o=on,c,h=xr){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},il=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oo=class n extends fi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Vi(h,3)),this.setAttribute("normal",new Vi(f,3)),this.setAttribute("uv",new Vi(d,2));function g(S,v,m,M,I,R,P,T,x,A,B){let U=R/x,O=P/A,J=R/2,z=P/2,X=T/2,K=x+1,ie=A+1,Y=0,ae=0,$=new V;for(let oe=0;oe<ie;oe++){let Ce=oe*O-z;for(let Fe=0;Fe<K;Fe++){let lt=Fe*U-J;$[S]=lt*M,$[v]=Ce*I,$[m]=X,h.push($.x,$.y,$.z),$[S]=0,$[v]=0,$[m]=T>0?1:-1,f.push($.x,$.y,$.z),d.push(Fe/x),d.push(1-oe/A),Y+=1}}for(let oe=0;oe<A;oe++)for(let Ce=0;Ce<x;Ce++){let Fe=u+Ce+K*oe,lt=u+Ce+K*(oe+1),te=u+(Ce+1)+K*(oe+1),we=u+(Ce+1)+K*oe;c.push(Fe,lt,we),c.push(lt,te,we),ae+=6}o.addGroup(p,ae,B),p+=ae,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rl=class n extends fi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),h=o+1,f=c+1,d=e/o,u=t/c,p=[],g=[],S=[],v=[];for(let m=0;m<f;m++){let M=m*u-a;for(let I=0;I<h;I++){let R=I*d-s;g.push(R,-M,0),S.push(0,0,1),v.push(I/o),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){let I=M+h*m,R=M+h*(m+1),P=M+1+h*(m+1),T=M+1+h*m;p.push(I,R,T),p.push(R,P,T)}this.setIndex(p),this.setAttribute("position",new Vi(g,3)),this.setAttribute("normal",new Vi(S,3)),this.setAttribute("uv",new Vi(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ia(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(h0(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(h0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=ia(n[t]);for(let r in i)e[r]=i[r]}return e}function h0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function n_(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var tg={clone:ia,merge:jn},i_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,br=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i_,this.fragmentShader=r_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=n_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Dt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Qt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xr=class extends br{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var uh=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=V0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fh=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function qc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var xs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dh=class extends xs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ld,endingEnd:ld}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case cd:s=e,o=2*t-i;break;case hd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case cd:a=e,c=2*i-t;break;case hd:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(c-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),S=g*g,v=S*g,m=-u*v+2*u*S-u*g,M=(1+u)*v+(-1.5-2*u)*S+(-.5+u)*g+1,I=(-1-p)*v+(1.5+p)*S+.5*g,R=p*v-p*S;for(let P=0;P!==o;++P)s[P]=m*a[f+P]+M*a[h+P]+I*a[c+P]+R*a[d+P];return s}},ph=class extends xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=(i-t)/(r-t),d=1-f;for(let u=0;u!==o;++u)s[u]=a[h+u]*d+a[c+u]*f;return s}},mh=class extends xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gh=class extends xs{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,h=c-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(r-t),S=1-g;for(let v=0;v!==o;++v)s[v]=a[h+v]*S+a[c+v]*g;return s}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let S=a[h+g],v=a[c+g],m=p*u+g*2,M=d[m],I=d[m+1],R=e*u+g*2,P=f[R],T=f[R+1],x=a_(i,t,M,P,r);s[g]=ng(x,S,I,T,v)}return s}};function ng(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function s_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function a_(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=ng(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let c=s_(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-o/c))}return s}var Ai=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),qc(e.settings)&&(i.settings={inTangents:Ja(e.settings.inTangents,Array),outTangents:Ja(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new gh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qo:t=this.InterpolantFactoryMethodDiscrete;break;case sh:t=this.InterpolantFactoryMethodLinear;break;case Jc:t=this.InterpolantFactoryMethodSmooth;break;case od:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return Jc;case this.InterpolantFactoryMethodBezier:return od}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;qc(this.settings)&&(u0(this.settings.inTangents,e),u0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;qc(this.settings)&&(f0(this.settings.inTangents,e),f0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(r!==void 0&&D1(r))for(let o=0,c=r.length;o!==c;++o){let h=r[o];if(isNaN(h)){$e("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Jc,s=e.length-1,a=1;for(let o=1;o<s;++o){let c=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(r)c=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let S=t[d+g];if(S!==t[u+g]||S!==t[p+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,qc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function u0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function f0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ai.prototype.ValueTypeName="";Ai.prototype.TimeBufferType=Float32Array;Ai.prototype.ValueBufferType=Float32Array;Ai.prototype.DefaultInterpolation=sh;var _s=class extends Ai{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=qo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var vh=class extends Ai{constructor(e,t,i,r){super(e,t,i,r)}};vh.prototype.ValueTypeName="color";var xh=class extends Ai{constructor(e,t,i,r){super(e,t,i,r)}};xh.prototype.ValueTypeName="number";var _h=class extends xs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(r-t),h=e*o;for(let f=h+o;h!==f;h+=4)jt.slerpFlat(s,0,a,h-o,a,h,c);return s}},sl=class extends Ai{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};sl.prototype.ValueTypeName="quaternion";sl.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Ai{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=qo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends Ai{constructor(e,t,i,r){super(e,t,i,r)}};yh.prototype.ValueTypeName="vector";var bh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],g=h[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ig=new bh,wh=class{constructor(e){this.manager=e!==void 0?e:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};wh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xc=new V,Yc=new jt,mr=new V,al=class extends yr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xc,Yc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,Yc,mr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Xc,Yc,mr),mr.x===1&&mr.y===1&&mr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xc,Yc,mr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ps=new V,d0=new Mt,p0=new Mt,ri=class extends al{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ah*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Of*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ah*2*Math.atan(Math.tan(Of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,d0,p0),t.subVectors(p0,d0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Of*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Sh=class extends al{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,c=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $a=-90,Ka=1,lo=class extends yr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ri($a,Ka,e,t);r.layers=this.layers,this.add(r);let s=new ri($a,Ka,e,t);s.layers=this.layers,this.add(s);let a=new ri($a,Ka,e,t);a.layers=this.layers,this.add(a);let o=new ri($a,Ka,e,t);o.layers=this.layers,this.add(o);let c=new ri($a,Ka,e,t);c.layers=this.layers,this.add(c);let h=new ri($a,Ka,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(let h of t)this.remove(h);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Yo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,h,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mh=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Hd="\\[\\]\\.:\\/",o_=new RegExp("["+Hd+"]","g"),Wd="[^"+Hd+"]",l_="[^"+Hd.replace("\\.","")+"]",c_=/((?:WC+[\/:])*)/.source.replace("WC",Wd),h_=/(WCOD+)?/.source.replace("WCOD",l_),u_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wd),f_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wd),d_=new RegExp("^"+c_+h_+u_+f_+"$"),p_=["material","materials","bones","map"],Zc=["__proto__","constructor","prototype"],ud=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o_,"")}static parseTrackName(e){let t=d_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);p_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zc.includes(i)||Zc.includes(t.objectIndex)||Zc.includes(r)||Zc.includes(s)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=ud;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qT=new Float32Array(1);var m0=new Ot,ol=class{constructor(e,t,i=0,r=1/0){this.ray=new el(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return m0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(m0),this}intersectObject(e,t=!0,i=[]){return fd(e,this,i,t),i.sort(g0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)fd(e[r],this,i,t);return i.sort(g0),i}};function g0(n,e){return n.distance-e.distance}function fd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)fd(s[a],e,t,!0)}}var $d=class $d{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};$d.prototype.isMatrix2=!0;var dd=$d;function qd(n,e,t,i){let r=m_(i);switch(t){case Dd:return n*e;case Ud:return n*e/r.components*r.byteLength;case Ih:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case Ph:return n*e*2/r.components*r.byteLength;case Nd:return n*e*3/r.components*r.byteLength;case Ri:return n*e*4/r.components*r.byteLength;case Lh:return n*e*4/r.components*r.byteLength;case ul:case fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Fh:return Math.max(n,16)*Math.max(e,8)/4;case Dh:case Uh:return Math.max(n,8)*Math.max(e,8)/2;case kh:case Oh:case zh:case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bh:case ml:case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case iu:case ru:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16;case au:case ou:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gl:case lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m_(n){switch(n){case Ei:case Cd:return{byteLength:1,components:1};case uo:case Id:case sr:return{byteLength:2,components:1};case Rh:case Ch:return{byteLength:2,components:4};case rr:case Eh:case Gi:return{byteLength:4,components:1};case Pd:case Ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Tg(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function v_(n){let e=new WeakMap;function t(c,h){let f=c.array,d=c.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,f,d),c.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,h,f){let d=h.array,u=h.updateRanges;if(n.bindBuffer(f,c),u.length===0)n.bufferSubData(f,0,d);else{u.sort(r);let p=0;for(let g=1;g<u.length;g++){let S=u[p],v=u[g];v.start<=S.start+S.count+1?S.count=Math.max(S.count,v.start+v.count-S.start):(++p,u[p]=v)}u.length=p+1;for(let g=0,S=u.length;g<S;g++){let v=u[g];n.bufferSubData(f,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(n.deleteBuffer(h.buffer),e.delete(c))}function o(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,h),f.version=c.version}}return{get:s,remove:a,update:o}}var x_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,__=`#ifdef USE_ALPHAHASH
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
#endif`,y_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,w_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,S_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,T_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,I_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,P_=`#ifdef USE_IRIDESCENCE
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
#endif`,L_=`#ifdef USE_BUMPMAP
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
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,B_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,V_=`#define PI 3.141592653589793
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
} // validated`,G_=`vec3 transformedNormal = objectNormal;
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
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",Z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ty=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ny=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ry=`#ifdef USE_GRADIENTMAP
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
}`,sy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ay=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ly=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,cy=`#ifdef USE_ANISOTROPY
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
#endif`,hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,py=`PhysicalMaterial material;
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
#endif`,my=`uniform sampler2D dfgLUT;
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
}`,gy=`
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
#endif`,vy=`#if defined( RE_IndirectDiffuse )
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_y=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,by=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,My=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ty=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ey=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Iy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Py=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ly=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dy=`#ifdef USE_MORPHTARGETS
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
#endif`,Ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zy=`#ifdef USE_NORMALMAP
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
#endif`,Vy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$y=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ky=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,eb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nb=`float getShadowMask() {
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
}`,ib=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rb=`#ifdef USE_SKINNING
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
#endif`,sb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ab=`#ifdef USE_SKINNING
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
#endif`,ob=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ub=`#ifdef USE_TRANSMISSION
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
#endif`,fb=`#ifdef USE_TRANSMISSION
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
#endif`,db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xb=`uniform sampler2D t2D;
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
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform float backgroundBlurriness;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sb=`#include <common>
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
}`,Mb=`#if DEPTH_PACKING == 3200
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
}`,Tb=`#define DISTANCE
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
}`,Ab=`#define DISTANCE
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
}`,Eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cb=`uniform float scale;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,Pb=`#include <common>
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Db=`#define LAMBERT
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
}`,Nb=`#define LAMBERT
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
}`,Ub=`#define MATCAP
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
}`,Fb=`#define MATCAP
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
}`,kb=`#define NORMAL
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
}`,Ob=`#define NORMAL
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
}`,Bb=`#define PHONG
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
}`,zb=`#define PHONG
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
}`,Vb=`#define STANDARD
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
}`,Gb=`#define STANDARD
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
}`,Hb=`#define TOON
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
}`,Wb=`#define TOON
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
}`,qb=`uniform float size;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,Zb=`uniform vec3 color;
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
}`,Jb=`uniform float rotation;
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
}`,$b=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:x_,alphahash_pars_fragment:__,alphamap_fragment:y_,alphamap_pars_fragment:b_,alphatest_fragment:w_,alphatest_pars_fragment:S_,aomap_fragment:M_,aomap_pars_fragment:T_,batching_pars_vertex:A_,batching_vertex:E_,begin_vertex:R_,beginnormal_vertex:C_,bsdfs:I_,iridescence_fragment:P_,bumpmap_pars_fragment:L_,clipping_planes_fragment:D_,clipping_planes_pars_fragment:N_,clipping_planes_pars_vertex:U_,clipping_planes_vertex:F_,color_fragment:k_,color_pars_fragment:O_,color_pars_vertex:B_,color_vertex:z_,common:V_,defaultnormal_vertex:G_,displacementmap_pars_vertex:H_,displacementmap_vertex:W_,emissivemap_fragment:q_,emissivemap_pars_fragment:X_,colorspace_fragment:Y_,colorspace_pars_fragment:Z_,envmap_fragment:J_,envmap_common_pars_fragment:$_,envmap_pars_fragment:K_,envmap_pars_vertex:j_,envmap_physical_pars_fragment:cy,envmap_vertex:Q_,fog_vertex:ey,fog_pars_vertex:ty,fog_fragment:ny,fog_pars_fragment:iy,gradientmap_pars_fragment:ry,lightmap_pars_fragment:sy,lights_lambert_fragment:ay,lights_lambert_pars_fragment:oy,lights_pars_begin:ly,lights_toon_fragment:hy,lights_toon_pars_fragment:uy,lights_phong_fragment:fy,lights_phong_pars_fragment:dy,lights_physical_fragment:py,lights_physical_pars_fragment:my,lights_fragment_begin:gy,lights_fragment_maps:vy,lights_fragment_end:xy,lightprobes_pars_fragment:_y,logdepthbuf_fragment:yy,logdepthbuf_pars_fragment:by,logdepthbuf_pars_vertex:wy,logdepthbuf_vertex:Sy,map_fragment:My,map_pars_fragment:Ty,map_particle_fragment:Ay,map_particle_pars_fragment:Ey,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Cy,morphinstance_vertex:Iy,morphcolor_vertex:Py,morphnormal_vertex:Ly,morphtarget_pars_vertex:Dy,morphtarget_vertex:Ny,normal_fragment_begin:Uy,normal_fragment_maps:Fy,normal_pars_fragment:ky,normal_pars_vertex:Oy,normal_vertex:By,normalmap_pars_fragment:zy,clearcoat_normal_fragment_begin:Vy,clearcoat_normal_fragment_maps:Gy,clearcoat_pars_fragment:Hy,iridescence_pars_fragment:Wy,opaque_fragment:qy,packing:Xy,premultiplied_alpha_fragment:Yy,project_vertex:Zy,dithering_fragment:Jy,dithering_pars_fragment:$y,roughnessmap_fragment:Ky,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:Qy,shadowmap_pars_vertex:eb,shadowmap_vertex:tb,shadowmask_pars_fragment:nb,skinbase_vertex:ib,skinning_pars_vertex:rb,skinning_vertex:sb,skinnormal_vertex:ab,specularmap_fragment:ob,specularmap_pars_fragment:lb,tonemapping_fragment:cb,tonemapping_pars_fragment:hb,transmission_fragment:ub,transmission_pars_fragment:fb,uv_pars_fragment:db,uv_pars_vertex:pb,uv_vertex:mb,worldpos_vertex:gb,background_vert:vb,background_frag:xb,backgroundCube_vert:_b,backgroundCube_frag:yb,cube_vert:bb,cube_frag:wb,depth_vert:Sb,depth_frag:Mb,distance_vert:Tb,distance_frag:Ab,equirect_vert:Eb,equirect_frag:Rb,linedashed_vert:Cb,linedashed_frag:Ib,meshbasic_vert:Pb,meshbasic_frag:Lb,meshlambert_vert:Db,meshlambert_frag:Nb,meshmatcap_vert:Ub,meshmatcap_frag:Fb,meshnormal_vert:kb,meshnormal_frag:Ob,meshphong_vert:Bb,meshphong_frag:zb,meshphysical_vert:Vb,meshphysical_frag:Gb,meshtoon_vert:Hb,meshtoon_frag:Wb,points_vert:qb,points_frag:Xb,shadow_vert:Yb,shadow_frag:Zb,sprite_vert:Jb,sprite_frag:$b},yl=class extends Ti{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oo(5,5,5),s=new br({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Qs});s.uniforms.tEquirect.value=t;let a=new it(r,s),o=t.minFilter;return t.minFilter===Sr&&(t.minFilter=Vn),new lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},fu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lo(1,10,null),this._boxMesh=new it(new oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Yr||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function du(n,e,t){return new yl(n,{minFilter:Sr,generateMipmaps:e,type:sr,colorSpace:Js,depthBuffer:t})}function po(n,e,t){return new br({name:n,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:si,blending:Qs,depthTest:!1,depthWrite:!1})}function rg(n){return po(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sg(n){return po(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kb=256,ag=256,jb=512,Qd=class{constructor(e){this._cubeMapGenerator=new fu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(cu(6/s),16),Kb),o=Math.min(2*a,ag),c=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(s*s-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=du(a,!1,!1),i.texture.minFilter=Vn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qb());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Yr||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(cu(r),ag),jb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=du(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qb(){return po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ar={basic:{uniforms:jn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:jn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:jn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:jn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:jn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:jn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:jn([Re.points,Re.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:jn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:jn([Re.common,Re.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:jn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:jn([Re.sprite,Re.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:jn([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:jn([Re.lights,Re.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ar.physical={uniforms:jn([Ar.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var hu={r:0,b:0,g:0},ew=new Ot,Ag=new nt;Ag.set(-1,0,0,0,1,0,0,0,1);function tw(n,e,t,i,r,s){let a=new Dt(0),o=r===!0?0:1,c,h,f=null,d=0,u=null,p=new WeakMap,g=null;function S(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Yr||x===ws||x===cl||x===hl)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=v(P):T=e.get(T)}return T}function v(P){let T=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let A=P.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==A){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new Qd(n)),x.renderTarget=g.fromTexture(T,A,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function m(P){let T=!1,x=S(P);x===null?I(a,o):x&&x.isColor&&(I(x,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(P,T){let x=S(T);x&&x.isCubeTexture?(h===void 0&&(h=new it(new oo(1,1,1),new br({name:"BackgroundCubeMaterial",uniforms:ia(Ar.backgroundCube.uniforms),vertexShader:Ar.backgroundCube.vertexShader,fragmentShader:Ar.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,B,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ew.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ag),h.material.toneMapped=wt.getTransfer(x.colorSpace)!==zt,(f!==x||d!==x.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=x,d=x.version,u=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new it(new rl(2,2),new br({name:"BackgroundMaterial",uniforms:ia(Ar.background.uniforms),vertexShader:Ar.background.vertexShader,fragmentShader:Ar.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=wt.getTransfer(x.colorSpace)!==zt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function I(P,T){P.getRGB(hu,Gd(n)),t.buffers.color.setClear(hu.r,hu.g,hu.b,T,s)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,I(a,o)},render:m,addToRenderList:M,dispose:R}}function nw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(O,J,z,X,K){let ie=!1,Y=d(O,X,z,J);s!==Y&&(s=Y,h(s.object)),ie=p(O,X,z,K),ie&&g(O,X,z,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,R(O,J,z,X),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function d(O,J,z,X){let K=X.wireframe===!0,ie=i[J.id];ie===void 0&&(ie={},i[J.id]=ie);let Y=O.isInstancedMesh===!0?O.id:0,ae=ie[Y];ae===void 0&&(ae={},ie[Y]=ae);let $=ae[z.id];$===void 0&&($={},ae[z.id]=$);let oe=$[K];return oe===void 0&&(oe=u(c()),$[K]=oe),oe}function u(O){let J=[],z=[],X=[];for(let K=0;K<t;K++)J[K]=0,z[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:z,attributeDivisors:X,object:O,attributes:{},index:null}}function p(O,J,z,X){let K=s.attributes,ie=J.attributes,Y=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Ce=K[$],Fe=ie[$];if(Fe===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Fe=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Fe=O.instanceColor)),Ce===void 0||Ce.attribute!==Fe||Fe&&Ce.data!==Fe.data)return!0;Y++}return s.attributesNum!==Y||s.index!==X}function g(O,J,z,X){let K={},ie=J.attributes,Y=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Ce=ie[$];Ce===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Ce=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Ce=O.instanceColor));let Fe={};Fe.attribute=Ce,Ce&&Ce.data&&(Fe.data=Ce.data),K[$]=Fe,Y++}s.attributes=K,s.attributesNum=Y,s.index=X}function S(){let O=s.newAttributes;for(let J=0,z=O.length;J<z;J++)O[J]=0}function v(O){m(O,0)}function m(O,J){let z=s.newAttributes,X=s.enabledAttributes,K=s.attributeDivisors;z[O]=1,X[O]===0&&(n.enableVertexAttribArray(O),X[O]=1),K[O]!==J&&(n.vertexAttribDivisor(O,J),K[O]=J)}function M(){let O=s.newAttributes,J=s.enabledAttributes;for(let z=0,X=J.length;z<X;z++)J[z]!==O[z]&&(n.disableVertexAttribArray(z),J[z]=0)}function I(O,J,z,X,K,ie,Y){Y===!0?n.vertexAttribIPointer(O,J,z,K,ie):n.vertexAttribPointer(O,J,z,X,K,ie)}function R(O,J,z,X){S();let K=X.attributes,ie=z.getAttributes(),Y=J.defaultAttributeValues;for(let ae in ie){let $=ie[ae];if($.location>=0){let oe=K[ae];if(oe===void 0&&(ae==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),ae==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let Ce=oe.normalized,Fe=oe.itemSize,lt=e.get(oe);if(lt===void 0)continue;let te=lt.buffer,we=lt.type,ke=lt.bytesPerElement,Ye=we===n.INT||we===n.UNSIGNED_INT||oe.gpuType===Eh;if(oe.isInterleavedBufferAttribute){let Me=oe.data,rt=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,un=oe.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Je=0;Je<$.locationSize;Je++)m($.location+Je,Me.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Je=0;Je<$.locationSize;Je++)v($.location+Je);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Je=0;Je<$.locationSize;Je++)I($.location+Je,Fe/$.locationSize,we,Ce,rt*ke,(un+Fe/$.locationSize*Je)*ke,Ye)}else{if(oe.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)m($.location+Me,oe.meshPerAttribute);O.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Me=0;Me<$.locationSize;Me++)v($.location+Me);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Me=0;Me<$.locationSize;Me++)I($.location+Me,Fe/$.locationSize,we,Ce,Fe*ke,Fe/$.locationSize*Me*ke,Ye)}}else if(Y!==void 0){let Ce=Y[ae];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv($.location,Ce);break;case 3:n.vertexAttrib3fv($.location,Ce);break;case 4:n.vertexAttrib4fv($.location,Ce);break;default:n.vertexAttrib1fv($.location,Ce)}}}}M()}function P(){B();for(let O in i){let J=i[O];for(let z in J){let X=J[z];for(let K in X){let ie=X[K];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete X[K]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let J=i[O.id];for(let z in J){let X=J[z];for(let K in X){let ie=X[K];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete X[K]}}delete i[O.id]}function x(O){for(let J in i){let z=i[J];for(let X in z){let K=z[X];if(K[O.id]===void 0)continue;let ie=K[O.id];for(let Y in ie)f(ie[Y].object),delete ie[Y];delete K[O.id]}}}function A(O){for(let J in i){let z=i[J],X=O.isInstancedMesh===!0?O.id:0,K=z[X];if(K!==void 0){for(let ie in K){let Y=K[ie];for(let ae in Y)f(Y[ae].object),delete Y[ae];delete K[ie]}delete z[X],Object.keys(z).length===0&&delete i[J]}}}function B(){U(),a=!0,s!==r&&(s=r,h(s.object))}function U(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:v,disableUnusedAttributes:M}}function iw(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function o(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function rw(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Ri&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ei&&x!==Gi&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=c(h);f!==h&&(tt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:R,maxSamples:P,samples:T}}function sw(n){let e=this,t=null,i=0,r=!1,s=!1,a=new ir,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,S=d.clipIntersection,v=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!v)s?f(null):h();else{let M=s?0:i,I=M*4,R=m.clippingState||null;c.value=R,R=f(g,u,I,p);for(let P=0;P!==I;++P)R[P]=t[P];m.clippingState=R,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let S=d!==null?d.length:0,v=null;if(S!==0){if(v=c.value,g!==!0||v===null){let m=p+S*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(v===null||v.length<m)&&(v=new Float32Array(m));for(let I=0,R=p;I!==S;++I,R+=4)a.copy(d[I]).applyMatrix4(M,o),a.normal.toArray(v,R),v[R+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}var og=256,aw=3,ow=20,Eg=256,Rg=16,lw=3,cw=new V,hw=new Dt,pu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=cw}=s,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(hw));let v=new lo(i,r,f);return v.position.copy(o),v.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=g,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(og,cu(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===ws?this._setSize(e.image.length===0?og:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=du(e,!1,!1),i=Math.log2(e)-aw;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=du(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uw(),this._integrationMaterial=fw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Rg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-lw)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Eg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dw());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function uw(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eg}u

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
	`)}function fw(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rg}},`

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
	`)}function dw(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ow}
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
	`)}function pw(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===cl||p===hl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let S=new yl(g.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",h),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===cl||p===hl,S=p===Yr||p===ws;if(g||S){let v=t.get(u),m=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new pu(n)),v=g?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),v.texture;if(v!==void 0)return v.texture;{let M=u.image;return g&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new pu(n)),v=g?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,t.set(u,v),u.addEventListener("dispose",f),v.texture):null}}}return u}function o(u,p){return p===cl?u.mapping=Yr:p===hl&&(u.mapping=ws),u}function c(u){let p=0,g=6;for(let S=0;S<g;S++)u[S]!==void 0&&p++;return p===g}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function mw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&vr("WebGLRenderer: "+i+" extension not supported."),r}}}function gw(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let S=s.get(g);S&&(e.remove(S),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function f(g){let S=g.attributes;for(let v in S)e.update(S[v],n.ARRAY_BUFFER)}function d(g){let S=g.index,v=g.attributes.position,m=0;if(v===void 0)return;let M=S!==null?S.count:v.count-1,I=v.count>=65535?Qo:jo,R=new I(Math.ceil(M/3)*6,1),P=R.array;if(S!==null){let x=S.array;m=S.version;for(let A=0,B=0;A<M;A+=3){let U=x[A+0],O=x[A+1],J=x[A+2];P[B++]=U,P[B++]=O,P[B++]=O,P[B++]=J,P[B++]=J,P[B++]=U}}else{m=v.version;for(let x=0,A=0;x<M;x+=3){let B=x+0,U=x+1,O=x+2;P[A++]=B,P[A++]=U,P[A++]=U,P[A++]=O,P[A++]=O,P[A++]=B}}R.version=m;let T=s.get(g);T&&e.remove(T),s.set(g,R)}function u(g){let S=s.get(g);if(S){let v=g.index;v!==null&&S.version<v.version&&d(g)}else d(g);return s.get(g)}function p(){for(let g in r){let S=r[g].deref();S!==void 0&&c(S)}}return{get:h,update:f,getWireframeAttribute:u,dispose:p}}function vw(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let S=0;for(let v=0;v<p;v++)S+=u[v];t.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function xw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function _w(n,e,t){let i=new WeakMap,r=new Qt;function s(a,o,c){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let B=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),S===!0&&(I=3);let R=o.attributes.position.count*I,P=1;R>e.maxTextureSize&&(P=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let T=new Float32Array(R*P*4*d),x=new Jo(T,R,P,d);x.type=Gi,x.needsUpdate=!0;let A=I*4;for(let U=0;U<d;U++){let O=v[U],J=m[U],z=M[U],X=R*P*4*U;for(let K=0;K<O.count;K++){let ie=K*A;p===!0&&(r.fromBufferAttribute(O,K),T[X+ie+0]=r.x,T[X+ie+1]=r.y,T[X+ie+2]=r.z,T[X+ie+3]=0),g===!0&&(r.fromBufferAttribute(J,K),T[X+ie+4]=r.x,T[X+ie+5]=r.y,T[X+ie+6]=r.z,T[X+ie+7]=0),S===!0&&(r.fromBufferAttribute(z,K),T[X+ie+8]=r.x,T[X+ie+9]=r.y,T[X+ie+10]=r.z,T[X+ie+11]=z.itemSize===4?r.w:1)}}u={count:d,texture:x,size:new Mt(R,P)},i.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<h.length;S++)p+=h[S];let g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function yw(n,e,t,i,r){let s=new WeakMap;function a(h){let f=r.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function o(){s=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var bw={[yd]:"LINEAR_TONE_MAPPING",[bd]:"REINHARD_TONE_MAPPING",[wd]:"CINEON_TONE_MAPPING",[Sd]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[Md]:"CUSTOM_TONE_MAPPING"};function ww(n,e,t,i,r,s){let a=new Ti(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,f=new fi;f.setAttribute("position",new Vi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Vi([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new it(f,d),p=new Sh(-1,1,1,-1,0,1),g=null,S=null,v=!1,m,M=null,I=[],R=!1,P=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),c!==null&&c.setSize(T,x);for(let A=0;A<I.length;A++){let B=I[A];B.setSize&&B.setSize(T,x)}},this.setEffects=function(T){I=T,R=I.length>0&&I[0].isRenderPass===!0;let x=a.width,A=a.height;I.length>0&&o===null&&(o=new Ti(x,A,{type:sr,depthBuffer:!1,stencilBuffer:!1}),c=new Ti(x,A,{type:sr,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&I.some(U=>U.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&h===null&&(h=new qr(x,A),s===!0&&(h.format=Mr,h.type=na)),a.dispose(),a.depthTexture=B?h:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let U=0;U<I.length;U++){let O=I[U];O.setSize&&O.setSize(x,A),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(T,x){if(v||T.toneMapping===wr&&I.length===0)return!1;if(M=x,x!==null){let A=x.width,B=x.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return R===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=wr,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,v=!0;let x=performance.now(),A=(x-P)/1e3;P=x;let B=a,U=o;for(let O=0;O<I.length;O++){let J=I[O];J.enabled!==!1&&(J.render(T,U,B,A),J.needsSwap!==!1&&(B=U,U=U===o?c:o))}if(g!==T.outputColorSpace||S!==T.toneMapping){g=T.outputColorSpace,S=T.toneMapping,d.defines={},wt.getTransfer(g)===zt&&(d.defines.SRGB_TRANSFER="");let O=bw[S];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(M),T.render(u,p),M=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}var Cg=new Gn,Ig=new qr(1,1),Pg=new nl(1),Lg=new Jo,Dg=new ch,Ng=new tl,lg=[],cg=[],hg=new Float32Array(16),ug=new Float32Array(9),fg=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=lg[r];if(s===void 0&&(s=new Float32Array(r),lg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Rn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gu(n,e){let t=cg[e];t===void 0&&(t=new Int32Array(e),cg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2fv(this.addr,e),Cn(t,e)}}function Tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;n.uniform3fv(this.addr,e),Cn(t,e)}}function Aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4fv(this.addr,e),Cn(t,e)}}function Ew(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;fg.set(i),n.uniformMatrix2fv(this.addr,!1,fg),Cn(t,i)}}function Rw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;ug.set(i),n.uniformMatrix3fv(this.addr,!1,ug),Cn(t,i)}}function Cw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Rn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,i))return;hg.set(i),n.uniformMatrix4fv(this.addr,!1,hg),Cn(t,i)}}function Iw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2iv(this.addr,e),Cn(t,e)}}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3iv(this.addr,e),Cn(t,e)}}function Dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4iv(this.addr,e),Cn(t,e)}}function Nw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;n.uniform2uiv(this.addr,e),Cn(t,e)}}function Fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;n.uniform3uiv(this.addr,e),Cn(t,e)}}function kw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;n.uniform4uiv(this.addr,e),Cn(t,e)}}function vu(n){return n.version===0&&(n.compareFunction=Bd,n.needsUpdate=!0),n}function Ow(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=vu(Ig):s=Cg,t.setTexture2D(e||s,r)}function Bw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Dg,r)}function zw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=vu(Pg):s=Ng,t.setTextureCube(e||s,r)}function Vw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Lg,r)}function Gw(n){switch(n){case 5126:return Sw;case 35664:return Mw;case 35665:return Tw;case 35666:return Aw;case 35674:return Ew;case 35675:return Rw;case 35676:return Cw;case 5124:case 35670:return Iw;case 35667:case 35671:return Pw;case 35668:case 35672:return Lw;case 35669:case 35673:return Dw;case 5125:return Nw;case 36294:return Uw;case 36295:return Fw;case 36296:return kw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ow;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return Vw}}function Hw(n,e){n.uniform1fv(this.addr,e)}function Ww(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function qw(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function Xw(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function Yw(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zw(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jw(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function $w(n,e){n.uniform1iv(this.addr,e)}function Kw(n,e){n.uniform2iv(this.addr,e)}function jw(n,e){n.uniform3iv(this.addr,e)}function Qw(n,e){n.uniform4iv(this.addr,e)}function eS(n,e){n.uniform1uiv(this.addr,e)}function tS(n,e){n.uniform2uiv(this.addr,e)}function nS(n,e){n.uniform3uiv(this.addr,e)}function iS(n,e){n.uniform4uiv(this.addr,e)}function rS(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);Rn(i,s)||(n.uniform1iv(this.addr,s),Cn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=vu(Ig):a=Cg;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function sS(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);Rn(i,s)||(n.uniform1iv(this.addr,s),Cn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Dg,s[a])}function aS(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);Rn(i,s)||(n.uniform1iv(this.addr,s),Cn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=vu(Pg):a=Ng;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function oS(n,e,t){let i=this.cache,r=e.length,s=gu(t,r);Rn(i,s)||(n.uniform1iv(this.addr,s),Cn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Lg,s[a])}function lS(n){switch(n){case 5126:return Hw;case 35664:return Ww;case 35665:return qw;case 35666:return Xw;case 35674:return Yw;case 35675:return Zw;case 35676:return Jw;case 5124:case 35670:return $w;case 35667:case 35671:return Kw;case 35668:case 35672:return jw;case 35669:case 35673:return Qw;case 5125:return eS;case 36294:return tS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return oS}}var ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Gw(t.type)}},tp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lS(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Kd=/(\w+)(\])?(\[|\.)?/g;function dg(n,e){n.seq.push(e),n.map[e.id]=e}function cS(n,e,t){let i=n.name,r=i.length;for(Kd.lastIndex=0;;){let s=Kd.exec(i),a=Kd.lastIndex,o=s[1],c=s[2]==="]",h=s[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===r){dg(t,h===void 0?new ep(o,n,e):new tp(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new np(o),dg(t,d)),t=d}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);cS(o,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function pg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hS=37297,uS=0;function fS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var mg=new nt;function dS(n){wt._getMatrix(mg,wt.workingColorSpace,n);let e=`mat3( ${mg.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(n)){case Xo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function gg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+fS(n.getShaderSource(e),o)}else return s}function pS(n,e){let t=dS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mS={[yd]:"Linear",[bd]:"Reinhard",[wd]:"Cineon",[Sd]:"ACESFilmic",[Td]:"AgX",[Ad]:"Neutral",[Md]:"Custom"};function gS(n,e){let t=mS[e];return t===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uu=new V;function vS(){wt.getLuminanceCoefficients(uu);let n=uu.x.toFixed(4),e=uu.y.toFixed(4),t=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_l).join(`
`)}function _S(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function _l(n){return n!==""}function vg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(n){return n.replace(bS,wS)}function wS(n,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}var SS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _g(n){return n.replace(SS,MS)}function MS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var TS={[ll]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function AS(n){return TS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ES={[ws]:"ENVMAP_MODE_REFRACTION"};function RS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ES[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CS={[_d]:"ENVMAP_BLENDING_MULTIPLY",[O0]:"ENVMAP_BLENDING_MIX",[B0]:"ENVMAP_BLENDING_ADD"};function IS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":CS[n.combine]||"ENVMAP_BLENDING_NONE"}function PS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,c=AS(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=RS(t),d=IS(t),u=xS(t),p=_S(s),g=r.createProgram(),S,v,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_l).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_l).join(`
`),v.length>0&&(v+=`
`)):(S=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_l).join(`
`),v=[yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wr?"#define TONE_MAPPING":"",t.toneMapping!==wr?vt.tonemapping_pars_fragment:"",t.toneMapping!==wr?gS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,pS("linearToOutputTexel",t.outputColorSpace),vS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_l).join(`
`)),a=ip(a),a=vg(a,t),a=xg(a,t),o=ip(o),o=vg(o,t),o=xg(o,t),a=_g(a),o=_g(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",t.glslVersion===Ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=m+S+a,I=m+v+o,R=pg(r,r.VERTEX_SHADER,M),P=pg(r,r.FRAGMENT_SHADER,I);r.attachShader(g,R),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(U){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(g)||"",J=r.getShaderInfoLog(R)||"",z=r.getShaderInfoLog(P)||"",X=O.trim(),K=J.trim(),ie=z.trim(),Y=!0,ae=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,R,P);else{let $=gg(r,R,"vertex"),oe=gg(r,P,"fragment");$e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+$+`
`+oe)}else X!==""?tt("WebGLProgram: Program Info Log:",X):(K===""||ie==="")&&(ae=!1);ae&&(U.diagnostics={runnable:Y,programLog:X,vertexShader:{log:K,prefix:S},fragmentShader:{log:ie,prefix:v}})}r.deleteShader(R),r.deleteShader(P),x=new fo(r,g),A=yS(r,g)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,hS)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=P,this}var LS=0,rp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sp(e),t.set(e,i)),i}},sp=class{constructor(e){this.id=LS++,this.code=e,this.usedTimes=0}};function DS(n){return n===Ss||n===ml||n===gl}function NS(n,e,t,i,r,s){let a=new io,o=new rp,c=new Set,h=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,A,B,U,O,J){let z=U.fog,X=O.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,ie=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||K,ie),ae=u[x.type],$=i.precision;x.precision!==null&&($=i.getMaxPrecision(x.precision),$!==x.precision&&tt("WebGLProgram.getParameters:",x.precision,"not supported, using",$,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ce=oe!==void 0?oe.length:0,Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let lt,te,we,ke;if(ae){let Ee=Ar[ae];lt=Ee.vertexShader,te=Ee.fragmentShader}else{lt=x.vertexShader,te=x.fragmentShader;let Ee=o.getVertexShaderStage(x),gt=o.getFragmentShaderStage(x);o.update(x,Ee,gt),we=Ee.id,ke=gt.id}let Ye=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),rt=O.isInstancedMesh===!0,un=O.isBatchedMesh===!0,Je=!!x.map,Ut=!!x.matcap,Wt=!!Y,At=Wt&&Y.isPMREMTexture===!0,Bn=!!x.aoMap,fn=!!x.lightMap,Ui=!!x.bumpMap&&x.wireframe===!1,tn=!!x.normalMap,$i=!!x.displacementMap,zn=!!x.emissiveMap,bi=!!x.metalnessMap,Fi=!!x.roughnessMap,ki=x.anisotropy>0,k=x.clearcoat>0,Oi=x.diffuseRoughness>0,nn=x.dispersion>0,rn=x.retroreflectivity>0,xe=x.iridescence>0,An=x.sheen>0,Ke=x.transmission>0,st=ki&&!!x.anisotropyMap,C=k&&!!x.clearcoatMap,y=k&&!!x.clearcoatNormalMap,G=k&&!!x.clearcoatRoughnessMap,le=Oi&&!!x.diffuseRoughnessMap,re=xe&&!!x.iridescenceMap,ge=xe&&!!x.iridescenceThicknessMap,_e=An&&!!x.sheenColorMap,Q=An&&!!x.sheenRoughnessMap,ee=!!x.specularMap,ve=!!x.specularColorMap,Oe=!!x.specularIntensityMap,D=Ke&&!!x.transmissionMap,j=Ke&&!!x.thicknessMap,ce=!!x.gradientMap,pe=!!x.alphaMap,Se=x.alphaTest>0,Ae=!!x.alphaHash,je=!!x.extensions,he=wr;x.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(he=n.toneMapping);let dt=At?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,We={shaderID:ae,shaderType:x.type,shaderName:x.name,vertexShader:lt,fragmentShader:te,defines:x.defines,customVertexShaderID:we,customFragmentShaderID:ke,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:$,batching:un,batchingColor:un&&O._colorsTexture!==null,instancing:rt,instancingColor:rt&&O.instanceColor!==null,instancingMorph:rt&&O.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Je,matcap:Ut,envMap:Wt,envMapMode:Wt&&Y.mapping,envMapPMREM:At,envMapMaxLod:At?dt.length-1:null,envMapSize:At?dt[0].width:null,aoMap:Bn,lightMap:fn,bumpMap:Ui,normalMap:tn,displacementMap:$i,emissiveMap:zn,normalMapObjectSpace:tn&&x.normalMapType===G0,normalMapTangentSpace:tn&&x.normalMapType===Fd,packedNormalMap:tn&&x.normalMapType===Fd&&DS(x.normalMap.format),metalnessMap:bi,roughnessMap:Fi,anisotropy:ki,anisotropyMap:st,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Oi,diffuseRoughnessMap:le,dispersion:nn,retroreflection:rn,iridescence:xe,iridescenceMap:re,iridescenceThicknessMap:ge,sheen:An,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:ve,specularIntensityMap:Oe,transmission:Ke,transmissionMap:D,thicknessMap:j,gradientMap:ce,opaque:x.transparent===!1&&x.blending===ho&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:Ae,combine:x.combine,mapUv:Je&&p(x.map.channel),aoMapUv:Bn&&p(x.aoMap.channel),lightMapUv:fn&&p(x.lightMap.channel),bumpMapUv:Ui&&p(x.bumpMap.channel),normalMapUv:tn&&p(x.normalMap.channel),displacementMapUv:$i&&p(x.displacementMap.channel),emissiveMapUv:zn&&p(x.emissiveMap.channel),metalnessMapUv:bi&&p(x.metalnessMap.channel),roughnessMapUv:Fi&&p(x.roughnessMap.channel),anisotropyMapUv:st&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(x.sheenRoughnessMap.channel),specularMapUv:ee&&p(x.specularMap.channel),specularColorMapUv:ve&&p(x.specularColorMap.channel),specularIntensityMapUv:Oe&&p(x.specularIntensityMap.channel),transmissionMapUv:D&&p(x.transmissionMap.channel),thicknessMapUv:j&&p(x.thicknessMap.channel),alphaMapUv:pe&&p(x.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(tn||ki),vertexNormals:!!X.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(Je||pe),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||X.attributes.normal===void 0&&tn===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Fe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Je&&x.map.isVideoTexture===!0&&wt.getTransfer(x.map.colorSpace)===zt,decodeVideoTextureEmissive:zn&&x.emissiveMap.isVideoTexture===!0&&wt.getTransfer(x.emissiveMap.colorSpace)===zt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ai,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||un)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function S(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)A.push(B),A.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(v(A,x),m(A,x)),A.push(x.customProgramCacheKey),A.join()}function v(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function m(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let A=u[x.type],B;if(A){let U=Ar[A];B=tg.clone(U.uniforms)}else B=x.uniforms;return B}function I(x,A){let B=f.get(A);return B!==void 0?++B.usedTimes:(B=new PS(n,A,x,r),h.push(B),f.set(A,B)),B}function R(x){if(--x.usedTimes===0){let A=h.indexOf(x);h[A]=h[h.length-1],h.pop(),f.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:M,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:T}}function US(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function FS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function bg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,S,v,m){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:v,group:m},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=v,M.group=m),e++,M}function c(u,p,g,S,v,m,M){M.reversedDepth===!0&&(v=-v);let I=o(u,p,g,S,v,m);g.transmission>0?i.push(I):g.transparent===!0?r.push(I):t.push(I)}function h(u,p,g,S,v,m){let M=o(u,p,g,S,v,m);g.transmission>0?i.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||FS),i.length>1&&i.sort(p||bg),r.length>1&&r.sort(p||bg)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:h,finish:d,sort:f}}function kS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new wg,n.set(i,[a])):r>=s.length?(a=new wg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function OS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Dt};break;case"SpotLight":t={position:new V,direction:new V,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":t={color:new Dt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function BS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zS=0;function VS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function GS(n){let e=new OS,t=BS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Ot,a=new Ot;function o(h){let f=0,d=0,u=0,p=0,g=0,S=0,v=0,m=0,M=0,I=0,R=0,P=0,T=0,x=0,A=0,B=0;h.sort(VS);for(let O=0,J=h.length;O<J;O++){let z=h[O],X=z.color,K=z.intensity,ie=z.distance,Y=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ss?Y=z.shadow.map.texture:Y=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=X.r*K,d+=X.g*K,u+=X.b*K;else if(z.isSunLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=oe,i.sunShadowMap[g]=Y;let Ce=$.getViewportCount();for(let Fe=0;Fe<Ce;Fe++)i.sunShadowMatrix[S+Fe]=$.getMatrix(Fe),i.sunShadowCascade[S+Fe]=$._cascadeData[Fe];S+=Ce,g++}i.sun[p]=ae,p++}else if(z.isDirectionalLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.directionalShadow[v]=oe,i.directionalShadowMap[v]=Y,i.directionalShadowMatrix[v]=z.shadow.matrix,P++}i.directional[v]=ae,v++}else if(z.isSpotLight){let ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(X).multiplyScalar(K),ae.distance=ie,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,i.spot[M]=ae;let $=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,$.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[M]=$.matrix,z.castShadow){let oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.spotShadow[M]=oe,i.spotShadowMap[M]=Y,x++}M++}else if(z.isRectAreaLight){let ae=e.get(z);ae.color.copy(X).multiplyScalar(K),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),i.rectArea[I]=ae,I++}else if(z.isPointLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,oe.shadowCameraNear=$.camera.near,oe.shadowCameraFar=$.camera.far,i.pointShadow[m]=oe,i.pointShadowMap[m]=Y,i.pointShadowMatrix[m]=z.shadow.matrix,T++}i.point[m]=ae,m++}else if(z.isHemisphereLight){let ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(K),ae.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[R]=ae,R++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==p||U.directionalLength!==v||U.pointLength!==m||U.spotLength!==M||U.rectAreaLength!==I||U.hemiLength!==R||U.numSunShadows!==g||U.numDirectionalShadows!==P||U.numPointShadows!==T||U.numSpotShadows!==x||U.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=v,i.spot.length=M,i.rectArea.length=I,i.point.length=m,i.hemi.length=R,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,U.sunLength=p,U.directionalLength=v,U.pointLength=m,U.spotLength=M,U.rectAreaLength=I,U.hemiLength=R,U.numSunShadows=g,U.numDirectionalShadows=P,U.numPointShadows=T,U.numSpotShadows=x,U.numSpotMaps=A,i.version=zS++)}function c(h,f){let d=0,u=0,p=0,g=0,S=0,v=0,m=f.matrixWorldInverse;for(let M=0,I=h.length;M<I;M++){let R=h[M];if(R.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),d++}else if(R.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),u++}else if(R.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),g++}else if(R.isRectAreaLight){let P=i.rectArea[S];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(R.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(R.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),p++}else if(R.isHemisphereLight){let P=i.hemi[v];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),v++}}}return{setup:o,setupView:c,state:i}}function Sg(n){let e=new GS(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function HS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new Sg(n),e.set(r,[o])):s>=a.length?(o=new Sg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var WS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qS=`uniform sampler2D shadow_pass;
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
}`,XS=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],YS=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Mg=new Ot,xl=new V,jd=new V;function ZS(n,e,t){let i=new js,r=new Mt,s=new Mt,a=new Qt,o=new uh,c=new fh,h={},f=t.maxTextureSize,d={[bs]:si,[si]:bs,[ai]:ai},u=new br({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:WS,fragmentShader:qS}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new fi;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new it(g,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ll;let m=this.type;this.render=function(T,x,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;this.type===_0&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ll);let B=n.getRenderTarget(),U=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),J=n.state;J.setBlending(Qs),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let z=m!==this.type;z&&x.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(K=>K.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,K=T.length;X<K;X++){let ie=T[X],Y=ie.shadow;if(Y===void 0){tt("WebGLShadowMap:",ie,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let ae=Y.getFrameExtents();r.multiply(ae),s.copy(Y.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ae.x),r.x=s.x*ae.x,Y.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ae.y),r.y=s.y*ae.y,Y.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=$,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===co){if(ie.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Ti(r.x,r.y,{format:Ss,type:sr,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),Y.map.texture.name=ie.name+".shadowMap",Y.map.depthTexture=new qr(r.x,r.y,Gi),Y.map.depthTexture.name=ie.name+".shadowMapDepth",Y.map.depthTexture.format=xr,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=on,Y.map.depthTexture.magFilter=on}else ie.isPointLight?(Y.map=new yl(r.x),Y.map.depthTexture=new nl(r.x,rr)):(Y.map=new Ti(r.x,r.y),Y.map.depthTexture=new qr(r.x,r.y,rr)),Y.map.depthTexture.name=ie.name+".shadowMap",Y.map.depthTexture.format=xr,this.type===ll?(Y.map.depthTexture.compareFunction=$?Od:kd,Y.map.depthTexture.minFilter=Vn,Y.map.depthTexture.magFilter=Vn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=on,Y.map.depthTexture.magFilter=on);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let oe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();ie.isPointLight!==!0&&Y.updateMatrices(ie,A);let Ce=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:A.layers;for(let Fe=0;Fe<oe;Fe++){let lt=Y.getCamera(Fe);if(ie.isPointLight){let te=Y.camera,we=Y.matrix,ke=ie.distance||te.far;ke!==te.far&&(te.far=ke,te.updateProjectionMatrix()),xl.setFromMatrixPosition(ie.matrixWorld),te.position.copy(xl),jd.copy(te.position),jd.add(XS[Fe]),te.up.copy(YS[Fe]),te.lookAt(jd),te.updateMatrixWorld(),we.makeTranslation(-xl.x,-xl.y,-xl.z),Mg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Mg,te.coordinateSystem,te.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Fe),n.clear();else{Fe===0&&(n.setRenderTarget(Y.map),n.clear());let te=Y.getViewport(Fe);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),J.viewport(a)}i=Y.getFrustum(Fe),R(x,A,lt,ie,Ce,this.type)}Y.isPointLightShadow!==!0&&this.type===co&&M(Y,A),Y.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(B,U,O)};function M(T,x){let A=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ti(r.x,r.y,{format:Ss,type:sr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(x,null,A,u,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(x,null,A,p,S,null)}function I(T,x,A,B){let U=null,O=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)U=O;else if(U=A.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let J=U.uuid,z=x.uuid,X=h[J];X===void 0&&(X={},h[J]=X);let K=X[z];K===void 0&&(K=U.clone(),X[z]=K,x.addEventListener("dispose",P)),U=K}if(U.visible=x.visible,U.wireframe=x.wireframe,B===co?U.side=x.shadowSide!==null?x.shadowSide:x.side:U.side=x.shadowSide!==null?x.shadowSide:d[x.side],U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,A.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let J=n.properties.get(U);J.light=A}return U}function R(T,x,A,B,U,O){if(T.visible===!1)return;if(T.layers.test(U)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===co)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let X=e.update(T),K=T.material;if(Array.isArray(K)){let ie=X.groups;for(let Y=0,ae=ie.length;Y<ae;Y++){let $=ie[Y],oe=K[$.materialIndex];if(oe&&oe.visible){let Ce=I(T,oe,B,O);T.onBeforeShadow(n,T,x,A,X,Ce,$),n.renderBufferDirect(A,null,X,Ce,T,$),T.onAfterShadow(n,T,x,A,X,Ce,$)}}}else if(K.visible){let ie=I(T,K,B,O);T.onBeforeShadow(n,T,x,A,X,ie,null),n.renderBufferDirect(A,null,X,ie,T,null),T.onAfterShadow(n,T,x,A,X,ie,null)}}let z=T.children;for(let X=0,K=z.length;X<K;X++)R(z[X],x,A,B,U,O)}function P(T){T.target.removeEventListener("dispose",P);for(let A in h){let B=h[A],U=T.target.uuid;U in B&&(B[U].dispose(),delete B[U])}}}function JS(n,e){function t(){let D=!1,j=new Qt,ce=null,pe=new Qt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!D&&(n.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){D=Se},setClear:function(Se,Ae,je,he,dt){dt===!0&&(Se*=he,Ae*=he,je*=he),j.set(Se,Ae,je,he),pe.equals(j)===!1&&(n.clearColor(Se,Ae,je,he),pe.copy(j))},reset:function(){D=!1,ce=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,ce=null,pe=null,Se=null;return{setReversed:function(Ae){if(j!==Ae){let je=e.get("EXT_clip_control");Ae?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),j=Ae;let he=Se;Se=null,this.setClear(he)}},getReversed:function(){return j},setTest:function(Ae){Ae?Me(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(Ae){ce!==Ae&&!D&&(n.depthMask(Ae),ce=Ae)},setFunc:function(Ae){if(j&&(Ae=Q0[Ae]),pe!==Ae){switch(Ae){case Kc:n.depthFunc(n.NEVER);break;case jc:n.depthFunc(n.ALWAYS);break;case Qc:n.depthFunc(n.LESS);break;case Qa:n.depthFunc(n.LEQUAL);break;case eh:n.depthFunc(n.EQUAL);break;case th:n.depthFunc(n.GEQUAL);break;case nh:n.depthFunc(n.GREATER);break;case ih:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Ae}},setLocked:function(Ae){D=Ae},setClear:function(Ae){Se!==Ae&&(Se=Ae,j&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){D=!1,ce=null,pe=null,Se=null,j=!1}}}function r(){let D=!1,j=null,ce=null,pe=null,Se=null,Ae=null,je=null,he=null,dt=null;return{setTest:function(We){D||(We?Me(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(We){j!==We&&!D&&(n.stencilMask(We),j=We)},setFunc:function(We,Ee,gt){(ce!==We||pe!==Ee||Se!==gt)&&(n.stencilFunc(We,Ee,gt),ce=We,pe=Ee,Se=gt)},setOp:function(We,Ee,gt){(Ae!==We||je!==Ee||he!==gt)&&(n.stencilOp(We,Ee,gt),Ae=We,je=Ee,he=gt)},setLocked:function(We){D=We},setClear:function(We){dt!==We&&(n.clearStencil(We),dt=We)},reset:function(){D=!1,j=null,ce=null,pe=null,Se=null,Ae=null,je=null,he=null,dt=null}}}let s=new t,a=new i,o=new r,c={},h=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],S=null,v=!1,m=null,M=null,I=null,R=null,P=null,T=null,x=null,A=new Dt(0,0,0),B=0,U=!1,O=null,J=null,z=null,X=null,K=null,ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ae=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),Y=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),Y=ae>=2);let oe=null,Ce={},Fe=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),te=new Qt().fromArray(Fe),we=new Qt().fromArray(lt);function ke(D,j,ce,pe){let Se=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(D,Ae),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ce;je++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(j+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ae}let Ye={};Ye[n.TEXTURE_2D]=ke(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=ke(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=ke(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=ke(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(Qa),tn(!1),$i(pd),Me(n.CULL_FACE),fn(Qs);function Me(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function rt(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function un(D,j){return D===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[D]===j?!1:(n.bindFramebuffer(D,j),u[D]=j,!0)}function Je(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),u[D]||null}function Ut(D,j){let ce=g,pe=!1;if(D){ce=p.get(j),ce===void 0&&(ce=[],p.set(j,ce));let Se=D.textures;if(ce.length!==Se.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,je=Se.length;Ae<je;Ae++)ce[Ae]=n.COLOR_ATTACHMENT0+Ae;ce.length=Se.length,pe=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ce)}function Wt(D){return S!==D?(n.useProgram(D),S=D,!0):!1}let At={[ta]:n.FUNC_ADD,[b0]:n.FUNC_SUBTRACT,[w0]:n.FUNC_REVERSE_SUBTRACT};At[S0]=n.MIN,At[M0]=n.MAX;let Bn={[T0]:n.ZERO,[A0]:n.ONE,[E0]:n.SRC_COLOR,[vd]:n.SRC_ALPHA,[D0]:n.SRC_ALPHA_SATURATE,[P0]:n.DST_COLOR,[C0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[xd]:n.ONE_MINUS_SRC_ALPHA,[L0]:n.ONE_MINUS_DST_COLOR,[I0]:n.ONE_MINUS_DST_ALPHA,[N0]:n.CONSTANT_COLOR,[U0]:n.ONE_MINUS_CONSTANT_COLOR,[F0]:n.CONSTANT_ALPHA,[k0]:n.ONE_MINUS_CONSTANT_ALPHA};function fn(D,j,ce,pe,Se,Ae,je,he,dt,We){if(D===Qs){v===!0&&(rt(n.BLEND),v=!1);return}if(v===!1&&(Me(n.BLEND),v=!0),D!==y0){if(D!==m||We!==U){if((M!==ta||P!==ta)&&(n.blendEquation(n.FUNC_ADD),M=ta,P=ta),We)switch(D){case ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.ONE,n.ONE);break;case md:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case gd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case md:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gd:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}I=null,R=null,T=null,x=null,A.set(0,0,0),B=0,m=D,U=We}return}Se=Se||j,Ae=Ae||ce,je=je||pe,(j!==M||Se!==P)&&(n.blendEquationSeparate(At[j],At[Se]),M=j,P=Se),(ce!==I||pe!==R||Ae!==T||je!==x)&&(n.blendFuncSeparate(Bn[ce],Bn[pe],Bn[Ae],Bn[je]),I=ce,R=pe,T=Ae,x=je),(he.equals(A)===!1||dt!==B)&&(n.blendColor(he.r,he.g,he.b,dt),A.copy(he),B=dt),m=D,U=!1}function Ui(D,j){D.side===ai?rt(n.CULL_FACE):Me(n.CULL_FACE);let ce=D.side===si;j&&(ce=!ce),tn(ce),D.blending===ho&&D.transparent===!1?fn(Qs):fn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),bi(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function tn(D){O!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),O=D)}function $i(D){D!==v0?(Me(n.CULL_FACE),D!==J&&(D===pd?n.cullFace(n.BACK):D===x0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),J=D}function zn(D){D!==z&&(Y&&n.lineWidth(D),z=D)}function bi(D,j,ce){D?(Me(n.POLYGON_OFFSET_FILL),(X!==j||K!==ce)&&(X=j,K=ce,a.getReversed()&&(j=-j,ce=-ce),n.polygonOffset(j,ce))):rt(n.POLYGON_OFFSET_FILL)}function Fi(D){D?Me(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function ki(D){D===void 0&&(D=n.TEXTURE0+ie-1),oe!==D&&(n.activeTexture(D),oe=D)}function k(D,j,ce){ce===void 0&&(oe===null?ce=n.TEXTURE0+ie-1:ce=oe);let pe=Ce[ce];pe===void 0&&(pe={type:void 0,texture:void 0},Ce[ce]=pe),(pe.type!==D||pe.texture!==j)&&(oe!==ce&&(n.activeTexture(ce),oe=ce),n.bindTexture(D,j||Ye[D]),pe.type=D,pe.texture=j)}function Oi(){let D=Ce[oe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function nn(){try{n.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function rn(){try{n.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function xe(){try{n.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function An(){try{n.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function C(){try{n.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function y(){try{n.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function G(){try{n.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function le(){try{n.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function ge(D,j){d[D]!==j&&(n.pixelStorei(D,j),d[D]=j)}function _e(D){te.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),te.copy(D))}function Q(D){we.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),we.copy(D))}function ee(D,j){let ce=h.get(j);ce===void 0&&(ce=new WeakMap,h.set(j,ce));let pe=ce.get(D);pe===void 0&&(pe=n.getUniformBlockIndex(j,D.name),n.uniformBlockBinding(j,pe,pe),ce.set(D,pe))}function ve(D,j,ce){let Se=h.get(j).get(D);c[Se]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ce),c[Se]=ce)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},oe=null,Ce={},u={},c={},p=new WeakMap,g=[],S=null,v=!1,m=null,M=null,I=null,R=null,P=null,T=null,x=null,A=new Dt(0,0,0),B=0,U=!1,O=null,J=null,z=null,X=null,K=null,te.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Me,disable:rt,bindFramebuffer:un,getBoundFramebuffer:Je,drawBuffers:Ut,useProgram:Wt,setBlending:fn,setMaterial:Ui,setFlipSided:tn,setCullFace:$i,setLineWidth:zn,setPolygonOffset:bi,setScissorTest:Fi,activeTexture:ki,bindTexture:k,unbindTexture:Oi,compressedTexImage2D:nn,compressedTexImage3D:rn,texImage2D:G,texImage3D:le,pixelStorei:ge,getParameter:re,updateUBOMapping:ee,uniformBlockBinding:ve,texStorage2D:C,texStorage3D:y,texSubImage2D:xe,texSubImage3D:An,compressedTexSubImage2D:Ke,compressedTexSubImage3D:st,scissor:_e,viewport:Q,reset:Oe}}function $S(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Mt,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,S=new FinalizationRegistry(C=>g.delete(C)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return v?new OffscreenCanvas(C,y):Zo("canvas")}function M(C,y,G){let le=1,re=st(C);if((re.width>G||re.height>G)&&(le=G/Math.max(re.width,re.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(le*re.width),_e=Math.floor(le*re.height);u===void 0&&(u=m(ge,_e));let Q=y?m(ge,_e):u;return Q.width=ge,Q.height=_e,Q.getContext("2d").drawImage(C,0,0,ge,_e),tt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+_e+")."),Q}else return"data"in C&&tt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function I(C){return C.type===Gi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function R(C){n.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,y,G,le,re,ge=!1){if(C!==null){if(n[C]!==void 0)return n[C];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),G===n.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),y===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),G===n.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),G===n.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){let ee=ge?Xo:wt.getTransfer(re);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=ee===zt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),G===n.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(C,y){let G;return C?y===null||y===rr||y===na?G=n.DEPTH24_STENCIL8:y===Gi?G=n.DEPTH32F_STENCIL8:y===uo&&(G=n.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===rr||y===na?G=n.DEPTH_COMPONENT24:y===Gi?G=n.DEPTH_COMPONENT32F:y===uo&&(G=n.DEPTH_COMPONENT16),G}function A(C,y){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==Vn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function B(C){let y=new WeakRef(C);i.get(C).__ref=y,g.add(y),S.register(C,y,y)}function U(C){let y=i.get(C).__ref;y!==void 0&&(g.delete(y),S.unregister(y))}function O(C){z(C.target)}function J(C){X(C.target)}function z(C){C.removeEventListener("dispose",O),U(C),ie(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function X(C){C.removeEventListener("dispose",J),U(C),ae(C)}function K(){for(let C of g){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?X(y):z(y))}g.clear(),d.clear()}function ie(C){let y=i.get(C);if(y.__webglInit===void 0)return;let G=C.source,le=p.get(G);if(le){let re=le[y.__cacheKey];re.usedTimes--,re.usedTimes===0&&Y(C),Object.keys(le).length===0&&p.delete(G)}i.remove(C)}function Y(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let G=C.source,le=p.get(G);delete le[y.__cacheKey],a.memory.textures--}function ae(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&z(G),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(y.__webglFramebuffer[re]))for(let ge=0;ge<y.__webglFramebuffer[re].length;ge++)n.deleteFramebuffer(y.__webglFramebuffer[re][ge]);else n.deleteFramebuffer(y.__webglFramebuffer[re]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[re])}else{if(Array.isArray(y.__webglFramebuffer))for(let re=0;re<y.__webglFramebuffer.length;re++)n.deleteFramebuffer(y.__webglFramebuffer[re]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let re=0;re<y.__webglColorRenderbuffer.length;re++)y.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[re]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=C.textures;for(let re=0,ge=le.length;re<ge;re++){let _e=i.get(le[re]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(le[re])}i.remove(C)}let $=0;function oe(){$=0}function Ce(){return $}function Fe(C){$=C}function lt(){let C=$;return C>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,C}function te(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function we(C,y){let G=i.get(C);if(C.isVideoTexture&&An(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let le=C.image;if(le===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{fn(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function ke(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fn(G,C,y);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function Ye(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fn(G,C,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function Me(C,y){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Ui(G,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let rt={[eo]:n.REPEAT,[gr]:n.CLAMP_TO_EDGE,[rh]:n.MIRRORED_REPEAT},un={[on]:n.NEAREST,[Ah]:n.NEAREST_MIPMAP_NEAREST,[Rd]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[z0]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},Je={[W0]:n.NEVER,[Bd]:n.ALWAYS,[q0]:n.LESS,[kd]:n.LEQUAL,[X0]:n.EQUAL,[Od]:n.GEQUAL,[Y0]:n.GREATER,[Z0]:n.NOTEQUAL};function Ut(C,y){let G=y.magFilter,le=y.minFilter;if(y.type===Gi&&y.format!==xr&&y.format!==Mr&&e.has("OES_texture_float_linear")===!1&&((G!==on||le!==on&&le!==Ah)&&vr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=on,le=le!==on&&le!==Vn&&y.mipmaps.length>0?Ah:on),n.texParameteri(C,n.TEXTURE_WRAP_S,rt[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,rt[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,rt[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,un[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,un[le]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Je[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==Rd&&y.minFilter!==Sr||y.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",O),B(y));let le=y.source,re=p.get(le);re===void 0&&(re={},p.set(le,re));let ge=te(y);if(ge!==C.__cacheKey){re[ge]===void 0&&(re[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ge].usedTimes++;let _e=re[C.__cacheKey];_e!==void 0&&(re[C.__cacheKey].usedTimes--,_e.usedTimes===0&&Y(y)),C.__cacheKey=ge,C.__webglTexture=re[ge].texture}return G}function At(C,y,G){return Math.floor(Math.floor(C/G)/y)}function Bn(C,y,G,le){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,le,y.data);else{ge.sort((Oe,D)=>Oe.start-D.start);let _e=0;for(let Oe=1;Oe<ge.length;Oe++){let D=ge[_e],j=ge[Oe],ce=D.start+D.count,pe=At(j.start,y.width,4),Se=At(D.start,y.width,4);j.start<=ce+1&&pe===Se&&At(j.start+j.count-1,y.width,4)===pe?D.count=Math.max(D.count,j.start+j.count-D.start):(++_e,ge[_e]=j)}ge.length=_e+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Oe=0,D=ge.length;Oe<D;Oe++){let j=ge[Oe],ce=Math.floor(j.start/4),pe=Math.ceil(j.count/4),Se=ce%y.width,Ae=Math.floor(ce/y.width),je=pe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,Se,Ae,je,he,G,le,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function fn(C,y,G){let le=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=n.TEXTURE_3D);let re=Wt(C,y),ge=y.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+G);let _e=i.get(ge);if(ge.version!==_e.__version||re===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=wt.getPrimaries(wt.workingColorSpace),dt=y.colorSpace===Hi?null:wt.getPrimaries(y.colorSpace),We=y.colorSpace===Hi||he===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=M(y.image,!1,r.maxTextureSize);ee=Ke(y,ee);let ve=s.convert(y.format,y.colorSpace),Oe=s.convert(y.type),D=T(y.internalFormat,ve,Oe,y.normalized,y.colorSpace,y.isVideoTexture);Ut(le,y);let j,ce=y.mipmaps,pe=y.isVideoTexture!==!0,Se=_e.__version===void 0||re===!0,Ae=ge.dataReady,je=A(y,ee);if(y.isDepthTexture)D=x(y.format===Mr,y.type),Se&&(pe?t.texStorage2D(n.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,D,ee.width,ee.height,0,ve,Oe,null));else if(y.isDataTexture)if(ce.length>0){pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,D,ce[0].width,ce[0].height);for(let he=0,dt=ce.length;he<dt;he++)j=ce[he],pe?Ae&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,Oe,j.data):t.texImage2D(n.TEXTURE_2D,he,D,j.width,j.height,0,ve,Oe,j.data);y.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(n.TEXTURE_2D,je,D,ee.width,ee.height),Ae&&Bn(y,ee,ve,Oe)):t.texImage2D(n.TEXTURE_2D,0,D,ee.width,ee.height,0,ve,Oe,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,D,ce[0].width,ce[0].height,ee.depth);for(let he=0,dt=ce.length;he<dt;he++)if(j=ce[he],y.format!==Ri)if(ve!==null)if(pe){if(Ae)if(y.layerUpdates.size>0){let We=qd(j.width,j.height,y.format,y.type);for(let Ee of y.layerUpdates){let gt=j.data.subarray(Ee*We/j.data.BYTES_PER_ELEMENT,(Ee+1)*We/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ee,j.width,j.height,1,ve,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,ve,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,D,j.width,j.height,ee.depth,0,j.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,ve,Oe,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,D,j.width,j.height,ee.depth,0,ve,Oe,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,D,ce[0].width,ce[0].height);for(let he=0,dt=ce.length;he<dt;he++)j=ce[he],y.format!==Ri?ve!==null?pe?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(n.TEXTURE_2D,he,D,j.width,j.height,0,j.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Ae&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,ve,Oe,j.data):t.texImage2D(n.TEXTURE_2D,he,D,j.width,j.height,0,ve,Oe,j.data)}else if(y.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,D,ee.width,ee.height,ee.depth),Ae)if(y.layerUpdates.size>0){let he=qd(ee.width,ee.height,y.format,y.type);for(let dt of y.layerUpdates){let We=ee.data.subarray(dt*he/ee.data.BYTES_PER_ELEMENT,(dt+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,ee.width,ee.height,1,ve,Oe,We)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ve,Oe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,ve,Oe,ee.data);else if(y.isData3DTexture)pe?(Se&&t.texStorage3D(n.TEXTURE_3D,je,D,ee.width,ee.height,ee.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ve,Oe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,ve,Oe,ee.data);else if(y.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(n.TEXTURE_2D,je,D,ee.width,ee.height);else{let he=ee.width,dt=ee.height;for(let We=0;We<je;We++)t.texImage2D(n.TEXTURE_2D,We,D,he,dt,0,ve,Oe,null),he>>=1,dt>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==he){he.appendChild(ee),d.add(y),he.onpaint=gt=>{let Mn=gt.changedElements;for(let Ki of d)Mn.includes(Ki.image)&&(Ki.needsUpdate=!0)},he.requestPaint();return}let dt;try{dt=he.getElementImageDefaultSize(ee)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;he.requestPaint();return}let We=Math.ceil(dt.width),Ee=Math.ceil(dt.height);if(We===0||Ee===0)return;(Se||C.__width!==We||C.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,We,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=We,C.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:We,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(pe&&Se){let he=st(ce[0]);t.texStorage2D(n.TEXTURE_2D,je,D,he.width,he.height)}for(let he=0,dt=ce.length;he<dt;he++)j=ce[he],pe?Ae&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,ve,Oe,j):t.texImage2D(n.TEXTURE_2D,he,D,ve,Oe,j);y.generateMipmaps=!1}else if(pe){if(Se){let he=st(ee);t.texStorage2D(n.TEXTURE_2D,je,D,he.width,he.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Oe,ee)}else t.texImage2D(n.TEXTURE_2D,0,D,ve,Oe,ee);I(y)&&y.mipmapsAutoUpdate===!0&&R(le),_e.__version=ge.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ui(C,y,G){if(y.image.length!==6)return;let le=Wt(C,y),re=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ge=i.get(re);if(re.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let _e=wt.getPrimaries(wt.workingColorSpace),Q=y.colorSpace===Hi?null:wt.getPrimaries(y.colorSpace),ee=y.colorSpace===Hi||_e===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ve=y.isCompressedTexture||y.image[0].isCompressedTexture,Oe=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Ee=0;Ee<6;Ee++)!ve&&!Oe?D[Ee]=M(y.image[Ee],!0,r.maxCubemapSize):D[Ee]=Oe?y.image[Ee].image:y.image[Ee],D[Ee]=Ke(y,D[Ee]);let j=D[0],ce=s.convert(y.format,y.colorSpace),pe=s.convert(y.type),Se=T(y.internalFormat,ce,pe,y.normalized,y.colorSpace),Ae=y.isVideoTexture!==!0,je=ge.__version===void 0||le===!0,he=re.dataReady,dt=A(y,j);Ut(n.TEXTURE_CUBE_MAP,y);let We;if(y.isDepthTexture){if(Se=x(y.format===Mr,y.type),je)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,j.width,j.height,0,ce,pe,null)}else if(ve){Ae&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Se,j.width,j.height);for(let Ee=0;Ee<6;Ee++){We=D[Ee].mipmaps;for(let gt=0;gt<We.length;gt++){let Mn=We[gt];y.format!==Ri?ce!==null?Ae?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt,0,0,Mn.width,Mn.height,ce,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt,Se,Mn.width,Mn.height,0,Mn.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt,0,0,Mn.width,Mn.height,ce,pe,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt,Se,Mn.width,Mn.height,0,ce,pe,Mn.data)}}}else{if(We=y.mipmaps,Ae&&je){We.length>0&&dt++;let Ee=st(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,Se,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Oe){Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,D[Ee].width,D[Ee].height,ce,pe,D[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,D[Ee].width,D[Ee].height,0,ce,pe,D[Ee].data);for(let gt=0;gt<We.length;gt++){let Ki=We[gt].image[Ee].image;Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt+1,0,0,Ki.width,Ki.height,ce,pe,Ki.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt+1,Se,Ki.width,Ki.height,0,ce,pe,Ki.data)}}else{Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ce,pe,D[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Se,ce,pe,D[Ee]);for(let gt=0;gt<We.length;gt++){let Mn=We[gt];Ae?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt+1,0,0,ce,pe,Mn.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,gt+1,Se,ce,pe,Mn.image[Ee])}}}I(y)&&y.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),ge.__version=re.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function tn(C,y,G,le,re,ge){let _e=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),ee=T(G.internalFormat,_e,Q,G.normalized,G.colorSpace),ve=i.get(y),Oe=i.get(G);if(Oe.__renderTarget=y,!ve.__hasExternalTextures){let D=Math.max(1,y.width>>ge),j=Math.max(1,y.height>>ge);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,ee,D,j,y.depth,0,_e,Q,null):t.texImage2D(re,ge,ee,D,j,0,_e,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,re,Oe.__webglTexture,0,rn(y)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,re,Oe.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $i(C,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let le=y.depthTexture,re=le&&le.isDepthTexture?le.type:null,ge=x(y.stencilBuffer,re),_e=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rn(y),ge,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,rn(y),ge,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ge,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,C)}else{let le=y.textures;for(let re=0;re<le.length;re++){let ge=le[re],_e=s.convert(ge.format,ge.colorSpace),Q=s.convert(ge.type),ee=T(ge.internalFormat,_e,Q,ge.normalized,ge.colorSpace);xe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rn(y),ee,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,rn(y),ee,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ee,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zn(C,y,G){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(y.depthTexture);re.__renderTarget=y;let ge=le?y.depthTexture.image[0]:y.depthTexture.image;(!re.__webglTexture||ge.width!==y.width||ge.height!==y.height)&&(ge.width=y.width,ge.height=y.height,y.depthTexture.needsUpdate=!0),le?Me(y.depthTexture,0):we(y.depthTexture,0);let _e=re.__webglTexture,Q=rn(y),ee=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ve=y.depthTexture.format===Mr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===xr)xe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ee,_e,0);else if(y.depthTexture.format===Mr)xe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bi(C){let y=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let re=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",re)};le.addEventListener("dispose",re),y.__depthDisposeCallback=re}y.__boundDepthTexture=le}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)zn(y.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?zn(y.__webglFramebuffer[0],C,0):zn(y.__webglFramebuffer,C,0);else if(G){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=n.createRenderbuffer(),$i(y.__webglDepthbuffer[le],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),$i(y.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fi(C,y,G){let le=i.get(C);y!==void 0&&tn(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&bi(C)}function ki(C){let y=C.texture,G=i.get(C),le=i.get(y);C.addEventListener("dispose",J),B(C);let re=C.textures,ge=C.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=y.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ee=0;ee<y.mipmaps.length;ee++)G.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Q=0,ee=re.length;Q<ee;Q++){let ve=i.get(re[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<re.length;Q++){let ee=re[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let ve=s.convert(ee.format,ee.colorSpace),Oe=s.convert(ee.type),D=T(ee.internalFormat,ve,Oe,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),j=rn(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,D,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),$i(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)tn(G.__webglFramebuffer[Q][ee],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else tn(G.__webglFramebuffer[Q],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);I(y)?R(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,ee=re.length;Q<ee;Q++){let ve=re[Q],Oe=i.get(ve),D=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,Oe.__webglTexture),Ut(D,ve),tn(G.__webglFramebuffer,C,ve,n.COLOR_ATTACHMENT0+Q,D,0),I(ve)&&R(D)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,le.__webglTexture),Ut(Q,y),y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)tn(G.__webglFramebuffer[ee],C,y,n.COLOR_ATTACHMENT0,Q,ee);else tn(G.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,Q,0);I(y)?R(Q):y.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&bi(C)}function k(C){let y=C.textures;for(let G=0,le=y.length;G<le;G++){let re=y[G];if(I(re)&&re.mipmapsAutoUpdate===!0){let ge=P(C),_e=i.get(re).__webglTexture;t.bindTexture(ge,_e),R(ge),t.unbindTexture()}}}let Oi=[];function nn(C){if(C.samples>0){if(xe(C)===!1){let y=C.textures,G=C.width,le=C.height,re=n.COLOR_BUFFER_BIT,ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(C),Q=y.length>1;if(Q)for(let ve=0;ve<y.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ve=0;ve<y.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Oe=i.get(y[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,G,le,0,0,G,le,re,n.NEAREST),c===!0&&(Oi.length=0,Oi.push(n.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Oi.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Oi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<y.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ve]);let Oe=i.get(y[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function rn(C){return Math.min(r.maxSamples,C.samples)}function xe(C){let y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function An(C){let y=a.render.frame;f.get(C)!==y&&(f.set(C,y),C.update())}function Ke(C,y){let G=C.colorSpace,le=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Js&&G!==Hi&&(wt.getTransfer(G)===zt?(le!==Ri||re!==Ei)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),y}function st(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=lt,this.resetTextureUnits=oe,this.getTextureUnits=Ce,this.setTextureUnits=Fe,this.setTexture2D=we,this.setTexture2DArray=ke,this.setTexture3D=Ye,this.setTextureCube=Me,this.rebindTextures=Fi,this.setupRenderTarget=ki,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=bi,this.setupFrameBufferTexture=tn,this.useMultisampledRTT=xe,this.dispose=K}function KS(n,e){function t(i,r=Hi){let s,a=wt.getTransfer(r);if(i===Ei)return n.UNSIGNED_BYTE;if(i===Rh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ch)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Pd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ld)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Cd)return n.BYTE;if(i===Id)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===Eh)return n.INT;if(i===rr)return n.UNSIGNED_INT;if(i===Gi)return n.FLOAT;if(i===sr)return n.HALF_FLOAT;if(i===Dd)return n.ALPHA;if(i===Nd)return n.RGB;if(i===Ri)return n.RGBA;if(i===xr)return n.DEPTH_COMPONENT;if(i===Mr)return n.DEPTH_STENCIL;if(i===Ud)return n.RED;if(i===Ih)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Ph)return n.RG_INTEGER;if(i===Lh)return n.RGBA_INTEGER;if(i===ul||i===fl||i===dl||i===pl)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ul)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ul)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dh||i===Nh||i===Uh||i===Fh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Oh||i===Bh||i===zh||i===Vh||i===ml||i===Gh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===kh||i===Oh)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===zh)return s.COMPRESSED_R11_EAC;if(i===Vh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ml)return s.COMPRESSED_RG11_EAC;if(i===Gh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hh||i===Wh||i===qh||i===Xh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh||i===eu||i===tu||i===nu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$h)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eu)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tu)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nu)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===iu||i===ru||i===su)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===iu)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ru)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===au||i===ou||i===gl||i===lu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===au)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ou)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`,ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new il(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new br({vertexShader:jS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new rl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends _r{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",c=1,h=null,f=null,d=null,u=null,p=null,g=null,S=typeof XRWebGLBinding<"u",v=new ap,m={},M=t.getContextAttributes(),I=null,R=null,P=[],T=[],x=new Mt,A=null,B=null,U=new ri;U.viewport=new Qt;let O=new ri;O.viewport=new Qt;let J=[U,O],z=new Mh,X=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=P[te];return we===void 0&&(we=new ro,P[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=P[te];return we===void 0&&(we=new ro,P[te]=we),we.getGripSpace()},this.getHand=function(te){let we=P[te];return we===void 0&&(we=new ro,P[te]=we),we.getHandSpace()};function ie(te){let we=T.indexOf(te.inputSource);if(we===-1)return;let ke=P[we];ke!==void 0&&(ke.update(te.inputSource,te.frame,h||a),ke.dispatchEvent({type:te.type,data:te.inputSource}))}function Y(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",ae);for(let te=0;te<P.length;te++){let we=T[te];we!==null&&(T[te]=null,P[te].disconnect(we))}X=null,K=null,v.reset();for(let te in m)delete m[te];if(e.setRenderTarget(I),p=null,u=null,d=null,r=null,R=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),B!==null){let te=B.camera;te.fov=B.fov,te.zoom=B.zoom,te.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ye=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=M.stencil?Mr:xr,Ye=M.stencil?na:rr);let rt={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(rt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new Ti(u.textureWidth,u.textureHeight,{format:Ri,type:Ei,depthTexture:new qr(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ke={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ke),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new Ti(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(o),lt.setContext(r),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ae(te){for(let we=0;we<te.removed.length;we++){let ke=te.removed[we],Ye=T.indexOf(ke);Ye>=0&&(T[Ye]=null,P[Ye].disconnect(ke))}for(let we=0;we<te.added.length;we++){let ke=te.added[we],Ye=T.indexOf(ke);if(Ye===-1){for(let rt=0;rt<P.length;rt++)if(rt>=T.length){T.push(ke),Ye=rt;break}else if(T[rt]===null){T[rt]=ke,Ye=rt;break}if(Ye===-1)break}let Me=P[Ye];Me&&Me.connect(ke)}}function $(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let we=te.near,ke=te.far;v.texture!==null&&(v.depthNear>0&&(we=v.depthNear),v.depthFar>0&&(ke=v.depthFar)),z.near=O.near=U.near=we,z.far=O.far=U.far=ke,(X!==z.near||K!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),X=z.near,K=z.far),z.layers.mask=te.layers.mask|6,U.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let Ye=te.parent,Me=z.cameras;$(z,Ye);for(let rt=0;rt<Me.length;rt++)$(Me[rt],Ye);z.projectionMatrix.copy(U.projectionMatrix),z.projectionMatrixInverse.copy(U.projectionMatrixInverse),B===null&&te.isPerspectiveCamera&&(B={camera:te,fov:te.fov,zoom:te.zoom}),oe(te,z,Ye)};function oe(te,we,ke){ke===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(ke.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ah*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(te){c=te,u!==null&&(u.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(te){return m[te]};let Ce=null;function Fe(te,we){if(f=we.getViewerPose(h||a),g=we,f!==null){let ke=f.views;p!==null&&(e.setRenderTargetFramebuffer(R,p.framebuffer),e.setRenderTarget(R));let Ye=!1;ke.length!==z.cameras.length&&(z.cameras.length=0,Ye=!0);for(let Je=0;Je<ke.length;Je++){let Ut=ke[Je],Wt=null;if(p!==null)Wt=p.getViewport(Ut);else{let Bn=d.getViewSubImage(u,Ut);Wt=Bn.viewport,Je===0&&(e.setRenderTargetTextures(R,Bn.colorTexture,Bn.depthStencilTexture),e.setRenderTarget(R))}let At=J[Je];At===void 0&&(At=new ri,At.layers.enable(Je),At.viewport=new Qt,J[Je]=At),At.matrix.fromArray(Ut.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Ut.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Je===0&&(z.matrix.copy(At.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ye===!0&&z.cameras.push(At)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let Je=d.getDepthInformation(ke[0]);Je&&Je.isValid&&Je.texture&&v.init(Je,r.renderState)}if(Me&&Me.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let Je=0;Je<ke.length;Je++){let Ut=ke[Je].camera;if(Ut){let Wt=m[Ut];Wt||(Wt=new il,m[Ut]=Wt);let At=d.getCameraImage(Ut);Wt.sourceTexture=At}}}}for(let ke=0;ke<P.length;ke++){let Ye=T[ke],Me=P[ke];Ye!==null&&Me!==void 0&&Me.update(Ye,we,h||a)}Ce&&Ce(te,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let lt=new Tg;lt.setAnimationLoop(Fe),this.setAnimationLoop=function(te){Ce=te},this.dispose=function(){}}},eM=new Ot,Ug=new nt;Ug.set(-1,0,0,0,1,0,0,0,1);function tM(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Gd(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,M,I,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(v,m):m.isMeshLambertMaterial?(s(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(v,m),d(v,m)):m.isMeshPhongMaterial?(s(v,m),f(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(v,m),u(v,m),m.isMeshPhysicalMaterial&&p(v,m,R)):m.isMeshMatcapMaterial?(s(v,m),g(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),S(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?c(v,m,M,I):m.isSpriteMaterial?h(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===si&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===si&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let M=e.get(m),I=M.envMap,R=M.envMapRotation;I&&(v.envMap.value=I,v.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Ug),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,M,I){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*M,v.scale.value=I*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function u(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,M){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function S(v,m){let M=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nM(n,e,t,i){let r={},s={};function a(M,I){let R=I.program;i.uniformBlockBinding(M,R,r[M.id])}function o(M,I){let R=r[M.id];R===void 0&&(g(M),R=c(M),r[M.id]=R,M.addEventListener("dispose",v));let P=I.program;i.updateUBOMapping(M,P);let T=e.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function c(M){let I=n.createBuffer(),R=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function h(M){let I=r[M.id],R=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,x=R.length;T<x;T++){let A=R[T];if(Array.isArray(A))for(let B=0,U=A.length;B<U;B++)f(A[B],T,B,P);else f(A,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,I,R,P){if(u(M,I,R,P)===!0){let T=M.__offset,x=M.value;if(Array.isArray(x)){let A=0;for(let B=0;B<x.length;B++){let U=x[B],O=S(U,!0);d(U,M.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function d(M,I,R){typeof M=="number"||typeof M=="boolean"?I[R]=M:M.isMatrix3?(I[R]=M.elements[0],I[R+1]=M.elements[1],I[R+2]=M.elements[2],I[R+3]=0,I[R+4]=M.elements[3],I[R+5]=M.elements[4],I[R+6]=M.elements[5],I[R+7]=0,I[R+8]=M.elements[6],I[R+9]=M.elements[7],I[R+10]=M.elements[8],I[R+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-R),R):M.toArray(I,R)}function u(M,I,R,P){let T=M.value,x=I+"_"+R;if(Array.isArray(T)){P[x]===void 0&&(P[x]=[]);let A=P[x],B=!1;for(let U=0;U<T.length;U++)p(T[U],A,U)===!0&&(B=!0);return B}return p(T,P,x)}function p(M,I,R){if(I[R]===void 0)return typeof M=="number"||typeof M=="boolean"?I[R]=M:ArrayBuffer.isView(M)?I[R]=M.slice():I[R]=M.clone(),!0;{let P=I[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return I[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function g(M){let I=M.uniforms,R=0,P=16;for(let x=0,A=I.length;x<A;x++){let B=Array.isArray(I[x])?I[x]:[I[x]];for(let U=0,O=B.length;U<O;U++){let J=B[U],z=Array.isArray(J.value)?J.value:[J.value],X=Array.isArray(I[x])||Array.isArray(J.value),K=R;for(let Y=0,ae=z.length;Y<ae;Y++){let $=z[Y],oe=S($,X),Ce=R%P,Fe=Ce%oe.boundary,lt=Ce+Fe;R+=Fe,lt!==0&&P-lt<oe.storage&&(R+=P-lt),Y===0&&(K=R),R+=oe.storage}let ie=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ie((R-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}let T=R%P;return T>0&&(R+=P-T),M.__size=R,M.__cache={},this}function S(M,I){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function v(M){let I=M.target;I.removeEventListener("dispose",v),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:m}}var iM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tr=null;function rM(){return Tr===null&&(Tr=new ao(iM,16,16,Ss,sr),Tr.name="DFG_LUT",Tr.minFilter=Vn,Tr.magFilter=Vn,Tr.wrapS=gr,Tr.wrapT=gr,Tr.generateMipmaps=!1,Tr.needsUpdate=!0),Tr}var mu=class{constructor(e={}){let{canvas:t=$0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ei}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let S=p,v=new Set([Lh,Ph,Ih]),m=new Set([Ei,rr,uo,na,Rh,Ch]),M=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,x=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,O=!1,J=null,z=null,X=null,K=null;this._outputColorSpace=Mi;let ie=0,Y=0,ae=null,$=-1,oe=null,Ce=new Qt,Fe=new Qt,lt=null,te=new Dt(0),we=0,ke=t.width,Ye=t.height,Me=1,rt=null,un=null,Je=new Qt(0,0,ke,Ye),Ut=new Qt(0,0,ke,Ye),Wt=!1,At=new js,Bn=new hh,fn=!1,Ui=!1,tn=new Ot,$i=new V,zn=new Qt,bi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fi=!1;function ki(){return ae===null?Me:1}let k=i;function Oi(b,F){return t.getContext(b,F)}let nn,rn,xe,An,Ke,st,C,y,G,le,re,ge,_e,Q,ee,ve,Oe,D,j,ce,pe,Se,Ae;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),k===null){let F="webgl2";if(k=Oi(F,b),k===null)throw Oi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),$e("WebGLRenderer: "+b.message),b}function je(){nn=new mw(k),nn.init(),pe=new KS(k,nn),rn=new rw(k,nn,e,pe),xe=new JS(k,nn),rn.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),z=k.createFramebuffer(),X=k.createFramebuffer(),K=k.createFramebuffer(),An=new xw(k),Ke=new US,st=new $S(k,nn,xe,Ke,rn,pe,An),C=new pw(U),y=new v_(k),Se=new nw(k,y),G=new gw(k,y,An,Se),le=new yw(k,G,y,Se,An),D=new _w(k,rn,st),ee=new sw(Ke),re=new NS(U,C,nn,rn,Se,ee),ge=new tM(U,Ke),_e=new kS,Q=new HS(nn),Oe=new tw(U,C,xe,le,g,c),ve=new ZS(U,le,rn),Ae=new nM(k,An,rn,xe),j=new iw(k,nn,An),ce=new vw(k,nn,An),An.programs=re.programs,U.capabilities=rn,U.extensions=nn,U.properties=Ke,U.renderLists=_e,U.shadowMap=ve,U.state=xe,U.info=An}S!==Ei&&(B=new ww(S,t.width,t.height,o,r,s));let he=new op(U,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=nn.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=nn.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b===void 0||b===Me||(Me=b,this.setSize(ke,Ye,!1))},this.getSize=function(b){return b.set(ke,Ye)},this.setSize=function(b,F,Z=!0){if(he.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}ke=b,Ye=F,t.width=Math.floor(b*Me),t.height=Math.floor(F*Me),Z===!0&&(t.style.width=b+"px",t.style.height=F+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(ke*Me,Ye*Me).floor()},this.setDrawingBufferSize=function(b,F,Z){ke=b,Ye=F,Me=Z,t.width=Math.floor(b*Z),t.height=Math.floor(F*Z),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(S===Ei){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ce)},this.getViewport=function(b){return b.copy(Je)},this.setViewport=function(b,F,Z,H){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,F,Z,H),xe.viewport(Ce.copy(Je).multiplyScalar(ki()).round())},this.getScissor=function(b){return b.copy(Ut)},this.setScissor=function(b,F,Z,H){b.isVector4?Ut.set(b.x,b.y,b.z,b.w):Ut.set(b,F,Z,H),xe.scissor(Fe.copy(Ut).multiplyScalar(ki()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(b){xe.setScissorTest(Wt=b)},this.setOpaqueSort=function(b){rt=b},this.setTransparentSort=function(b){un=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Z=!0){let H=0;if(b){let q=!1;if(ae!==null){let ye=ae.texture.format;q=v.has(ye)}if(q){let ye=ae.texture.type,ze=m.has(ye),be=Oe.getClearColor(),Ie=Oe.getClearAlpha(),Ze=be.r,et=be.g,Et=be.b;ze?(M[0]=Ze,M[1]=et,M[2]=Et,M[3]=Ie,k.clearBufferuiv(k.COLOR,0,M)):(I[0]=Ze,I[1]=et,I[2]=Et,I[3]=Ie,k.clearBufferiv(k.COLOR,0,I))}else H|=k.COLOR_BUFFER_BIT}F&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),J=b},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),B!==null&&B.dispose(),Oe.dispose(),_e.dispose(),Q.dispose(),st.dispose(),Ke.dispose(),C.dispose(),le.dispose(),G.dispose(),Se.dispose(),Ae.dispose(),re.dispose(),he.dispose(),he.removeEventListener("sessionstart",Um),he.removeEventListener("sessionend",Fm),Vs.stop()};function dt(b){b.preventDefault(),zd("WebGLRenderer: Context Lost."),O=!0}function We(){zd("WebGLRenderer: Context Restored."),O=!1;let b=An.autoReset,F=ve.enabled,Z=ve.autoUpdate,H=ve.needsUpdate,q=ve.type;je(),An.autoReset=b,ve.enabled=F,ve.autoUpdate=Z,ve.needsUpdate=H,ve.type=q}function Ee(b){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function gt(b){let F=b.target;F.removeEventListener("dispose",gt),Mn(F)}function Mn(b){Ki(b),Ke.remove(b)}function Ki(b){let F=Ke.get(b).programs;F!==void 0&&(F.forEach(function(Z){re.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&re.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Z,H,q,ye){F===null&&(F=bi);let ze=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=E1(b,F,Z,H,q);xe.setMaterial(H,ze);let Ie=Z.index,Ze=1;if(H.wireframe===!0){if(Ie=G.getWireframeAttribute(Z),Ie===void 0)return;Ze=2}let et=Z.drawRange,Et=Z.attributes.position,He=et.start*Ze,bt=(et.start+et.count)*Ze;ye!==null&&(He=Math.max(He,ye.start*Ze),bt=Math.min(bt,(ye.start+ye.count)*Ze)),Ie!==null?(He=Math.max(He,0),bt=Math.min(bt,Ie.count)):Et!=null&&(He=Math.max(He,0),bt=Math.min(bt,Et.count));let dn=bt-He;if(dn<0||dn===1/0)return;Se.setup(q,H,be,Z,Ie);let Yt,qt=j;if(Ie!==null&&(Yt=y.get(Ie),qt=ce,qt.setIndex(Yt)),q.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*ki()),qt.setMode(k.LINES)):qt.setMode(k.TRIANGLES);else if(q.isLine){let Zn=H.linewidth;Zn===void 0&&(Zn=1),xe.setLineWidth(Zn*ki()),q.isLineSegments?qt.setMode(k.LINES):q.isLineLoop?qt.setMode(k.LINE_LOOP):qt.setMode(k.LINE_STRIP)}else q.isPoints?qt.setMode(k.POINTS):q.isSprite&&qt.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(nn.get("WEBGL_multi_draw"))qt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Zn=q._multiDrawStarts,Ve=q._multiDrawCounts,ii=q._multiDrawCount,kt=Ie?y.get(Ie).bytesPerElement:1,Gs=Ke.get(H).currentProgram.getUniforms();for(let Jn=0;Jn<ii;Jn++)Gs.setValue(k,"_gl_DrawID",Jn),qt.render(Zn[Jn]/kt,Ve[Jn])}else if(q.isInstancedMesh)qt.renderInstances(He,dn,q.count);else if(Z.isInstancedBufferGeometry){let Zn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ve=Math.min(Z.instanceCount,Zn);qt.renderInstances(He,dn,Ve)}else qt.render(He,dn)};function Nm(b,F,Z,H){J!==null&&b.isNodeMaterial&&J.setObject(H,b),fn===!0&&ee.setState(b,Z,!1),b.transparent===!0&&b.side===ai&&b.forceSinglePass===!1?(b.side=si,b.needsUpdate=!0,zo(b,F,H),b.side=bs,b.needsUpdate=!0,zo(b,F,H),b.side=ai):zo(b,F,H)}this.compile=function(b,F,Z=null){Z===null&&(Z=b),J!==null&&J.renderStart(b,F,Z),T=Q.get(Z),T.init(F),A.push(T),Z.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),b!==Z&&b.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(T.pushLight(q),q.castShadow&&T.pushShadow(q))}),T.setupLights(),J!==null&&J.updateLights(T.state.lightsArray),Ui=this.localClippingEnabled,fn=ee.init(this.clippingPlanes,Ui),fn===!0&&ee.setGlobalState(this.clippingPlanes,F),J!==null&&ve.render(T.state.shadowsArray,Z,F);let H=new Set;return b.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let ye=q.material;if(ye)if(Array.isArray(ye))for(let ze=0;ze<ye.length;ze++){let be=ye[ze];Nm(be,Z,F,q),H.add(be)}else Nm(ye,Z,F,q),H.add(ye)}),T=A.pop(),J!==null&&J.renderEnd(),H},this.compileAsync=function(b,F,Z=null){let H=this.compile(b,F,Z);return new Promise(q=>{function ye(){if(H.forEach(function(ze){let Ie=Ke.get(ze).currentProgram;(Ie===void 0||Ie.isReady())&&H.delete(ze)}),H.size===0){q(b);return}setTimeout(ye,10)}nn.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Uf=null;function T1(b){Uf&&Uf(b)}function Um(){Vs.stop()}function Fm(){Vs.start()}let Vs=new Tg;Vs.setAnimationLoop(T1),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(b){Uf=b,he.setAnimationLoop(b),b===null?Vs.stop():Vs.start()},he.addEventListener("sessionstart",Um),he.addEventListener("sessionend",Fm),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;J!==null&&J.renderStart(b,F);let Z=he.enabled===!0&&he.isPresenting===!0,H=B!==null&&(ae===null||Z)&&B.begin(U,ae);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),b.isScene===!0&&b.onBeforeRender(U,b,F,ae),T=Q.get(b,A.length),T.init(F),T.state.textureUnits=st.getTextureUnits(),A.push(T),tn.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Bn.setFromArrayCamera(F):At.setFromProjectionMatrix(tn,zi,F.reversedDepth),Ui=this.localClippingEnabled,fn=ee.init(this.clippingPlanes,Ui),P=_e.get(b,x.length),P.init(),x.push(P),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let ze=U.xr.getDepthSensingMesh();ze!==null&&Ff(ze,F,-1/0,U.sortObjects)}Ff(b,F,0,U.sortObjects),P.finish(),J!==null&&J.updateLights(T.state.lightsArray),U.sortObjects===!0&&P.sort(rt,un),Fi=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Fi&&Oe.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),fn===!0&&ee.beginShadows();let q=T.state.shadowsArray;if(ve.render(q,b,F),fn===!0&&ee.endShadows(),(H&&B.hasRenderPass())===!1){let ze=P.opaque,be=P.transmissive;if(T.setupLights(),F.isArrayCamera){let Ie=F.cameras;if(be.length>0)for(let Ze=0,et=Ie.length;Ze<et;Ze++){let Et=Ie[Ze];Om(ze,be,b,Et)}Fi&&Oe.render(b);for(let Ze=0,et=Ie.length;Ze<et;Ze++){let Et=Ie[Ze];km(P,b,Et,Et.viewport)}}else be.length>0&&Om(ze,be,b,F),Fi&&Oe.render(b),km(P,b,F)}ae!==null&&Y===0&&(st.updateMultisampleRenderTarget(ae),st.updateRenderTargetMipmap(ae)),H&&B.end(U),b.isScene===!0&&b.onAfterRender(U,b,F),Se.resetDefaultState(),$=-1,oe=null,A.pop(),A.length>0?(T=A[A.length-1],st.setTextureUnits(T.state.textureUnits),fn===!0&&ee.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,J!==null&&J.renderEnd()};function Ff(b,F,Z,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let ze=F.isArrayCamera?Bn:At;if(!b.frustumCulled||b.intersectsFrustum(ze)){H&&zn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(tn);let be=le.update(b),Ie=b.material;Ie.visible&&P.push(b,be,Ie,Z,zn.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let ze=F.isArrayCamera?Bn:At;if(!b.frustumCulled||b.intersectsFrustum(ze)){let be=le.update(b),Ie=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),zn.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),zn.copy(be.boundingSphere.center)),zn.applyMatrix4(b.matrixWorld).applyMatrix4(tn)),Array.isArray(Ie)){let Ze=be.groups;for(let et=0,Et=Ze.length;et<Et;et++){let He=Ze[et],bt=Ie[He.materialIndex];bt&&bt.visible&&P.push(b,be,bt,Z,zn.z,He,F)}}else Ie.visible&&P.push(b,be,Ie,Z,zn.z,null,F)}}}let ye=b.children;for(let ze=0,be=ye.length;ze<be;ze++)Ff(ye[ze],F,Z,H)}function km(b,F,Z,H){let{opaque:q,transmissive:ye,transparent:ze}=b;T.setupLightsView(Z),fn===!0&&ee.setGlobalState(U.clippingPlanes,Z),H&&xe.viewport(Ce.copy(H)),q.length>0&&wc(q,F,Z),ye.length>0&&wc(ye,F,Z),ze.length>0&&wc(ze,F,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Om(b,F,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let He=nn.has("EXT_color_buffer_half_float")||nn.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Ti(1,1,{generateMipmaps:!0,type:He?sr:Ei,minFilter:Sr,samples:Math.max(4,rn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let ye=T.state.transmissionRenderTarget[H.id],ze=H.viewport||Ce;ye.setSize(ze.z*U.transmissionResolutionScale,ze.w*U.transmissionResolutionScale);let be=U.getRenderTarget(),Ie=U.getActiveCubeFace(),Ze=U.getActiveMipmapLevel();U.setRenderTarget(ye),U.getClearColor(te),we=U.getClearAlpha(),we<1&&U.setClearColor(16777215,.5),U.clear(),Fi&&Oe.render(Z);let et=U.toneMapping;U.toneMapping=wr;let Et=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),fn===!0&&ee.setGlobalState(U.clippingPlanes,H),wc(b,Z,H),st.updateMultisampleRenderTarget(ye),st.updateRenderTargetMipmap(ye),nn.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let bt=0,dn=F.length;bt<dn;bt++){let Yt=F[bt],{object:qt,geometry:Zn,material:Ve,group:ii}=Yt;if(Ve.side===ai&&qt.layers.test(H.layers)){let kt=Ve.side;Ve.side=si,Ve.needsUpdate=!0,Bm(qt,Z,H,Zn,Ve,ii),Ve.side=kt,Ve.needsUpdate=!0,He=!0}}He===!0&&(st.updateMultisampleRenderTarget(ye),st.updateRenderTargetMipmap(ye))}U.setRenderTarget(be,Ie,Ze),U.setClearColor(te,we),Et!==void 0&&(H.viewport=Et),U.toneMapping=et}function wc(b,F,Z){let H=F.isScene===!0?F.overrideMaterial:null;for(let q=0,ye=b.length;q<ye;q++){let ze=b[q],{object:be,geometry:Ie,group:Ze}=ze,et=ze.material;et.allowOverride===!0&&H!==null&&(et=H),be.layers.test(Z.layers)&&Bm(be,F,Z,Ie,et,Ze)}}function Bm(b,F,Z,H,q,ye){J!==null&&q.isNodeMaterial&&J.setObject(b,q),b.onBeforeRender(U,F,Z,H,q,ye),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),q.onBeforeRender(U,F,Z,H,b,ye),q.transparent===!0&&q.side===ai&&q.forceSinglePass===!1?(q.side=si,q.needsUpdate=!0,U.renderBufferDirect(Z,F,H,q,b,ye),q.side=bs,q.needsUpdate=!0,U.renderBufferDirect(Z,F,H,q,b,ye),q.side=ai):U.renderBufferDirect(Z,F,H,q,b,ye),b.onAfterRender(U,F,Z,H,q,ye)}function zm(b){let F=0;for(let Z of b)Z.texture!==null&&F++;return F}function zo(b,F,Z){F.isScene!==!0&&(F=bi);let H=Ke.get(b),q=T.state.lights,ye=T.state.shadowsArray,ze=q.state.version,be=re.getParameters(b,q.state,ye,F,Z,T.state.lightProbeGridArray),Ie=re.getProgramCacheKey(be),Ze=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let et=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=C.get(b.envMap||H.environment,et),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Ze===void 0&&(b.addEventListener("dispose",gt),Ze=new Map,H.programs=Ze,H.programVariants=new Map);let Et=Ze.get(Ie);if(Et!==void 0){if(H.currentProgram===Et&&H.lightsStateVersion===ze)return Gm(b,be),Et}else be.uniforms=re.getUniforms(b),J!==null&&b.isNodeMaterial&&J.build(b,Z,be),b.onBeforeCompile(be,U),Et=re.acquireProgram(be,Ie),Ze.set(Ie,Et),H.uniforms=be.uniforms;let He=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(He.clippingPlanes=ee.uniform),Gm(b,be),H.needsLights=C1(b),H.lightsStateVersion=ze,H.needsLights&&(He.ambientLightColor.value=q.state.ambient,He.sunLights.value=q.state.sun,He.sunLightShadows.value=q.state.sunShadow,He.directionalLights.value=q.state.directional,He.directionalLightShadows.value=q.state.directionalShadow,He.spotLights.value=q.state.spot,He.spotLightShadows.value=q.state.spotShadow,He.rectAreaLights.value=q.state.rectArea,He.ltc_1.value=q.state.rectAreaLTC1,He.ltc_2.value=q.state.rectAreaLTC2,He.pointLights.value=q.state.point,He.pointLightShadows.value=q.state.pointShadow,He.hemisphereLights.value=q.state.hemi,He.sunShadowMatrix.value=q.state.sunShadowMatrix,He.sunShadowCascade.value=q.state.sunShadowCascade,He.directionalShadowMatrix.value=q.state.directionalShadowMatrix,He.spotLightMatrix.value=q.state.spotLightMatrix,He.spotLightMap.value=q.state.spotLightMap,He.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=zm(T.state.lightProbeGridArray),H.currentProgram=Et,H.uniformsList=null,Et}function A1(b,F,Z,H,q){let ye=Ke.get(b),ze=ye.currentProgram.id+","+H+","+q,be=ye.programVariants.get(ze);return be===void 0?(be=zo(b,F,Z),ye.programVariants.set(ze,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=q),be}function Vm(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=fo.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Gm(b,F){let Z=Ke.get(b);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function E1(b,F,Z,H,q){F.isScene!==!0&&(F=bi),st.resetTextureUnits();let ye=F.fog,ze=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,be=ae===null?U.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:wt.workingColorSpace,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ze=C.get(H.envMap||ze,Ie),et=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Et=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),He=!!Z.morphAttributes.position,bt=!!Z.morphAttributes.normal,dn=!!Z.morphAttributes.color,Yt=wr;H.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Yt=U.toneMapping);let qt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Zn=qt!==void 0?qt.length:0,Ve=Ke.get(H),ii=T.state.lights;if(fn===!0&&(Ui===!0||b!==oe)){let $t=b===oe&&H.id===$;ee.setState(H,b,$t)}let kt=!1,Gs=!1;H.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==ii.state.version||q.isBatchedMesh&&Ve.batching===!1||!q.isBatchedMesh&&Ve.batching===!0||q.isBatchedMesh&&Ve.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Ve.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Ve.instancing===!1||!q.isInstancedMesh&&Ve.instancing===!0||q.isSkinnedMesh&&Ve.skinning===!1||!q.isSkinnedMesh&&Ve.skinning===!0||q.isInstancedMesh&&Ve.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ve.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ve.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ve.instancingMorph===!1&&q.morphTexture!==null||Ve.envMap!==Ze||H.fog===!0&&Ve.fog!==ye||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==ee.numPlanes||Ve.numIntersection!==ee.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==Et||Ve.morphTargets!==He||Ve.morphNormals!==bt||Ve.morphColors!==dn||Ve.morphTargetsCount!==Zn||Ve.numLightProbeGrids!==zm(T.state.lightProbeGridArray)?kt=!0:(Ve.outputColorSpace!==be||Ve.toneMapping!==Yt)&&(Gs=!0):(kt=!0,Ve.__version=H.version);let Jn=Ve.currentProgram;(kt===!0||Gs===!0)&&(Jn=Gs===!0?A1(H,F,q,be,Yt):zo(H,F,q),J&&H.isNodeMaterial&&J.onUpdateProgram(H,Jn,Ve));let Sc=!1,hs=!1,Hs=!1,Lt=Jn.getUniforms(),Nn=Ve.uniforms;if(xe.useProgram(Jn.program)&&(Sc=!0,hs=!0,Hs=!0),H.id!==$&&($=H.id,hs=!0),Sc||oe!==b){xe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Lt.setValue(k,"projectionMatrix",b.projectionMatrix),Lt.setValue(k,"viewMatrix",b.matrixWorldInverse);let En=Lt.map.cameraPosition;En!==void 0&&En.setValue(k,$i.setFromMatrixPosition(b.matrixWorld)),rn.logarithmicDepthBuffer&&Lt.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Lt.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),oe!==b&&(oe=b,hs=!0,Hs=!0)}if(Ve.needsLights&&(ii.state.sunShadowMap.length>0&&Lt.setValue(k,"sunShadowMap",ii.state.sunShadowMap,st),ii.state.directionalShadowMap.length>0&&Lt.setValue(k,"directionalShadowMap",ii.state.directionalShadowMap,st),ii.state.spotShadowMap.length>0&&Lt.setValue(k,"spotShadowMap",ii.state.spotShadowMap,st),ii.state.pointShadowMap.length>0&&Lt.setValue(k,"pointShadowMap",ii.state.pointShadowMap,st)),q.isSkinnedMesh){Lt.setOptional(k,q,"bindMatrix"),Lt.setOptional(k,q,"bindMatrixInverse");let $t=q.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Lt.setValue(k,"boneTexture",$t.boneTexture,st))}q.isBatchedMesh&&(Lt.setOptional(k,q,"batchingTexture"),Lt.setValue(k,"batchingTexture",q._matricesTexture,st),Lt.setOptional(k,q,"batchingIdTexture"),Lt.setValue(k,"batchingIdTexture",q._indirectTexture,st),Lt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&Lt.setValue(k,"batchingColorTexture",q._colorsTexture,st));let ji=Z.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&D.update(q,Z,Jn),(hs||Ve.receiveShadow!==q.receiveShadow)&&(Ve.receiveShadow=q.receiveShadow,Lt.setValue(k,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Nn.envMapIntensity.value=F.environmentIntensity),Nn.dfgLUT!==void 0&&(Nn.dfgLUT.value=rM()),hs){if(Lt.setValue(k,"toneMappingExposure",U.toneMappingExposure),Ve.needsLights&&R1(Nn,Hs),ye&&H.fog===!0&&ge.refreshFogUniforms(Nn,ye),ge.refreshMaterialUniforms(Nn,H,Me,Ye,T.state.transmissionRenderTarget[b.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let $t=R,En=0;for(let dr of T.state.lightProbeGridArray)dr.texture!==null&&($t.textures[En]=dr.texture,$t.min[En]=dr.boundingBox.min,$t.max[En]=dr.boundingBox.max,$t.resolution[En]=dr.resolution,$t.intensity[En]=dr.intensity,En++);for(let dr in $t)$t[dr].length=En;Nn.probesSH.value=$t.textures,Nn.probesMin.value=$t.min,Nn.probesMax.value=$t.max,Nn.probesResolution.value=$t.resolution,Nn.probesIntensity.value=$t.intensity}fo.upload(k,Vm(Ve),Nn,st)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fo.upload(k,Vm(Ve),Nn,st),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Lt.setValue(k,"center",q.center),Lt.setValue(k,"modelViewMatrix",q.modelViewMatrix),Lt.setValue(k,"normalMatrix",q.normalMatrix),Lt.setValue(k,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let $t=H.uniformsGroups;for(let En=0,dr=$t.length;En<dr;En++){let Wm=$t[En];Ae.update(Wm,Jn),Ae.bind(Wm,Jn)}}return Jn}function R1(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function C1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(b,F,Z){let H=Ke.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ke.get(b.texture).__webglTexture=F,Ke.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let Z=Ke.get(b);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Z=0){ae=b,ie=F,Y=Z;let H=null,q=!1,ye=!1;if(b){let be=Ke.get(b);if(be.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),Ce.copy(b.viewport),Fe.copy(b.scissor),lt=b.scissorTest,xe.viewport(Ce),xe.scissor(Fe),xe.setScissorTest(lt),$=-1;return}else if(be.__webglFramebuffer===void 0)st.setupRenderTarget(b);else if(be.__hasExternalTextures)st.rebindTextures(b,Ke.get(b.texture).__webglTexture,Ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let et=b.depthTexture;if(be.__boundDepthTexture!==et){if(et!==null&&Ke.has(et)&&(b.width!==et.image.width||b.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(b)}}let Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);let Ze=Ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ze[F])?H=Ze[F][Z]:H=Ze[F],q=!0):b.samples>0&&st.useMultisampledRTT(b)===!1?H=Ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Ze)?H=Ze[Z]:H=Ze,Ce.copy(b.viewport),Fe.copy(b.scissor),lt=b.scissorTest}else Ce.copy(Je).multiplyScalar(Me).round(),Fe.copy(Ut).multiplyScalar(Me).round(),lt=Wt;if(Z!==0&&(H=z),xe.bindFramebuffer(k.FRAMEBUFFER,H)&&xe.drawBuffers(b,H),xe.viewport(Ce),xe.scissor(Fe),xe.setScissorTest(lt),q){let be=Ke.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Z)}else if(ye){let be=F;for(let Ie=0;Ie<b.textures.length;Ie++){let Ze=Ke.get(b.textures[Ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ie,Ze.__webglTexture,Z,be)}}else if(b!==null&&Z!==0){let be=Ke.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Z)}$=-1};function Hm(b){let F=Ke.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=rn.textureFormatReadable(b.format),F.__typeReadable=rn.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,Z,H,q,ye,ze,be=0){if(!(b&&b.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Ze=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);try{let et=b.textures[be],Et=et.format,He=et.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let bt=Hm(et);if(bt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&Z>=0&&Z<=b.height-q&&k.readPixels(F,Z,H,q,pe.convert(Et),pe.convert(He),ye)}finally{xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(b,F,Z,H,q,ye,ze,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(Ie=Ie[ze]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(F>=0&&F<=b.width-H&&Z>=0&&Z<=b.height-q){let Ze=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);let et=b.textures[be],Et=et.format,He=et.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let bt=Hm(et);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,dn),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(F,Z,H,q,pe.convert(Et),pe.convert(He),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ze);let Yt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await j0(k,Yt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,dn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(dn),k.deleteSync(Yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Z=0){let H=Math.pow(2,-Z),q=Math.floor(b.image.width*H),ye=Math.floor(b.image.height*H),ze=F!==null?F.x:0,be=F!==null?F.y:0;st.setTexture2D(b,0),xe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Z,0,0,ze,be,q,ye),xe.unbindTexture()},this.copyTextureToTexture=function(b,F,Z=null,H=null,q=0,ye=0){let ze,be,Ie,Ze,et,Et,He,bt,dn,Yt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Z!==null)ze=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,Ie=Z.isBox3?Z.max.z-Z.min.z:1,Ze=Z.min.x,et=Z.min.y,Et=Z.isBox3?Z.min.z:0;else{let Lt=Math.pow(2,-q);ze=Math.floor(b.width*Lt),be=Math.floor(b.height*Lt),b.isDataArrayTexture?Ie=Yt.depth:b.isData3DTexture?Ie=Math.floor(Yt.depth*Lt):Ie=1,Ze=0,et=0,Et=0}H!==null?(He=H.x,bt=H.y,dn=H.z):(He=0,bt=0,dn=0);let qt=pe.convert(F.format),Zn=pe.convert(F.type),Ve;F.isData3DTexture?(st.setTexture3D(F,0),Ve=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(st.setTexture2DArray(F,0),Ve=k.TEXTURE_2D_ARRAY):(st.setTexture2D(F,0),Ve=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let ii=xe.getParameter(k.UNPACK_ROW_LENGTH),kt=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),Gs=xe.getParameter(k.UNPACK_SKIP_PIXELS),Jn=xe.getParameter(k.UNPACK_SKIP_ROWS),Sc=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Yt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Yt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Ze),xe.pixelStorei(k.UNPACK_SKIP_ROWS,et),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Et);let hs=b.isDataArrayTexture||b.isData3DTexture,Hs=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let Lt=Ke.get(b),Nn=Ke.get(F),ji=Ke.get(Lt.__renderTarget),$t=Ke.get(Nn.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,ji.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let En=0;En<Ie;En++)hs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(b).__webglTexture,q,Et+En),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(F).__webglTexture,ye,dn+En)),k.blitFramebuffer(Ze,et,Ze+ze,et+be,He,bt,He+ze,bt+be,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(q!==0||b.isRenderTargetTexture||Ke.has(b)){let Lt=Ke.get(b),Nn=Ke.get(F);xe.bindFramebuffer(k.READ_FRAMEBUFFER,X),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,K);for(let ji=0;ji<Ie;ji++)hs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Lt.__webglTexture,q,Et+ji):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Lt.__webglTexture,q),Hs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Nn.__webglTexture,ye,dn+ji):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Nn.__webglTexture,ye),q!==0?k.blitFramebuffer(Ze,et,Ze+ze,et+be,He,bt,He+ze,bt+be,k.COLOR_BUFFER_BIT,k.NEAREST):Hs?k.copyTexSubImage3D(Ve,ye,He,bt,dn+ji,Ze,et,ze,be):k.copyTexSubImage2D(Ve,ye,He,bt,Ze,et,ze,be);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Hs?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(Ve,ye,He,bt,dn,ze,be,Ie,qt,Zn,Yt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(Ve,ye,He,bt,dn,Yt.width,Yt.height,Ie,qt,Yt.data):k.texSubImage3D(Ve,ye,He,bt,dn,ze,be,Ie,qt,Zn,Yt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,He,bt,ze,be,qt,Zn,Yt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,He,bt,Yt.width,Yt.height,qt,Yt.data):k.texSubImage2D(k.TEXTURE_2D,ye,He,bt,ze,be,qt,Zn,Yt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,ii),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,kt),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,Gs),xe.pixelStorei(k.UNPACK_SKIP_ROWS,Jn),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Sc),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(Ve),xe.unbindTexture()},this.initRenderTarget=function(b){Ke.get(b).__webglFramebuffer===void 0&&st.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?st.setTextureCube(b,0):b.isData3DTexture?st.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?st.setTexture2DArray(b,0):st.setTexture2D(b,0),xe.unbindTexture()},this.resetState=function(){ie=0,Y=0,ae=null,xe.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Ci=Uint8Array,go=Uint16Array,sM=Int32Array,Fg=new Ci([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kg=new Ci([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),aM=new Ci([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Og=function(n,e){for(var t=new go(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new sM(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Bg=Og(Fg,2),zg=Bg.b,oM=Bg.r;zg[28]=258,oM[258]=28;var Vg=Og(kg,0),lM=Vg.b,NR=Vg.r,hp=new go(32768);for(Bt=0;Bt<32768;++Bt)Zr=(Bt&43690)>>1|(Bt&21845)<<1,Zr=(Zr&52428)>>2|(Zr&13107)<<2,Zr=(Zr&61680)>>4|(Zr&3855)<<4,hp[Bt]=((Zr&65280)>>8|(Zr&255)<<8)>>1;var Zr,Bt,bl=(function(n,e,t){for(var i=n.length,r=0,s=new go(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new go(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new go(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var h=r<<4|n[r],f=e-n[r],d=a[n[r]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)o[hp[d]>>c]=h}else for(o=new go(i),r=0;r<i;++r)n[r]&&(o[r]=hp[a[n[r]-1]++]>>15-n[r]);return o}),wl=new Ci(288);for(Bt=0;Bt<144;++Bt)wl[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)wl[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)wl[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)wl[Bt]=8;var Bt,Gg=new Ci(32);for(Bt=0;Bt<32;++Bt)Gg[Bt]=5;var Bt;var cM=bl(wl,9,1);var hM=bl(Gg,5,1),lp=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},ar=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},cp=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},uM=function(n){return(n+7)/8|0},fM=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ci(n.subarray(e,t))};var dM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],or=function(n,e,t){var i=new Error(e||dM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,or),!t)throw i;return i},pM=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ci(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new Ci(r*3));var h=function(Je){var Ut=t.length;if(Je>Ut){var Wt=new Ci(Math.max(Ut*2,Je));Wt.set(t),t=Wt}},f=e.f||0,d=e.p||0,u=e.b||0,p=e.l,g=e.d,S=e.m,v=e.n,m=r*8;do{if(!p){f=ar(n,d,1);var M=ar(n,d+1,3);if(d+=3,M)if(M==1)p=cM,g=hM,S=9,v=5;else if(M==2){var T=ar(n,d,31)+257,x=ar(n,d+10,15)+4,A=T+ar(n,d+5,31)+1;d+=14;for(var B=new Ci(A),U=new Ci(19),O=0;O<x;++O)U[aM[O]]=ar(n,d+O*3,7);d+=x*3;for(var J=lp(U),z=(1<<J)-1,X=bl(U,J,1),O=0;O<A;){var K=X[ar(n,d,z)];d+=K&15;var I=K>>4;if(I<16)B[O++]=I;else{var ie=0,Y=0;for(I==16?(Y=3+ar(n,d,3),d+=2,ie=B[O-1]):I==17?(Y=3+ar(n,d,7),d+=3):I==18&&(Y=11+ar(n,d,127),d+=7);Y--;)B[O++]=ie}}var ae=B.subarray(0,T),$=B.subarray(T);S=lp(ae),v=lp($),p=bl(ae,S,1),g=bl($,v,1)}else or(1);else{var I=uM(d)+4,R=n[I-4]|n[I-3]<<8,P=I+R;if(P>r){c&&or(0);break}o&&h(u+R),t.set(n.subarray(I,P),u),e.b=u+=R,e.p=d=P*8,e.f=f;continue}if(d>m){c&&or(0);break}}o&&h(u+131072);for(var oe=(1<<S)-1,Ce=(1<<v)-1,Fe=d;;Fe=d){var ie=p[cp(n,d)&oe],lt=ie>>4;if(d+=ie&15,d>m){c&&or(0);break}if(ie||or(2),lt<256)t[u++]=lt;else if(lt==256){Fe=d,p=null;break}else{var te=lt-254;if(lt>264){var O=lt-257,we=Fg[O];te=ar(n,d,(1<<we)-1)+zg[O],d+=we}var ke=g[cp(n,d)&Ce],Ye=ke>>4;ke||or(3),d+=ke&15;var $=lM[Ye];if(Ye>3){var we=kg[Ye];$+=cp(n,d)&(1<<we)-1,d+=we}if(d>m){c&&or(0);break}o&&h(u+131072);var Me=u+te;if(u<$){var rt=s-$,un=Math.min($,Me);for(rt+u<0&&or(3);u<un;++u)t[u]=i[rt+u]}for(;u<Me;++u)t[u]=t[u-$]}}e.l=p,e.p=Fe,e.b=u,e.f=f,p&&(f=1,e.m=S,e.d=g,e.n=v)}while(!f);return u!=t.length&&a?fM(t,0,u):t.subarray(0,u)};var mM=new Ci(0);var gM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&or(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},vM=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function xu(n,e){var t=gM(n);return t+8>n.length&&or(6,"invalid gzip data"),pM(n.subarray(t,-8),{i:2},e&&e.out||new Ci(vM(n)),e&&e.dictionary)}var xM=typeof TextDecoder<"u"&&new TextDecoder,_M=0;try{xM.decode(mM,{stream:!0}),_M=1}catch{}async function lr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let h=await a.blob();return clearTimeout(r),h}let o=[],c=a.body.getReader();for(;;){let{done:h,value:f}=await c.read();if(h)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function _u(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}wt.enabled=!1;var $r=document.querySelector("canvas"),Hn=(()=>{try{return new mu({canvas:$r,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw _u("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Hn.outputColorSpace=Js;var ht=new $o,me=new ri(66,.5,.012,60);me.rotation.order="YXZ";ht.add(me);var Ii=(n=0,e=0,t=0)=>new V(n,e,t),Pe={lamp:{value:Ii()},corr:{value:Ii()},moon:{value:Ii()},tube:{value:Ii()},spill:{value:Ii()},amb:{value:Ii()},lampAt:{value:Ii(1.162,1.07,.292)},torchAt:{value:Ii()},torchTo:{value:Ii(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:Ii()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:Ii(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:Ii(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},bu=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,wu=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,Su=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,yM=bu+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+wu+`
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
  o=vec4(grade(col*gain),1.);}`,bM=bu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+wu+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,wM=bu+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+wu+`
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
  o=vec4(grade(c),1.);}`,Mu=n=>{let e={};for(let t in Pe)e[t]=Pe[t];return Object.assign(e,n)};function In({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:c=n==="C",hut:h=n==="D"||n==="Q",gain:f=1,probe:d=[.1,.1,.3]}){let u={};i&&(u.FLOOR=1),r&&(u.FIG=1),s&&(u.VCOL=1),a&&(u.PIC=1),o&&(u.MORPH=1),c&&(u.OUT=1),h&&(u.HUT=1),n==="Q"&&(u.HFIG=1);let p=n?yu[n]:{};return new Xr({glslVersion:Ms,vertexShader:Su,fragmentShader:yM,defines:u,side:ai,uniforms:Mu({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:Ii(...d)}})})}var SM=()=>new Xr({glslVersion:Ms,vertexShader:Su,fragmentShader:bM,side:ai,uniforms:Mu({})}),Sl=n=>new Xr({glslVersion:Ms,vertexShader:Su,fragmentShader:wM,side:ai,uniforms:Mu({side:{value:n}})}),Jr=(n,e={},t={})=>new Xr({glslVersion:Ms,vertexShader:Su,fragmentShader:bu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+wu+n,side:ai,uniforms:Mu(e),...t}),yu={};function Ml(n,e){return lr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Gn(t);return i.flipY=!1,i.colorSpace=Hi,i.anisotropy=4,i.needsUpdate=!0,i})}function Wg(n){let e=new vs(n);return e.colorSpace=Hi,e.anisotropy=8,e.minFilter=Sr,e}function MM(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let d=Float32Array.from({length:f*f},t);return(u,p,g=f)=>{u*=f,p*=g;let S=Math.floor(u),v=Math.floor(p),m=u-S,M=p-v;m=m*m*(3-2*m),M=M*M*(3-2*M);let I=(R,P)=>d[(R%f+f)%f+(P%g+g)%g*f];return(I(S,v)*(1-m)+I(S+1,v)*m)*(1-M)+(I(S,v+1)*(1-m)+I(S+1,v+1)*m)*M}},r=i(8),s=i(31),a=i(97),o=i(211),c=i(256);for(let f=0,d=0;f<512;f++)for(let u=0;u<512;u++,d+=4){let p=u/512,g=f/512,S=s(p,g)*.16+a(p,g)*.4+o(p,g)*.44;e[d]=255*Math.min(1,Math.max(0,.5+(S-.5)*1.5+(r(p,g)-.5)*.1));let v=Math.sin(u*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[d+1]=255*Math.min(1,Math.max(0,.5+v+(a(p,g)-.5)*.5+(s(p,g)-.5)*.3)),e[d+2]=255*Math.min(1,Math.max(0,.5+(o(p,g)-.5)*.5+(c(p,g,16)-.5)*.4+(a(p,g)>.84?.3:0))),e[d+3]=255*Math.min(1,Math.max(0,.5+(c(p,g,8)-.5)*.9+(o(p,g,13)-.5)*.5))}let h=new ao(e,512,512,Ri);return h.wrapS=h.wrapT=eo,h.minFilter=Sr,h.magFilter=Vn,h.generateMipmaps=!0,h.needsUpdate=!0,h}var se={},Kr={};function Pi(n,e,t,i,r){let s=new fi;return s.setAttribute("position",new Zt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Zt(e,4,!0):new Zt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Zt(t,2,!0):new Zt(t,2)),i&&s.setAttribute("prop",new Zt(i,4,!0)),s.setIndex(new Zt(r,1)),s}var up=n=>n[0]===31&&n[1]===139?xu(n):n;function fp(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),c=new Float32Array(a.nv*3);for(let d=0;d<a.nv;d++)for(let u=0;u<3;u++)c[d*3+u]=a.min[u]+o[d*4+u]/65535*a.ext[u];let h=Pi(c,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new it(h,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,ht.add(f),se[a.name]=f}return r}async function qg(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([lr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>Ml(n+r,e))]);return yu.D={col:i[0],l1:i[1],l2:i[2]},yu.Q={col:i[3]},fp(up(new Uint8Array(t)),r=>In({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function Xg(){let n=up(new Uint8Array(await(await lr("assets/men.bin.gz")).arrayBuffer())),e={};return fp(n,()=>{let t=In({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=se[t],ht.remove(se[t]),delete se[t]}),e}var Hg={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function Yg(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Pe.tDet.value=MM();let s=lr(r+"bunk.bin.gz").then(c=>c.arrayBuffer()).then(c=>(i(),up(new Uint8Array(c)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([c,h,f])=>{let d=await Ml(r+f,i);(yu[c]||={})[h]=d}));let o=fp(await s,c=>c.name in Hg?Jr(`void main(){o=vec4(grade(${Hg[c.name]}*2.6+vec3(.01)),1.);}`):c.atlas==="N"?c.name==="bulb"?Jr("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):SM():In({atlas:c.atlas,live:c.atlas==="P"?1:0,fig:c.atlas==="P",floor:c.name==="staticA"}));for(let c in o.pics)Kr[c]=o.pics[c]}function yn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),c=new Uint8Array(r*4).fill(255),h=[];for(let f=0,d=0;f<=i;f++)for(let u=0;u<=t;u++,d++)s.set([(u/t-.5)*n,(.5-f/i)*e,0],d*3),a.set([0,0,1],d*3),o.set([u/t,1-f/i],d*2),f<i&&u<t&&h.push(d,d+t+1,d+1,d+1,d+t+1,d+t+2);return Pi(s,a,o,c,new Uint16Array(h))}function Zg(n,e){let t=e.rot,i=new Ot().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var ct={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function vo(){let n=innerWidth,e=innerHeight;Hn.setPixelRatio(ct.scale),Hn.setSize(n,e,!1),me.aspect=n/e,me.userData.wide=n>e,Pe.res.value.set(Hn.domElement.width,Hn.domElement.height,1),me.updateProjectionMatrix()}function Jg(n){if(n>.2||ct.lock)return;ct.ms+=(n*1e3-ct.ms)*.06,ct.fps=1e3/ct.ms;let e=ct.half?36:21.5,t=Math.abs(ct.ms-33.3)<1.6;if(ct.ms>e){if(ct.good=0,++ct.bad<46)return;if(ct.bad=0,t&&ct.step?.at30){ct.scale=ct.step.scale,ct.half=!0,ct.step=null,vo();return}ct.scale>.95?(ct.step={scale:ct.scale,at30:t},ct.scale=Math.max(.9,ct.scale*.84),vo()):ct.half||(ct.half=!0,ct.ms=33)}else ct.bad=0,!ct.half&&ct.ms<17.4&&ct.scale<ct.max&&++ct.good>600&&(ct.good=0,ct.scale=Math.min(ct.max,ct.scale*1.1),vo())}function $g(){Object.assign(ct,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:Er,cos:WR,PI:Cr,abs:dp,min:Kg,max:Tl,exp:Ts,hypot:pp,atan2:jg,asin:Qg,sqrt:qR}=Math,xt=(n,e=0,t=1)=>Tl(e,Kg(t,n)),pt=n=>(n=xt(n),n*n*(3-2*n)),Rr=(n,e,t)=>n+(e-n)*t,at={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.8,.5,.8],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[.98,1.26,2.74],at:[1.52,.8,2.6],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},mp=n=>jg(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),gp=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Qg(e[1]/pp(...e))},w={at:"cover",p:new V(...at.cover.p),yaw:mp(at.cover),pitch:gp(at.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},ev=(n,e)=>{let t=(n-e)%(2*Cr);return e+(t>Cr?t-2*Cr:t<-Cr?t+2*Cr:t)};function ut(n,e){if(w.at===n&&w.t>=1)return w.ox*=.999,Promise.resolve(!0);w.glance=null;let t=at[n],i=w.p.clone(),r=new V(...t.p),s=pp(i.x-r.x,i.z-r.z),a=w.yaw+w.ox,o=ev(mp(t),a);if(w.from={a:i,b:r,yaw:a,pitch:w.pitch+w.oy,y1:o,p1:gp(t),mid:null,d:s,fov:w.fov,f1:t.fov||0},t.hut)t.mid&&(w.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)w.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let c=i.clone().lerp(r,.5);c.x=Rr(c.x,.1,Tl(i.z,r.z)>1.9?.9:.25),c.y=Tl(i.y,r.y,1.5),w.from.mid=c}return w.dur=e||xt(.55+s*.62,.6,t.out?3.6:3),w.t=0,w.at=n,w.ox=w.oy=w.vx=w.vy=0,w.stepped=0,w.onArrive?.(!1),new Promise(c=>w.onArrive=c)}function vp(n,e){let t=1.55/innerHeight*1.25;w.vx=n*t,w.vy=e*t,w.ox+=w.vx,w.oy+=w.vy}function Ct(n,e,t,i=1){let[r,s,a]=at[w.at].look,o=r<5,c=ev(jg(-(n-w.p.x),-(t-w.p.z)),w.yaw+w.ox)-w.yaw,h=Qg(xt((e-w.p.y)/pp(n-w.p.x,e-w.p.y,t-w.p.z),-1,1))-w.pitch;o&&(c=xt(c,-r*.8,r*.8),h=xt(h,-a*.8,s*.8)),w.glance={yaw:c,pitch:h,k:i,t:o?1.2:3}}function tv(n){let e=at[w.at];if(w.phase+=n,w.t<1){let I=w.from;w.t=Kg(1,w.t+n/w.dur);let R=pt(w.t);if(I.mid){let T=1-R;w.p.set(0,0,0).addScaledVector(I.a,T*T).addScaledVector(I.mid,2*T*R).addScaledVector(I.b,R*R)}else w.p.lerpVectors(I.a,I.b,R);let P=pt(w.t*(I.mid?1.05:1.25));if(w.yaw=Rr(I.yaw,I.y1,P),w.pitch=Rr(I.pitch,I.p1,pt(w.t*1.1-.1))-(I.d>1?.1*Er(Cr*w.t):0),w.fov=Rr(I.fov,I.f1,R),I.d>.8){let T=Tl(1,Math.round(I.d/.68)),x=w.t*T;w.bob=Er(Cr*(x%1))*.026*Er(Cr*xt(w.t*1.15)),Math.floor(x)>w.stepped&&(w.stepped=Math.floor(x),w.onStep?.())}if(w.t===1){let T=w.onArrive;w.onArrive=null,w.bob=0,T?.(!0)}}if(w.glance&&(w.glance.t-=n)<0&&(w.glance=null),w.glance&&!w.grab){let I=w.glance,R=1-Ts(-n*2.6*I.k);w.ox+=(I.yaw-w.ox)*R,w.oy+=(I.pitch-w.oy)*R,dp(I.yaw-w.ox)<.03&&(w.glance=null)}if(w.grab)w.glance=null;else{w.ox+=w.vx*n*60*.9,w.oy+=w.vy*n*60*.9;let I=Ts(-n*5.2);w.vx*=I,w.vy*=I}let[t,i,r]=e.look,s=1-Ts(-n*9),a=w.t<1?w.from.p1:w.pitch,o=t<5?-r:-r-a,c=t<5?i:i-a;if(t<5&&dp(w.ox)>t&&(w.ox=Rr(w.ox,Math.sign(w.ox)*t,s)),w.oy>c&&(w.oy=Rr(w.oy,c,s)),w.oy<o&&(w.oy=Rr(w.oy,o,s)),t<5){let I=Ts(-n*(w.grab?0:.9));w.ox*=I,w.oy*=I}let h=w.at==="upper"?0:w.breath,f=w.phase,d=Er(f*1.45)*h,u=Er(f*.61+1)*.6+Er(f*.37)*.4;w.shake*=Ts(-n*4.2),w.jolt*=Ts(-n*7),w.roll+=(w.rollTo-w.roll)*(1-Ts(-n*3));let p=w.shake,g=w.yaw+w.ox+.0065*u+p*.02*Er(f*47),S=w.pitch+w.oy+.0042*d+p*.024*Er(f*53)-w.jolt*.03;me.position.copy(w.p).add(w.extra),me.position.y+=.0042*d-w.bob+p*.006*Er(f*61),me.position.x+=.004*u+Er(Cr*w.stepped)*w.bob,me.rotation.set(S,g,w.roll+.004*u-w.vx*.22,"YXZ");let v=me.aspect>1,m=w.fov||(v?48:xt(66+(.46-me.aspect)*60,60,74));v&&w.fov&&(m=w.fov*.8),w.scanZoom=(w.scanZoom||0)+((w.at==="field"?1:0)-(w.scanZoom||0))*(1-Ts(-n*5));let M=360/Cr*Math.atan(.405/me.aspect);m+=Tl(0,M-m)*w.scanZoom,dp(me.fov-m)>.01&&(me.fov=m,me.updateProjectionMatrix()),me.updateMatrixWorld(),Pe.eye.value.copy(me.position)}function Li(n){let e=at[n];w.at=n,w.t=1,w.p.set(...e.p),w.yaw=mp(e),w.pitch=gp(e),w.ox=w.oy=w.vx=w.vy=w.bob=0,w.fov=e.fov||0,w.roll=w.rollTo=0,w.glance=null,w.onArrive=null,w.extra.set(0,0,0)}var Tt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new jt,tips:{},tap:0},Wi,jr,As;async function av(){let n=new Uint8Array(await(await lr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=xu(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);As=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=As.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(As.poses.length*i*6/4)*4+i*4,As.tri*3),Wi={},jr={},As.poses.forEach((c,h)=>{let f=new Int16Array(e,s+h*i*6,i*3),d=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)d[p]=f[p]/32767*As.scale;for(let p=0;p<r.length;p+=3){let g=r[p]*3,S=r[p+1]*3,v=r[p+2]*3,m=d[S]-d[g],M=d[S+1]-d[g+1],I=d[S+2]-d[g+2],R=d[v]-d[g],P=d[v+1]-d[g+1],T=d[v+2]-d[g+2],x=M*T-I*P,A=I*R-m*T,B=m*P-M*R;for(let U of[g,S,v])u[U]+=x,u[U+1]+=A,u[U+2]+=B}for(let p=0;p<i*3;p+=3){let g=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=g,u[p+1]/=g,u[p+2]/=g}Wi[c]=d,jr[c]=u});let a=new Uint8Array(e,s+Math.ceil(As.poses.length*i*6/4)*4,i*4);[a,r]=TM(a,r),i=a.length/4;let o=Pi(Wi.relax.slice(),jr.relax.slice(),new Float32Array(i*2),a,r);Tt.mesh=new it(o,In({vcol:!0,live:1,probe:[.12,.08,.3]})),Tt.mesh.frustumCulled=!1,Tt.mesh.visible=!1,Tt.tips=As.tips,ht.add(Tt.mesh)}function TM(n,e){let t=n.length/4,i=Wi.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let m=0;m<t;m++){let M=[0,1,2].map(I=>Math.round(i[m*3+I]*2e4)).join();r.has(M)||r.set(M,m),s[m]=r.get(M)}for(let m=0;m<e.length;m+=3)for(let M=0;M<3;M++){let I=e[m+M],R=e[m+(M+1)%3],P=s[I]<s[R]?s[I]+"_"+s[R]:s[R]+"_"+s[I];a.has(P)?a.set(P,null):a.set(P,[I,R])}let c=[...a.values()].filter(Boolean),h=Math.max(...c.map(([m])=>i[m*3+2]));c=c.filter(([m,M])=>i[m*3+2]>h-.05&&i[M*3+2]>h-.05);let f=[...new Set(c.flat())],d=new Map(f.map((m,M)=>[m,M])),u=Tt.ring=f.length,p=[[.1,1.12],[.62,1.7]],g=t+u*p.length,S=[...e];c.forEach(([m,M])=>{let I=[m,M],R=P=>P;p.forEach((P,T)=>{let x=U=>t+T*u+d.get(U),A=T?t+(T-1)*u+d.get(m):m,B=T?t+(T-1)*u+d.get(M):M;S.push(B,A,x(m),B,x(m),x(M))})});for(let m in Wi){let M=new Float32Array(g*3),I=new Float32Array(g*3),R=[0,0,0];M.set(Wi[m]),I.set(jr[m]);for(let P of f)for(let T=0;T<3;T++)R[T]+=Wi[m][P*3+T]/u;p.forEach(([P,T],x)=>f.forEach((A,B)=>{let U=(t+x*u+B)*3;for(let O=0;O<3;O++)M[U+O]=R[O]+(Wi[m][A*3+O]-R[O])*(O<2?T:0)+(O===2?P:0),I[U+O]=jr[m][A*3+O]})),Wi[m]=M,jr[m]=I}let v=new Uint8Array(g*4);return v.set(n),p.forEach((m,M)=>f.forEach((I,R)=>v.set(n.subarray(I*4,I*4+4),(t+M*u+R)*4))),[v,new Uint16Array(S)]}var nv=new V,Al=new V,Es=new V,iv=new Ot,ra=new V,rv=new V,Tu=new jt,sv=new V;function pn(n,e,t="i"){Tt.mesh&&(Tt.pose!==e&&(AM(),Tt.pose=e,Tt.blend=0),Tt.target=n,Tt.tip=t,!Tt.on&&Tt.k<.02&&(Tt.k=0,Tt.fresh=!0),Tt.on=!0)}Tt.gripPose=()=>({p:Wi.grip,n:jr.grip});Tt.poses=()=>({P:Wi,N:jr});var di=()=>{Tt.on=!1},Au,xp;function AM(){let n=Tt.mesh.geometry;Au=n.attributes.position.array.slice(),xp=n.attributes.normal.array.slice()}function ov(n){let e=Tt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Au){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,c=a.attributes.normal.array,h=Wi[e.pose],f=jr[e.pose],d=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<o.length;u++)o[u]=Au[u]+(h[u]-Au[u])*d,c[u]=xp[u]+(f[u]-xp[u])*d;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();ra.copy(t.at),sv.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(me.matrixWorld),t.arm?Es.copy(t.arm):Es.copy(sv).sub(ra),Es.normalize(),Al.copy(t.up||me.up),Al.addScaledVector(Es,-Al.dot(Es)).normalize(),nv.crossVectors(Al,Es),iv.makeBasis(nv,Al,Es),Tu.setFromRotationMatrix(iv);let i=e.tips[e.pose][e.tip];rv.set(i[0],i[1],i[2]).applyQuaternion(Tu),ra.sub(rv);let r=1-e.k;ra.addScaledVector(Es,r*.34+e.tap*.035),ra.y-=r*.16,e.fresh&&(e.pos.copy(ra),e.q.copy(Tu),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(ra,s),e.q.slerp(Tu,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var EM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},cv=[],hv=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{cv[e]=await createImageBitmap(await lr(`assets/${n}.jpg`))})),uv=()=>Promise.all(Object.entries(EM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),lv=11,en=()=>(lv=Math.imul(lv,1664525)+1013904223>>>0)/4294967296,Pu="#1b2450";var Cu="#8c2420";function xo(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let c=en()*n,h=en()*e,f=(.05+en()*.3)*n,d=s.createRadialGradient(c,h,0,c,h,f);d.addColorStop(0,`rgba(${en()<.5?"96,70,36":"225,215,185"},${.05*i})`),d.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=d,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${en()*.22})`,s.beginPath(),s.arc(en()*n,en()*e,en()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function Qe(n,e,t,i,r,s="lee",a=Pu,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(en()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let c=0;for(let h of e.split(" "))n.globalAlpha=.82+en()*.18,n.fillText(h,c,(en()-.5)*r*.07),c+=n.measureText(h+" ").width}n.restore()}var qi=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Iu(n,e,t,i,r=Pu,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(en()+.3)+(a/9%s-s/2)*2);n.stroke()}function Rl(n,e,t,i=1,r=Pu,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var Wn=768,El=1040,yp=[Wn,El],RM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Qr=n=>330+n*62;function Cl(n,e,t=!0){let[i,r]=xo(Wn,El);if(t)for(let s of[Wn*.3,Wn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return Qe(r,n,56,122,40,"form","#22262c"),Qe(r,e,56,164,25,"form","#3b3f45"),qi(r,50,182,Wn-50,182,4),[i,r]}function fv(n=[],e=!1){let[t,i]=Cl("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return Qe(i,"DATE",56,232,24,"form","#3b3f45"),Qe(i,e?"29 Aug 96":"28 Aug 96",134,232,36),Qe(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),Qe(i,e?"0600 h":"2230 h",582,232,36),Qe(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),Qe(i,"PRESENT",596,282,23,"form","#3b3f45"),RM.forEach((r,s)=>{qi(i,50,Qr(s)+18,Wn-50,Qr(s)+18,1.5,"rgba(40,50,60,.35)"),Qe(i,s+1+"",66,Qr(s),29,"form","#22262c"),Qe(i,"REC "+r,126,Qr(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Qr(s)-32,40,40)}),qi(i,50,840,Wn-50,840,4),Qe(i,"STRENGTH",56,898,28,"form","#22262c"),Qe(i,"PRESENT",300,898,28,"form","#22262c"),Qe(i,"ABSENT",540,898,28,"form","#22262c"),Qe(i,"8",212,902,50),Qe(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),qi(i,250,984,Wn-60,984,1.5),Qe(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&Rl(i,650,Qr(s)-12)),t}var bp=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[c,...h]=Array.isArray(o)?o:[o];if(Qe(n,c,60,t,r,i,a),h[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(c).width;Iu(n,56,t-r*.28,f,a),Iu(n,60,t-r*.18,f-10,a,3)}}t+=s});function dv(){let[n,e]=Cl("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let t=0;t<12;t++)qi(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return bp(e,["2230  Last parade. 8 present.","2240  Lights out.",["2245  Call for stretcher.","x"],"2245  Guardroom. No report.","2246  Ravi back in bed."],244,"lee",37,62,Pu),n}function pv(){let[n,e]=Cl("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)qi(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");bp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)Qe(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return Qe(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",Cu,-.05),n}function mv(){let[n,e]=Cl("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)qi(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return bp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function Il(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Cl(n,e);for(let r=0;r<12;r++)qi(i,50,250+r*62,Wn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function gv(){let[n,e]=xo(Wn,El,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(en()*Wn,en()*El,1+en()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),Qe(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),Qe(e,"A COY",160,700,27,"form","#3b3f45"),Qe(e,"P. TEKONG",430,700,27,"form","#3b3f45"),Qe(e,"From  Jan 87",160,768,40),Qe(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Wn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Wn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${en()*.7})`,e.beginPath(),e.ellipse(en()*Wn,en()*El*.5,en()*9,en()*3,en()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var cr=(n,e,t,i,r=1)=>{let[s,a]=xo(n,e,t,r);return i(a,n,e),s},qn={p_orders:n=>cr(512,708,"#d2ccb8",(e,t)=>{Qe(e,"STANDING ORDERS",60,70,43,"form","#20242a"),Qe(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),qi(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])Qe(e,r,36,i,31,"form","#262a30"),i+=53;qi(e,86,i-40,470,i-40,4,Cu)}),p_card:()=>cr(512,711,"#d8d2bd",(n,e)=>{Qe(n,"TELEPHONE",120,84,50,"form",Cu),qi(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{Qe(n,t,40,220+r*118,47,"form","#22262c"),Qe(n,i+"",418,226+r*118,72,"form","#22262c"),qi(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>cr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=Cu,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>Ru("REC RAVI"),p_nameLee:()=>Ru("REC LEE W M"),p_bunk1:()=>Ru("LEE"),p_bunk2:()=>Ru("RAVI"),p_torch:()=>cr(384,82,"#b9ae8c",n=>Qe(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>cr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Eu(44),p_out42:()=>Eu(42),p_out43:()=>Eu(43),p_out44:()=>Eu(44),p_str42:()=>_p(42,"7","1"),p_str43:()=>_p(43,"8","-"),p_str44:()=>_p(44,"8","-"),p_note:()=>cr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>Qe(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),Qe(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>cr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),Qe(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),Qe(e,"Amma",128,396,64,"ravi","#5b1f2c"),Qe(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?Qe(e,"Lee",236,488,46,"lee","#1b2450"):Qe(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>cr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Eu=n=>cr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),_p=(n,e,t)=>cr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let c=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,c),i.fillRect(34,c+26,r-68,2),Qe(i,a,262,c+8,78,"lee","#e9e6da")}),t==="1"&&Qe(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(en()*r,100+en()*340),i.rotate(-.4+en()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Ru=n=>cr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function vv(){let[n,e]=xo(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function xv(){let[n,e]=xo(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Rs(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Rs=n=>(62+n*29.5)*Math.PI/180;function _v(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Rs(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Rs(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Ir=n=>Wg(n);function yv(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function bv(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+en()*.3})`,e.fillRect(0,t,64,1);return n}function Lu(n){let[e,t]=xo(360,522,"#e4dfd0",.4),i=cv[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),Qe(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Ep={};kf(Ep,{V:()=>ue,W:()=>_,book:()=>Ge,build:()=>Mp,closeBook:()=>LM,dialAt:()=>Ol,dialPoint:()=>Ap,fig:()=>Nt,flip:()=>is,hitBox:()=>Lr,holdPencil:()=>fa,onPlane:()=>da,pagePoint:()=>ns,pages:()=>ua,pic:()=>ln,rayAt:()=>li,screen:()=>kl,track:()=>Vu,update:()=>Tp});var{sin:sn,cos:mi,PI:gi,abs:Fl,min:_o,max:ts,exp:Qn,atan2:CM,hypot:Tv}=Math,ue=(n,e,t)=>new V(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},ln={},Ll={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},Ge={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Xn(n,e,t,i=1,r=!1){let s=Kr[n],a=new it(yn(s.w,s.h),In({tex:Ir(e),pic:!0,live:i,probe:t,out:r}));return Zg(a,s),n==="p_dial"&&a.translateZ(.0032),ht.add(a),ln[n]=a,a}var zu=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Ir(e),this.mesh=new it(yn(Ge.w*(i?1.04:1),Ge.h*(i?1.03:1),1,r),In({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(Ge.x,Ge.y+.013-t*.0012,Ge.z-Ge.h/2),this.mesh.frustumCulled=!1,ht.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=Ge.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=Ge.w/2*(this.stiff?1.04:1),c=this.stiff?0:.012*(this.l||0);for(let h=0;h<=s;h++){let f=h/s,d=this.stiff?this.f*gi*.985:gi*.985*pt(xt(this.f*1.7-.7*(1-f)))+c*f*f*3;for(let u=0;u<2;u++)e.position.setXYZ(h*2+u,u?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(h*2+u,0,mi(d),-sn(d));i+=sn(d)*a,r+=mi(d)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&Ge.top===this.i?1:0;t!==(this.l||0)&&(this.l=Fl(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Qn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Qn(-e*30)):Fl(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Qn(-e*7.5)),this.bend())}},ns=(n,e,t=.002)=>ue(Ge.x+(n-.5)*Ge.w,Ge.y+.013+t,Ge.z-Ge.h/2+e*Ge.h),Bu,ha,Av,Ev,oa,Cs,Du,Sp,la;function IM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,c,h=0)=>{e.beginPath(),e.ellipse(s,a,o,c,h,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Vu(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,c,h=.3],f)=>{let d=s===3?.2:.125,u=mi(c),p=sn(c);for(let[g,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let v=g*d,m=S*h;e.push(a-v*u+m*p,.003+f*2e-5,o+v*p+m*u),t.push(0,1,0),i.push((s+.5+g*.98)/4,.5+S)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),la.geometry.dispose(),la.geometry=Pi(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),la.visible=n.length>0}function PM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let c=e.createRadialGradient(r,s,0,r,s,a);c.addColorStop(0,`rgba(0,0,0,${o})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new it(yn(.78,1.05),new Ks({map:new vs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-gi/2,i.visible=!1,ht.add(i),i}function Mp(){let n=new it(yn(34,14),Sl(1));n.position.set(0,3,13),n.rotation.y=gi,ht.add(n);let e=new it(yn(150,40),Sl(-1));e.position.set(0,3,-7),ht.add(e),Xn("p_orders",qn.p_orders(),[.35,.08,.4]),Xn("p_card",qn.p_card(),[.25,.05,.4]),Xn("p_calendar",qn.p_calendar(),[.3,.1,.4]),Xn("p_44",qn.p_44(),[.05,.15,.4]),Xn("p_nameRavi",qn.p_nameRavi(),[.12,.2,.4]),Xn("p_nameLee",qn.p_nameLee(),[.12,.2,.4]),Xn("p_bunk1",qn.p_bunk1(),[.05,.25,.4]),Xn("p_bunk2",qn.p_bunk2(),[.05,.25,.4]),Xn("p_torch",qn.p_torch(),[.2,.05,.4]),Xn("p_cig",qn.p_cig(),[.02,.1,.2]),Xn("p_clock",vv(),[.6,.2,.5]),Xn("p_note",qn.p_note(),[.1,.1,.2]),Xn("p_birthday",qn.p_birthday(),[.02,.08,.15]),Xn("p_photo",Lu(),[.1,.1,.2]),Kr.p_bag&&(Xn("p_bag",qn.p_bag(),[.05,.15,.5]),se.kitbag.attach(ln.p_bag),ln.p_bag.rotateZ(gi),_.bagY=se.kitbag.position.y);let t=(u,p,g)=>{let S=yn(u,p);S.translate(0,p*.42,0);let v=new it(S,Jr("void main(){o=vec4(grade(vec3(.004)),1.);}"));return v.position.set(.2,2.79,.0445+g),ht.add(v),v};Av=t(.01,.058,0),Ev=t(.007,.086,6e-4);let i=(u,p,g,S)=>{se[p].attach(u),u.position.set(g,S,-.0112),u.rotation.set(0,gi,0)};i(ln.p_note,"lockRavi",-.155,.47),i(ln.p_photo,"lockRavi",-.125,.28),se.lockRavi.attach(ln.p_nameRavi),se.lockLee.attach(ln.p_nameLee),ln.p_nameRavi.position.set(-.138,.63,.0092),ln.p_nameLee.position.set(-.138,.63,.0092),se.door.attach(se.bolt),se.door.attach(se.handle),se.door.attach(ln.p_44),se.torch.attach(ln.p_torch),_.boltX=se.bolt.position.x;let r=Xn("p_dial",xv(),[.2,.04,.4]);Bu=new it(yn(.114,.114),In({tex:Ir(_v()),pic:!0,live:1,probe:[.2,.04,.4]})),Bu.position.z=.0022,r.add(Bu),Du=new it(yn(.03,.006),In({tex:Ir(yv()),pic:!0,live:1})),Du.position.set(mi(-.24)*.048,sn(-.24)*.048,.0034),Du.rotation.z=-.24,r.add(Du),ha=new it(UM(),Jr("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),ha.frustumCulled=!1,ht.add(ha);let s=new it(DM(Ge.w*1.04,.012,Ge.h*1.03),In({tex:Ir(bv()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(Ge.x,Ge.y+2e-4,Ge.z),ht.add(s),Ge.board=s,oa=new Hr;let a=new it(NM(),In({vcol:!0,live:1}));oa.add(a),oa.visible=!1,ht.add(oa);let o=Tt.mesh.geometry.clone(),c=Tt.gripPose(),h=o.attributes.position.array,f=o.attributes.normal.array;for(let u=0;u<h.length;u+=3)h[u]=-c.p[u],h[u+1]=c.p[u+1],h[u+2]=c.p[u+2],f[u]=-c.n[u],f[u+1]=c.n[u+1],f[u+2]=c.n[u+2];let d=o.index.array;for(let u=0;u<d.length;u+=3){let p=d[u];d[u]=d[u+1],d[u+1]=p}Cs=new it(o,In({vcol:!0,live:1,probe:[.11,.07,.24]})),Cs.frustumCulled=!1,Cs.visible=!1,ht.add(Cs);for(let u of[42,43,44])for(let p of["p_out","p_str"]){let g=Xn(p+u,qn[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&se.door.attach(g)}la=new it(yn(.01,.01),new Ks({map:new vs(IM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),la.frustumCulled=!1,la.visible=!1,ht.add(la),se.strayboot.visible=!1,_.home={recv:{p:se.receiver.position.clone(),q:se.receiver.quaternion.clone()},torch:{p:se.torch.position.clone(),q:se.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])se[u].visible=!1;Sp=PM()}function ua(n){for(let e of Ge.sheets)ht.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();Ge.top=0,Ge.sheets=[new zu(gv(),0,!0),...n.map((e,t)=>new zu(e,t+1))],Ge.top=0}function is(n){let e=Ge,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function LM(){for(let n of Ge.sheets)n.to=0;Ge.top=0}function DM(n,e,t){let i=yn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([h,f,d,u],p)=>{for(let[g,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(h[0]+f[0]*g+d[0]*S,h[1]+f[1]*g+d[1]*S,h[2]+f[2]*g+d[2]*S),s.push(...u),a.push(g+.5,S+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Pi(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function NM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,c],h)=>{for(let f=0;f<s;f++){let d=f/s*2*gi;if(e.push(a*mi(d),o,a*sn(d)),t.push(mi(d),0,sn(d)),i.push(...c.map(u=>(u/255)**2*255),255),h){let u=(h-1)*s+f,p=(h-1)*s+(f+1)%s;r.push(u,u+s,p,p,u+s,p+s)}}}),Pi(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var aa=300,oi=5;function UM(){let n=[];for(let e=0;e<aa-1;e++)for(let t=0;t<oi;t++){let i=e*oi+t,r=e*oi+(t+1)%oi;n.push(i,i+oi,r,r,i+oi,r+oi)}return Pi(new Float32Array(aa*oi*3),new Float32Array(aa*oi*3),new Float32Array(aa*oi*2),new Uint8Array(aa*oi*4),new Uint16Array(n))}var Nu=ue(),Uu=ue(),Dl=ue(),Fu=ue(),wv=ue(),Nl=ue(),ku=ue(),Ou=ue(),wp=ue(),sa=ue();function FM(){Nu.set(1.625+.235*pt(_.recv),.778,.19+.05*_.recv),Uu.set(-.098,-.03,0).applyQuaternion(se.receiver.quaternion).add(se.receiver.position);let n=Nu.distanceTo(Uu);Dl.addVectors(Nu,Uu).multiplyScalar(.5),Dl.y-=ts(.02,.42-n*.5),Dl.z-=.02,Dl.x-=.16-.26*_.recv;let e=ha.geometry.attributes.position,t=ha.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Nu,(1-a)*(1-a)).addScaledVector(Dl,2*a*(1-a)).addScaledVector(Uu,a*a),r=.0068,s=40;for(let a=0;a<aa;a++){let o=a/(aa-1);i(o,Fu),i(_o(1,o+.01),wv),ku.subVectors(wv,i(ts(0,o-.01),Nl)).normalize(),Ou.set(0,0,1).cross(ku).normalize(),wp.crossVectors(ku,Ou);let c=o*s*2*gi,h=r*pt(o*14)*pt((1-o)*14);Fu.y=ts(Fu.y,.7725),Nl.copy(Fu).addScaledVector(Ou,mi(c)*h).addScaledVector(wp,sn(c)*h);for(let f=0;f<oi;f++){let d=f/oi*2*gi;sa.set(0,0,0).addScaledVector(Ou,mi(c)*mi(d)).addScaledVector(wp,sn(c)*mi(d)).addScaledVector(ku,sn(d)),e.setXYZ(a*oi+f,Nl.x+sa.x*.0021,Nl.y+sa.y*.0021,Nl.z+sa.z*.0021),t.setXYZ(a*oi+f,sa.x,sa.y,sa.z)}}e.needsUpdate=t.needsUpdate=!0}var Ul=new jt,es=ue(),Rv=new Ot,Pr=ue(),ca=ue(),yo=ue(),kM=(n,e,t,i)=>(Pr.copy(e).normalize(),ca.copy(t).addScaledVector(Pr,-t.dot(Pr)).normalize(),yo.crossVectors(Pr,ca),n.setFromRotationMatrix(Rv.makeBasis(Pr,ca,yo))),Nt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},pi=0;function Tp(n,e){pi+=n,Pe.time.value=pi;for(let x in _.L)_.L[x]+=(_.T[x]-_.L[x])*(1-Qn(-n*(x==="spill"?9:5)));let t=_.L,i=1-.05*(sn(pi*31)>.93?1:0)-.02*sn(pi*7.3),r=_.flicker>0?sn(pi*43)+sn(pi*71)>.1?1:.12:1;_.flicker=ts(0,_.flicker-n),Pe.lamp.value.set(...Ll.lamp).multiplyScalar(t.lamp*(1+.012*sn(pi*13))*r),Pe.corr.value.set(...Ll.corr).lerp(es.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=ts(0,(_.dip||0)-n);let s=Pe.flash.value;Pe.moon.value.set(...Ll.moon).lerp(es.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Pe.tube.value.set(...Ll.tube).multiplyScalar(t.tube*(_.tubeF??1)),Pe.spill.value.set(...Ll.spill).multiplyScalar(t.spill*i),Pe.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Pe.moon.value,.012),Pe.dawn.value=_.dawn,Pe.away.value.set(ts(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),ts(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),pt(Fl(_.door)/1.2)),Pe.gap.value=t.corr*.95*i*(1-pt(_.door*3)),Pe.flash.value*=Qn(-n*7);let a=-sn(me.rotation.y)*mi(me.rotation.x),o=-mi(me.rotation.y)*mi(me.rotation.x),c=1.35-me.position.x,h=.25-me.position.z,f=Tv(c,h),d=pt(((a*c+o*h)/f-.35)/.5)*pt((3.2-f)/2)*_o(1,t.lamp);d=ts(d,pt(-me.rotation.x*1.4-.5)*(f<1?1:0),_o(1,t.tube),_o(1,t.spill*1.4)*(w.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),me.position.z<-.1&&(d=.3+.55*_o(1,me.position.x>-3.6?_.corrF??1:me.position.x>-9?_.midF??1:_.farF??1));let u=_.hut?_.hut*_.expo:_.expo*Rr(4.1,1,d)*(!_.torch&&["lockRavi","lockLee","low"].includes(w.at)?1.7:1);Pe.expo.value+=(u-Pe.expo.value)*(1-Qn(-n*(u<Pe.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-Qn(-n*3.4)),_.rattle*=Qn(-n*7),se.door.material?.uniforms&&(se.door.material.uniforms.gain.value=Rr(1,.26,pt(Fl(_.door)/1.2))),se.door.rotation.y=_.door+_.rattle*.012*sn(pi*58),se.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*sn(pi*77),se.bolt.rotation.x=-_.boltTurn||0,se.handle.rotation.z=-_.handle*.62-_.rattle*.03*sn(pi*49);for(let x of["lockRavi","lockLee"])_[x]+=(_[x+"To"]-_[x])*(1-Qn(-n*5)),se[x].rotation.y=_[x];_.fanV+=(_.fan-_.fanV)*(1-Qn(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,se.fan0.rotation.y=_.fanA,se.fan1.rotation.y=-_.fanA*.93+1;let p=_.home.recv,g=se.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-Qn(-n*7));let S=pt(_.recv),v=me.aspect>1,m=w.at==="dial"?.022:0;es.set((v?.125:.07)+m,-.047-m,-.128).applyMatrix4(me.matrixWorld),kM(Ul,Pr.set(-.2,-.62,-.74).transformDirection(me.matrixWorld).clone(),ca.set(.85,-.42,.1).transformDirection(me.matrixWorld).clone()),g.position.lerpVectors(p.p,es,S),g.position.y+=sn(S*gi)*.05,g.quaternion.slerpQuaternions(p.q,Ul,S),_.ring&&!_.held&&(g.position.y+=Fl(sn(pi*95))*.0016*_.ring,g.rotation.z+=sn(pi*88)*.006*_.ring),g.material.uniforms.live.value=S,g.material.uniforms.probe.value.set(.15,.08,.3),(S>.002||_.ring||!ha.done)&&(FM(),ha.done=S<=.002&&!_.ring),ln.p_dial.material.uniforms.live.value=1,Bu.rotation.z=-_.dial;for(let x of Ge.sheets)x.step(n);Ev.rotation.z=-_.minutes/60*2*gi,Av.rotation.z=-_.minutes/720*2*gi;let M=se.torch,I=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-Qn(-n*6));let R=pt(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(w.at)||_.stow?1:0)-(_.low||0))*(1-Qn(-n*5)),es.set((v?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*sn(pi*1.4),-.335).applyMatrix4(me.matrixWorld);let P=ca.set(.02,.1,-1).transformDirection(me.matrixWorld).clone();if(_.aim||=P.clone(),_.aim.lerp(P,1-Qn(-n*9)).normalize(),yo.copy(_.aim),Pr.set(0,1,0).cross(yo).normalize(),ca.crossVectors(yo,Pr),Ul.setFromRotationMatrix(Rv.makeBasis(Pr,ca,yo)),R>.001){let x=_.torchFix||=BM();Ul.multiply(x),M.position.lerpVectors(I.p,es,R),M.quaternion.slerpQuaternions(I.q,Ul,R)}M.material.uniforms.live.value=R,M.material.uniforms.probe.value.set(.04,.03,.12),Pe.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Pe.torch.value)*(1-Qn(-n*22)),_.torchSelf&&!_.torch?(Pe.torch.value+=(.9*(_.torchF??1)-Pe.torch.value)*(1-Qn(-n*30)),Pe.torchAt.value.set(1.93,.83,.6),Pe.torchTo.value.set(-.02,-.015,1).normalize()):(Pe.torchTo.value.copy(_.aim),Pe.torchAt.value.copy(es.set(-.1,-.09,-.34).applyMatrix4(me.matrixWorld))),Cs.visible=R>.5,Cs.visible&&(Cs.position.set((v?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*sn(pi*1.4),-.215).applyMatrix4(me.matrixWorld),Cs.quaternion.copy(me.quaternion).multiply(OM));let T=Nt.it.on?Nt.it:Nt.ravi.on?Nt.ravi:null;Sp.visible=!!T&&T.z>-2,T&&Sp.position.set(T.x,.006,T.z+.27);for(let x in Nt){let A=Nt[x],B=se["fig_"+x];B.visible=A.on,A.on&&(B.position.set(A.x,A.y||0,A.z),B.rotation.set(A.rx||0,A.yaw,A.rz||0),B.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),B.material.uniforms.gain.value=x==="it"?.07:.5)}}var OM=new jt().setFromAxisAngle(ue(1,0,0),.38).multiply(new jt().setFromAxisAngle(ue(0,0,1),.95)).multiply(new jt().setFromAxisAngle(ue(0,1,0),-.22));function BM(){return new jt().setFromAxisAngle(ue(0,1,0),34*gi/180).multiply(new jt().setFromAxisAngle(ue(1,0,0),gi/2)).invert()}function fa(n,e,t=!0){oa.visible=t,n&&(oa.position.copy(n),oa.quaternion.setFromUnitVectors(es.set(0,1,0),Pr.copy(e).normalize()))}var Sv=new ol,Mv=new Mt,lC=ue();function li(n,e){return Mv.set(n/innerWidth*2-1,1-e/innerHeight*2),Sv.setFromCamera(Mv,me),Sv.ray}function da(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,ue()):null}function Lr(n,[e,t,i,r,s,a]){let o=0,c=99;for(let[h,f,d,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),g=(d-u/2-h)*p,S=(d+u/2-h)*p;if(g>S&&([g,S]=[S,g]),o=ts(o,g),c=_o(c,S),o>c)return null}return o}function kl(n){let e=n.clone().project(me);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function Ol(n,e,t=li(n,e)){let i=ln.p_dial,r=ue(0,0,1).applyQuaternion(i.quaternion),s=es.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,ue()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:CM(o.y,o.x),r:Tv(o.x,o.y),p:a}}var Ap=(n,e)=>{let t=Rs(n)-e;return ue(mi(t)*.0383,sn(t)*.0383,.004).applyQuaternion(ln.p_dial.quaternion).add(ln.p_dial.position)};var bo=[],ne={now:0},E=n=>new Promise(e=>bo.push({at:ne.now+n,ok:e})),De=(n,e=1/0)=>new Promise(t=>bo.push({test:n,at:ne.now+e,ok:t}));function Cv(n){ne.now+=n;let e=bo;bo=[];for(let t of e)t.test?.()?t.ok(!0):ne.now>=t.at?t.ok(!1):bo.push(t)}var Rp=()=>{bo=[]};var Pv=["present","wrong","nobody","two","seven"],Lv=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",Iv=2,zM=()=>{try{return JSON.parse(localStorage.getItem(Lv))||{}}catch{return{}}},Cp=()=>({nights:0,found:[],resume:null,met:!1}),Bl=new URLSearchParams(location.search),Dv=Bl.has("range")||Bl.has("bunk")||Bl.has("roll"),Ip=zM();Dv&&Object.assign(Ip,Cp(),{rhythm:null});var qe=Object.assign({captions:2,bright:1,sound:1,sway:1},Cp(),Ip,Ip.edition===Iv?null:Cp(),{edition:Iv});Bl.has("bunk")?qe.resume={real:"range"}:Bl.has("roll")&&(qe.atRoll=!0);var hr=()=>{try{Dv||localStorage.setItem(Lv,JSON.stringify(qe))}catch{}};function zl(){let n=qe.rhythm;return Array.isArray(n)&&n.length===2&&n.every(e=>Number.isFinite(e)&&e>=.06&&e<=.96)?n:null}var l={};function Pp(n){for(let e in l)delete l[e];Object.assign(l,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}Pp("range");var Nv={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Be,rs,Hl,Gl,Up,Is,va,wo,Lp,xa={},Hu={},Gu=new Set,Un={ready:!1,vol:1,muffle:0,inside:0},Dp={},Uv=["voice","fx","rain","air","night","fan","dread","zinc"],VM={rain(){pa("rain",.19,{at:[0,2,9]}),pa("rain",.11,{via:Up,at:[0,1.5,-2.4],rate:.93})},night(){pa("night",.1,{at:[0,1.5,10]})},zinc(){pa("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){pa("air",.1,{})},fan(){pa("fan",.07,{at:[0,2.7,2.6]})},dread(){pa("dread",0,{},"dread")}},Fv=n=>Promise.all(Uv.map(e=>lr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Dp[e]=t,n?.(),kv(e)}).catch(()=>{Un.missing=!0})));async function kv(n){let e=Dp[n];!Be||!e||(Dp[n]=null,await new Promise(t=>{Be.decodeAudioData(e,r=>{xa[n]=r,t()},t)?.catch?.(t)}),xa[n]&&VM[n]?.())}async function Wu(){if(Be){Be.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Be=new(window.AudioContext||window.webkitAudioContext),Un.ctx=Be,Be.resume();let n=Be.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,rs=Be.createGain(),rs.gain.value=0,rs.gain.linearRampToValueAtTime(1,Be.currentTime+1.2),rs.connect(n);let e=Be.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Be.destination),Un.out=n,Hl=Be.createGain(),Hl.connect(rs),Gl=Be.createConvolver(),Gl.buffer=GM(1.25,3.1,3600);let t=Be.createGain();t.gain.value=.55,Gl.connect(t),t.connect(rs),Is=Be.createBiquadFilter(),Is.type="lowpass",Is.frequency.value=900,Is.Q.value=.3,va=Be.createGain(),va.gain.value=.8,Up=Is,Is.connect(va),va.connect(Hl);let i=Be.createGain();i.gain.value=.5,va.connect(i),i.connect(Gl),wo=Be.createBiquadFilter(),wo.type="highpass",wo.frequency.value=420;let r=Be.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Be.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Be.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,h)=>Math.tanh((h/512-1)*2.6)*.7),Lp=Be.createGain();let o=Be.createStereoPanner?Be.createStereoPanner():Be.createGain();o.pan&&(o.pan.value=.72),wo.connect(r),r.connect(s),s.connect(a),a.connect(Lp),Lp.connect(o),o.connect(rs),Uv.forEach(kv),Un.ready=!0}function GM(n,e,t){let i=Be.sampleRate*n|0,r=Be.createBuffer(2,i,Be.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let c=0;c<i;c++){let h=c/i,f=Math.exp(-2*Math.PI*(t*(1-.75*h))/Be.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[c]=o*Math.pow(1-h,e)*(c<300?c/300:1)*2.4}for(let c of[.011,.019,.027,.036])a[c*(1+s*.13)*Be.sampleRate|0]+=.22}return r}function Ov(n,e=1.1,t=1.15){let i=Be.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Bv(i,n),i}var Bv=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function N(n,e={}){let t=Nv[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Be||!t||!xa[t[0]?"fx":"voice"])return r;let s=Be.createBufferSource(),a=Be.createGain(),o=a,c,h=Be.currentTime+(e.delay||0)+.003;if(s.buffer=xa[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let d=Be.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,a.connect(d),o=d}if(e.at&&(c=Ov(e.at,e.ref,e.roll),o.connect(c),o=c),e.via==="phone")o.connect(wo);else if(e.via==="out")o.connect(Up);else{o.connect(Hl);let d=e.wet??(e.via==="head"?0:.5);if(d){let u=Be.createGain();u.gain.value=d,(e.at?c:o).connect(u),u.connect(Gl)}}s.start(h,t[1],t[2]+.03);let f={len:i,stop(d=.08){try{a.gain.setTargetAtTime(0,Be.currentTime,d/3),s.stop(Be.currentTime+d)}catch{}},move(d){c&&Bv(c,d)},gain(d,u=.1){a.gain.setTargetAtTime(d,Be.currentTime,u)}};if(e.face&&s.buffer.copyFromChannel){let d=new Float32Array(960),u=s.buffer;f.energy=()=>{let p=Be.currentTime-h;if(p<0||p>=i||!Gu.has(f))return 0;let g=Math.floor((t[1]+p)*u.sampleRate);if(g+d.length>u.length)return 0;u.copyFromChannel(d,0,g);let S=0;for(let v=0;v<d.length;v+=4)S+=d[v]**2;return Math.min(1,Math.sqrt(S/(d.length/4))*7)}}return Gu.add(f),s.onended=()=>{Gu.delete(f),s.disconnect(),a.disconnect(),c?.disconnect()},f}function pa(n,e,t,i){if(!xa[n])return;let r=Be.createBufferSource(),s=Be.createGain(),a=s;if(r.buffer=xa[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let c=Ov(t.at,3,.8);s.connect(c),a=c}a.connect(t.via||Hl),r.start(0,Math.random()*xa[n].duration);let o=i||n+(t.via?"Out":"");Np[o]!=null&&(s.gain.value=e*Np[o]),Hu[o]={v:s,g:e,s:r}}var Np={zinc:0},ft=(n,e,t=.8)=>{Np[n]=e;let i=Hu[n];i&&i.v.gain.setTargetAtTime(e*i.g,Be.currentTime,t)},Ft=(n,e=1.6)=>{let t=Hu.dread;t&&t.v.gain.setTargetAtTime(n,Be.currentTime,e)};function Xt(n=0,e=.25,t=0){if(!Be)return;let i=Be.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Hu[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Vl;function Ht(n){if(!Be)return;if(Vl){let h=Vl;Vl=null,h.g.gain.setTargetAtTime(0,Be.currentTime,.01),setTimeout(()=>{h.o.stop(),h.n?.stop()},90)}if(!n)return;let e=Be.createGain(),t=Be.createOscillator();t.frequency.value=425;let i=Be.currentTime,r=Be.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(wo),n==="ring"){r.gain.setValueAtTime(0,i);for(let h=0;h<12;h++)for(let[f,d]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+h*3+f),r.gain.setValueAtTime(0,i+.5+h*3+d)}if(n==="busy")for(let h=0;h<40;h++)r.gain.setValueAtTime(.055,i+h*1.5),r.gain.setValueAtTime(0,i+h*1.5+.75);t.start(),Vl={g:e,o:t};let s=Be.createBufferSource(),a=Be.sampleRate*2,o=Be.createBuffer(1,a,Be.sampleRate),c=o.getChannelData(0);for(let h=0;h<a;h++)c[h]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Vl.n=s}var ma=new V,ga=new V;function zv(n){if(!Be)return;let e=Be.listener,t=me.position;ma.set(0,0,-1).applyQuaternion(me.quaternion),ga.set(0,1,0).applyQuaternion(me.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=ma.x,e.forwardY.value=ma.y,e.forwardZ.value=ma.z,e.upX.value=ga.x,e.upY.value=ga.y,e.upZ.value=ga.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(ma.x,ma.y,ma.z,ga.x,ga.y,ga.z));let i=850+1700*Un.muffle+9e3*Un.inside,r=1-Math.exp(-n*8);Is.frequency.value+=(i-Is.frequency.value)*r,va.gain.value+=(.8+.55*Un.muffle+.3*Un.inside-va.gain.value)*r}var qu=n=>{Be&&(n?Be.suspend():Be.resume())},Fp=()=>{for(let n of Gu)n.stop(.05);Ht(null)},Xu=n=>{Un.vol=n,rs&&rs.gain.setTargetAtTime(n,Be.currentTime,.1)};var Ls=n=>document.querySelector(n),Ps=Ls("#cap"),ql=Ls("#hint"),Wl=Ls("#card"),_a=Ls("#mark"),ya=Ls("#form"),Gv=0,Op=0;function fe(n,e="",t=2.6,i=1){if(qe.captions<i)return;if(Ps.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Ps.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ps.append(r),Ps.className="on",Gv=ne.now+t}async function Ne(n,e=4){fe(n,"",e-.25,0),await E(e)}function mt(n,e=6){ql.textContent=n,ql.className="on",Op=ne.now+e}var _t=()=>{Op=0,ql.className=""};async function Xi(n,e,t=4.2){Wl.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Wl.append(s)}Wl.className="on",await E(t),Wl.className="",await E(1.1)}var vi=null;function It(n,e=1.2){return vi={a:Pe.shut.value,b:n,t:0,d:e},E(e)}function Yu(n){let e=innerHeight<510&&innerWidth>innerHeight&&(w.at==="book"||w.at==="orders");if(e!==Yu.reading&&(Yu.reading=e,Ps.style.top=e?"env(safe-area-inset-top, 0px)":"",Ps.style.bottom=e?"auto":""),ne.now>Gv&&(Ps.className=""),ne.now>Op&&(ql.className=""),vi){vi.t=Math.min(1,vi.t+n/vi.d);let t=vi.t*vi.t*(3-2*vi.t);Pe.shut.value=vi.a+(vi.b-vi.a)*t,vi.t===1&&(vi=null)}}var Hv=()=>{Ls("#glint").hidden=!0,Ps.className=ql.className=Wl.className="",vi=null},Vv=0,Wv=n=>{clearTimeout(Vv),_a.classList.remove("rest"),Vv=setTimeout(()=>_a.classList.add("rest"),n)},Ds=n=>{_a.hidden=!n,n&&Wv(9e3)};addEventListener("pointerdown",n=>{!_a.hidden&&n.clientY<innerHeight*.16&&Wv(4e3)},!0);var ba={on:!1},Xl={again(){}},HM=[["Captions",()=>["off","voices","voices and sounds"][qe.captions],()=>{qe.captions=(qe.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((qe.bright-.75)/.25)]||"normal",()=>{qe.bright=qe.bright>=1.5?.75:qe.bright+.25}],["Sound",()=>["off","half","full"][Math.round(qe.sound*2)],()=>{qe.sound=qe.sound>=1?0:qe.sound+.5,Xu(qe.sound)}],["Head movement",()=>qe.sway?"natural":"steady",()=>{qe.sway=qe.sway?0:1}]];function qv(){Ls("#task").textContent=Xl.task?.()||"Listen to Ravi.";let n=ya.querySelector("ul");n.innerHTML="";for(let[e,t,i]of HM){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),hr(),qv()},r.append(s),n.append(r)}ya.querySelector("#found").textContent=`Nights on record: ${qe.found.length} of ${Pv.length}`}function So(n){ba.on!==n&&(ba.on=n,ya.hidden=!n,qu(n),n&&qv())}_a.onclick=()=>So(!0);ya.querySelector("#back").onclick=()=>So(!1);ya.querySelector("#again").onclick=()=>{So(!1),Xl.again()};ya.addEventListener("click",n=>{n.target===ya&&So(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!_a.hidden?So(!0):document.hidden?qu(!0):ba.on||qu(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!_a.hidden&&So(!ba.on)});var kp=/[?&]fps/.test(location.search)?Ls("#fps"):null;kp&&(kp.hidden=!1,setInterval(()=>{kp.textContent=`${Math.round(ct.fps)} fps  ${ct.ms.toFixed(1)} ms  x${ct.scale.toFixed(2)}${ct.half?"  steady 30":""}`},400));var im={};kf(im,{FOOT:()=>Zp,SLEEPERS:()=>ks,addTargets:()=>Kp,bookPoint:()=>Ta,boxAt:()=>ur,buzz:()=>Le,cancel:()=>of,coverAt:()=>ss,down:()=>jp,drawRoll:()=>Yi,hangUp:()=>Fn,holeMax:()=>jl,inspect:()=>$l,lift:()=>Ma,move:()=>Qp,newRoll:()=>Io,on:()=>Te,pen:()=>Ue,penHold:()=>Fs,penRest:()=>yi,pencilAt:()=>sx,pick:()=>ux,putBack:()=>Ra,resetTouch:()=>nm,rollPage:()=>Ln,stepTouch:()=>tm,touch:()=>Pn,up:()=>em,walk:()=>ti,writeTick:()=>Po});var{PI:WM,cos:Hp,sin:Wp,exp:qM}=Math,Ns=(n,e,t)=>new V(n,e,t);function Xv([n,e],t,i){let r=[],s=[],a=[],o=[],c=6;for(let[h,f]of[[n[1],0],[e[1],c]])for(let d=0;d<c;d++){let u=d/c*2*WM;if(r.push(Hp(u)*t,h,Wp(u)*t),s.push(Hp(u),0,Wp(u)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(d+1)%c;o.push(d,d+c,p,p,d+c,p+c)}}return new it(Pi(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),In({vcol:!0,live:1}))}var Ku=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Ju(){let n=Xv([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Xv([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Bp=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Xe={on:!1,at:Ns(0,0,0),arm:Ns(0,0,-1),up:Ns(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},ei,wa,qp,Zu,$v,Yl=[],Zl=[];function Kv(){let{P:n,N:e}=Tt.poses(),t=Tt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=zp[0],i[o+1]*=zp[1],i[o+2]*=zp[2];for(let o=0;o<r.length;o+=3){let c=r[o];r[o]=r[o+1],r[o+1]=c}let s=(o,c)=>{o=o.slice();let h=0,f=0,d=0;if(c)for(let u=0;u<o.length;u+=3)Math.abs(o[u+2]-Vp+.006)<.006&&(h-=o[u],f+=o[u+1],d++);for(let u=0;u<o.length;u+=3)if(o[u]=-o[u],c&&o[u+2]>Vp){let p=o[u]-h/d,g=o[u+1]-f/d,S=Math.min(1,.02/Math.hypot(p,g));o[u+2]=Vp,o[u]=h/d+p*S,o[u+1]=f/d+g*S}return o},a=o=>{o=s(o);let c=Tt.ring*3;return o.copyWithin(o.length-c,o.length-2*c,o.length-c),o};wa=[s(n.fist,!0),s(e.fist),a(n.fist)],qp=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(wa[0]),t.attributes.normal.array.set(wa[1]),$v=In({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Zu=In({vcol:!0,live:1}),Ku(Zu),ei=Bp(new it(t,Zu)),ei.visible=!1,ht.add(ei);for(let o=0;o<2;o++){let c=Bp(Ju());Bp(c.head),c.visible=!1,ht.add(c),Yl.push(c)}for(let o=0;o<2;o++){let c=Ju();c.visible=!1,c.frustumCulled=!1,ht.add(c),Zl.push(c)}}var Yv=-1,zp=[.4,.47,.58],Vp=.045,Zv=Ns(),Gp=Ns(),Mo=Ns(),Jv=new Ot,Sa=Ns(),$u=Ns(0,1,0),XM=[[.04,-.026,-.047],[.04,-.012,-.05]],YM=[.018,-.033,-.062];function jv(n){ei.visible=Xe.on||Xe.k>.02,Xe.k+=((Xe.on?1:0)-Xe.k)*(1-qM(-n*5));for(let e of Yl)e.visible=!1;if(ei.visible){ei.material=Pe.bare.value?Zu:$v;for(let e of Yl)e.material=e.head.material=ei.material;if(Xe.hold?.(),Xe.open+(Xe.bare?2:0)!==Yv){Yv=Xe.open+(Xe.bare?2:0);let e=Xe.bare?2:0,t=ei.geometry.attributes.position,i=ei.geometry.attributes.normal,r=Xe.open*Xe.open*(3-2*Xe.open);for(let s=0;s<t.array.length;s++)t.array[s]=wa[e][s]+(qp[e][s]-wa[e][s])*r,i.array[s]=wa[1][s]+(qp[1][s]-wa[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Mo.copy(Xe.arm).normalize(),Gp.copy(Xe.up).addScaledVector(Mo,-Xe.up.dot(Mo)).normalize(),Zv.crossVectors(Gp,Mo),Jv.makeBasis(Zv,Gp,Mo),ei.quaternion.setFromRotationMatrix(Jv),ei.position.copy(Xe.at).addScaledVector(Mo,Xe.hold?0:(1-Xe.k)*.3),ei.updateMatrixWorld(),Yl.forEach((e,t)=>{if(!Xe.show[t])return;if(e.visible=!0,Xe.open>.5){e.position.copy(Sa.set(...YM)).applyMatrix4(ei.matrixWorld),e.quaternion.setFromUnitVectors($u,Sa.set(-.9,0,-.42).normalize().transformDirection(ei.matrixWorld));return}let i=Sa.set(1,.1*(t?1:-1),-.12).normalize().transformDirection(ei.matrixWorld).clone();e.quaternion.setFromUnitVectors($u,i),e.position.copy(Sa.set(...XM[t])).applyMatrix4(ei.matrixWorld).addScaledVector(i,-.03+.016+.034*Xe.pull[t])})}}var ju=n=>Yl[n].head.localToWorld(Sa.set(0,.042,0)).clone(),To=[1.585,.7735,.545],Qv=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors($u,Sa.set(Wp(r),0,Hp(r)))};function Dr(n){for(let e of Zl)e.visible=!1;n==="desk"&&Qv(Zl[0],...To,2.2)}function ex(n,e){let t=Zl[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors($u,Sa.copy(e).normalize())}function Us(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Zl[s];a.visible=s<n,s<n&&Qv(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Vt,min:Aa,max:Ea,exp:Eo,hypot:Co,PI:rf,floor:OC}=Math,Te={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){}},Le=n=>{try{navigator.vibrate?.(n)}catch{}},Jp=ue(0,1,0),$p={sx:.2,sy:-.42,sz:-.3},ci=0;function Pn(n,e,t,i=.55,r=Jp){pn(()=>({at:n,up:r}),e,t),ci=ne.now+i}var _i=(n=.12)=>{ci=ne.now+n};async function ti(n){let e=at[w.at].out,t=at[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(w.at)&&!await ti("d44")||n!=="open"&&!await ti("open"))||t&&!e&&!["door","open"].includes(w.at)&&!await ti("open"))return!1;_.held&&!["desk","dial"].includes(n)&&Fn(),l.lifted&&Ra(),w.at!==n&&((at[n].stand||at[w.at].stand)&&N("cloth",{g:.25}),di(),Te.look(n));let i=await ut(n);return i&&e&&n==="open"&&w.at==="open"&&l.phase==="night"&&Te.returned(),i&&n==="book"&&w.at==="book"&&l.phase==="night"&&Te.page(Ge.top),i}var ZM=n=>!n.at||n.at.includes(w.at)&&w.t>.8;function Ma(){_.held||(_.held=!0,_.ring=0,N("pick",{at:[1.72,.9,.25],g:.8}),Le(12),pn(()=>({at:ue(.012,.012,.022).applyQuaternion(se.receiver.quaternion).add(se.receiver.position),up:ue(1,.3,.55).transformDirection(me.matrixWorld)}),"grip","m"),ci=1/0,Te.lift())}function Fn(){_.held&&(_.held=!1,Ht(null),N("clack",{at:[1.72,.85,.25],g:.7}),_i(.4),Te.hang())}var Ur=null,jl=n=>Rs(n)+.24;function JM(n,e){return Ur={i:n,turn:0,full:!1,back:!1,last:0},ci=1/0,pn(()=>({at:Ap(n,_.dial),up:ue(0,1,.3),...$p}),"point","i"),{move(t,i){let{a:r,r:s}=Ol(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));rx(xt(Ur.turn+a,0,jl(n)))}e=r},up(t){if(t.cancelled)Ur.full=!1;else if(!t.moved){Ur.auto=!0;return}Ur.back=!0,_i(.2)}}}function rx(n){let e=Ur;e.turn=n,_.dial=n,Vt(n-e.last)>.13&&(e.last=n,N("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>jl(e.i)-.07&&(e.full=!0,N("tap",{at:[1.71,.85,.33],g:.9}),Le(10))}function $M(n){let e=Ur;if(e&&(e.auto&&(rx(Aa(jl(e.i),e.turn+n*7)),e.full&&e.turn>=jl(e.i)-.001&&(e.auto=!1,e.back=!0,_i(.1))),e.back&&(e.turn=Ea(0,e.turn-n*5.6),_.dial=e.turn,Vt(e.turn-e.last)>.24&&(e.last=e.turn,N("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Ur=null,e.full&&Te.digit(t)}}var sf=yp[0],Ro=yp[1],ur=n=>({x:650,y:Qr(n)-12}),Ta=n=>{let e=da(n,1,Ge.y+.015);return e&&{u:(e.x-Ge.x)/Ge.w+.5,v:(e.z-Ge.z)/Ge.h+.5,p:e}},Ln={base:null,page:null,ticks:[],smudge:0,seven:0},KM=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Io(n,e=!1){let t=Ln;return t.base=fv([],e),t.total=n.every(i=>i),t.page=KM(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,Yi(),t.page}function Yi(n=-1,e=1){let t=Ln,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),l.deciding&&(i.save(),i.fillStyle="rgba(172,65,20,.15)",i.fillRect(102,599,400,56),i.strokeStyle="#872f1b",i.lineWidth=4,i.strokeRect(617,600,66,55),i.restore()),l.phase==="roll"&&l.verdict==="missing"&&Qe(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=ur(a);Rl(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=ur(5);Rl(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Rl(i,s.x,s.y)}t.total&&(Qe(i,"8",440,904,54,"lee","#1b2450"),t.seven||Qe(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&Iu(i,432,886,44,"#3a3836",5),Qe(i,"7",486,904,54,"lee","#3a3836"),Qe(i,"1",658,904,50,"lee","#3a3836"));let r=Ge.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var tf=ue(.8,.46,.6).normalize();function sx(n,e,t=.002,i=!1){let r=ns(n,e,t);return i?fa(r.clone().addScaledVector(tf,.1695),tf.clone().negate()):fa(r,tf),r}var Ue={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Fs(n=!0){Ue.on=n,n?(Ue.lay=!1,pn(()=>({at:Ue.p.clone().addScaledVector(tf,Ue.rub?.07:.06),up:ue(-.45,1,.25),...$p}),"pinch","i"),ci=1/0):_i(0)}function yi(){Ue.on=!1,Ue.lay=!0,_i(0)}var Kl=null;function jM(){let n=l.phase==="night"&&!l.busy&&!l.corrected&&w.at==="book"&&w.t>=1&&Ge.top===1&&Ge.sheets[1]?.f<.05&&(l.reveal||l.read.has("faizal"))&&!xi?.h&&!Yn;if(n&&!Ue.on){let e=ur(5);Ue.offer=Ue.rub=!0,Ue.tu=e.x/sf+.02,Ue.tv=e.y/Ro+.03,Ue.tup=.012,Fs()}else!n&&Ue.offer&&(Ue.offer=!1,xi?.h?l.rubbing||(Ue.on=Ue.rub=!1,Ue.lay=!0):(Ue.rub=!1,yi()))}function Po(n){Kl={i:n,k:0},N("tick",{at:[1.46,.78,.45],g:.8})}function QM(n){Yn?.alone&&(w.at==="book"&&Ge.top===1?ox(n):af()),jM();let e=1-Eo(-n*13);if(Ue.u+=(Ue.tu-Ue.u)*e,Ue.v+=(Ue.tv-Ue.v)*e,Ue.up+=(Ue.tup-Ue.up)*e,Kl){let t=Kl;t.k=Aa(1,t.k+n*2.6);let i=ur(t.i),r=Aa(1,t.k*2.6),s=Ea(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Ue.u=Ue.tu=a/sf,Ue.v=Ue.tv=o/Ro,Ue.up=6e-4,Ue.tup=6e-4,Yi(t.i,t.k),t.k===1&&(Ln.ticks[t.i]=1,Yi(),Kl=null,Ue.tup=.018)}if(Ue.on)Ue.p=sx(Ue.u,Ue.v,Ue.up,Ue.rub);else if(Ue.lay){let t=Ge.sheets[Ge.top];t&&t.canvas===Ln.page&&t.f<.05?fa(ns(.93,.86,.005),ue(-.04,.012,-1)):fa(ns(1.1,.86,-.012),ue(.06,.01,-1))}else fa(null,Jp,!1)}var Yn=null;function e2(n){let e=n.x0,t=n.y0,i=ne.now,r=0,s=null,a=ur(5),o={u:a.x/sf,v:a.y/Ro};return Ue.offer=!1,Yn={at:{...o},home:o,begun:!1,sound:0,alone:!1},l.rubbing=Ue.rub=!0,Fs(),Ue.tup=.001,Ue.tu=o.u,Ue.tv=o.v,{step(c){!s&&(Yn?.begun||ne.now-i>.4)&&ox(c)},move(c,h){if(s)return s.move(c,h);if(!Yn)return;let f=Ta(li(c,h)),d=Co(c-e,h-t);if(e=c,t=h,r+=d,!f)return;let u=Vt(f.u-o.u)>.15||Vt(f.v-o.v)>.075;if(u&&!Yn.begun)return Yn=null,l.rubbing=Ue.rub=!1,yi(),s=lx(n),s.move(c,h);Yn.at.u=xt(f.u,o.u-.05,o.u+.05),Yn.at.v=xt(f.v,o.v-.03,o.v+.03),!u&&(Yn.begun||r+(l.scrubs||0)>(Vt(c-n.x0)>Vt(h-n.y0)?12:42))&&ax(Aa(d,40)/700)},up(c){if(s)return s.up(c);Yn&&(Yn.begun||(l.scrubs=(l.scrubs||0)+r,N("tap",{at:[1.46,.78,.47],g:.3}),Te.dab()),l.rub>.5&&!l.corrected&&!c?.cancelled?Yn.alone=!0:af())}}}function af(){Yn=null,l.rubbing=Ue.rub=!1,l.corrected||yi()}function ax(n){if(l.corrected||l.busy||l.phase!=="night")return;let e=Yn;e.begun||(e.begun=!0,Te.pull("rub")),l.rub=Aa(l.rubMax??1,l.rub+n),Ln.ticks[5]=0,Ln.smudge=Ea(.1,l.rub),Yi(),ne.now>e.sound&&(e.sound=ne.now+.17,N("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),l.rub>=1&&(l.corrected=!0,af(),Te.rubbed())}function ox(n){let e=Yn;if(!e)return;if(l.busy||l.phase!=="night"){af();return}let t=ne.now*15;Ue.tu=e.at.u+.03*Math.sin(t),Ue.tv=e.at.v+.012*Math.sin(t+.5),ax(n*(e.alone?.36:.27))}function lx(n){let e=Ge,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Vt(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,N("page",{at:[1.4,.78,.45],g:.55,rate:.95}),pn(()=>({at:ns(.8,xt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(rf*xt(r.f))),up:ue(-.2,1,.2),...$p}),"pinch","i"),ci=1/0}r&&(r.to=i>0?xt(o):xt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(is(i),Te.page(e.top)):r.to=i>0?0:1,_i(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Ta(li(s.x,s.y));a&&a.v>.55&&e.top<t?(is(1),N("page",{at:[1.4,.78,.45],g:.55}),Te.page(e.top)):a&&a.v<.2&&e.top>1&&(is(-1),N("page",{at:[1.4,.78,.45],g:.55}),Te.page(e.top))}}}}var ot=null,Yp=new V,tx=new jt;function $l(n){let e=ln[n];if(ot)return;ot={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},ht.attach(e),ot.p1=e.position.clone(),ot.q1=e.quaternion.clone(),l.lifted=n,N("page",{g:.35,rate:1.25});let t=Kr[n].w,i=Kr[n].h,r=Math.tan(me.fov*rf/360);ot.d=Ea(t/(2*r*me.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),pn(()=>({at:ue(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:ue(.5,.45,.7).transformDirection(me.matrixWorld)}),"pinch","t"),ci=1/0,Te.find(n)}function Ra(){!ot||!ot.to||(ot.to=0,_i(.05),N("page",{g:.25,rate:1.1}))}function t2(n){if(!ot)return;ot.k+=(ot.to-ot.k)*(1-Eo(-n*8));let e=pt(ot.k),t=ot.m;Yp.set(0,.012+.002*Math.sin(ne.now*1.3),-ot.d).applyMatrix4(me.matrixWorld),tx.copy(me.quaternion),ot.to||(ot.parent.updateWorldMatrix(!0,!1),ot.p1.copy(ot.p0).applyMatrix4(ot.parent.matrixWorld),ot.parent.getWorldQuaternion(ot.q1),ot.q1.multiply(ot.q0)),t.position.lerpVectors(ot.p1,Yp,e),t.quaternion.slerpQuaternions(ot.q1,tx,e),!ot.to&&ot.k<.02&&(ot.parent.add(t),t.position.copy(ot.p0),t.quaternion.copy(ot.q0),t.material.uniforms.probe.value.copy(ot.pr),ot=null,l.lifted=null)}var n2=(n,e)=>{let t=da(li(n,e),2,.006);return t?ue(xt(t.x,-.4,.42),xt(t.y,.5,1.95),.004):ue(0,1.3,.004)};function i2(n){let e=n2(n.x0,n.y0),t=ne.now,i=!1,r=!1;return pn(()=>({at:e,up:Jp,sx:.22,sy:-.34}),"fist","k"),ci=1/0,{step(){if(!i&&!r&&ne.now-t>.34){i=!0,l.pressing=!0,at.press.p[0]=xt(e.x+.14,-.26,.3),at.press.at[0]=xt(e.x-.12,-.45,.3);let s=ue(xt(e.x,-.36,.3),xt(e.y,1.12,1.42),.004);pn(()=>({at:s,up:ue(0,.25,1),arm:ue(.42,-.75,.55)}),"palm","p"),N("cloth",{g:.3}),ut("press",.7),Te.press(!0)}},move(s,a,o,c){if(i)vp(o*.5,c*.5);else if(Co(s-n.x0,a-n.y0)>22&&ne.now-t<.3)return r=!0,di(),"look"},up(s){r=!0,i?(l.pressing=!1,Te.press(!1),_i(.05),w.at==="press"&&ut("door",.6)):w.at==="door"&&!s.cancelled&&(Tt.tap=1,N("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=Ea(_.rattle,.12),Le(14),_i(.5),Te.knock(ne.now))}}}var r2=()=>ue(-.385+_.bolt*.083,1.15,.058),Ao={at:[-.38,1.15,.05]};function s2(n){let e=da(li(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=ne.now;l.bolting=!0,pn(()=>({at:r2(),up:ue(.1,1,.25)}),"pinch","i"),ci=1/0,N("bolt_move",{...Ao,g:.35,rate:1.2});let c=f=>{let d=_.bolt;_.bolt=f,Vt(f-r)>.16&&(r=f,N("bolt_move",{...Ao,g:.7,rate:.92+Math.random()*.16}),Le(8)),(f===0&&d>0||f===1&&d<1)&&(N("bolt_clack",{...Ao,g:1}),Le(22))},h=!1;return{step(f){if(h||!l.siege||!_.bolt||i>.97||ne.now-o<.15)return;let d=Ea(0,_.bolt-.42*f);t-=_.bolt-d,c(d),a=d},move(f){Vt(f-n.x0)>6&&(h=!0);let d=da(li(f,n.y0),2,.05);if(!d||!h)return;let u=t+(d.x-e)/.083*.82;!l.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=xt(u,0,l.allowBolt?1:Ea(.46,i)),s*(u-a)>0?a=u:Vt(u-a)>.07&&(s=Math.sign(u-a),a=u),c(u)},up(f){if(l.bolting=!1,_i(.15),!h&&!f?.cancelled&&l.checkDoor&&!l.doorKnows&&!l.reveal&&ne.now-o<.34){N("knock_me",{...Ao,g:1}),Le(14),_.rattle=.12,Te.knock(ne.now);return}!l.allowBolt&&h&&_.bolt>i&&!f?.cancelled&&(N("rattle",{...Ao,g:.6}),Te.locked("bolt"));let d=_.bolt,u=!l.allowBolt||f?.cancelled?d>.95&&l.allowBolt?1:0:d>.97?1:d<.1||s<=0?0:d>.4?1:0;u!==d&&(N("bolt_clack",{...Ao,g:.9}),Le(18)),_.bolt=u,u||(_.creep=0),u===1&&i<.97&&Te.unbolt()}}}function a2(n){let e=0,t=!1,i=()=>{t||(t=!0,_i(.25),Le(10),Te.push())},r=()=>{Us(1,.3,.16,e)};return r(),pn(()=>({at:ue(-.022,.012,.335-.14*e),up:ue(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),ci=1/0,N("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=xt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function o2(){let n=ne.now,e=_.bolt>.9&&l.allowBolt,t=!1,i=0;pn(()=>({at:ue(-.33,.995-.03*_.handle,.05),up:ue(0,.5,1)}),"grip","m"),ci=1/0;let r=()=>{t||(t=!0,Te.open())};return{step(){t||(_.handle=Aa(1,_.handle+.2),e?ne.now-n>.3&&r():ne.now>i&&(i=ne.now+1.1,_.rattle=.7,N("rattle",{at:[-.35,1,.04],g:.7}),Le([10,40,10]),Te.locked()))},move(){},up(s){_i(.3),e&&!s.cancelled&&r()}}}var Nr=null,Zp=.98;function ss(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Zp+(t-Zp)*n.scale.x,n.scale.y=1+.1*Math.sin(e*rf),n===se.ravicover&&l2(n.visible,e)}function l2(n,e){let t=se.kitbag;t.position.y=_.bagY-(n?.1*(1-pt(xt(e*1.3))):0),n&&(t.visible=e>.08)}function c2(n){Nr=null;let e=se.ravishape.visible?se.ravishape:se.ravicover,t=0,i=!1;pn(()=>({at:ue(2.38-1.2*t,.9-.12*t,2.42),up:ue(0,1,0)}),"grip","m"),ci=1/0;let r=0;return{move(s,a){i||(t=xt(Co(s-n.x0,a-n.y0)/(innerHeight*.24)),Vt(t-r)>.3&&(r=t,N("blanket",{at:[1.7,.8,2.5],g:.6})),ss(e,pt(t)*.9),t>=1&&(i=!0,_i(.1),ss(e,0),Te.pull(e===se.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.45,Te.tug?.(),N("blanket",{at:[1.7,.8,2.5],g:.55}),ss(e,pt(t)*.9),Le(9)),_i(.1),Nr={o:e,k:pt(t)*.9})}}}var cn=(...n)=>e=>Lr(e,n),Xp=new jt,Qu=new V,ef=new V,Jl=(n,e=.012)=>t=>{let i=ln[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Xp).invert(),Qu.copy(t.origin).sub(Yp.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Xp),ef.copy(t.direction).applyQuaternion(Xp);let r=-Qu.z/ef.z;if(!(r>0))return null;let s=Qu.x+ef.x*r,a=Qu.y+ef.y*r;return Vt(s)>=Kr[n].w/2+e||Vt(a)>=Kr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},ks=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),h2=()=>l.phase!=="hut"&&l.phase!=="title"&&l.phase!=="roll"&&l.phase!=="last"&&l.phase!=="end",St=()=>h2()&&!l.busy,cx=()=>St()&&_.door<.15,nx=()=>cx()||l.morning===1&&_.door<.15,hx=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function u2(n,e,t){let i=n>=4,r="padlock"+n;if(at[r]||(at[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await ti(r)||!St())return;Pn(ue(e,.99,t),"pinch","i",.54),N("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Le(14),Te.find("padlock"+n);let s=l.triedLocks||=new Set;if(s.add(n),s.size!==2||l.lockEcho||(l.lockEcho=!0,await E(1.3),!St()||w.at!==r||l.ringing||l.siege))return;let[a,o]=hx[[...s][0]];N("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),fe("(The first padlock rattles again.)","",2.5,2)}async function f2(){if(!(!await ti("drawer")||!St())&&(Pn(ue(1.72,.655,.69),"grip","m",.6),N("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Le([15,65,18]),Te.find("drawer"),w.shake=.12,fe("(The drawer sticks.)","",1.6,2),await E(.82),!(!St()||w.at!=="drawer"||l.ringing||l.siege)&&!l.drawerEcho)){l.drawerEcho=!0;for(let n=0;n<2;n++)N("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await E(.4);fe("(Two knocks from inside the drawer.)","",2.8,2)}}var nf=[{id:"drawer",when:St,hit:cn(1.72,.65,.675,.43,.13,.055),tap:f2},...hx.map(([n,e],t)=>({id:"padlock"+t,when:St,hit:cn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>u2(t,n,e)})),{id:"checkHand",when:()=>l.checkHand,hit:()=>.001,grab:()=>(l.openingHand=!0,{move(){},up(){l.openingHand=!1}})},{id:"answerLee",when:()=>l.answerNow,hit:()=>0,tap:()=>{l.triedAnswer=!0,l.answerNow=!1,Le(12)}},{id:"watchPhone",when:()=>l.watch==="lift"||l.watch==="drop",hit:cn(1.72,.87,.26,.36,.28,.34),tap:()=>{l.watch==="lift"?Ma():Fn()}},{id:"tapping",when:()=>l.tapping&&_.held,hit:()=>.001,tap:()=>{Tt.tap=.8,N("tap",{via:"phone",g:1.6,rate:.8}),Le(12),Te.tapped(ne.now)}},{id:"match",when:()=>St()&&l.phase==="night"&&l.match==="desk"&&(l.tested||["desk","book","dial"].includes(w.at)),hit:n=>Lr(n,[To[0],To[1],To[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(w.at)&&!await ti("desk")||l.opened||l.reveal||l.match!=="desk"||(Pn(ue(...To),"pinch","i",.5,ue(.3,1,.2)),Te.take())}},{id:"push",when:()=>St()&&l.match==="pocket",at:["gap"],hit:()=>.001,grab:a2},{id:"title",when:()=>l.phase==="title",hit:()=>0,tap:()=>Te.title()},{id:"putback",when:()=>ot&&ot.to,hit:()=>0,tap:Ra},{id:"decision",when:()=>l.deciding&&!l.verdict,at:["book"],hit:n=>{let e=Ta(n);return e&&Math.abs(e.v*Ro-628)<49&&e.u>0&&e.u<=1?.001:null},tap:n=>{let e=Ta(li(n.x0,n.y0));e&&(l.verdict=e.u<.68?"missing":"present",Le(18))}},{id:"tick",when:()=>l.phase==="roll"||l.phase==="last"&&w.at==="book",at:["book"],hit:n=>{let e=Ta(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Ro+12-Qr(0))/62);return t<0||t>7||e.v<.26?null:(nf.row=t,.01)},tap:()=>Te.tick(nf.row)},{id:"rub",when:()=>l.phase==="night"&&St()&&!l.corrected&&Ge.sheets[Ge.top]?.canvas===Ln.page&&Ge.sheets[Ge.top].f<.05,at:["book"],hit:n=>{let e=Ta(n),t=ur(5);return e&&Vt(e.u-t.x/sf)<.12&&Vt(e.v-t.y/Ro)<.052?.01:null},grab:e2},{id:"page",when:()=>St()&&l.phase!=="last",at:["book"],hit:cn(1.4,.78,.475,.26,.04,.36),grab:lx},{id:"book",when:()=>St()&&w.at!=="book",hit:cn(1.4,.78,.475,.26,.05,.36),go:"book"},{id:"dial",when:()=>(St()||l.watch==="dial")&&!Ur&&!(l.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=Ol(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Ol(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Vt(e.a-Rs(r));s=Aa(s,Vt(s-2*rf)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||Ma(),JM(t,e.a))}},{id:"phone",when:St,hit:cn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){Fn();return}if(w.at==="dial"||l.ringing&&w.at==="desk")Ma();else{let n=l.ringing;await ti(n?"desk":"dial")&&(n||l.ringing)&&Ma()}}},{id:"torch",when:()=>St()&&!_.torch,hit:cn(1.94,.77,.48,.17,.12,.22),tap:async()=>{w.at!=="desk"&&w.at!=="dial"&&!await ti("desk")||(_.torch=!0,_.torchOn=!0,N("torch",{g:.7}),N("cloth",{g:.3}),Le(12),Te.find("torch"))}},{id:"leaf",when:()=>St()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:cn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Pn(ue(.4,1,.8),"palm","p",.5),Te.shut()}},{id:"out",when:()=>St()&&_.door>.7,at:["open","door"],hit:cn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>St()&&_.door>.7&&at[w.at].out,hit:cn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:St,at:["d"+n],hit:Jl("p_str"+n,.02),tap:()=>{let e=ln["p_str"+n].position;Pn(ue(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),N("tap",{at:[e.x,e.y,e.z],g:.4}),Te.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>St()&&at[w.at].out,hit:cn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(w.at!=="d"+n){ti("d"+n);return}let e=at[w.at].at[0]+.5;Pn(ue(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)N("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Te.other(n)}})),{id:"bolt",when:nx,at:["door"],hit:n=>{let e=Lr(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:s2},{id:"handle",when:nx,at:["door"],hit:n=>{let e=Lr(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:o2},{id:"switch",when:St,at:["door","lockRavi","orders"],hit:cn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Pn(ue(-.65,1.32,.035),"point","i",.5),N("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Te.switch()}},{id:"gap",when:cx,at:["door"],hit:cn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:St,at:["door"],hit:n=>_.door<.1?Lr(n,[0,1.15,0,.92,1.8,.03]):null,grab:i2},{id:"knockout",when:()=>l.shutOut,hit:n=>Lr(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=ue(xt(li(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Pn(e,"fist","k",.5),N("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,Le(14),Te.knock(ne.now)}},{id:"door",when:()=>St()&&w.at!=="door"&&!at[w.at].out&&_.door<.7,hit:cn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>St()&&!["door","open"].includes(w.at)&&!at[w.at].out&&_.door>.7,hit:cn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>St()&&!_.held,at:["desk","dial"],hit:Jl("p_card",.012),tap:()=>$l("p_card")},{id:"lever",when:St,at:["desk","dial"],hit:cn(1.575,1.66,.02,.12,.26,.08),tap:()=>{N("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Le(8),Te.lever()}},{id:"orders",when:St,hit:cn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>St()&&Vt(_.lockRavi)>1,at:["lockRavi"],hit:Jl(n,.026),tap:()=>$l(n)})),{id:"p_birthday",when:()=>St()&&Vt(_.lockRavi)>1,at:["lockRavi"],hit:Jl("p_birthday",.03),tap:()=>$l("p_birthday")},{id:"p_cig",when:()=>St()&&Vt(_.lockLee)>1,at:["lockLee"],hit:Jl("p_cig",.03),tap:()=>$l("p_cig")},{id:"boots",when:()=>St()&&Vt(_.lockLee)>1,at:["lockLee","low"],hit:cn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{w.at!=="low"&&!await ti("low")||(Pn(ue(-1.52,.2,.46),"point","i",.9),N("drip",{at:[-1.5,.2,.4],g:.8}),Te.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:St,hit:cn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(w.at!==n){let t=!["lockRavi","lockLee","low"].includes(w.at);if(!await ti(n))return;if(Vt(_[n+"To"])>1||t&&l.found.size<1){n==="lockRavi"&&Vt(_.lockRaviTo)>1&&Ct(-.76,1.27,.5,.9);return}}Vt(_[n+"To"])<1?d2(n,e):n==="lockRavi"&&(N("page",{g:.25}),Ct(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>St()&&!l.bare,at:["bed"],hit:cn(1.95,.68,2.55,1.95,.6,1),grab:c2},{id:"bedRavi",when:St,hit:cn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...ks.map(n=>({id:"sleep",when:St,hit:cn(...n.box),tap:async()=>{Co(me.position.x-n.at[0],me.position.z-n.at[2])>2.9?await ti(n.at[2]>4?"aisle":"bed")&&Ct(...n.at):Te.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:St,hit:cn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Kp=n=>nf.unshift(...n);function d2(n,e){let t=Vt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,Pn(ue(e+.22,1.15,.56),"pinch","i",.5),N(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Le(12),t&&(Te.find(n),n==="lockRavi"&&Ct(-.76,1.27,.5,.9))}var p2=["door","lockRavi","lockLee","bed","aisle","window","desk"];function m2(n,e){let t=da(li(n,e),1,0);if(t&&at[w.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Vt(t.x)>2.9)return null;let i=null,r=9;for(let s of p2){let a=Co(at[s].p[0]-t.x,at[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var g2=new Set(["in","count42","count43","count44","d42","d43","knockout","putback"]);function ux(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=li(n+r,e+s);for(let c of nf){if(l.phase==="night"&&at[w.at].out&&!g2.has(c.id)||c.when&&!c.when()||c.at&&!ZM(c))continue;let h=c.hit(o);h==null||h!==h||h+a<i&&(i=h+a,t=c)}if(t&&!r&&!s)break}return t}function ix(n){_.held&&Fn(),ti(n)}var xi=null;function jp(n,e,t,i){if(Te.any(),xi){if(!i)return;of(xi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:ne.now,moved:!1,h:null,target:null};if(xi=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(w.at)){r.target={tap(){_.torchOn=!_.torchOn,N("torch",{g:.6,rate:_.torchOn?1:.92}),Le(8)}};return}r.target=ux(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function Qp(n,e,t){let i=xi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Co(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&l.phase!=="title"&&(w.grab=!0,vp(r,s))}function em(n){let e=xi;if(!e||e.id!==n)return;if(xi=null,w.grab=!1,e.h){e.h.up(e);return}if(e.moved){let i=at[w.at].up;i&&w.t>=1&&St()&&Vt(e.x-e.x0)>innerWidth*.3&&Vt(e.x-e.x0)>Vt(e.y-e.y0)*1.3&&ix(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==w.at&&ti(t.go);else if(St()){let i=m2(e.x,e.y),r=at[w.at].up;r?ix(r):_.held?Fn():i&&i!==w.at&&ti(i)}}}var of=n=>{if(xi&&(n==null||n===xi.id)){let e=xi;xi=null,w.grab=!1,e.cancelled=!0,e.h?.up(e)}};function tm(n){xi?.h?.step?.(n),$M(n),QM(n),t2(n),_.handle>.01&&(_.handle*=Eo(-n*5)),Nr&&(Nr.k*=Eo(-n*7),ss(Nr.o,Nr.k),Nr.k<.01&&(ss(Nr.o,0),Nr=null)),_.boltTurn=(_.boltTurn||0)+((l.bolting?.5:0)-(_.boltTurn||0))*(1-Eo(-n*12)),Un.muffle+=((l.pressing?1:w.at==="gap"?.7:w.at==="door"?.25:0)-Un.muffle)*(1-Eo(-n*6)),Un.inside=pt(Vt(_.door)/1.2),ne.now>ci&&(di(),ci=1/0)}function nm(){xi=null,Ur=null,Kl=null,Nr=null,ci=0,Dr(""),Ue.on=Ue.lay=Ue.rub=Ue.offer=!1,Yn=null,_.dial=0,ot&&(ot.m.material.uniforms.probe.value.copy(ot.pr),ot.parent.add(ot.m),ot.m.position.copy(ot.p0),ot.m.quaternion.copy(ot.q0),ot=null),l.lifted=null,di(),_.held=!1}var{abs:Ca,sign:fx,max:v2,min:x2,exp:dx,random:_2,sin:y2}=Math,de={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},Lo=()=>de.kind==="ravi",px={it:.7,ravi:.46};function Ql(n,e){Object.assign(de,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),de.speed=n==="it"?1.12:.52}var Fr=()=>{de.on=!1,Nt.it.on=Nt.ravi.on=!1,Pe.sil.value.y=0,Pe.feet.value.z=0},rm=async(n,e)=>{de.tx=n,e&&(de.speed=e),await De(()=>Ca(de.x-de.tx)<.02)};function b2(){let n=[de.x,.1,-1],e=de.quiet?.35:.9;Lo()?de.foot++%2?N("drag",{at:n,via:"out",g:e*.8,rate:.95+_2()*.1}):N("boot"+de.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):N("boot"+de.foot++%3,{at:n,via:"out",g:e,rate:1})}function mx(n){let e=de,t=Pe.sil.value,i=Pe.feet.value;if(e.on){let r=e.tx-e.x;if(Ca(r)>.02){let d=x2(Ca(r),e.speed*n);e.x+=fx(r)*d,e.stride+=d,e.stride>px[e.kind]&&(e.stride=0,b2())}else e.x=e.tx;let s=Ca(r)>.02,a=Lo()?y2(e.stride/px.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*pt((9-Ca(e.x))/4),.16);let o=s?.06:0,c=e.down?.26:.11;i.set(e.x-c+o,e.x+c-o,Ca(e.x)<1.3?1:0);let h=Nt[e.kind],f=Nt[e.kind==="it"?"ravi":"it"];if(f.on=!1,h.lit=e.kind==="it"&&at[w.at].out?.4:void 0,h.on=Ca(e.x)<(at[w.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&w.at!=="gap"),at[w.at].out&&!Lo()&&s){let d=Math.floor(e.x/.8)*.8;d!==e.q&&(e.q=d,_.dip=.13)}else e.q=e.x;h.x=e.q+.02,h.z=e.z??(at[w.at].out?-1.15:-.78)-(e.back||0)-(Lo()&&w.at==="gap"?.16:0),h.yaw=s?fx(r)*1.57:e.face??(e.away?3.14:0),h.y=Lo()?-.03:0,h.rz=Lo()?w.at==="gap"?.28:.12:0}else t.y*=dx(-n*6),i.z*=dx(-n*8)}async function Os(n=[.55,.55],e={}){let t=n.length+1;e.silent||fe(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)N(e.sound||"knock"+i%3,{at:[de.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=v2(_.rattle,.22*(e.g??1)),Le(w.at==="press"||w.at==="door"?18:0),i<t-1&&await E(n[i])}function lf(n=1){N("thump",{at:[de.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,w.shake=w.at==="press"?.8*n:w.at==="door"?.4*n:.12,Le([30,30,40])}var mn=(...n)=>new V(...n),cf={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},hf={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function om([n,e,t,i]){let r=mn(...t).normalize(),s=mn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:mn(...n),pivot:mn(...e),axes:new nt().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var hi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function w2(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=c=>{for(;i[c]!==c;)c=i[c]=i[i[c]];return c};for(let c=0;c<e.count;c++){let h=Math.round(e.getX(c)*1e4)+","+Math.round(e.getY(c)*1e4)+","+Math.round(e.getZ(c)*1e4);r.has(h)||r.set(h,c),i[c]=r.get(h)}for(let c=0;c<t.length;c+=3){let h=s(t[c]);i[s(t[c+1])]=h,i[s(t[c+2])]=h}let a=new Map;for(let c=0;c<e.count;c++){let h=s(c);a.has(h)||a.set(h,{count:0,at:mn()});let f=a.get(h);f.count++,f.at.add(mn().fromBufferAttribute(e,c))}for(let c of a.values())c.at.divideScalar(c.count);let o=[...a.values()].sort((c,h)=>h.count-c.count);return{at:c=>a.get(s(c)),cloth:o[0],head:o[1]}}var gx={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},sm=mn(0,1,0);function S2(n,e){let[t,i,r]=gx[e],s=mn(...t),a=i*Math.PI/180,o=g=>g.clone().sub(s).applyAxisAngle(sm,-a);if(e==="slump")return o;let c=[],h=[],f=[],d=[];for(let g of[-1,1]){let S=c.length/3;for(let v=0;v<=6;v++)for(let m=0;m<=6;m++){let M=v/6,I=m/6,R=g*(.01+.049*M+I*(.052-.018*M)),P=.032*M-.062*I*(1-M)-.018*I*M,T=r-.076*M*M+.011*Math.sin(I*Math.PI)-.014*I*M+.002,x=mn(R,P,T).applyAxisAngle(sm,a).add(s);if(c.push(...x.toArray()),h.push(I,M),d.push(R,P,T,4),v&&m){let A=S+v*7+m;f.push(A-8,A-7,A,A-8,A,A-1)}}}let u=new fi;u.setAttribute("position",new Zt(new Float32Array(c),3)),u.setAttribute("uv",new Zt(new Float32Array(h),2)),u.setAttribute("prop",new Zt(new Float32Array(c.length/3*4),4)),u.setAttribute("anatomy",new Zt(new Float32Array(d),4)),u.setIndex(f),u.computeVertexNormals();let p=new it(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var M2=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:mn(...n),x:mn(...e),y:mn(...t),z:mn(...e).cross(mn(...t)).normalize()}));function T2(n,e,t){let{c:i,x:r,y:s,z:a}=M2[e],o=n.clone().sub(i),c=o.dot(s),h=hi(-.006,.075,o.dot(r)),f=t*h*(e?1:.16+.84*hi(.012,.043,c));n.addScaledVector(a,-.034*f).addScaledVector(r,-.021*f).addScaledVector(s,-.26*c*h);let d=(1-hi(-.061,-.034,c))*(1-hi(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*d*t).addScaledVector(r,.012*d*t)}var am=new WeakMap;function lm(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(am.has(r))throw Error("Use makeRecruit for a second character");am.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:c}=om(hf[e]),h=c.clone().transpose(),f=S2(n,e),d=w2(r),u=new Float32Array(a.count*4),p=mn(),g=mn(),S=mn();for(let v=0;v<a.count;v++){p.fromBufferAttribute(a,v),g.copy(p).sub(o).applyMatrix3(h);let{x:m,y:M,z:I}=g,R=Math.abs(m),P=d.at(v),T=0;if(P===d.head){T=1;let x=hi(.04,.096,-M),A=hi(-.068,.008,I),B=1-hi(.009,.023,R),U=x*(1-hi(.012,.048,R)),O=(t.jaw-1)*x+(t.cheek-1)*(1-hi(.015,.062,Math.abs(M+.033)));S.set(m*O,-t.chin*U,t.chin*U+(t.nose-1)*Math.max(0,I-.018)*B*(1-hi(.03,.05,Math.abs(M+.032)))+t.brow*(1-hi(.006,.021,Math.abs(M-.02)))),p.addScaledVector(S.applyMatrix3(c),A*hi(-.142,-.112,M))}else if(P===d.cloth){T=2,g.copy(f(p));let x=(1-hi(.12,.22,Math.abs(g.y+.09)))*(1-hi(.16,.25,Math.abs(g.x)))*(1-hi(.13,.21,g.z)),A=.0028*Math.sin(162*g.y+19*g.x+1.5*Math.sin(44*g.x));S.set(g.x*(t.build-1),0,A),p.addScaledVector(S.applyAxisAngle(sm,gx[e][1]*Math.PI/180),x)}else e==="sit"&&P.count>550&&P.at.z>.32?(T=5,T2(p,P.at.y<.3?1:0,t.fingerCurl)):P.count>500&&P.count<1300&&e!=="slump"?T=5:P.count<100&&Math.abs(M)<.042&&R<.068&&I>-.02&&(T=3);a.setXYZ(v,p.x,p.y,p.z),u.set([g.x,g.y,g.z,T],4*v)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Zt(u,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:mn(...t.eyes)},mouthMap:{value:mn(...t.mouth)},complexion:{value:mn(...t.skin)},crop:{value:mn(...t.hair)},hairline:{value:t.hairline},fabric:{value:mn(...t.shirt)}}),s.needsUpdate=!0}function vx(n,e={},t=n.material.uniforms.portrait?.value){let i=am.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let c of["gaze","gesture","focus","expression","offer"])a.uniforms[c]&&(a.uniforms[c]={value:new Float32Array(a.uniforms[c].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new it(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),lm(o,i.pose,{...cf,...e},t),o}var{sin:kn,cos:A2,exp:Ia,random:uf,max:c5,min:h5,PI:ff,abs:u5}=Math,ni=(n,e,t)=>new V(n,e,t),xx=["lean","sit","fallen","slump"],L={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ni(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ni(4.42,-1.22,-1.46),beamAim:ni(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},ec={lean:ni(),sit:ni()},gn={},pf=[];async function Sx(n,e={}){if(!hf[n])throw Error("Unknown recruit pose");if(!await Pa())throw Error("Character assets unavailable");let t=se[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Ml(e.texture,()=>{}):void 0;return vx(t,e,i)}var Pa=()=>L.ready||=Promise.all([qg(),Ml(cf.texture,()=>{}).catch(()=>null)]).then(([n,e])=>(pf=n,E2(e),L.ok=!0,!0)).catch(n=>(console.warn("hut",n),L.ready=null,!1));function as(n,e){return n.layers.set(1),n.frustumCulled=!1,ht.add(n),gn[e]=n,n}var Do=(n,e)=>Jr(n,e,{transparent:!0,depthWrite:!1,blending:ea});function E2(n){for(let o of pf)se[o].layers.set(1),se[o].visible=!0;Tt.mesh.layers.enable(1);for(let[o,c,h]of[[0,-26,0],[24,0,-ff/2],[-24,0,ff/2]]){let f=new it(yn(90,40),Sl(-1));f.position.set(o,6,c),f.rotation.y=h,as(f,"sky"+h)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,c,h]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let f=new it(yn(h,7),Do(o<-3?e.replace("i<3","i<2"):e,{dense:{value:c}}));f.position.set(0,2.6,o),as(f,"rain"+o)}let t=new it(yn(9,7),Do(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=ff/2,t.position.set(7.5,2.4,-2),as(t,"rainside");let i=Ju();Ku(i.material),Ku(i.head.material),as(i,"stick"),i.head.layers.set(1),as(new it(yn(.13,.17),Do("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),as(new it(yn(.05,.05),Do("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new it(P2(.053,.015,.036),In({tex:Ir(I2()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,as(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,c,h,f]of s){let d=new it(yn(2.6*f,2.6*f),Do("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));d.position.set(o,c,h),as(d,"camp"+o).face=!0}let a=new it(yn(.07,.07),Do("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-ff/2,as(a,"lens");for(let o of["lean","sit"]){let c=se["ravi_"+o];c.userData.q=c.quaternion.clone(),c.userData.y=c.position.y}se.extra.userData.far=se.extra.position.clone(),se.extra.material.defines.RANGE_VISITOR=1;for(let[o,c]of Object.entries(hf)){let h=se[o==="door"?"fig_ravi":"ravi_"+o];if(n&&lm(h,o,cf,n),o==="slump"||o==="door")continue;let f=h.material;f.defines.RAVI=f.defines["RAVI_"+o.toUpperCase()]=1;let{origin:d,pivot:u,axes:p}=om(c);Object.assign(f.uniforms,{eyeMid:{value:d},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}R2(se.ravi_sit.geometry,_x(se.ravi_sit.geometry,[.432,.15,.44])),_x(se.ravi_slump.geometry,[-.346,-.048,-.21]),ec.lean.set(...bx.lean),ec.sit.set(...bx.sit)}var Mx={sit:!0,lean:!0,fallen:!0};function _x(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let p=0;p<r;p++){let g=[0,1,2].map(S=>Math.round(t[p*3+S]*2e3)).join();a.has(g)||(a.set(g,o.length),o.push(o.length)),s[p]=a.get(g)}let c=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let g=c(s[i[p]]);o[c(s[i[p+1]])]=g,o[c(s[i[p+2]])]=g}let h=1,f=0;for(let p=0;p<r;p++){let g=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);g<h&&(h=g,f=c(s[p]))}let d=[],u=[];for(let p=0;p<i.length;p+=3)(c(s[i[p]])===f?u:d).push(i[p],i[p+1],i[p+2]);return i.set([...d,...u]),n.index.needsUpdate=!0,n.parts=[i.length,d.length],{p:t,n:r,id:s,par:o,rest:d}}function R2(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,c=new Float32Array(r.length).fill(9);for(let g=0;g<t;g++)a[i[g]]=ni(e[g*3],e[g*3+1],e[g*3+2]);let h=new Map;for(let g=0;g<s.length;g+=3)for(let S=0;S<3;S++){let v=i[s[g+S]],m=i[s[g+(S+1)%3]],M=Math.min(v,m)*65536+Math.max(v,m);h.set(M,(h.get(M)||0)+1),o.has(v)||o.set(v,[]),o.has(m)||o.set(m,[]),o.get(v).push(m),o.get(m).push(v)}let f=[],d=ni(.43,.24,.305);for(let[g,S]of h)if(S===1)for(let v of[g%65536,g/65536|0])a[v].distanceTo(d)<.075&&c[v]&&(c[v]=0,f.push(v));for(;f.length;){let g=f.shift();for(let S of o.get(g)){let v=c[g]+a[g].distanceTo(a[S]);v<c[S]-1e-6&&v<.34&&(c[S]=v,f.push(S))}}let u=n.attributes.prop,p=u.array;for(let g=0;g<t;g++)p[g*4+3]=255*pt((.3-c[i[g]])/.14);u.needsUpdate=!0,n.cuffs=c.filter(g=>!g).length}var C2=ni(.35,.32,.07),cm=ni(.314,-.275,.909),Tx=ni(.32,.585,.74).normalize(),df=cm.clone().cross(Tx).normalize(),yx=Math.acos(cm.clone().normalize().dot(Tx)),mf=(n,e)=>{let t=se["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function gf(n,e){let t=se.ravi_sit,i=t.material.uniforms.offer.value;i[0]=df.x,i[1]=df.y,i[2]=df.z,i[3]=yx*n,mf("sit",e);let r=cm.clone().normalize().applyAxisAngle(df,yx*n);return t.updateMatrixWorld(),{at:C2.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var bx={lean:[.31,.895,.23],sit:[.3,.99,.31]};function I2(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function P2(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([c,h,f,d,u,p,g,S,v],m)=>{let M=ni(d,u,p).cross(ni(g,S,v)).normalize(),I=m===2||m===3;for(let[R,P]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c+d*R+g*P,h+u*R+S*P,f+p*R+v*P),s.push(M.x,M.y,M.z),a.push(I?R+.5:.5+R*.02,I?P+.5:.06);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),Pi(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function La(n){L.on=n,_.hut=n?L.expo:0,me.layers.set(n?1:0),me.far=60,Pe.bare.value=n?1:0,Pe.lampAt.value.set(1.162,1.07,.292),Tt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Nt.it.on=Nt.ravi.on=!1,Pe.gap.value=0)}function fr(n){if(L.pose=n,L.voice=null,L.glance=L.nod=L.tilt=L.brow=L.smile=L.clasp=0,L.arm=-.12,L.blinkAt=an+1.35,L.shiftAt=an+.6,L.eyeX=L.eyeY=0,Mx[n]){let e=se["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&gf(0)}}function L2(n){let e=se["ravi_"+L.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=L.pose==="fallen",o=L.pose==="sit",c=an-L.blinkAt;i[0]=pt(c/.065)*(1-pt((c-.075)/.115)),c>.19&&(L.blinkAt=an+(a?1.2:2.4)+uf()*2.6),an>=L.shiftAt&&(L.shiftAt=an+.55+uf()*1.8,L.eyeX=(uf()-.5)*.003,L.eyeY=(uf()-.7)*.002);let h=1-Ia(-n*4.6),f=1-Ia(-n*21),d=L.voice?.energy?.()||0;if(i[1]+=(d-i[1])*(1-Ia(-n*(d>i[1]?32:16))),i[2]+=(L.brow+.32*d-i[2])*h,i[3]+=(L.smile-i[3])*h,s[0]+=(L.eyeX+xt(L.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(L.eyeY-.008*L.nod-s[1])*f,t[0]+=(L.glance+.02*kn(an*1.6)-t[0])*h,t[1]+=(L.nod+.017*kn(an*2.3)+.044*i[1]-t[1])*h,r[0]+=(L.arm+.035*kn(an*1.9)-r[0])*(1-Ia(-n*3.2)),r[1]+=((L.clasp?.05:.52+.27*kn(an*4.3))-r[1])*h,r[2]+=(L.tilt+(a?.013:.009)*kn(an*1.23)-r[2])*h,o){let u=A2(r[0]),p=kn(r[0]);ec.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),ec.sit.applyQuaternion(se.ravi_sit.quaternion).add(se.ravi_sit.position)}}var D2=ni(0,1,0),Ax=ni(),wx=ni(),N2=new jt,an=0,Da=(n,e,t)=>Ax.set(n,e,t).applyMatrix4(me.matrixWorld).clone();function Ex(n){if(!L.on)return;an+=n;for(let i of xx){let r=se["ravi_"+i];if(r.visible=L.pose===i,r.visible&&r.userData.q){let s=.006*kn(an*1.3)+.003*kn(an*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*kn(an*1.3)}if(i==="fallen"&&r.visible){let s=.01*kn(an*2.1)+.006*kn(an*5.3);r.rotation.set(s,.5*s,s)}}Mx[L.pose]&&L2(n),L.near?se.extra.position.set(-.18,-.12,-5.4):se.extra.position.copy(se.extra.userData.far),se.extra.visible=L.extra,se.hutphone.visible=L.handset,se.morningphone.visible=!L.handset,se.huttorch.visible=L.torch,gn.lens.visible=L.torch;for(let i in gn)i.startsWith("rain")&&(gn[i].visible=L.rain>.02);for(let i in gn)gn[i].face&&(gn[i].quaternion.copy(me.quaternion),gn[i].visible=!L.morning);L.flame+=(L.flameTo-L.flame)*(1-Ia(-n*(L.flameTo>L.flame?16:9)));let e=L.flame*(.9+.07*kn(an*19)+.05*kn(an*31+1)+.03*kn(an*47));_.L.lamp=_.T.lamp=0,Pe.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Pe.lampAt.value.copy(L.at).add(Ax.set(.002*kn(an*23),.022,.002*kn(an*17))),gn.stick.visible=L.stick>0,gn.stick.visible&&(gn.stick.position.copy(L.base||=ni(1,1,.5)),gn.stick.quaternion.setFromUnitVectors(D2,wx.copy(L.at).sub(L.base).normalize())),gn.flame.visible=L.flame>.02,gn.flame.position.copy(L.at).y+=.021,gn.flame.quaternion.copy(me.quaternion),gn.box.visible=L.box,L.box&&(gn.box.position.copy(Da(-.068,-.145-.2*(1-pt(L.boxK??1)),-.44)),gn.box.quaternion.copy(me.quaternion).multiply(N2.setFromAxisAngle(wx.set(1,.25,.1).normalize(),.75)));let t=ec[L.pose];L.ember+=(L.emberTo-L.ember)*(1-Ia(-n*2.4)),gn.ember.visible=!!t&&L.ember>.02,t&&(gn.ember.position.copy(t),gn.ember.quaternion.copy(me.quaternion),gn.ember.material.uniforms.k.value=L.ember*(.8+.2*kn(an*9))),L.beam+=(L.beamTo-L.beam)*(1-Ia(-n*6)),Pe.torch.value=(L.pose==="fallen"?.52:1)*L.beam*(.94+.06*kn(an*27)),Pe.torchAt.value.copy(L.beamAt),Pe.torchTo.value.copy(L.beamAim).sub(L.beamAt).normalize();for(let i of xx)se["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Pe.amb.value.multiplyScalar(1.4),_.hut=L.expo,Pe.gap.value=0}var vf=()=>{let n=me.layers.mask,e={};me.layers.set(1);for(let t of pf)e[t]=se[t].visible,se[t].visible=!0;Hn.compile(ht,me),Hn.render(ht,me);for(let t of pf)se[t].visible=e[t];me.layers.mask=n};var{random:pm,hypot:A5,min:um,max:nc,PI:U2,sin:F2}=Math,Rx=ue(0,1,0),No=[.2,1,.15],xf=[.8,.45,-.06],fm=[11,1.5,-6],W={},ic;W.hold=()=>Px();var Ix=n=>{ic=n};async function bn(n,e=.5,t={}){let i=await ic(n,"Ravi",{at:W.voice||No,g:2.1,wet:.15,ref:1.2,face:!!L.pose,...t},e);return L.voice=i,await E(i.len+e),L.voice=null,!0}var Uo=async(n,e=.4)=>{let t=await ic(n,"You",{via:"head",g:1},e);await E(t.len+e)},dm=(n,e=!0)=>{Pe.flash.value=n,E(.1).then(()=>{Pe.flash.value=n*.75}),E(.22).then(()=>{Pe.flash.value=nc(Pe.flash.value,n*.9)}),e&&N("thunder"+(pm()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},k2=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},hm=()=>Da(-.068+.03*W.k,-.132+.007*W.k,-.43);function Px(){let n=()=>(W.lit?ue(-.42,.9,-.05):ue(-.92,.34,-.12)).normalize().transformDirection(me.matrixWorld);L.stick=1,pn(()=>{let e=L.at.clone().addScaledVector(n(),-.046);return L.base=e,{at:e,up:W.lit?ue(.75,.55,.35).transformDirection(me.matrixWorld):ue(-.3,1,.2),sx:W.lit?.44:.3,sy:W.lit?-.56:-.46,sz:W.lit?-.12:-.02}},"pinch","i")}var O2=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!W.strike||(i=nc(i,Math.hypot(s-n.x0,a-n.y0)/e),W.k=.8-1.65*xt(i),!r&&i>.18&&(r=!0,N("strike",{at:[.95,.95,.45],g:1,rate:.95+pm()*.1}),Le(10)),i>=1&&(t=!0,W.struck=!0))},up(s){t||!W.strike||(W.k=.8,!(s?.cancelled||!r)&&(W.tries++,L.flame=.95,Le(12),mt("Swipe across the box",3)))}}};function Cx(n,e){if(!W.scan)return;let t=li(n,e);L.beamAt.copy(t.origin),t.at(12,L.beamAim),W.aimed||(W.aimed=!0,_t(),Le(9))}function _f(n){W.scan=n,n?(W.aimed=!1,L.beamAt.copy(w.p),L.beamAim.set(-5,1,-9),L.beamTo=3.5,N("torch",{via:"head",g:.44}),ut("field",.88)):(_t(),ut("talk",.86),L.beam=L.beamTo=0,L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78))}Kp([{id:"hutLine",when:()=>L.on&&W.prank&&!W.checked,hit:n=>{let e=se.hutphone.position;return Lr(n,[e.x,e.y,e.z,.44,.56,.35])},tap:()=>{W.checked=!0;let n=se.hutphone.position.clone();Pn(n,"grip","m",.58),Le(12),N("pick",{at:n.toArray(),g:.6}),N("ring",{via:"phone",delay:.22,g:.3}),N("clack",{at:n.toArray(),delay:.74,g:.5})}},{id:"sweep",when:()=>L.on&&W.scan,hit:()=>.001,grab:n=>(Cx(n.x0,n.y0),{move:Cx,up(){}})},{id:"strike",when:()=>L.on&&W.strike,hit:()=>.001,grab:O2},{id:"crate",when:()=>L.on&&W.knock,hit:()=>.001,tap:n=>{W.taps.push(ne.now);let e=li(n.x0,n.y0),t=(xf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,ue()):ue(...xf);Pn(ue(xt(i.x,.62,.98),xf[1],xt(i.z,-.16,.08)),"fist","k",.5),N("knock1",{at:xf,g:1.2,rate:1.15}),Le(14)}},{id:"draw",when:()=>L.on&&W.draw,hit:()=>.001,grab:n=>{let e=a=>{let o=ju(a),c=kl(o);return Math.hypot(c.x-n.x0,c.y-n.y0)};W.pick=e(0)<e(1)?0:1;let t=W.pick;Lx(t),Le(8);let i=0,r=!1,s=a=>{W.pulled=nc(W.pulled,a),Xe.pull[t]=W.pulled};return W.pulled=0,Xe.pull[1-t]=0,{step(a){r&&s(um(1,W.pulled+a*1.6))},move(a,o){i=nc(i,Math.hypot(a-n.x0,o-n.y0)),s(xt(i/(innerHeight*.13)))},up(){if(W.pulled<1&&W.draw){let a=()=>{W.pulled<1&&W.draw&&(s(um(1,W.pulled+.08)),E(.03).then(a))};a()}}}}},{id:"signal",when:()=>L.on&&W.signal,hit:()=>.001,tap:()=>{W.count>=3||(W.count++,Le(15),Pn(ue(4.48,.06,-2.15),"fist","k",.24),N("knock_me",{via:"head",g:.92}),mt(["","Two more knocks","One more knock","Listen"][W.count],90))}},{id:"run",when:()=>L.on&&W.run,hit:()=>.001,tap:()=>{W.gone=!0}},{id:"hold",when:()=>L.on&&W.reach,hit:()=>.001,grab:()=>(W.holding=!0,N("grip",{at:[4.4,-.4,-1.8],g:1}),Le([18,30,18]),{move(){},up(){W.holding=!1}})},{id:"receiver",when:()=>L.on&&W.receiver,hit:()=>.001,tap:()=>{W.lifted=!0}}]);async function bf(){for(let o in W)delete W[o];Object.assign(W,{k:.8,tries:0,taps:[]}),l.phase="hut";let n=Pa(),e=!1;if(await Xi("2150","Pulau Tekong \xB7 Firing range. I\u2019m Lee. My buddy Ravi and I had sneaked out for a smoke.",3.6),n.then(o=>{e=o?"yes":"no"}),await De(()=>e,14),e!=="yes")return;vf(),La(!0),Object.assign(L,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),fr("lean"),k2({moon:.3,spill:.22}),Object.assign(_.L,_.T),Li("hut"),ft("fan",0,.1),ft("zinc",1,1.2),ft("rain",.7,1),ft("rainOut",0,.1),ft("night",.8,1),w.onStep=()=>L.on&&N("mud"+(W.step=((W.step||0)+1)%3),{at:[w.p.x,.05,w.p.z],g:.9}),await It(0,1.8),await E(.5),await bn("h_lee",.5),dm(.22),await E(.5),await bn("h_light",.3),L.box=!0;for(let o=0;o<=12;o++)L.boxK=o/12,await E(.03);L.at.copy(hm()),W.lit=!1,Px(),W.strike=!0;let t=ne.now,i=!1;for(;!W.struck&&ne.now-t<24;)L.at.copy(hm()),!i&&ne.now-t>1.6&&!W.tries&&(i=!0,mt("Swipe across the box",9)),await De(()=>W.struck,.001);W.strike=!1,_t(),N("flare",{at:[.9,1,.45],g:1.1}),Le([10,20,30]),L.flame=1.6,L.flameTo=1,W.lit=!0,L.expo=2;let r=hm(),s=ue(.375,.925,.285);await E(.45);for(let o=1;o<=40;o++)L.at.lerpVectors(r,s,pt(o/40)).y+=.05*F2(o/40*U2),o===8&&(L.box=!1),await E(.028);await E(.35),L.emberTo=1,N("puff",{at:No,g:.5,rate:1.5}),await E(1.1),L.emberTo=.5;let a=ue(.6,1,.33);for(let o=1;o<=24;o++)L.at.lerpVectors(s,a,pt(o/24)),await E(.03);N("puff",{at:No,g:.8}),await bn("h_last",.9),L.flameTo=.55,await E(.7),L.flame=0,L.flameTo=0,N("fizz",{at:[.6,1,.3],g:.8}),L.stick=0,di(),await E(.35),fr(""),await E(.75),fr("sit"),L.expo=2.5,N("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await E(.07);N("tap",{at:[-.3,.6,.5],g:.9}),await E(.4),_.tubeF=1,await E(1),H2(),L.smile=.35,L.tilt=.035,L.arm=-.22,L.brow=.5,L.glance=-.3,_f(!0),mt("Drag to aim the torch",3.5),await bn("h_paint",.35),L.glance=0,await Uo("y_what",.25),_f(!1),L.smile=1,L.brow=.95,L.arm=-.6,L.tilt=-.07,await bn("h_smile",.8),L.arm=-.12,L.emberTo=1,N("puff",{at:No,g:.5}),await E(1.1),L.emberTo=.45,L.arm=-.5,L.brow=0,L.glance=.38,L.smile=.8,w.grab||Ct(...se.hutphone.position.toArray(),1.3),W.prank=!0,await bn("h_prank",.7),W.prank=!1,L.glance=0,yf(),await E(.3),L.smile=.55,L.tilt=-.05,L.arm=-.4,await bn("h_sunday",.5),L.arm=-.68,L.smile=.95,L.brow=.5,await bn("h_cook",.3),await Uo("y_come",.5),l.sawTin=!0,await Ne("First week here, I got a parcel from his mum. Six pineapple tarts in a Milo tin.",4.6),L.smile=.65,L.glance=-.24,await Ne("I\u2019d never met her. Ravi had told her I never got any mail.",3.8),L.glance=0,await B2(),await z2(),L.brow=.6,L.tilt=.045,L.smile=.2,await bn("h_ans",.5),await Uo("h_can",.4),L.smile=.8,L.nod=.12,await bn("h_thank",1),L.nod=0,await Ne("I\u2019d have to let him in after lights out. \u201CHow do I know it\u2019s you?\u201D",4),L.tilt=-.08,L.brow=-.35,L.arm=-.36,await bn("h_knock",.3),Ct(.62,.55,0,.9),await E(.3),await bn("h_try",.1),L.nod=.2,L.arm=-.67,await W2(),L.nod=0,L.smile=.75,L.tilt=.055,yf(),await bn("h_see",1.1),await q2()}async function B2(){W.listening=!0,L.smile=0,L.arm=-.12,L.tilt=0,L.glance=.17,ft("zinc",.3,.5),ft("rain",.25,.5),ft("night",.2,.4),await E(1.7),L.brow=.8,await bn("h_who",.9),L.glance=0,await Uo("y_nobody",.6),L.glance=-.42,L.brow=-.3,_f(!0),await E(1.3);let n=se.extra.userData.far.clone().add(ue(0,1.03,0)),e=ue(),t=ue(),i=()=>W.aimed&&e.subVectors(L.beamAim,L.beamAt).normalize().dot(t.subVectors(n,L.beamAt).normalize())>.994;L.extra=!0,dm(1),await E(.6),W.sawExtra=await De(i,4.2),W.sawExtra&&await E(.45),L.extra=!1,L.beamTo=0,N("torch",{via:"head",g:.35}),await E(.38),L.near=W.sawExtra;let r=L.near?[-.18,0,-5.4]:n.toArray();N("mud1",{at:r,ref:5,g:1.35}),fe(L.near?"(A wet step. Much closer.)":"(A footstep at the end of the row.)","",2,2),W.aimed||L.beamAim.copy(n),await E(.33),L.extra=!0,L.beamTo=2.4,dm(.85,!1),L.near&&Le(22),await E(L.near?.82:1.3),L.extra=L.near=!1,await E(.62),_f(!1),await E(.55),L.glance=0,L.brow=.2,yf(),ft("zinc",1,.8),ft("rain",.7,.8),ft("night",.8,.8),await bn("h_rain",.5),L.smile=.3,W.listening=!1,await E(.5)}async function z2(){W.listening=!0,L.smile=0,L.arm=-.7,L.brow=-.8,L.glance=.65,N("mud0",{at:[6,0,-4],g:1.4,ref:4}),fe("(Boots in the mud.)","",2,2),await E(.65),N("torch",{at:[-.3,.6,.5],g:.8}),_.tubeF=.025,L.emberTo=.03,w.grab||Ct(4,1.1,-5,1.3),_.T.spill=1,await Ne("Sergeant. Ten metres away. Neither of us said a word.",3.4),_.T.spill=.22,await V2();for(let n=0;n<5;n++)N("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await E(.5);yf(),L.glance=0,_.tubeF=.7,L.emberTo=.45,W.listening=!1,await E(.7)}async function V2(){let n=ue(.62,.84,.16),e=0;L.glance=0,L.brow=.2,_.tubeF=.42,ut("draw",1.5),Object.assign(Xe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Xe.hold=()=>{let s=gf(e,!0);Xe.at.copy(s.at).addScaledVector(s.arm,-.018),Xe.arm.copy(s.arm),Xe.up.copy(s.arm).cross(Rx).normalize().lerp(Rx,1-e)},N("cloth",{at:No,g:.5});for(let s=1;s<=24;s++)e=pt(s/24),await E(.03);if(await E(.4),W.draw=!0,W.pick=-1,W.pulled=0,Ne("We couldn\u2019t risk being seen together. Long match goes first. Short one waits.",4),E(4.6).then(()=>{W.draw&&W.pick<0&&mt("Pull one out",8)}),await De(()=>W.pulled>=1,17),W.draw=!1,_t(),W.pulled<1)for(W.pick=nc(0,W.pick),Lx(W.pick);W.pulled<1;)W.pulled=um(1,W.pulled+.07),Xe.pull[W.pick]=W.pulled,await E(.03);let t=W.pick,i=ju(t);Xe.show[t]=!1,Le(16),N("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Da(.015,-.055,-.38);L.at.copy(i),L.base=null,G2();for(let s=1;s<=20;s++)L.at.lerpVectors(i,r,pt(s/20)),await E(.03);Xe.pull[1-t]=-.9,await E(.5),N("cloth",{at:No,g:.4});for(let s=23;s>=0;s--)e=pt(s/24),await E(.03);await Ne("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)L.at.lerpVectors(r,Da(.12,-.42,-.3),pt(s/14)),await E(.03);L.stick=0,di(),N("cloth",{via:"head",g:.3}),Xe.show=[!1,!1],Xe.on=!1,Xe.k=0,Xe.hold=null,gf(0),await ut("hut",1.2)}var Lx=n=>pn(()=>({at:ju(n).add(ue(0,.001,0)),up:ue(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),G2=()=>{L.stick=1,pn(()=>{let n=ue(-.3,.95,.05).normalize().transformDirection(me.matrixWorld);return L.base=L.at.clone().addScaledVector(n,-.046),{at:L.base,up:ue(1,.25,.35).transformDirection(me.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},yf=()=>{w.grab||Ct(.19,.99,.2,1.25)};async function H2(){for(;L.on&&L.pose==="sit"&&_.T.tube&&(await E(5+pm()*6),!!_.T.tube);)W.listening||(_.tubeF=.25,await E(.07),_.tubeF=1,await E(.09),_.tubeF=.5,await E(.05),_.tubeF=1)}async function W2(){let n=0;for(let e=0;e<4;e++){W.taps=[],W.knock=!0;let t=ne.now;if(e||E(3.5).then(()=>{W.knock&&!W.taps.length&&mt("Knock on the crate",8)}),await De(()=>W.taps.length&&ne.now-W.taps[W.taps.length-1]>.95,11),W.knock=!1,_t(),W.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)N("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await E(.4);if(fe("(He knocks. One, two, three.)","",2.4,2),!W.taps.length&&n>1)break;await E(.7)}qe.rhythm=W.taps.length===3?[W.taps[1]-W.taps[0],W.taps[2]-W.taps[1]]:null,await E(.25);for(let e=0;e<2;e++)N("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await E(.36);fe("(Ravi knocks twice.)","",2,2),await E(.7)}async function q2(){N("whistle",{at:fm,g:1.3,ref:4}),fe("(A whistle.)","",2,2),await E(.6);let n=ic("s_who","Sergeant",{at:fm,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,w.grab||Ct(4,1.1,-5,1.6),await n,await E(.7),_.T.tube=0,_.tubeF=0,N("torch",{at:[-.3,.6,.5],g:.9}),L.emberTo=L.ember=0,L.torch=!1,fr(""),W.run=!0,bn("h_run",.1,{at:[1.2,1.4,-1.4]}),mt("Tap to run",6),await De(()=>W.gone,5),W.run=!1,_t();for(let e=0;e<8;++e)N("mud"+e%3,{at:[-1+e*.58,.1,1-e*.34],delay:.2+e*.31,g:.45+e*.09,ref:2.1,rate:.82});Ft(.25,.5),w.breath=3,L.expo=3,await ut("hutout",.95),ft("zinc",.35,.6),ft("rain",1.6,.4),Le(10),await ut("plank",1.25),N("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),ut("across",.9),await E(.35),fe("(The plank. Something heavy, behind you.)","",2.6,2),w.shake=.5,Le([30,40,60]),await De(()=>w.t>=1,2),await E(.5),fr("fallen"),L.brow=-.9,L.tilt=-.12,W.voice=[4.1,-.8,-1.8],await Uo("y_ravi",.1),L.beamTo=1.5,_.T.spill=.5,await ut("edge",1.7),Ft(0,1),await E(.4),await bn("h_leg",.6),await X2()}async function X2(){let n=ne.now,e=!1;W.reach=!0;let t=0,i=0,r=!1,s=ne.now,a=[()=>bn("h_go",.5),()=>bn("h_come",.4),()=>Uo("h_prom",.9)],o=!1,c=!1,h=()=>pn(()=>({at:ue(...tc),up:ue(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>pn(()=>({at:ue(tc[0]+.17,tc[1]+.17,tc[2]+.03),up:ue(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(E(.9).then(()=>{W.reach&&!W.holding&&f()});;){await E(.05);let p=ne.now-n,g=!r&&!W.holding&&p>20;if(!r&&!W.holding&&t&&!o&&i<3&&p>2&&!e&&(e=!0,mt("Hold on until he finishes",6),Le([12,70,12])),!!W.holding!==r)if(r=!!W.holding,L.clasp=r,L.tilt=r?-.035:-.12,L.brow=r?.65:-.9,r)_t(),t++,w.shake=.12,h();else{if(i>=3&&!o)break;n=ne.now,e=!1,f(),o||(o=!0,bn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&ne.now-s>2.6&&!c&&(c=!0,mt("Hold his hand",9)),(r||g)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(g||!r)break;if(!W.whistled)W.whistled=ne.now,N("whistle",{at:fm,g:.8,ref:4}),fe("(Last parade.)","",2.4,2);else if(ne.now-W.whistled>3.4&&!W.tipped)W.tipped=!0,mt("Let go",9);else if(ne.now-W.whistled>26)break}}W.reach=!1,_t(),di(),Le(24),N("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await E(.5),N("torch",{at:[4.6,-.6,-1.7],g:.6}),L.beamTo=0,w.oy+=.1,await E(.7),await ut("across",1.1),await bn("h_dont",.2,{g:1.6}),ft("rain",.16,.35),ft("night",.05,.35),await E(.7);let d=[7,1.5,-6];N("mud1",{at:d,g:1.2,ref:5}),w.grab||Ct(...d,1.2),await E(.88);let u=await ic("h_lee","Ahead, in the trees",{at:d,g:2,ref:6},.2);await E(u.len+.45),await ut("edge",1.15),L.brow=.9,L.glance=-.55,L.beamTo=.95,await Ne("Ravi was still below me. He was staring at the same trees.",4),L.beamTo=0,L.glance=0,await It(1,.9);for(let p=0;p<6;p++)N("mud"+p%3,{via:"head",g:.7-p*.07}),await E(.27);wf(),await E(.5),await Xi("2230","Bunk 44 \xB7 Roll call. I made it back alone. I was the one keeping count.",4.8),await Ne("Ravi was still in the drain. I had to get him help.",3.4)}var tc=[4.39,-.36,-1.67];async function Dx(){W.reach=!0,W.holding=!1,W.rescuing=!0;let n=()=>pn(()=>({at:ue(...tc),up:ue(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),e=()=>mt("Hold Ravi\u2019s hand while they slide the stretcher under him",9999);e();let t=0,i=ne.now,r=!1,s=!1;for(;t<5;){await E(.04);let a=ne.now;W.holding?(L.clasp||(L.clasp=!0,n(),_t()),t+=a-i,!s&&t>.6&&(s=!0,N("drag",{at:[4.35,-.5,-1.6],g:1.3}),fe("(The stretcher scrapes against the concrete.)","",2.5,2)),!r&&t>2&&(r=!0,L.glance=-.6,Le([25,80,30]),w.shake=.14,N("h_dont",{at:[6,1,-3],ref:4,g:1.9}),fe("Don\u2019t leave me here!","Behind you, in Ravi\u2019s voice",2.7,0))):L.clasp&&(L.clasp=!1,di(),e()),i=a}W.reach=W.rescuing=!1,L.clasp=!1,L.glance=0,_t(),di()}var Nx=()=>{L.on&&wf()};function wf(){Xe.on=!1,Xe.k=0,La(!1),w.onStep=null,w.breath=1,Ht(null),di(),L.stick=0,L.box=!1,L.beam=L.beamTo=0,_.tubeF=1,fr(""),ft("zinc",0,.4),ft("rain",1,.6),ft("rainOut",1,.4),ft("night",1,.6),ft("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}var mm={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var Gt=[1.95,.75,2.55],ui=[1.72,.88,.24],rc=0,vn=()=>ne.now>=rc,gm=()=>{rc=0};async function wn(n,e,t,i=.3){for(;!vn();)await De(vn);let r=N(n,t),s=r.len||1.5;return rc=ne.now+s+i,fe(mm[n],e,s+.7),r}var xn=async(n,e=.3)=>{let t=await wn(n,"",{via:"head",g:.95},e);await E(t.len+e)},On=async(n,e=.3)=>{let t=await wn(n,"You",{via:"head",g:1,wet:.35},e);await E(t.len+e)},_n=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await wn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await E(r.len+t)};async function hn(n,e=.5,t={}){if(!_.held)return!1;let i=await wn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await De(()=>!_.held,i.len+e);return r&&(i.stop(),rc=ne.now),!r}var Na=async(n,e=.4)=>_.held?(await On(n,e),_.held):!1;async function Ua(n,e=.4,t={}){for(;!vn();)await De(vn);let i=N(n,_.held?{via:"phone",g:1.15}:{at:ui,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;rc=ne.now+r+e,fe(mm[n],t.who||"Phone",r+.7),await E(r+e)}var os=async(n=.8,e=.6)=>{N("crackle",_.held?{via:"phone",g:e}:{at:ui,g:e}),await E(n)},Fa=()=>{_.held&&Ht("tone")};async function sc(n,e,t){for(await E(Math.random()*3);;)if(t()){let i=N("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});l.breaths.push(i),await E(i.len+.3+Math.random()*1.4)}else await E(.4)}var Bs=()=>{for(let n of l.breaths)n.stop(.25);l.breaths=[]},Jt=async(n,e)=>{await E(n),e()};var{PI:Y2,random:Z2}=Math,ka={42:-12.5,43:-6.4,44:0},Sn=()=>!!at[w.at].out,kr=()=>_.doorTo>.5,ac=Y2/2;function J2(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),ac+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function $2(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),ac+.12]),t.push([3,i+.16,-.62-.04*(r%3),ac-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,ac-.5]);return[...t,[3,e,-.46,ac,.5],[0,e-.2,-.52,.5]]}var K2=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,o=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(o),a-(i++%2?.1:-.1)*Math.sin(o),o])}return n},oc=[null,0,!1];function Fo(n,e,t=oc[2]){oc=[n,e,t];let i=n==="it"?J2:$2,r=[-15.4,ka[42],ka[43],ka[44]],s=t?K2():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));Vu(s),se.strayboot.visible=n==="ravi"&&e>1}async function Oa(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await E(.05+Z2()*.11);_[n]=e,Math.abs(w.p.z)>0&&N("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var Ux=()=>Fo(oc[0]||"it",oc[1],!0);function Fx(){oc=[null,0,!1],_.farF=_.midF=1,_.dip=0,Vu([]),se.strayboot.visible=!1}async function kx(n){await E(1),N("sleep"+(n===42?0:2),{at:[ka[n],1,.6],g:1.1,lp:900}),await E(.5),N("sleep1",{at:[ka[n]+1,1,1.2],g:.8,lp:800}),fe(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:j2,PI:vm,sin:Q2}=Math,lc=null,ko=!1;function eT(){let n=se.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=h=>{let f=t[h*3],d=t[h*3+1],u=t[h*3+2],p=Math.abs(f),g=Math.abs(u-5.55)<.56,S=Math.abs(u-2.55)<.56&&f<0;return(g||S)&&p>1.085&&p<2.94&&(d>.522&&d<1.02||d>1.452&&d<2.05)};for(let h=0;h<i.length;h+=3)(a(i[h])&&a(i[h+1])&&a(i[h+2])?s:r).push(i[h],i[h+1],i[h+2]);let o=h=>{let f=new fi;for(let d in e.attributes)f.setAttribute(d,e.attributes[d]);return f.setIndex(new Zt(new i.constructor(h),1)),f},c=new it(o(s),n.material);c.position.copy(n.position),n.geometry=o(r),ht.add(c),se.sleepers=c}var Ox=()=>Xg().then(n=>{eT(),lc=ks.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},ht.add(a),a})}).catch(n=>console.warn("men",n));function ls(n){if(ko=n&&!!lc,!!lc){se.sleepers.visible=!ko;for(let e of lc){if(e.visible=ko,!ko)continue;let{top:t,side:i}=e.userData,r=j2(me.position.x-e.position.x,me.position.z-e.position.z),s=-i*vm/2,a=r-s;a-=Math.round(a/(2*vm))*2*vm,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var Bx=()=>ko;function zx(n){if(ko)for(let e of lc)e.rotation.z=.006*Q2(n*.9+e.position.z)}var Sm={};kf(Sm,{allPresent:()=>cc,nobodyLooked:()=>_m,rescueMorning:()=>Sf,setTitle:()=>wm,strengthSeven:()=>bm,twoOfUs:()=>ym,wrongRavi:()=>xm});var{random:Vx,max:fI,PI:tT}=Math;function nT(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.corrF=1,_.minutes=360,_.creep=0,l.still=!1,l.siege=!1,l.ringing=!1,Pe.hut.value=0,_.torch=!1,Dn.on=!1,ls(!1),Fr(),Xt(.35,1),ft("night",.3),Ft(0)}async function Hx(n,e,t){if(!L.ok&&!await Promise.race([Pa(),E(8)]))return!1;for(let r in W)typeof W[r]!="function"&&delete W[r];let i=l.phase;return l.phase="hut",iT(),vf(),La(!0),Object.assign(L,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),fr(t),_.dawn=e?0:1,_.tubeF=1,Object.assign(_.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),Li(n),w.onStep=()=>L.on&&N("mud"+(W.step=((W.step||0)+1)%3),{at:[w.p.x,.05,w.p.z],g:.5}),()=>{wf(),l.phase=i}}var iT=()=>{ft("fan",0,.1),ft("rain",.08,.4),ft("rainOut",0,.1),ft("zinc",0,.1),ft("night",.5,.5)};async function Wx(n,e,t){let i=ue(...n),r=ue(...e).normalize(),s=ue(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=h=>{Xe.arm.copy(r),Xe.at.copy(i).addScaledVector(r,-.018),Xe.up.copy(s).applyAxisAngle(r,h)};Object.assign(Xe,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await E(1.4),N("cloth",{at:n,g:.5});for(let h=1;h<=26;h++)a(tT*.94*pt(h/26)),await E(.03);await E(.35),Xe.show=[!0,!1],l.checkHand=!0,l.openingHand=!1,mt("Hold his fist to see what he kept",10);let o=ne.now,c=0;for(;Xe.open<1;){await E(.025);let h=ne.now-o;if(o=ne.now,c=l.openingHand?0:c+h,l.openingHand||c>8){let f=Xe.open;Xe.open=Math.min(1,f+h*.65),f<.5&&Xe.open>=.5&&(Le(14),N("cloth",{at:n,g:.65}))}}l.checkHand=l.openingHand=!1,_t(),await E(.8)}async function cc(n){if(n!=="caught"){if(l.opened)return;uc(),_.corrF=.5,ut("open",1.2),await E(n==="early"?1.4:.4),_.doorTo=1.5,N("door_open",{at:[0,1,0],g:.9}),Object.assign(Dn,{on:!0,x:.34,y:1.44,z:-.62}),_.T.spill=1.6,Xt(.2,.2),Le(24),await E(1.7),Nt.it.on=!0,Object.assign(Nt.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await On("y_yes",.5);for(let i=0;i<=50;i++)Dn.x=.34-.72*pt(i/50),_.T.spill=1.6-.5*pt(i/50),await E(.03);fe("(The torch goes over you. It does not stop.)","",3,2),await E(2.4),Dn.on=!1,_.T.spill=.2,await E(.7),It(1,1.1),await E(.5),Nt.it.on=!1,await Mm("(Boots. Past you, and on.)","(Your bed takes a weight.)"),N("door_open",{at:[0,1,0],g:.7,rate:1.2}),await E(1.2)}await E(.45),_.doorTo=0,_.T.spill=0,_.T.lamp=.7;let e=n==="caught";l.lockedOutside=e,e?await It(0,1):(Zx(),_.T.tube=.22,_.tubeF=1,await It(0,1.1),await ut("turn",1.45),Ct(1.95,1.6,2.55,1.4)),await Ne(e?"I pounded on the door until my hands hurt. Inside, Sergeant started counting.":"Sergeant stepped past me. He opened my book and started calling names.",4.1);let t=[2.24,1.66,2.55];e||(N("blanket",{at:t,g:1,ref:2}),await ut("upper",1.6),await Ne("I held my breath. My blanket kept moving.",3.1)),await _n("s_lee",[.2,1.6,.65],.2),l.answerNow=!0,mt(e?"Tap to call out to Sergeant":"Tap to answer your name",5),await De(()=>l.triedAnswer,5),l.answerNow=!1,_t(),l.stolenAt=ne.now,N("bed2",{at:t,g:1.2}),await E(.28),N("present",{at:t,g:1.8,ref:2,wet:.45}),fe("Present, Sergeant.",e?"Your voice, inside Bunk 44":"Your voice, from the top bunk",2.6,0),Le([18,60,20]),await E(2.8),l.triedAnswer&&await On("y_yes",.35),await _n("s_lim",[.2,1.6,.65],.2),N("r_lim",{at:[-1.95,1.5,5.55],g:1.6,ref:3}),fe("Present, Sergeant.","Lim",2),await E(2.4),N("tick",{at:[1.46,.78,.45],g:1.3,ref:3}),await Ne(l.triedAnswer?"I shouted until my throat hurt. He\u2019d already moved on to Lim.":"I never opened my mouth. He ticked my name anyway.",4),await It(1,1.2),hc("present")}async function xm(){Pe.shut.value<.9&&await It(1,1),await qx(!0),hc("wrong")}async function qx(n){await Ne(n?"At dawn I checked the bed. The uniform was there. Nobody in it.":"I held the door until dawn. Only then did I tell Sergeant where I\u2019d left Ravi.",4.5),await Ne(n?"I told Sergeant about the drain. He sent me to lead the search.":"Sergeant gave me a stretcher and told me to show him the way.",4);for(let t=0;t<5;t++)N("mud"+t%3,{via:"head",delay:t*.39,g:.5});await Xi("0640","Firing range \xB7 Search party. We followed the drag marks from the drain to the hut.",4.6);let e=await Hx("back",!1,"slump");if(!e){await Ne("We found Ravi under the field phone. We were too late.",4);return}if(N("koel",{at:[6,5,-14],g:.5,ref:5}),await It(0,2.4),await E(1.2),await ut("found",3.2),await E(1),W.receiver=!0,W.lifted=!1,N("crackle",{at:[.45,.2,1],g:.5}),Jt(4,()=>{W.receiver&&!W.lifted&&mt("Tap the receiver in Ravi\u2019s hand",8)}),await De(()=>W.lifted,12),W.receiver=!1,_t(),Pn(ue(.47,.24,.98),"grip","m",2.8,ue(0,1,.3)),N("cloth",{g:.4}),await E(.9),N("crackle",{via:"phone",g:.35}),await Ne("The line was still open. I could hear our fan turning in Bunk 44.",4.2),await Ne("The medic checked Ravi\u2019s wrist. Then he took off his beret.",4.3),l.found.has("p_birthday")&&await Ne("I kept seeing that line in his card. Home on Sunday. I promise.",4.4),n){mf("slump",!0);let t=Wx([.117,.112,1.107],[.62,.42,.62]);ut("otherhand",1.6),await Ne("His other hand was shut.",2.6),await t,await Ne("His match was as long as mine. He\u2019d made sure I got away first.",4.8),await Ne("I\u2019d let something else sleep in his bed.",3.8)}await It(1,1.8),Xe.on=!1,Xe.k=0,mf("slump",!1),e()}async function _m(){l.opened||l.ended||(l.opened=l.busy=!0,l.ringing=!1,_.held&&Fn(),await It(1,2),await E(.8),await qx(!1),await Ne("I\u2019d spent the night keeping something out. Ravi had spent it waiting for me.",4.6),hc("nobody"))}async function ym(){Pe.shut.value<.9&&await It(1,1),await Xi("0600","Bunk 44 \xB7 First parade. I had slipped Ravi into bed without reporting the fall.",4.3),await Xx(),await _n("s_lee",Gx),await On("present",.6),await _n("s_ravi",Gx,.3);let n=(e,t)=>N("r_ravi",{at:e,g:t,wet:.5,ref:1.4});n(Gt,1.5),fe("Present, Sergeant.","Ravi",2.2),await E(1.5),n([-.1,1.5,.5],1.7),fe("Present, Sergeant.","Ravi, behind you",2.4),Le([16,60,16]),Ft(.3,.3),await E(1.2),w.grab||Ct(.9,.9,1.6,.9),await E(1.4),l.expect=5,Fs(),Tf(5),Jt(3,()=>{l.expect===5&&mt("Tick the box",6)}),await De(()=>l.done===5,12),_t(),l.expect=-1,yi(),await E(.8),await Ne("Sergeant looked up. He looked at his book. He wrote eight.",4),await Ne("Ravi was back. Last night\u2019s false tick was still in the book.",4.5),l.ringing=!0,await E(5.2),await It(1,1.8),l.ringing=!1,_.ring=0,hc("two")}var Gx=[.3,1.65,3.6];async function Xx(){nT(),l.phase="last",l.done=l.expect=-1,l.bare=!0,fc("shape"),l.shape=!1,l.breath=!0,sc(Gt,1,()=>l.phase==="last"),ua([Io([1,1,1,1,1,0,1,1],!0),Il()[0]]),Mf(),yi(),Li("book"),N("koel",{at:[2,4,14],g:.5,ref:5}),await E(1),await It(0,2.4),await E(1)}async function bm(){if(l.opened)return;let n=l.real==="range";uc(),["door","open"].includes(w.at)?ut("open",.9):await ut("open",1.4),_.corrF=.8,_.doorTo=1.5,Object.assign(Dn,{on:!0,x:.16,y:1.46,z:-.66}),_.T.spill=1.7,Xt(.6,.3),await E(1.4);let e=[.2,1.6,-.4];n?(await _n("s_seven",e,.5),await _n("x_who",e,.6),await xn("truth",.4),await On("y_name",.7),await _n("x_go",e,.3)):(Nt.ravi.on=!0,Object.assign(Nt.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),Ct(-.24,.62,-.62,1.2),await E(1.2),await On("y_ravi",.7),await _n("s_seven",e,.5),await xn("truth",.5)),N("buzz",{at:[0,3,3.7],g:.6}),_.T.tube=.95;for(let t of[.3,1,.2])_.tubeF=t,await E(.09);_.tubeF=1,Dn.on=!1;for(let t=0;t<8;t++)N("boot"+t%3,{at:[-1+Vx()*2,.1,2+Vx()*3],g:.7,delay:.3+t*.17});return await E(1.4),await It(1,1.5),Nt.ravi.on=!1,_.T.tube=0,_.doorTo=_.door=0,Sf()}async function rT(){await Xi("2255","Firing range \xB7 I rode back with the medic. Sergeant had heard Ravi in the trees. He was searching the wrong side.",4.8);let n=await Hx("across",!0,"fallen");if(!n){await Ne("Sergeant found Ravi at the broken plank. The medic took over.",4);return}ft("rain",.8,.7),ft("fan",0,.2),L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78),L.brow=-.8,L.tilt=-.1;let e=[7,1.5,-6];await It(0,1.5);let t=await wn("h_lee","In the trees",{at:e,ref:5,g:2},.3);await E(t.len+.3),await Ne("I knew that voice. It had called to me from those trees before. I tried our signal.",4),L.beamAt.set(5.22,1.35,-2.42),L.beamAim.set(4.4,.07,-2.21),L.beamTo=1.6,await ut("signal",1.4),W.count=0,W.signal=!0,mt("Tap three times on the plank to signal Ravi",9999),await De(()=>W.count===3),W.signal=!1,_t(),await E(.9);for(let r of[e,[4.1,-.55,-1.8]]){for(let s=0;s<2;s++)N("knock2",{at:r,g:1.4,ref:6}),await E(.39);fe(r===e?"Two knocks from the trees.":"Two more. Under my knees.","",2.2,0),r!==e&&(Le([22,130,22]),w.shake=.16),await E(2)}L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78),await ut("edge",1.6),await On("y_ravi",.4),await Dx(),N("clack",{at:[4,-.3,-1.7],g:.75}),await Ne("Ravi squeezed my hand. His mouth hadn\u2019t moved.",3.4),await It(1,1);for(let r=0;r<5;r++)N("mud"+r%3,{via:"head",delay:.42*r,g:.55});await Ne("We carried him to the jeep. Halfway there, we heard a third voice.",4);let i=await wn("h_prom","At the drain, in my voice",{at:[4,-.5,-1.78],g:1.7,ref:3},.4);await E(i.len+1.2),n()}async function Sf(n){n==="honest"&&await rT(),l.rescue=n,await Xi("0600",n==="honest"?"Bunk 44 \xB7 After the medic dressed his leg, Ravi asked to see my match.":n==="evidence"?"Bunk 44 \xB7 The search party found Ravi on the track from the range.":l.real==="range"?"Bunk 44 \xB7 The search party brought Ravi back in the jeep.":"Bunk 44 \xB7 The medic dressed Ravi\u2019s leg. He slept in his own bed.",3.2),await Xx(),l.phase="epilogue",Li("bed"),w.pitch+=.04,await E(.6),ut("bedside",2.4),await Wx([1.6,.8,2.57],[.88,-.4,-.16],!0);let e=await wn("e_long","Ravi",{at:Gt,g:1.7,wet:.35,ref:1.3},.3);await E(e.len+1.1),await Ne("I asked him why he\u2019d let me go first.",3.2),e=await wn("e_why","Ravi",{at:Gt,g:1.7,wet:.35,ref:1.3},.3),await E(e.len+1.6),Xt(.05,.1),l.breath=!1,de.x=0,await Ne("Sergeant made me read both entries out loud.",4.2),await Ne("Seven at last parade. Eight only when Ravi came back.",4.3),await It(1,1.4),Xe.on=Xe.bare=!1,Xe.k=0,hc("seven")}var sT={present:["All present","The book still said eight. When Sergeant called my name, the voice in my bed answered first.","On Sunday I stood outside Ravi\u2019s flat. His mum called my name. From inside, I heard myself answer."],wrong:["The wrong Ravi","I opened the door for the voice I knew. The real Ravi died waiting for help at the range.","On Sunday his mum rang to thank me for bringing him home. Behind her I heard it again. \u201CThank you, Lee.\u201D"],nobody:["Nobody went looking","I kept the door shut. I never corrected the count. The search began at first light, too late for Ravi.","I took his birthday card to his mum. She asked if he\u2019d been alone. That was the last time I lied for him."],two:["Two of us","I brought my buddy inside. I kept the accident out of the book. At parade, two voices answered to his name.","On Sunday the phone rang halfway through lunch. When his mum reached for it, we both grabbed her wrist."],seven:["Strength seven","I crossed out the lie. Sergeant accounted for seven men and sent help for the eighth. Ravi and I got two weeks\u2019 confinement.","His mum brought cake to the camp gate. Ravi lit the candle with his match. She\u2019d brought me another Milo tin."]},Yx=()=>{},wm=n=>{Yx=n};async function hc(n){if(l.ended)return;l.ended=l.busy=!0,l.phase="end",qe.resume=null,qe.nights++,qe.found.includes(n)||qe.found.push(n),hr(),Ds(!1),document.querySelector("#glint").hidden=!0,_t(),Pe.shut.value<.9&&await It(1,1),Bs(),l.breath=l.ringing=!1,Xt(0,.65),Ht(null);let e=document.querySelector("#outcome"),[t,i,r]=sT[n];e.querySelector("#archive").textContent="BUNK 44   /   ENDING   \xB7   "+qe.found.length+" OF 5 FOUND",e.querySelector("h1").textContent=t,e.querySelector("p").textContent=n==="present"&&l.lockedOutside?"I was locked outside. When Sergeant called my name, someone inside answered in my voice.":n==="seven"&&l.real==="door"?"I corrected the count and told Sergeant what happened. He found Ravi against our door and called the medic. Two weeks\u2019 confinement for both of us.":i,l.rescue&&(e.querySelector("p").textContent=l.rescue==="honest"?"I left Ravi\u2019s box empty. Sergeant got to him before he had to crawl out. We both got two weeks\u2019 confinement.":l.byCount?"Eight listed on the door. Seven in the room. I corrected the roll and sent the jeep for Ravi. We both lost book-out.":"Faizal\u2019s entry showed me how to stop it. I corrected the count and called for help. We both got two weeks\u2019 confinement."),e.querySelector("#retry").textContent=l.rescue==="honest"?"What if I\u2019d covered for Ravi? \xB7 22:58":"Replay from 22:58 \xB7 Bunk 44",e.querySelector("aside").textContent=n==="seven"&&!l.sawTin?"His mum brought cake to the camp gate. Ravi lit the candle with his match. I\u2019ve still got mine.":r;let s=a=>{l.turnable&&(l.turnable=!1,e.hidden=!0,qe.resume=a?null:{real:l.rescue==="honest"?"range":l.real==="range"?"door":"range"},qe.met=!a,hr(),Yx(),Pe.shut.value=0,Te.title())};e.querySelector("#retry").onclick=()=>s(!1),e.querySelector("#full").onclick=()=>s(!0),l.turnable=!0,e.hidden=!1,e.scrollTop=0}async function cs(n){l.reveal||l.opened||l.ended||(l.reveal=!0,l.ringing=!1,l.call=l.recall=null,_.creep=0,l.tapping=!1,_t(),l.siege||(l.siege=l.still=!0,Bs(),l.breath=!1,_.fan=0,ft("fan",0,1)),l.real==="range"&&de.on&&(Xt(.4,.6),Fr()),n==="dial"?(Ht("ring"),fe("(It rings.)","",2.4,2),await De(()=>!_.held,3.2)):(await E(2.2),fe(l.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await E(1.4),l.ringing=!0,Jt(5,()=>{l.ringing&&!_.held&&mt("Lift the receiver",8)}),await De(()=>_.held,17),l.ringing=!1,_t()),_.held&&Ht("open"),l.busy=!0,await os(.6),_.held||(N("pick",{at:[1.72,.9,.25],g:.9}),fe("(The receiver lifts off by itself.)","",2.2,2),await E(1.6)),await Ua("g_1",.4,{who:"Guardroom"}),await On("y_missing",.5),await Ne("I gave him my name. Lee. Duty recruit, Bunk 44.",3.5),ft("rain",.2,.6),ft("night",0,.4),await Ua("x_lee",1.1,{who:"Sergeant"}),await On("y_yes",1.2),await Ua("x_hell",.1,{who:"Sergeant"}),Xt(.04,.12),Le([20,50,20]),l.lifted&&Ra(),await E(1),await os(1.7,.45),await Ua("present",.5,{who:"On the line, in your voice"}),_.held&&Fn(),await aT(),await xn("t_answered",.3),w.at==="turn"&&await ut("desk",1.25),w.at!=="book"&&Ef(1),await Ne("Sergeant was bringing the other Lee upstairs for a head count.",4),await Ne(l.read.has("faizal")?"Faizal\u2019s last entry. He rubbed out the false tick. The knocking stopped.":"I could keep that door shut. Or I could cross out Ravi\u2019s tick and tell the truth.",4.5),l.busy=!1,l.choiceReady=!0,oT())}async function aT(){await E(.5);let n=!at[w.at].out;n&&ut("turn",1.7),await E(1.5),_.T.lamp=.25,Xt(0,.2),N("buzz",{at:[0,3,3.7],g:.8}),ls(!0),_.T.tube=_.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])_.tubeF=e,await E(t);_.tubeF=1,Ft(.9,.08),Le([30,30,90]),w.shake=.25,await E(1.2),w.grab||Ct(-1.5,1.35,3.3,.8),await E(1.5),w.grab||Ct(.7,1.45,5.5,.8),await E(1.3),n&&(w.grab||Ct(2.05,1.55,2.55,1.5),await E(.8),await Ne("The top bunk above Ravi\u2019s was mine. Still empty.",3.3));for(let e of[.2,1,.1])_.tubeF=e,await E(.05);_.tubeF=0,_.T.tube=_.L.tube=0,N("ping",{at:[0,3,3.7],g:.5}),ls(!1),Ft(.1,.5),await E(1.1),_.T.lamp=1.5,Xt(.6,1),await E(.6)}async function oT(){l.allowBolt=!0,l.atDoor=!0,_.corrF=.7,fe("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;Jt(5,()=>{!l.corrected&&!l.confessing&&w.at!=="book"&&mt("Correct the roll call or hold the door shut",6)});for(let t=0;t<n&&!l.corrected&&!l.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])N("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await De(()=>l.corrected||l.opened,.6)}if(!(l.corrected||l.opened)&&(l.arrived=!0,await dc(l.real==="range"?"x_open":"x_here"),!zs())){await Tm(),Af(15),l.waiting=!0,Jt(3,()=>{!zs()&&!l.confessing&&w.at!=="book"&&mt("Hold it shut, or put it right",7)});for(let t=0;t<7&&!zs();t++){if(await De(()=>zs()||l.heldOut>8,6.5),zs())return;if(l.heldOut>8){if(l.waiting=!1,l.real==="range"){lT();return}_.creep=0,N("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),pc(!0);return}if(!l.confessing){if(t%2?await dc("x_open"):await Tm(),zs())return;!_.creep&&!l.pressing&&Af(11)}}zs()||pc(!0)}}var zs=()=>l.corrected||l.opened||l.ended,dc=async n=>{for(;!vn();)await De(vn);if(zs()&&!l.corrected)return;let e=await wn(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await De(()=>l.opened,e.len+.3)};async function Tm(){for(let n=0;n<4;n++)N("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),_.rattle=1,Le(w.at==="press"?40:20),await E(.34)}var pc=async()=>{l.opened||l.corrected||l.ended||cc(l.arrived?"door":"early")};async function lT(){_.creep=0,await dc("s_out");for(let n=0;n<10;n++){for(let e of[0,1])N("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&fe("(The boots go away. Two pairs.)","",3,2),await E(.58)}l.corrected||l.opened||(await E(1.5),_m())}async function Jx(){if(l.confessing)return;l.confessing=!0;let n=ne.now;De(()=>(l.rubMax=xt(.45+(ne.now-n)/9,0,.96),l.rubMax>=.96)),await xn("scared",.25),await xn("present",.3),l.rubMax=1}Te.rubbed=async()=>{if(l.early)return jx();if(l.corrected=!0,_.creep=0,l.waiting=!1,_t(),Ue.rub=!1,Oo("p_orders",0),Xt(0,.05),Ft(0,.2),_.corrF=1,fe("(Everything stops.)","",2.4,2),await E(.3),N("write",{at:[1.44,.78,.52],g:.9}),Ue.tu=502/768,Ue.tv=890/1040,Ue.tup=.001,await E(.45),Ln.seven=1,Yi(),Le(18),await E(.6),yi(),await E(1.3),Xt(1,1.4),_.fan=1,ft("fan",1,1),l.still=!1,l.breath=!0,!l.arrived){fe("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)N("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await E(.3)}await dc(l.real==="range"?"x_gone":"x_here"),l.allowBolt=!0,Jt(2.5,()=>{l.letIn||mt("Open the door",9)});let n=0;for(;!await De(()=>l.letIn,9)&&n++<2;)await Tm(),await dc("x_open");bm()};var Dn={on:!1,x:.1,y:1.45,z:-.7,k:0},Zi;function $x(n){Zi||(Zi=new it(yn(3.4,3.4),Jr("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:ea})),Zi.frustumCulled=!1,Zi.visible=!1,ht.add(Zi)),Dn.k+=((Dn.on?1:0)-Dn.k)*(1-Math.exp(-n*9)),Zi.visible=Dn.k>.01,Zi.visible&&(Zi.position.set(Dn.x,Dn.y,Dn.z),Zi.quaternion.copy(me.quaternion),Zi.material.uniforms.k.value=Dn.k*(.93+.07*Math.sin(ne.now*23)))}var Kx=()=>{Dn.on=!1,Dn.k=0,Zi&&(Zi.visible=!1)};var{random:Rf,abs:Bo,max:Cf,min:mc,sin:If}=Math,Ni=Symbol("cut"),yt=()=>l.phase!=="night"||l.opened||l.ended||l.reveal;async function Pt(n){if(await De(yt,n)||yt())throw Ni}async function Di(n,e=1,t=.3){if(yt())throw Ni;let i=await wn(n,"Door",{at:[de.x,de.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await De(yt,i.len+t))throw i.stop(.05),Ni}var cT=n=>(...e)=>n(...e).catch(t=>{if(t!==Ni)throw t}),i1=cT(async()=>{if(l.siege||l.reveal)return;l.siege=!0,l.allowBolt=!1;let n=l.real==="range";l.breath=!1,Bs(),_.fan=0,ft("fan",0,1.2),ft("night",.1,.8),ft("rain",.55,1),Ft(.18,3),l.still=!0,await Pt(l.hurry?.8:2.2);let e=Sn()||kr();if(e){(!Sn()||!n)&&Oa("farF"),fe(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)N(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Pt(n?.62:.9);(!Sn()||!n)&&Oa("midF"),await Pt(.6),e=Sn()||kr()}else _.farF=_.midF=0;if(Ql(n?"it":"ravi",e?n?-13.6:-7.6:n?l.hurry?-4.4:-7:-4.2),fe(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),Fo(n?"it":"ravi",2),await rm(n&&!l.hurry&&!e?3.4:n?-.02:.03,n&&(l.hurry||e)?1.35:0),yt())throw Ni;if(Fo(n?"it":"ravi",3),kr()&&(l.atDoor=!0,await Pt(.5),kr())){n?Pf():gc();return}if(n&&de.x>.5&&(l.hurry||await Pt(1.6),fe("(The boots come back.)","",2.4,2),await rm(-.02,l.hurry?1.5:.95)),n&&_.bolt>.5&&(await Pt(1.4),_.handle=1,N("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),fe("(The handle. The bolt is open.)","",3,2),await Pt(l.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,Pf();return}return hT(),w.at!=="orders"&&Oo("p_orders",1),await Pt(l.hurry?.5:1.4),l.allowBolt=!0,l.atDoor=!0,n?fT():pT()});async function hT(){for(let n=0;n<7;n++)_.corrF=.25+Rf()*.6,await E(.05+Rf()*.09);_.corrF=.82}var uT=n=>{_.held?l.recall=()=>Jt(1.6,()=>{yt()||l.busy||(l.ringing=!0,l.call=n)}):(l.ringing=!0,l.call=n)};async function r1(n,e=26){let t=!1;uT(async()=>{await n(),t=!0}),qe.nights||Jt(9,()=>{l.ringing&&!_.held&&mt("Lift the receiver",7)});let i=ne.now;if(await De(()=>yt()||t||l.talking||!l.recall&&ne.now-i>e,90),yt())throw Ni;if(!t&&!l.talking)return l.ringing=!1,l.call=null,!1;if(await De(()=>yt()||t,90),yt())throw Ni;return!0}function Af(n,e=1){if(l.pressing){lf(.7);return}let t=Cf(.3,1-_.bolt);_.creep=t/n,_.creepCap=Cf(e,_.bolt),_.creepWarn=1-t*.4,fe("(The bolt is sliding open.)","",3.4,2)}async function fT(){let n=zl();if(n?await Os(n,{sound:"knock1",rate:1.15,text:"(The same three knocks I made on the crate.)"}):await Os([.62,.62]),await Pt(1.8),await xn("ours"),await Pt(.6),await Di("h_lee"),await Pt(2.4),l.hurry){await Di("h_dont",1.1),await Pt(2.4),cs("ring");return}await Di("h_come"),await Pt(4),await r1(dT),await Pt(2.5),await a1(),await Pt(l.result?4:1.5),await Di("h_dont",1.05),await Pt(3),Af(12,qe.nights?1:.9),await Pt(l.result?13:10),lf(.9),await Pt(2.5),!l.result&&l.tested&&await o1(18),cs("ring")}async function dT(){if(Ht("open"),await E(.6),!(!await hn("p_still",.4)||!await hn("p_follow",.5)||!await Na("y_door",.4))&&!(de.on&&!yt()&&(await Di("h_dont",1.1,.1).catch(()=>0),!await hn("p_notme",.6)))&&await s1()){if(de.on&&!yt()&&_.held){let n=await wn("y_door","Outside, in your voice",{at:[0,1.45,-.2],via:"out",g:2.2},.2);if(await De(yt,n.len+.75)){n.stop(.05);return}}await hn("p_nine",.4)&&(await os(.7),Fa())}}async function pT(){if(await Os([.9,1.15],{g:.7,low:!0}),await Pt(2),await xn("ours"),await Di("d_lah",.95),await Pt(4),l.hurry){await Di("d_cold",.85),await Pt(2.4),cs("ring");return}await Os([.95,1.2],{g:.6,low:!0}),await Pt(2.4),await Di("d_cold",.85),de.down=1,N("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,fe("(Something slides down the door.)","",3,2),await Pt(4),await r1(Am)&&(_.held&&(mt("Put the receiver down",5),await De(()=>!_.held||yt(),6),_t()),!yt()&&!_.held&&await mT()),l.found.has("p_birthday")&&(await Di("d_sunday"),await Pt(1.4)),await Pt(1.5),await Di("d_hear",.8),await Pt(2.5),await a1(),await Pt(5),await Os([1,1.35],{g:.5,low:!0}),await Pt(5),await Di("d_leave",.75),await Pt(l.result?16:11),!l.result&&l.tested&&await o1(18),cs("ring")}async function Am(){Ht("open"),await E(.6),!(!await hn("p_lee",.35)||!await hn("p_hut",.5)||!await Na("y_door",.9))&&await hn("y_door",.9,{who:"Phone, in your voice"})&&(Xt(.25,.1,4),await s1()&&await hn("h_dont",.3)&&(await os(.8,.8),Fa()))}async function mT(){await Pt(1.6);let n=zl();if(n&&!_.held){fe("(My three knocks. Inside the receiver.)","",2.4,2);for(let e of[...n,1.2]){if(_.held)return;N("knock1",{at:ui,g:1.1,rate:1.15}),Le(12),await Pt(e)}}_.held||(N("crackle",{at:ui,g:.6}),fe("(The phone is on its cradle.)","",2.4,2),await Pt(1.3),!_.held&&(await Ua("h_come",.3,{who:"Phone, hung up"}),Ft(.35,.4),Jt(3,()=>yt()||Ft(.15))))}async function s1(){for(let n=0;n<2;n++){l.taps=[],l.tapping=!0;let e=ne.now;if(n||E(1).then(()=>{l.tapping&&!l.taps.length&&mt("Tap three times to send the signal",8)}),await De(()=>!_.held||l.taps.length&&ne.now-l.taps[l.taps.length-1]>.95||!l.taps.length&&ne.now-e>9,14),l.tapping=!1,_t(),!_.held)return!1;if(!l.taps.length){for(let t=0;t<3;t++)N("tap",{via:"phone",g:1.6,rate:.8}),Le(12),await E(.42);fe("(You tap it. One, two, three.)","",2.2,2),l.taps.length=3}if(await E(.8),!_.held)return!1;if(l.taps.length===3){for(let t=0;t<2;t++)N("knock2",{via:"phone",g:.9}),t||fe("(Two knocks, on the line.)","",2.4,2),await E(.4);return l.phoneKnows=!0,await E(1.1),_.held}if(N("knock2",{via:"phone",g:.7}),fe("(One knock. Then he waits.)","",2.4,2),await E(1.4),!_.held)return!1}return!0}var Qx=0;Te.knock=async n=>{if(l.shutOut){l.outs=(l.outs||0)+1;return}l.knocks.push(n),l.touchedDoor=!0;let e=++Qx;if(await E(1),e!==Qx)return;let t=l.knocks;if(l.knocks=[],!de.on||!l.atDoor||yt()||Bo(de.x)>.6)return;vn()||await De(vn);let i=l.real==="door";await E(i?.4:.15),t.length===3?(await Os([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),l.doorKnows=!0):await Os([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function a1(){l.checkDoor=!0;let n=qe.nights<2;if(!l.doorKnows&&(w.at==="desk"&&Ct(0,1.25,0,.9),await De(()=>yt()||l.doorKnows,6),yt()||!l.doorKnows&&(mt(["door","press"].includes(w.at)?"Knock three times":"Knock on the door, three times",9),await De(()=>yt()||l.doorKnows,15),_t(),yt()))||(l.checkDoor=!1,await Pt(.9),l.doorKnows&&l.phoneKnows?(await Ne("Two back from the phone. Two back from the door.",3.2),await xn("t_loud",.8)):(l.doorKnows||l.phoneKnows)&&await Ne("Anyone listening at the range would know the answer.",3.3),yt())||(await xn("t_never",.3),!l.result&&l.match!=="under"&&await Ne("The match. Ravi kept the other one. We\u2019d never said a word about it.",4.6),yt())||(l.tested=!0,l.match==="desk"&&(_.flicker=.5),await De(()=>yt()||l.result,l.match==="under"?8:n?48:36),yt()))throw Ni;l.result&&await Pt(4)}async function o1(n){if(l.match==="pocket"||l.match==="under"){if(await De(()=>yt()||l.result,n),yt())throw Ni;await Pt(8)}}Te.push=async()=>{l.match="under",N("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)Us(1,.16,-.34,t,.3),await E(.03);if(Dr(""),l.touchedDoor=!0,await E(2.2),!(de.on&&l.atDoor&&!yt()&&Bo(de.x)<.6)){fe("(Nobody takes it.)","",2.4,2),await E(.8);for(let t=0;t<=1;t+=.12)Us(1,-.2,.2,t),await E(.03);l.match="pocket",await E(.6),Dr("");return}let e=l.real==="door";N("cloth",{at:[de.x,.2,-.3],via:"out",g:1.2}),await E(1.5),N("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)Us(e?2:1,-.32,.19,t,.5),await E(.035);Le(e?[12,80,12]:12),l.match="back",fe(e?"(Two matches.)":"(One match.)","",2.6,2),await E(1.5),l.result=e?"two":"one",!yt()&&(e?(Di("d_kept",.9).catch(()=>0),await E(2.4),yt()||await Ne("I\u2019d sent one. He\u2019d added his. Ravi was outside.",3)):(Ft(.4,.3),await Ne("Just mine. Whatever was outside didn\u2019t have Ravi\u2019s match.",3.8),yt()||Ft(.18,2)))};Te.press=n=>{l.touchedDoor=!0,n&&(l.ear=ne.now,!de.on&&!l.reveal&&l.phase==="night"&&!(ne.now<l.earSaid)&&Jt(.9,()=>{l.pressing&&!de.on&&vn()&&(l.earSaid=ne.now+9,fe(e1[mc(l.ears=(l.ears||0)+1,e1.length)-1],"",3,2))}),l.siege&&!yt()&&gT())};var e1=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function gT(){let n=++l.listened;if(await E(1.5),!l.pressing||yt()||n!==l.listened||(l.atDoor||(await De(()=>!l.pressing||yt()||l.atDoor),await E(2)),!l.pressing||yt()||n!==l.listened))return;let e=l.real==="range",t=[de.x,de.down?.6:1.42,-.1],i;e?(i=N("sleep1",{at:t,via:"out",g:1.5,rate:.8}),fe("(Slow breathing, right against the wood.)","",3,2)):(i=N("gasp",{at:t,via:"out",g:1.2}),fe("(Short, shaking breaths.)","",3,2)),await De(()=>!l.pressing||yt(),4.2),i.stop(.2),!(!l.pressing||yt()||!e)&&(await E(1.4),l.pressing&&!yt()&&vn()&&Di("h_lee",.8).catch(()=>0))}function l1(){if(!l.opened){if(l.corrected){l.letIn=!0;return}if(l.reveal){l.busy||pc(!0);return}if(!l.siege||!l.atDoor){vT();return}l.real==="range"?Pf():gc()}}Te.unbolt=async()=>{if(l.corrected||!l.atDoor||l.reveal){l.corrected&&(l.letIn=!0);return}Le(30),l.real==="door"&&(_.handle=1,N("drag",{at:[0,.5,-.2],via:"out",g:.9}),fe("(He pulls himself up by the handle.)","",2.6,2)),await E(l.real==="range"?1.3:2.6),_.bolt>.9&&!yt()&&l1()};Te.open=()=>{if(l.morning){l.morning=2;return}l1()};async function vT(){kr()||l.busy||(_.held&&Fn(),N("latch",{at:[-.3,1,0],g:.8}),N("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,ut("open",1),await E(1.7),kr()&&!de.on&&fe("(Rain. Nobody.)","",2.4,2))}Te.shut=async()=>{kr()&&(_.doorTo=0,_.T.spill=0,N("door_open",{at:[0,1,0],g:.6,rate:1.25}),await E(.75),N("latch",{at:[0,1,0],g:1}),Le(18),!Sn()&&!l.opened&&w.at==="open"&&ut("door",.7),await E(2.2),_.bolt>.5&&!kr()&&!l.opened&&!l.boltTold&&(l.boltTold=!0,fe("(The bolt is still back.)","",2.6,2)))};Te.locked=n=>{if(n==="bolt"){l.talking||fe(l.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}fe(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function uc(){l.opened=!0,Ds(!1),l.lifted&&Ra(),l.busy=!0,l.ringing=!1,_.creep=0,_t(),_.held&&Fn(),kr()||(N("latch",{at:[-.3,1,0],g:1}),N("door_open",{at:[0,1,0],g:1})),Xt(.25,.2)}var xT=()=>{w.at==="low"?ut("lockLee",.6).then(()=>Ct(0,1.4,-.5,1.6)):["door","open"].includes(w.at)?Ct(0,1.4,-.5,1.6):ut("away",1.5)};async function Pf(n){l.opened||l.busy||(uc(),l.slid=n,n?(_.corrF=.03,await E(.2),xT()):["door","open"].includes(w.at)||ut("open",1.1),await E(.35),de.inside=!0,_.doorTo=1.5,_.T.spill=n?.06:.7,_.T.lamp=.35,_.corrF=n?.5:.7,Ft(.4,.8),await E(1.5),N("drip",{at:[0,.1,-.6],g:.8}),fe("(Nobody.)","",1.6,2),await E(1.7),await _T(),await E(.9),N("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),fe("Thank you, Lee.","Ravi",2.6),await E(1.7),await bT(),xm())}async function _T(){N("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await E(.32),de.away=de.inside=!1,de.back=0,de.on=!0,de.kind="it",de.x=de.tx=-.02,_.T.spill=.5,Ft(.8,.1),Le([20,30,60]),yT()}async function yT(){let n=-1.02;de.z=n;for(let e=0;e<26&&l.phase!=="end";e++)e%6===5&&(_.corrF=.02,N("buzz",{at:[0,2.7,-1.7],g:.5}),await E(.13),de.z=n=mc(-.4,n+.16),await E(.09)),_.corrF=.5+Rf()*.12,await E(.1+Rf()*.12)}async function bT(){_.corrF=.2;for(let n=0;n<2;n++)N("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await E(.5);It(1,.75);for(let n=0,e=de.z??-.6;n<40;n++)de.z=e+n*.03,await E(.02);de.z=void 0,Fr(),_.corrF=1,_.torchF=1,await Mm("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function Mm(n,e){fe(n,"",2,2);for(let t=0;t<4;t++)N("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await E(.52);N("bed",{at:Gt,g:1}),fe(e,"",1.9,2),await E(1.7),N("sleep1",{at:Gt,g:.9}),await E(1.5)}async function gc(){if(l.opened||l.busy)return;uc();let n=Sn();!n&&!["door","open"].includes(w.at)&&ut("open",1.1),await E(.4),de.down=0,Nt.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(de.tx=de.x,de.face=1.4,Bo(w.p.x-de.x)>3&&(ut("d44",xt(Bo(w.p.x)*.28,1,3.4)),await De(()=>w.t>=1,4)),de.face=w.p.x>de.x?1.4:-1.4);let e=n&&Bo(w.p.x-de.x)<1.3,[t,i]=n?[de.x,-1.15]:[0,-.72];await E(.7),Ct(t-.12,.42,e?i+.2:i,1.7),await E(1.5),Ct(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await E(.8),await xn("wasravi",.1),(n||w.at!=="open")&&await ut("open",1.3),Ql("ravi",0),de.face=0;let r=ue(.08,1.04,0);_.T.spill=.32,_.corrF=.28,Ct(0,1.28,0,1.4),N("drag",{at:[0,.1,-.3],g:.8});for(let s=0;s<=48;s++){let a=s/48;de.z=-.72+1.47*(a*a*(3-2*a)),de.x=de.tx=.06*If(a*6.28),r.set(de.x+.08,1.08+.04*If(a*6.28),de.z+.14),s===25&&(N("blanket",{at:[0,1,.2],g:.8}),Pn(r,"grip","m",1.25),Le(20)),s===30&&(xn("pulled",.5),w.shake=.17),s===40&&It(1,.55),await E(.045)}await E(.22),de.z=void 0,N("door_open",{at:[0,1,0],g:.7,rate:1.2}),Fr(),_.doorTo=0,_.T.spill=0,await E(1.8),N("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await E(1),N("ring",{at:ui,g:.6}),await xn("secondlater",.6),ym()}async function Em(){if(l.opened||l.busy)return;l.opened=l.busy=l.siege=!0,Ds(!1),_t(),_.creep=0,l.ringing=!1,_.held&&Fn();let n=de.x;N("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,de.inside=!0,Xt(.3,.1),Le([20,30,60]),Ft(.7,.2),w.shake=.5,await E(.5),fe("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=mc(n,w.p.x-.6);i<5;i++)N("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await E(.5);_.doorTo=0,_.T.spill=0,N("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await E(.55),N("latch",{at:[0,1,-.1],g:1.3}),w.shake=.4,Fr(),ut("shut",Cf(1,mc(3.2,Bo(w.p.x)*.3))),await E(.7),N("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await E(.35),N("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),fe("(The bolt, from the inside.)","",2.8,2),_.bolt=0,Le(30),Ft(.15,1),await De(()=>w.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await E(.09);Xt(1,2),l.knocks=[],l.shutOut=!0;let e=async i=>{let r=l.outs||0;if(await De(()=>(l.outs||0)>r,i),(l.outs||0)===r){fe("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)N("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,Le(14),await E(.42)}await E(1.5)},t=async(i,r,s="Inside")=>{let a=await wn(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await E(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await E(.9);for(let i=0;i<4;i++)N("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await E(.5);N("bed",{at:Gt,via:"out",g:2}),fe("(Somebody gets into your bed.)","",2.6,2),await E(2.2),_.corrF=.05,await E(.1),_.corrF=.4,await E(.12),l.shutOut=!1,await It(1,.5),_.corrF=1,cc("caught")}var t1=0,n1=!1;function c1(n){if(_.creep&&!l.opened)if(l.bolting)_.bolt<.02&&(_.creep=0);else if(l.pressing)l.held=(l.held||0)+n,l.held>2.4&&(l.held=0,_.creep=0,lf(.9));else{let t=If(ne.now*5.1)+If(ne.now*8.3)>-.5?1.45:.1;["book","gap"].includes(w.at)&&(t*=.5),_.bolt=mc(1,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,fe("(The bolt is nearly out.)","",3,2),N("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),Le(20)),ne.now>t1&&(t1=ne.now+1.6,N("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,N("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,N("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),l.reveal?pc(!0):Pf(!0))}l.siege&&l.pressing&&!l.bolting&&!l.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=Cf(0,_.bolt-.15*n),_.bolt||(_.creep=0,N("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),Le(22))),l.waiting&&(l.pressing||l.bolting)&&(l.heldOut=(l.heldOut||0)+n);let e=Sn()&&w.t>.5;e!==n1&&(n1=e,ft("rainOut",e?3:1,.5)),e&&de.on&&l.siege&&!l.opened&&!l.busy&&!l.reveal&&de.x>w.p.x-(l.real==="range"?1.1:1.6)&&de.x<w.p.x+1.2&&(l.real==="range"?Em():gc()),de.on&&l.siege&&l.real==="range"&&!l.busy&&!l.reveal&&(de.x>-10.4&&de.x<-6&&_.farF>.9&&Oa("farF"),de.x>-5&&de.x<0&&_.midF>.9&&Oa("midF")),l.phase==="night"&&(_.T.amb=["low","lockLee","lockRavi"].includes(w.at)?w.at==="low"?3.4:2.2:1),w.breath+=((l.pressing?.35:l.siege?1.9:1)*(qe.sway?1:.15)-w.breath)*.02}var{random:Ji,abs:vc,max:cP,min:hP,sin:wT,floor:uP,PI:ST}=Math;Ix(wn);async function MT(){let n=0;for(;;){if(!l.ringing||_.held){n=0,_.ring=0,await E(.15);continue}let e=l.call===Lm&&!l.siege;++n;let t=e&&n>=6&&n%3===0;N("ring",{at:ui,g:.85,wet:.6}),t&&N("ring",{at:Gt,g:.78,ref:2,lp:950,delay:.33}),fe(t?"(A second ring, from Ravi\u2019s bed.)":"(The duty phone.)","",2,2),_.ring=1;let i=()=>_.held||!l.ringing;await De(i,1.65),_.ring=0,e&&n===4&&!i()&&N("bed2",{at:Gt,g:1}),await De(i,e&&n>=9?.55:1.2)}}async function TT(){for(;;)await E(7),l.phase!=="title"&&l.phase!=="roll"&&(_.minutes++,l.breaths.length>20&&l.breaths.splice(0,10))}async function AT(){for(;;)await E(24+Ji()*38),l.phase==="night"&&!l.still&&_c(Ji()<.5?.5:.9)}function _c(n=1){Pe.flash.value=n,Jt(.11,()=>{Pe.flash.value=n*.8}),N("thunder"+(Ji()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var h1={},Oo=(n,e)=>{h1[n]||=[ln[n].material.uniforms.tCol.value,Ir(n==="p_photo"?Lu(!0):qn[n](!0))],ln[n].material.uniforms.tCol.value=h1[n][e]};function ET(){Nx(),Fp(),Rp(),Hv(),nm(),Fr(),gm(),ls(!1),Kx(),Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),Fx(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(de,{z:void 0,back:0,quiet:!1,inside:!1}),Nt.ravi.warm=0,se.leeCover&&(se.leeCover.visible=!1),fc("cover"),Pe.sat.value=1,Pe.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])Oo(n,0);l.breaths=[],Ft(0),Xt(1,.5)}function fc(n){se.ravicover.visible=n==="cover",se.ravioff.visible=n==="bare",se.kitbag.visible=n!=="shape",se.ravishape.visible=n==="shape",ss(se.ravicover,0),ss(se.ravishape,0)}function yc(){ET();let n=qe.resume;Pp(n?.real||(qe.nights===0?"range":qe.nights===1?"door":Ji()<.5?"range":"door")),l.breaths=[],l.phase="title",Ds(!1),document.querySelector("#outcome").hidden=!0,ua([p1(),Il()[0]]),Li("cover"),Ue.on=Ue.lay=!1,mt(qe.atRoll?"Tap to begin \xB7 Roll call, 2230":qe.resume?"Tap to resume \xB7 Bunk 44, 2258":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),(async()=>{for(;l.phase==="title";)await E(4+Ji()*5),l.phase==="title"&&(_.flicker=.12+Ji()*.3)})()}wm(yc);var p1=()=>Io(qe.resume?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),Mf=()=>{let n=Ge.sheets[0];n.f=n.to=1,n.bend(),Ge.top=1},m1=async()=>{},g1=n=>{m1=n};Te.title=async()=>{if(!(l.phase!=="title"||l.opening)){if(l.opening=!0,_t(),m1(),De(()=>Un.missing,40).then(n=>n&&mt("Some sounds could not load. Captions are on.",6)),N("cover",{at:[1.4,.78,.5],g:.9}),Le(14),is(1),Ds(!0),MT(),TT(),AT(),qe.resume){await E(1),await It(1,.8),await Xi("2258","Bunk 44 \xB7 I marked Ravi present while he was still at the range. Then I heard him climb into bed.",5.8),v1();return}l.eve=!0,await E(1.1),await It(1,.9),qe.atRoll?(delete qe.atRoll,await Xi("2230","Bunk 44 \xB7 Ravi broke his leg at the range. I promised to bring help.",4.3),await Ne("Before he fell, he\u2019d asked me to cover for him. It was his mum\u2019s birthday on Sunday.",4.8)):await bf(),l.phase="roll",ua([p1(),Il()[0]]),Mf(),Li("cover"),It(0,1.6),RT()}};Xl.again=()=>{qe.resume=null,qe.met=!1,hr(),yc()};Xl.task=()=>l.checkHand?"Hold his fist to see what he kept.":l.watch?{lift:"Lift the duty phone to call for help.",dial:"Tap 9 on the dial for the guardroom.",drop:"Tap the phone to hang up."}[l.watch]:l.phase==="hut"?W.signal?"At the drain \xB7 Tap the plank three times and listen.":W.rescuing?"Hold Ravi\u2019s hand until the stretcher is in place.":W.receiver?"Search party \xB7 Tap the receiver in Ravi\u2019s hand.":W.reach?W.whistled?"Let go. Go back for help.":"Hold Ravi\u2019s hand until he finishes speaking.":W.run?"Tap to run from the patrol.":W.knock?"Tap the crate three times. Listen to his reply.":W.draw?"Pull one match. The long one goes back first.":W.scan?"Drag the torch across the seven targets.":W.strike?"Swipe across the matchbox to light a match.":"Firing range \xB7 You\u2019re Lee. Stay quiet and listen to your buddy Ravi.":l.deciding?"Tap Ravi\u2019s name to report him missing. Tap his box to cover for him.":l.phase==="roll"||l.phase==="last"?"Roll call \xB7 Tap the row when Sergeant calls a name.":l.tapping?"Tap the receiver three times. Listen for two taps back.":l.corrected?Pm()?.[0]||"You reported seven. Listen for Sergeant.":l.confessing?"Keep holding Ravi\u2019s tick until the count changes to seven.":l.reveal&&!l.choiceReady?l.ringing?"Answer the guardroom phone on the desk.":"Listen to Sergeant. Who is he speaking to?":l.talking?l.siege?"Listen to the call. Is the same voice outside?":"Listen to the call. Find out where Ravi is.":l.opened?"Watch what happens to the count.":Pm()?.[0]||(l.siege?"Listen at the door. Check who is outside before you let him in.":"Find Ravi. The range is extension 5. The guardroom is 9.");var Tf=n=>{let e=ur(n);Ue.tu=(e.x+4)/768,Ue.tv=(e.y+2)/1040,Ue.tup=.016};async function Lf(n,e){l.expect=n,Tf(n);let t=0;for(;!Ln.ticks[n]&&t<e&&!await De(()=>l.done===n,1.7);)t+=1.7,Ue.up=.001,N("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});l.expect=-1,l.done!==n&&Po(n),await De(()=>Ln.ticks[n]),l.done=-1}Te.tick=n=>{l.deciding||(l.expect>=0&&vc(n-l.expect)<=1?(l.done=l.expect,l.expect=-1,Po(l.done),Le(10)):Ue.on&&(Ue.up=.001,N("tap",{at:[1.46,.78,.45],g:.25,rate:1.5})))};async function RT(){_.minutes=1350,l.phase="roll",l.expect=l.done=-1,ut("book",1.7),N("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await E(.18),_.tubeF=1.1,await E(.09),_.tubeF=.2,await E(.16),_.tubeF=1;let n=!!l.eve||!qe.nights;if(n||l.eve){for(let i=0;i<3;i++)N("drip",{at:[1.3,.1,.9],g:.7,delay:.4+i*.8});await E(.9),await _n("s_wet",void 0,.35),await On("y_toilet",.5),await _n("s_mud",void 0,.9)}await E(n?.4:1),Tf(2),Ue.u=.95,Ue.v=.7,Fs(),await E(.25);let e=i=>wn(i,"",{at:ks.find(r=>r.n===i.slice(2)).at.map((r,s)=>s===1?1.5:s===0?r*.5:r),g:2,wet:.7},.05);n&&(_n("s_hafiz"),await E(.75),await e("r_hafiz"),await E(.25),Po(2),await E(1),_n("s_lee"),await E(.65),On("present",.05),Jt(1.6,()=>{Ln.ticks[3]||mt("Tick the box",5)}),await E(.5),await Lf(3,14),_t(),await E(.35),_n("s_lim"),await E(.6),await e("r_lim"),await Lf(4,9)),await Ne("Report him and we\u2019d lose Sunday. Cover for him and I could still call the medic once Sergeant left.",5.8),await _n("s_ravi"),ft("fan",.3,.6),yi(),l.deciding=!0,l.expect=5,Yi(),mt("Tap Ravi\u2019s name to report him missing, or tick his box to cover for him",9999);let t=()=>!!l.verdict;if(!await De(t,4)){for(let i=0;i<3&&!t();i++)N("boot"+i,{at:[.35,.1,4-i*.7],g:.8}),await De(t,.62);t()||await _n("s_ravi2",[.4,1.65,2.2])}if(await De(t),l.deciding=!1,l.expect=-1,_t(),Yi(),ft("fan",1),l.verdict==="missing")return await On("y_missing",.4),await Ne("I told him about the drain. The broken plank just before the range hut.",4),Ln.seven=1,Ln.ticks[6]=Ln.ticks[7]=1,Yi(),await _n("s_seven"),await _n("x_go"),await It(1,1),_.T.tube=0,Rm("honest");Fs(),Po(5),await De(()=>Ln.ticks[5]),await E(.55),await On("present",.5),_c(.25),await E(.8),n&&(_n("s_tan"),await E(.55),await e("r_tan"),await Lf(6,9),await E(.25),_n("s_wee"),await E(.55),await e("r_wee"),await Lf(7,9)),await E(.4),yi(),await _n("s_out"),N("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let i=n?0:2;i<4;i++)N("boot"+i%3,{at:[.2,.1,1.5-i*.8],g:.7-i*.12}),await E(.55);N("door_open",{at:[0,1,0],g:.5,rate:1.15}),await E(.5),await It(1,n?1.6:.9),N("latch",{at:[0,1,0],g:.6}),Xt(.25,.8),await E(.6),await Rm(),await Xi("2258","Bunk 44 \xB7 I thought Ravi had made it back. I could hear him breathing.",4.8),v1()}async function Rm(n){if(n!=="evidence"&&(_.minutes=1365),Li("desk"),Xt(.85,1),await It(0,1.5),n?await Ne(n==="honest"?"Sergeant ran for the drain. He left me one job. Get a stretcher.":"Seven present. One missing. I had to get the guardroom to send help.",4.6):(await xn("promised",.4),await Ne("The guardroom had a jeep. One call and they could bring him back.",4)),l.watch="lift",Jt(3,()=>{l.watch==="lift"&&mt("Lift the receiver",7)}),await De(()=>_.held,13),_t(),_.held||Ma(),l.watch="dial",l.dialled=null,ut("dial",.9),await E(1.1),Jt(3.2,()=>{l.watch==="dial"&&l.dialled==null&&mt("Nine for the guardroom",7)}),await De(()=>l.dialled===9,17),_t(),l.watch="",Ht("ring"),fe("(It rings.)","",2,2),await E(2.6),Ht("open"),await E(.4),await hn("g_1",.9),n){await On("y_missing",.4),await Ne("I gave him the location. Then he asked me to count the men again.",4),N("blanket",{at:Gt,g:.9});let t=await wn("present","My voice, from Ravi\u2019s bed",{at:Gt,g:1.7,ref:2},.2);return await E(t.len+.5),await hn("g_again",.4),await Ne("\u201CIgnore that. It\u2019s seven. Send the stretcher.\u201D",3.6),n==="honest"?(N("clack",{via:"phone",g:.6}),await Ne("The guardroom sent a jeep for the medic.",3)):await hn("g_go",.4),Fn(),await Ne(n==="honest"?"The medic needed someone who knew the way. I went down to meet the jeep.":"I kept my thumb over his empty box until I heard the jeep.",4),await It(1,1),Sf(n)}N("latch",{at:[0,1,0],g:.9});for(let t=0;t<4;t++)N("boot"+t%3,{at:[.5*t,.1,.75*t],g:.65}),await E(.55);N("bed2",{at:Gt,g:1.2}),await Ne("Wet boots across the floor. I knew that squeak. Ravi\u2019s bed.",3.8),Xt(.12,.8);let e=zl();if(e&&l.eve){await E(1.2),fe("(My three knocks. From Ravi\u2019s bed.)","",2.2,2);for(let t of[...e,1.25])N("knock1",{at:Gt,g:1.5,rate:1.15,ref:2}),Le(14),await E(t)}else await E(3);await wn("h_thank","Ravi\u2019s bed",{at:Gt,g:1.5,wet:.5,ref:1.6},.2),w.grab||Ct(...Gt,1.5),Le([14,60,14]),await E(1.7),await Ne("He\u2019d made it. I could keep us both out of trouble.",3.6),ut("desk",1),await E(1.1),l.watch="drop",mt("Put the receiver down",12),await De(()=>!_.held,12),_t(),l.watch="",_.held&&Fn(),N("ping",{at:[1.16,1.07,.29],g:.5}),_.T.lamp=0,_.flicker=.25,Ft(.6,.15),await E(1.5),await It(1,.5),Ft(0,1.5),_.T.lamp=1.5,Xt(.25,.6),l.eve&&(qe.met=!0,hr()),await E(.7)}async function v1(){l.phase="night",qe.resume={real:l.real},hr(),_.minutes=1378,_.tubeF=1,Pe.sat.value=.9,Pe.hut.value=l.real==="range"?1:0,Pe.hutman.value=l.real==="range"?.6:0,_.T.lamp=1.5,ua([Io([1,1,1,1,1,1,1,1]),dv(),mv(),pv()]),Mf();for(let e of Ge.sheets)e.bend();yi(),Li("desk"),w.oy=-.06,l.match="desk",Dr("desk"),Xt(1,1.6),ks.forEach((e,t)=>{t!==1&&t!==4&&sc(e.at,t%3,()=>l.breath)}),sc(Gt,1,()=>l.breath&&l.bedBreath),l.breath=l.bedBreath=!0;let n=!qe.nights;await E(n?.4:.3),await It(0,n?2:1.2),UT()}var x1=async n=>{l.talking=!0,await n(),l.talking=l.out=!1;let e=l.wish;l.wish=null,e!=null&&_.held&&Te.digit(e)};Te.lift=()=>{if(l.dialDone=!1,_t(),l.ringing){l.ringing=!1;let n=l.call;l.call=null,n&&x1(n)}else l.reveal||Ht("tone")};Te.hang=()=>{if(l.recall){let n=l.recall;l.recall=null,n()}};async function Lm(n=!1){l.rang=!0,Ht("open"),await E(.6);let e=(n||await Na("y_hello",.4))&&await hn("p_lee",.35)&&await Na("y_where",.3)&&await hn("p_hut",.5);e&&l.bare&&!Sn()&&!l.siege&&!xc(...Gt,1.5)&&!l.returnedShape&&(Im.bed.do(),await E(1.65)),e&&await hn("p_said",.8)&&await Na("y_count",.8)&&await hn("p_who",1)&&await hn("p_crawl",.3),_.held&&(await os(.9,.5),Fa(),await De(()=>!_.held,3.5),_.held&&Fn()),CT(),!e&&!l.siege?(N("ring",{at:ui,g:.85}),await E(1.8),N("pick",{at:ui,g:.8}),await Ne("They rang back. Hafiz took it. \u201CLee, it\u2019s Ravi. He\u2019s still at the range.\u201D",4.6),l.message=!0):!l.siege&&l.shape&&!Sn()?(!w.grab&&w.at==="desk"&&Ct(...Gt,1.3),N("bed2",{at:Gt,g:1.15}),Le(18),await Ne("I\u2019d pulled that blanket off. Someone had tucked it back in.",3.8)):l.siege||await Ne(l.found.has("bed")?"I\u2019d pulled that blanket back myself. Nobody there. So who had thanked me?":"If Ravi was calling from the range, who had climbed into his bed?",4.6),l.answered=!0}async function CT(){if(!(_.torch||_.torchSelf)){_.torchSelf=!0,N("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Ji()<.5?.15:1,await E(.05+Ji()*.12);for(_.torchF=.85;!_.torch&&(await E(4+Ji()*5),!_.torch);)_.torchF=.1,await E(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var IT={boots:async()=>{await E(.6),!l.remembered&&(l.remembered=!0,l.eve||(await xn("smoke"),await xn("couldnt",.5),await xn("promised",.4),await Ne("The guardroom had a jeep. One call and they could bring him back.",4)),await xn("nobody",.5))},p_birthday:()=>{if(!l.siege)return Ne("He\u2019d borrowed my blue pen for that last line.",3.6)}};Te.find=async n=>{let e=!l.found.has(n);if(l.found.add(n),l.foundAt=ne.now,l.changed?.has(n)){l.changed.delete(n),await E(.7),l.lifted===n&&(Ft(.3,.4),await Ne(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Ft(0,2));return}e&&IT[n]?.()};Te.pull=n=>{if(n==="rub"){PT();return}_t(),l.bare=!0,l.shape=!1,l.bareAt=ne.now,fc("bare"),N("blanket",{at:[1.7,.7,2.5],g:.9}),l.found.add("bed"),l.bedBreath=!1,Bs(),n==="cover"&&!l.siege&&!l.talking&&!l.ringing&&(l.bedCheckedAt=ne.now,Jt(1.3,()=>{!l.siege&&!l.talking&&!l.ringing&&vn()&&fe("Just his kitbag. I\u2019d heard someone thank me from under there.","",3.8,0)})),n==="cover"&&(l.breath=!1,Xt(.35,.1,3),fe("(The breathing stops.)","",3,2),Ft(.35,.4),Jt(5,()=>{l.breath=!l.still,Ft(.1)})),n==="shape"&&(l.checkedTwice=!0,!l.talking&&!l.siege&&(N("h_thank",{at:[1.95,1.6,2.55],g:1.5,ref:2}),fe("Thank you, Lee.","Above me, in my bunk",2.8,0),Jt(.45,()=>{w.at==="bed"&&!w.grab&&!l.siege&&Ct(2,1.65,2.55,1.6)})),Xt(.2,.08,3),w.shake=.5,Le([20,30,60]),Ft(.8,.1),Jt(2.5,()=>Ft(.1)))};var Dm=()=>l.found.has("bed")&&l.found.has("count44"),Cm=()=>!l.siege&&!l.reveal&&(l.answered||l.message)&&(l.read.has("faizal")||Dm());async function jx(){return Rp(),Fp(),gm(),_t(),yi(),document.querySelector("#glint").hidden=!0,Object.assign(l,{phase:"roll",siege:!1,ringing:!1,talking:!1,busy:!1,watch:"",expect:-1,call:null,recall:null,breath:!1}),Ln.seven=1,Yi(),await Ne("The tick came off. The breathing stopped.",3.2),await It(1,.8),Rm("evidence")}function PT(){if(l.early=Cm(),l.early&&(l.byCount=!l.read.has("faizal")),l.early){l.rubMax=1;return}if(l.reveal&&l.choiceReady){Jx();return}l.rubMax=.3,!l.smeared&&(l.smeared=!0,Jt(1.4,()=>{!l.corrected&&!l.reveal&&!l.talking&&fe(l.answered||l.message?"The mark kept coming back. I needed to check the old entries.":"The tick smeared. I needed proof. Was Ravi still out at the range?","",4.4,0)}))}var LT=["m_bed","m_back"];async function _1(n){let e=LT.find(t=>!l["said_"+t]);return!e||l.siege?!1:(l["said_"+e]=!0,N("blanket",{at:n.at,g:.3}),await E(.4),await wn(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Te.murmur=async n=>{(n.t||0)>ne.now||(n.t=ne.now+7,!(vn()&&await _1(n))&&(N("blanket",{at:n.at,g:.3}),await E(.5),N("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),fe("Present, Sergeant\u2026","Asleep",2.2)))};Te.switch=async()=>{_.T.tube=.35,_.tubeF=1,N("buzz",{at:[0,3,3.7],g:.5}),await E(.12),_.tubeF=.1,await E(.2),_.tubeF=1.2,await E(.1),_.tubeF=0,_.T.tube=0,N("ping",{at:[0,3,3.7],g:.3})};async function y1(){let n=Ge.sheets[2];if(!n||l.relief||!l.answered&&!l.message||l.siege)return;l.relief=!0;let e=n.canvas.getContext("2d");for(let[t,i]of["2258   Handed over by     Lee W. M.","2258   Taken over by       Lee W. M."].entries()){w.at==="book"&&Ge.top===2&&N("write",{at:[1.4,.78,.45],g:1.1});let r=document.createElement("canvas");r.width=768,r.height=70,Qe(r.getContext("2d"),i,55,52,37,"lee","#1b2450");for(let s=0;s<24;s++)e.drawImage(r,32*s,0,32,70,32*s,564+76*t,32,70),n.tex.needsUpdate=!0,await E(.04);await E(.35)}w.at==="book"&&Ge.top===2&&!l.siege&&!l.talking&&!l.ringing&&(Le([14,90,14]),await Ne("I\u2019d handed duty over to myself.",3.3))}Te.page=n=>{n===2&&y1();let e=["","roll","tonight","faizal","yeo"][n];e&&(l.read.add(e),e!=="roll"&&(l.found.add(e),l.foundAt=ne.now))};Te.any=()=>{l.lastTouch=ne.now};Te.other=n=>{l.found.add("d"+n),kx(n)};Te.dust=n=>{fe({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),l.found.add("count"+n)};Te.lever=()=>fe("(Rusted open.)","",2,2);Te.tug=()=>mt("Pull it off",4);Te.dab=()=>{l.confessing||mt("Rub it out",4)};Te.look=n=>{at[n].out&&l.found.add(n==="d44"?"hall":n),n==="gap"&&l.siege&&(l.looks++,de.on&&l.real==="range"&&(de.away=l.looks===2,de.back=l.looks===1?0:l.looks===2?.25:-.42),de.on&&l.looks===3&&N("heart",{via:"head",g:.5}))};Te.take=async()=>{l.match="pocket",Dr(""),N("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),l.found.add("match"),l.siege?w.at!=="gap"&&(await E(.6),mt("Push it under the door",7)):(await E(.3),vn()&&Ne("The match. I\u2019d kept it.",2.8))};var Df=ue(),xc=(n,e,t,i=1.2)=>(Df.set(n,e,t).project(me),Df.z<1&&vc(Df.x)<i&&vc(Df.y)<i),Im={bed:{when:()=>!l.returnedShape&&l.bare&&!l.shape&&w.at!=="bed"&&ne.now-l.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>xc(...n)),do(){l.returnedShape=!0,fc("shape"),l.shape=!0,l.bare=!1,l.bedBreath=!0,N("bed2",{at:Gt,g:1}),fe("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>l.found.has("p_birthday")&&u1("p_birthday"),do(){f1("p_birthday")}},photo:{when:()=>l.found.has("p_photo")&&u1("p_photo"),do(){f1("p_photo")}},floor:{when:()=>ne.now-l.t0>26&&!Sn()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!xc(...n)),do(){Ux(),l.wet=!0;for(let n=0;n<3;n++)N("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});fe("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>ne.now-l.t0>38&&vn()&&!l.ringing&&!_.held&&!l.lifted&&!Sn()&&w.t>=1,do(){let n=Ji()<.5?"goh":"lim";_1(ks.find(e=>e.n===n))}}},u1=n=>l.lifted!==n&&!["lockRavi","lockLee","low"].includes(w.at)&&ne.now-(l.foundAt||0)>5&&!xc(-.9,1.2,.5,1.1);function f1(n){Oo(n,1),(l.changed||=new Set).add(n),vc(_.lockRaviTo)<1&&(_.lockRaviTo=2.6),N("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),fe("(Ravi\u2019s locker door swings.)","",2.6,2)}async function DT(){let n=["card","photo","floor","mate"].sort(()=>Ji()-.5);qe.nights||(n=["card","photo","floor","mate"]),n=["bed",...n];let e=0;for(;!l.siege&&!l.reveal&&l.phase==="night";){if(await E(.35),!l.talking&&!l.ringing&&!l.busy&&!l.siege&&l.wet&&!l.wetSeen&&!Sn()&&xc(.3,0,1.4,.8)&&vn()&&(l.wetSeen=!0,Ft(.3,.4),Ne("Wet boots. Coming in. None going out.",3.4).then(()=>Ft(0,2)),l.found.add("wet")),ne.now-e<11||l.talking||l.ringing||l.recheck||l.siege||l.busy||l.opened)continue;let t=n.find(i=>Im[i].when());t&&(e=ne.now,n.splice(n.indexOf(t),1),Im[t].do())}}Te.returned=()=>{l.opened||l.ended||l.reveal||l.atDoor||(l.returnedAt=ne.now,Te.shut(),!l.siege&&!l.talking&&vn()&&fe(l.found.has("count44")?"Eight on the door. Only seven of us inside.":"I\u2019d left Ravi at the range. I could still call for help.","",3.5,0))};function Pm(){if(!(l.busy||l.opened||l.ended||l.rubbing||l.bolting||l.pressing||l.tapping)){if(l.lifted)return l.ringing?["Tap to put it down. The phone is ringing."]:null;if(Sn())return w.at==="d44"||w.at==="hall"?["Tap the open doorway to go back inside",[0,1,-.12]]:[l.ringing?"Phone in Bunk 44. Tap the floor towards it.":"Tap the corridor floor towards Bunk 44",[w.p.x+4,.15,-1.2]];if(l.corrected&&l.allowBolt&&!l.letIn)return w.at==="door"?["Slide the bolt right for Sergeant",[-.38,1.15,.05]]:w.at==="book"?["Tap beside the book to step back"]:["Tap the door to meet Sergeant",[0,1,0]];if(!(l.corrected||l.talking||l.rang&&!l.answered&&!l.siege)){if(w.at==="dial"&&!l.ringing&&!l.recall&&!l.talking&&!l.reveal&&!l.out&&!l.dialDone)return[l.siege||l.answered?"Tap 9 to report Ravi missing":"Tap 5 to ring the firing range"];if(_.held)return[l.recall?"Put the receiver down to take the call":"Tap the phone to hang up",ui];if(!(l.returnedAt&&w.at==="open"&&!_.doorTo)){if(l.returnedAt&&(!l.ringing||ne.now-l.returnedAt<10)&&w.at==="door"&&_.bolt>.5&&!_.doorTo&&!l.atDoor&&!l.reveal)return["Slide the bolt left to lock the door",[-.31,1.15,.04]];if(l.ringing)return at[w.at].up&&w.at!=="dial"?["Tap away from the close-up to reach the ringing phone"]:["Tap the ringing phone on the desk",ui];if(at[w.at].up&&w.at!=="book"&&w.at!=="gap"&&(l.choiceReady||l.tested))return["Tap beside the object to step back"];if(l.reveal&&l.choiceReady&&l.allowBolt&&!l.confessing){if(w.at==="gap")return["Swipe sideways to stand up"];if(w.at!=="book")return["Tap the strength book on the desk",[1.4,.78,.48]];let n=ur(5);return Ge.top>1?["Swipe down to the roll call"]:["Hold your finger on Ravi\u2019s tick to erase it",ns(n.x/768,n.y/1040).toArray()]}if(l.checkDoor&&!l.doorKnows&&!l.reveal)return at[w.at].up&&w.at!=="press"?["Tap away from the close-up to step back"]:w.at==="door"?["Tap the wood three times"]:["Tap the door to get closer",[0,1,0]];if(l.tested&&!l.result&&!l.reveal){if(w.at==="gap"&&l.match==="desk")return["Swipe sideways to stand up"];if(w.at==="book")return["Tap beside the book to step back to the desk"];if(l.match==="desk")return["Take the match beside the book",[1.585,.78,.55]];if(l.match==="pocket")return w.at==="gap"?["Slide the match under the door"]:w.at!=="door"?["Tap the door to get closer",[0,1,0]]:["Tap the gap at the foot of the door",[0,.12,.1]]}if(l.result&&!l.reveal&&w.at==="gap")return["Swipe sideways to stand up"];if(l.result&&!l.reveal)return l.result==="two"?["Slide the bolt right to let him in, or dial 9 for help",[-.38,1.15,.05]]:["Keep the bolt shut. Tap the phone and dial 9.",ui];if(!(l.siege||l.reveal)){if(Cm()&&Dm()&&!l.read.has("faizal")&&w.at!=="book")return["Eight on the door. Seven inside. Tap the book to fix the count.",[1.4,.78,.48]];if(Cm()&&w.at==="book"){let n=ur(5);return Ge.top===1?["Hold Ravi\u2019s tick to correct the count now",ns(n.x/768,n.y/1040).toArray()]:["Swipe down to correct the roll, or tap beside the book to listen"]}return l.smeared&&!l.answered&&!l.message?w.at==="book"?["Tap beside the book to reach the phone"]:["Tap the desk phone to call the range",ui]:l.recheck&&l.shape&&!l.checkedTwice&&w.at!=="book"?w.at==="bed"?["Drag the blanket off again",Gt]:["Check what moved in Ravi\u2019s bunk",Gt]:l.answered||l.message?w.at!=="book"?l.read.has("faizal")?w.at==="door"?["Hold the wood to listen down the corridor"]:["Tap the door to listen for Ravi",[0,1,0]]:["Check the old entries in the strength book",[1.4,.78,.48]]:Ge.top===2&&l.relief&&!l.read.has("faizal")?["Swipe up to the previous duty recruit\u2019s entry"]:Ge.top<3?["Swipe up through the book to March 1987"]:Ge.top>3?["Swipe down to March 1987"]:["Tap beside the book to look up"]:at[w.at].up?["Swipe sideways to step back"]:w.at==="bed"&&!l.found.has("bed")?["Pull the blanket off the lower bunk",Gt]:l.missed||l.found.has("bed")||ne.now-l.t0>28?["Tap the desk phone. Dial 5 for the range.",ui]:["Tap Ravi\u2019s lower bunk to check who\u2019s breathing",Gt]}}}}}async function NT(){let n,e=0,t,i=document.querySelector("#glint");for(;l.phase==="night"&&!l.ended&&!l.opened;){await E(.35);let r=Pm();if(i.hidden=!0,t&&r?.[0]===n&&!w.grab&&w.t===1&&ne.now-e>1.1&&ne.now-e<6.7&&document.querySelector("#hint.on")?.textContent===n){let{x:c,y:h,front:f}=kl(t);w.t===1&&!w.glance&&f&&c>10&&h>10&&c<innerWidth-10&&h<innerHeight-10&&(i.hidden=!1,i.style.left=c+"px",i.style.top=h+"px")}if(n&&n!==r?.[0]&&(document.querySelector("#hint").textContent===n&&_t(),n=null),!r||w.t<1||w.grab||!vn()||ne.now-l.lastTouch<1.2||n&&ne.now-e<12||!l.ringing&&!l.returnedAt&&!l.reveal&&ne.now-l.lastTouch<3.2)continue;let[s,a]=r;t=a&&!Sn()?ue(...a):null;let o=n!==s;n=s,e=ne.now,mt(s,7),o&&a&&!at[w.at].up&&!l.lifted&&!_.held&&!l.pressing&&Ct(...a,.86)}i.hidden=!0}async function UT(){l.t0=l.lastTouch=ne.now,l.allowBolt=!0;let n=!qe.nights,e=()=>ne.now-l.t0,t=()=>_.held||l.busy||l.talking;if(NT(),FT(),DT(),l.real==="range"&&Jt(20+Ji()*10,kT),Jt(n?1.4:.8,()=>{fe("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),w.at==="desk"&&!w.grab&&Ct(...Gt,.8)}),n&&Jt(6.5,()=>{w.at==="desk"&&ne.now-l.lastTouch>4&&mt("Drag to look around. Touch what you want to reach.",9)}),await De(()=>l.rang||l.smeared||l.bedCheckedAt&&ne.now-l.bedCheckedAt>6||l.returnedAt&&ne.now-l.returnedAt>4||e()>17&&l.found.size>=2||e()>32),await De(()=>l.rang||!l.lifted&&vn()&&!Sn(),14),l.opened||l.ended||l.reveal)return;if(!l.rang){let s=48,a=ne.now;for(l.call=Lm;!l.rang&&!l.opened&&!l.reveal&&s>0;)l.ringing=!_.held,await E(.25),!Sn()&&!_.held&&!l.talking&&!l.lifted&&w.t>=1&&(s-=ne.now-a),a=ne.now;if(l.opened||l.ended||l.reveal)return;l.rang||(l.ringing=!1,l.call=null,l.missed=!0,await Ne("Hafiz picked it up. He went very quiet.",3.8),await Ne("\u201CLee. It\u2019s Ravi. He dragged himself to the hut. Why did you tell Sergeant he was here?\u201D",5.6),l.message=!0)}if(l.missed||await De(()=>l.answered||l.opened,90),l.opened||l.reveal||l.ended)return;l.shape&&!l.checkedTwice&&!l.smeared&&!Sn()&&!l.read.has("faizal")&&(l.recheck=!0,await De(()=>l.checkedTwice||l.smeared||Sn()||l.read.has("faizal")||l.pressing,14),l.recheck=!1,l.checkedTwice&&await E(3.4)),!l.read.has("faizal")&&!Dm()&&!Sn()&&!l.lifted&&!l.talking&&(w.at!=="book"?(Ef(2),N("write",{at:[1.4,.78,.45],g:1.35,delay:1.4})):Ge.top===2&&y1(),await E(1.5),!l.talking&&w.at!=="book"&&await Ne("My pen was on the desk. I could still hear it writing.",3.5));let i=async s=>{let a=ne.now,o=()=>l.siege||l.opened||l.ear>a&&ne.now-l.ear>1.6&&l.pressing;await De(o,n?s:s*.7),await De(()=>o()||ne.now-(l.foundAt||0)>8&&!l.lifted,14)},r=()=>l.siege||l.opened||l.ended;await i(9),r()||(await d1(42,["first"]),!r()&&!t()&&await Ne("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await d1(43,["second"]),await E(1.5),!r()&&!t()&&(await Ne("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await Ne("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),w.at==="book"&&await De(()=>w.at!=="book"||ne.now-l.lastTouch>20,45),await De(()=>!l.peek&&!l.talking,30),await De(()=>!l.rubbing,6),i1()}async function FT(){let n=ne.now,e=0,t=new Set,i=(r,s,a)=>{ne.now-l.lastTouch>3&&!l.lifted&&w.at==="desk"&&Ct(r,s,a,.7)};for(;!l.siege&&!l.reveal&&l.phase==="night";)if(await E(1.5),l.found.size!==e&&(e=l.found.size,n=l.foundAt=ne.now),!(ne.now-n<14||!vn()||_.held||l.ringing||l.rang||l.siege||l.lifted||w.at==="book")){if(n=ne.now,!l.found.has("bed")&&!t.has("bed"))t.add("bed"),N("bed2",{at:Gt,g:.9}),fe("(Ravi\u2019s bed creaks.)","",2.6,2),i(...Gt);else if(!l.found.has("lockRavi")&&!t.has("r"))t.add("r"),N("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),fe("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!l.found.has("faizal")&&!t.has("p"))t.add("p"),w.at!=="book"&&Ef();else if(!l.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),fe("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)N("drip",{at:[-1.5,.3,.4],g:1.1}),await E(.9)}else if(!l.found.has("hall")&&!t.has("o")){t.add("o"),fe("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)N("drip",{at:[-.4,.1,-1],via:"out",g:2}),await E(.8)}}}async function d1(n,e){let t=ka[n],i=n===42?"farF":"midF",r=()=>w.at==="d42"||n===43&&w.at==="d43",s=l.real==="range";if(r()){N("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,fe(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)N(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await De(()=>!r(),s?.62:.95);if(r()&&s){de.on=!0,de.x=de.tx=w.p.x-1,Em();return}if(r()){l.siege=!0,_[i]=.85,Ql("ravi",w.p.x-1),de.tx=de.x,gc();return}}await Oa(i),N("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),fe("(Far down the corridor, a door handle.)","",2.6,2),await E(1.4),N("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(.5),N("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(1.1),Fo(s?"it":"ravi",n-41);for(let a of e)await xn(a);_[i]=.3,await E(.12),_[i]=.02,await E(.2),_[i]=.5}async function kT(){l.phase!=="night"||de.on||l.siege||(Nt.it.on=!0,Object.assign(Nt.it,{x:-.95,z:8.6,y:-.12,yaw:ST,lit:0}),_c(1),await E(.42),de.on||(Nt.it.on=!1),Nt.it.y=0,delete Nt.it.lit)}function Ef(n=3){if(w.at!=="book"){for(_.flicker=.7,N("page",{at:[1.4,.8,.45],g:.9}),fe("(A page turns on the desk.)","",2.6,2);Ge.top<n&&is(1););for(;Ge.top>n&&is(-1););w.at==="desk"&&Ct(1.4,.78,.45)}}Te.tapped=n=>{l.taps?.push(n)};Te.digit=async n=>{if(_.held){if(l.dialDone=!0,l.watch==="dial"){l.dialled=n,n!==9&&(Ht("busy"),fe("(Engaged.)","",2,2));return}if(!l.reveal){if(l.talking){l.wish=n;return}Ht(null),l.out=!0,x1(async()=>{if(await E(.35),!!_.held){if(n===9)return BT();if(n===5)return OT();if(n===2||n===4){Ht("ring"),fe("(It rings. Nobody picks up.)","",3,2);return}Ht("busy"),fe("(Engaged.)","",2,2)}})}}};var b1=()=>!_.held||l.wish!=null;async function OT(){Ht("ring"),fe("(It rings.)","",2.4,2);let n=!l.rang||l.real==="range"||l.siege;if(!await De(b1,n?4.6:11)){if(!n){N("crackle",{via:"phone",g:.5}),Ht("tone"),fe("(Nobody picks up.)","",3,2);return}if(!l.rang&&!l.siege)return l.missed=!1,l.ringing=!1,l.call=null,Lm(!0);if(l.real!=="range")return Am();Ht("open"),await E(.8),l.found.add("hut"),await hn("p_lee",.6)&&await hn(l.siege?"p_notme":"p_nine",.6)&&(await os(.7,.5),Fa())}}async function BT(){if(l.siege)return cs("dial");Ht("ring"),fe("(It rings.)","",2.4,2),!await De(b1,3.4)&&(Ht("open"),await E(.4),await hn("g_1",.5)&&(l.told&&!await hn("g_again",.4)||(await On("y_missing",.5),_.held&&(l.told=!0,await hn("g_book",.4),Fa()))))}function Zx(){if(!se.leeCover){let n=se.ravishape.clone();n.geometry=se.ravishape.geometry.clone();let e=n.geometry.attributes.position,t=new Float32Array(e.count),i=new Float32Array(e.count);for(let r=0;r<e.count;r++){let s=e.getX(r),a=e.getY(r),o=e.getZ(r);t[r]=a+.075*Math.exp(-((s+.36)**2/.12))*Math.max(0,Math.min(1,a/.05)),i[r]=.044*Math.min(1,Math.max(0,a/.21))*Math.exp(-((s-.23)**2/.105+o*o/.078))}n.userData={base:t,rise:i},n.scale.set(1,1,1),n.position.set(2.01,1.46,2.55),se.leeCover=n,ht.add(n)}se.leeCover.visible=!0,l.occupiedAt=ne.now}function zT(){let n=se.leeCover;if(!n?.visible||l.ended)return;let{base:e,rise:t}=n.userData,i=n.geometry.attributes.position,r=ne.now-l.occupiedAt,s=l.stolenAt==null?.5-.5*Math.cos(1.75*r):.5-.5*Math.cos(1.75*(l.stolenAt-l.occupiedAt)),a=l.stolenAt==null?s:s*Math.exp(-5*(ne.now-l.stolenAt));for(let o=0;o<i.count;o++)i.setY(o,e[o]+t[o]*a);i.needsUpdate=!0}var w1=n=>{c1(n),VT(),zT()};function VT(){let n=se.ravishape.visible?se.ravishape:se.ravicover;l.phase!=="night"||!n.visible||vc(n.scale.x-1)>.001||(n.scale.y=1+(l.bedBreath&&!l.still?.055*(.5+.5*wT(ne.now*1.55)):0))}var S1=n=>document.querySelector(n);function bc(n){Cv(n),w1(n),mx(n),tm(n),_.expo=qe.bright,tv(n),Tp(n),Ex(n),zx(ne.now),jv(n),$x(n),ov(n),Yu(n),zv(n)}var Nf=0;function M1(n){if(requestAnimationFrame(M1),window.HOLD){Nf=n;return}let e=(n-Nf)/1e3;ct.half&&e<.0265||(Nf=n,!ba.on&&(bc(Math.min(.05,e)),Hn.render(ht,me),Jg(e)))}function GT(){$r.addEventListener("pointerdown",n=>{n.preventDefault();try{$r.setPointerCapture(n.pointerId)}catch{}Wu(),jp(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),$r.addEventListener("pointermove",n=>Qp(n.pointerId,n.clientX,n.clientY)),$r.addEventListener("pointerup",n=>em(n.pointerId)),$r.addEventListener("pointercancel",n=>of(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Un.ctx&&Wu(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||$g());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])$r.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function HT(){let n=S1("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Hn.getContext())throw Error("webgl");Fv(),await Promise.all([Yg(i=>t(i*.95)),av(),uv(),hv()]),Mp(),Kv(),addEventListener("resize",()=>{vo(),ba.on&&Hn.render(ht,me)}),vo(),g1(async()=>{await Wu(),Xu(qe.sound)}),yc(),bc(1/60),Hn.compile(ht,me);for(let i in se)se[i].userData.v=se[i].visible,se[i].visible=!0;Hn.render(ht,me);for(let i in se)se[i].visible=se[i].userData.v;bc(1/60),Hn.render(ht,me),t(1),GT(),$r.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),S1("#load").classList.add("gone"),requestAnimationFrame(i=>{Nf=i,M1(i)}),Pa(),Ox()}catch(i){console.error(i),_u("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:L,E:W,wake:ls,awake:Bx,fist:Xe,match:{lay:Dr,slide:Us,carry:ex},hut:{show:La,pose:fr,chest:Da,evening:bf,recruit:Sx},endings:Sm,reveal:cs,glare:Dn,reach:pn,drop:di,G:l,W:_,U:Pe,V:de,rig:w,reset:Li,ST:at,world:Ep,obj:se,hand:Tt,cam:me,perf:ct,clock:ne,touch:im,saved:qe,save:hr,play:N,A:Un,fig:Nt,lightning:_c,frame:bc,title:yc,gl:Hn,scene:ht,async run(n,e=1/30){for(let t=0;t<n;t+=e)bc(e),await 0,await 0,await 0,await 0},draw:()=>Hn.render(ht,me)});HT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
