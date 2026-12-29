(()=>{var T1=Object.defineProperty;var Ff=(n,e)=>{for(var t in e)T1(n,t,{get:e[t],enumerable:!0})};var d0=0,dd=1,p0=2;var ol=1,m0=2,co=3,bs=0,si=1,ai=2,Qs=0,ho=1,ea=2,pd=3,md=4,g0=5;var ta=100,x0=101,v0=102,_0=103,y0=104,b0=200,w0=201,S0=202,M0=203,gd=204,xd=205,T0=206,A0=207,E0=208,R0=209,C0=210,I0=211,P0=212,L0=213,D0=214,Zc=0,Jc=1,$c=2,Qa=3,Kc=4,jc=5,Qc=6,eh=7,vd=0,N0=1,U0=2,br=0,_d=1,yd=2,bd=3,wd=4,Sd=5,Md=6,Td=7;var Ad=300,Yr=301,ws=302,ll=303,cl=304,eo=1e3,mr=1001,th=1002,on=1003,Sh=1004;var Ed=1005;var Bn=1006,F0=1007;var wr=1008;var Ti=1009,Rd=1010,Cd=1011,uo=1012,Mh=1013,ir=1014,Vi=1015,rr=1016,Th=1017,Ah=1018,na=1020,Id=35902,Pd=35899,Ld=1021,Dd=1022,Ai=1023,xr=1026,Sr=1027,Nd=1028,Eh=1029,Ss=1030,Rh=1031;var Ch=1033,hl=33776,ul=33777,fl=33778,dl=33779,Ih=35840,Ph=35841,Lh=35842,Dh=35843,Nh=36196,Uh=37492,Fh=37496,kh=37488,Oh=37489,pl=37490,Bh=37491,zh=37808,Vh=37809,Gh=37810,Hh=37811,Wh=37812,qh=37813,Xh=37814,Yh=37815,Zh=37816,Jh=37817,$h=37818,Kh=37819,jh=37820,Qh=37821,eu=36492,tu=36494,nu=36495,iu=36283,ru=36284,ml=36285,su=36286;var Wo=2300,nh=2301,Xc=2302,ad=2303,od=2400,ld=2401,cd=2402;var k0=3200;var Ud=0,O0=1,Gi="",wi="srgb",Js="srgb-linear",qo="linear",zt="srgb";var Yc=7680;var B0=519,z0=512,V0=513,G0=514,Fd=515,H0=516,W0=517,kd=518,Od=519,q0=35044;var Ms="300 es",Bi=2e3,Xo=2001;function A1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var E1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(E1.Float16Array=Float16Array);function R1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function X0(){let n=Yo("canvas");return n.style.display="block",n}var Vm={},to=null;function Bd(...n){let e="THREE."+n.shift();to?to("log",e,...n):console.log(e,...n)}function Y0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=Y0(n);let e="THREE."+n.shift();if(to)to("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Y0(n);let e="THREE."+n.shift();if(to)to("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function gr(...n){let e=n.join(" ");e in Vm||(Vm[e]=!0,et(...n))}function Z0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var J0={[Zc]:Zc,[$c]:Qc,[Kc]:Kc,[Qa]:jc,[Jc]:Jc,[Qc]:$c,[eh]:eh,[jc]:Qa},vr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},$n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kf=Math.PI/180,ih=180/Math.PI;function gl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[e&255]+$n[e>>8&255]+"-"+$n[e>>16&15|64]+$n[e>>24&255]+"-"+$n[t&63|128]+$n[t>>8&255]+"-"+$n[t>>16&255]+$n[t>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function C1(n,e){return(n%e+e)%e}function Of(n,e,t){return(1-t)*n+t*e}function au(n){return Math.pow(2,Math.floor(Math.log2(n)))}function zd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function I1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function P1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=zd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var qd=class qd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qd.prototype.isVector2=!0;var wt=qd,Kt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],f=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],w=s[a+3];if(d!==w||l!==u||h!==p||f!==g){let x=l*u+h*p+f*g+d*w;x<0&&(u=-u,p=-p,g=-g,w=-w,x=-x);let m=1-o;if(x<.9995){let M=Math.acos(x),I=Math.sin(M);m=Math.sin(m*M)/I,o=Math.sin(o*M)/I,l=l*m+u*o,h=h*m+p*o,f=f*m+g*o,d=d*m+w*o}else{l=l*m+u*o,h=h*m+p*o,f=f*m+g*o,d=d*m+w*o;let M=1/Math.sqrt(l*l+h*h+f*f+d*d);l*=M,h*=M,f*=M,d*=M}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],h=i[r+2],f=i[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*d+l*p-h*u,e[t+1]=l*g+f*u+h*d-o*p,e[t+2]=h*g+f*p+o*u-l*d,e[t+3]=f*g-o*d-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d+u*p*g;break;case"YZX":this._x=u*f*d+h*p*g,this._y=h*p*d+u*f*g,this._z=h*f*g-u*p*d,this._w=h*f*d-u*p*g;break;case"XZY":this._x=u*f*d-h*p*g,this._y=h*p*d-u*f*g,this._z=h*f*g+u*p*d,this._w=h*f*d+u*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+r*h-s*l,this._y=r*f+a*l+s*o-i*h,this._z=s*f+a*h+i*l-r*o,this._w=a*f-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Xd=class Xd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),f=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*h+a*d-o*f,this.y=i+l*f+o*h-s*d,this.z=r+l*d+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bf.copy(this).projectOnVector(e),this.sub(Bf)}reflect(e){return this.sub(Bf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xd.prototype.isVector3=!0;var V=Xd,Bf=new V,Gm=new Kt,Yd=class Yd{constructor(e,t,i,r,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],w=r[0],x=r[3],m=r[6],M=r[1],I=r[4],E=r[7],P=r[2],T=r[5],v=r[8];return s[0]=a*w+o*M+l*P,s[3]=a*x+o*I+l*T,s[6]=a*m+o*E+l*v,s[1]=h*w+f*M+d*P,s[4]=h*x+f*I+d*T,s[7]=h*m+f*E+d*v,s[2]=u*w+p*M+g*P,s[5]=u*x+p*I+g*T,s[8]=u*m+p*E+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*s*f+i*o*l+r*s*h-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],d=f*a-o*h,u=o*l-f*s,p=h*s-a*l,g=t*d+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=d*w,e[1]=(r*h-f*i)*w,e[2]=(o*i-r*a)*w,e[3]=u*w,e[4]=(f*t-r*l)*w,e[5]=(r*s-o*t)*w,e[6]=p*w,e[7]=(i*l-h*t)*w,e[8]=(a*t-i*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return gr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zf.makeScale(e,t)),this}rotate(e){return gr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zf.makeRotation(-e)),this}translate(e,t){return gr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yd.prototype.isMatrix3=!0;var tt=Yd,zf=new tt,Hm=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wm=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function L1(){let n={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===zt&&(r.r=Wr(r.r),r.g=Wr(r.g),r.b=Wr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(r.r=ja(r.r),r.g=ja(r.g),r.b=ja(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Gi?qo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Js]:{primaries:e,whitePoint:i,transfer:qo,toXYZ:Hm,fromXYZ:Wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:Hm,fromXYZ:Wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),n}var yt=L1();function Wr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ja(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ba,rh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ba===void 0&&(Ba=Yo("canvas")),Ba.width=e.width,Ba.height=e.height;let r=Ba.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ba}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Wr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Wr(t[i]/255)*255):t[i]=Wr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},D1=0,no=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=gl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Vf(r[a].image)):s.push(Vf(r[a]))}else s=Vf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Vf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var N1=0,Gf=new V,zn=class n extends vr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mr,r=mr,s=Bn,a=wr,o=Ai,l=Ti,h=n.DEFAULT_ANISOTROPY,f=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N1++}),this.uuid=gl(),this.name="",this.source=new no(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gf).x}get height(){return this.source.getSize(Gf).y}get depth(){return this.source.getSize(Gf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ad)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case eo:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case th:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case eo:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case th:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=Ad;zn.DEFAULT_ANISOTROPY=1;var Zd=class Zd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,h=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],w=l[2],x=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-w)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+w)<.1&&Math.abs(g+x)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,E=(p+1)/2,P=(m+1)/2,T=(f+u)/4,v=(d+w)/4,A=(g+x)/4;return I>E&&I>P?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=T/i,s=v/i):E>P?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=T/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=v/s,r=A/s),this.set(i,r,s,t),this}let M=Math.sqrt((x-g)*(x-g)+(d-w)*(d-w)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(d-w)/M,this.z=(u-f)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zd.prototype.isVector4=!0;var jt=Zd,sh=class extends vr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new zn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new no(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends sh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ah=class extends zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wh=class wh{constructor(e,t,i,r,s,a,o,l,h,f,d,u,p,g,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,f,d,u,p,g,w,x)}set(e,t,i,r,s,a,o,l,h,f,d,u,p,g,w,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=f,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=w,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/za.setFromMatrixColumn(e,0).length(),s=1/za.setFromMatrixColumn(e,1).length(),a=1/za.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,w=o*d;t[0]=l*f,t[4]=-l*d,t[8]=h,t[1]=p+g*h,t[5]=u-w*h,t[9]=-o*l,t[2]=w-u*h,t[6]=g+p*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,g=h*f,w=h*d;t[0]=u+w*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=w+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,g=h*f,w=h*d;t[0]=u-w*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=w-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,w=o*d;t[0]=l*f,t[4]=g*h-p,t[8]=u*h+w,t[1]=l*d,t[5]=w*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*h,g=o*l,w=o*h;t[0]=l*f,t[4]=w-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=p*d+g,t[10]=u-w*d}else if(e.order==="XZY"){let u=a*l,p=a*h,g=o*l,w=o*h;t[0]=l*f,t[4]=-d,t[8]=h*f,t[1]=u*d+w,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*f,t[10]=w*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(U1,e,F1)}lookAt(e,t,i){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),us.crossVectors(i,yi),us.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),us.crossVectors(i,yi)),us.normalize(),bc.crossVectors(yi,us),r[0]=us.x,r[4]=bc.x,r[8]=yi.x,r[1]=us.y,r[5]=bc.y,r[9]=yi.y,r[2]=us.z,r[6]=bc.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],w=i[6],x=i[10],m=i[14],M=i[3],I=i[7],E=i[11],P=i[15],T=r[0],v=r[4],A=r[8],B=r[12],N=r[1],O=r[5],J=r[9],z=r[13],q=r[2],K=r[6],ne=r[10],X=r[14],ae=r[3],$=r[7],oe=r[11],Ce=r[15];return s[0]=a*T+o*N+l*q+h*ae,s[4]=a*v+o*O+l*K+h*$,s[8]=a*A+o*J+l*ne+h*oe,s[12]=a*B+o*z+l*X+h*Ce,s[1]=f*T+d*N+u*q+p*ae,s[5]=f*v+d*O+u*K+p*$,s[9]=f*A+d*J+u*ne+p*oe,s[13]=f*B+d*z+u*X+p*Ce,s[2]=g*T+w*N+x*q+m*ae,s[6]=g*v+w*O+x*K+m*$,s[10]=g*A+w*J+x*ne+m*oe,s[14]=g*B+w*z+x*X+m*Ce,s[3]=M*T+I*N+E*q+P*ae,s[7]=M*v+I*O+E*K+P*$,s[11]=M*A+I*J+E*ne+P*oe,s[15]=M*B+I*z+E*X+P*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],w=e[7],x=e[11],m=e[15],M=l*p-h*u,I=o*p-h*d,E=o*u-l*d,P=a*p-h*f,T=a*u-l*f,v=a*d-o*f;return t*(w*M-x*I+m*E)-i*(g*M-x*P+m*T)+r*(g*I-w*P+m*v)-s*(g*E-w*T+x*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],h=e[6],f=e[10];return t*(a*f-o*h)-i*(s*f-o*l)+r*(s*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],w=e[13],x=e[14],m=e[15],M=t*o-i*a,I=t*l-r*a,E=t*h-s*a,P=i*l-r*o,T=i*h-s*o,v=r*h-s*l,A=f*w-d*g,B=f*x-u*g,N=f*m-p*g,O=d*x-u*w,J=d*m-p*w,z=u*m-p*x,q=M*z-I*J+E*O+P*N-T*B+v*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return e[0]=(o*z-l*J+h*O)*K,e[1]=(r*J-i*z-s*O)*K,e[2]=(w*v-x*T+m*P)*K,e[3]=(u*T-d*v-p*P)*K,e[4]=(l*N-a*z-h*B)*K,e[5]=(t*z-r*N+s*B)*K,e[6]=(x*E-g*v-m*I)*K,e[7]=(f*v-u*E+p*I)*K,e[8]=(a*J-o*N+h*A)*K,e[9]=(i*N-t*J-s*A)*K,e[10]=(g*T-w*E+m*M)*K,e[11]=(d*E-f*T-p*M)*K,e[12]=(o*B-a*O-l*A)*K,e[13]=(t*O-i*B+r*A)*K,e[14]=(w*I-g*P-x*M)*K,e[15]=(f*P-d*I+u*M)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,f=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,f*o+i,f*l-r*a,0,h*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,f=a+a,d=o+o,u=s*h,p=s*f,g=s*d,w=a*f,x=a*d,m=o*d,M=l*h,I=l*f,E=l*d,P=i.x,T=i.y,v=i.z;return r[0]=(1-(w+m))*P,r[1]=(p+E)*P,r[2]=(g-I)*P,r[3]=0,r[4]=(p-E)*T,r[5]=(1-(u+m))*T,r[6]=(x+M)*T,r[7]=0,r[8]=(g+I)*v,r[9]=(x-M)*v,r[10]=(1-(u+w))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=za.set(r[0],r[1],r[2]).length(),o=za.set(r[4],r[5],r[6]).length(),l=za.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ji.copy(this);let h=1/a,f=1/o,d=1/l;return ji.elements[0]*=h,ji.elements[1]*=h,ji.elements[2]*=h,ji.elements[4]*=f,ji.elements[5]*=f,ji.elements[6]*=f,ji.elements[8]*=d,ji.elements[9]*=d,ji.elements[10]*=d,t.setFromRotationMatrix(ji),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Bi,l=!1){let h=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),g,w;if(l)g=s/(a-s),w=a*s/(a-s);else if(o===Bi)g=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===Xo)g=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Bi,l=!1){let h=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),g,w;if(l)g=1/(a-s),w=a/(a-s);else if(o===Bi)g=-2/(a-s),w=-(a+s)/(a-s);else if(o===Xo)g=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wh.prototype.isMatrix4=!0;var Ot=wh,za=new V,ji=new Ot,U1=new V(0,0,0),F1=new V(1,1,1),us=new V,bc=new V,yi=new V,qm=new Ot,Xm=new Kt,ms=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],f=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return qm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xm.setFromEuler(this),this.setFromQuaternion(Xm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var io=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},k1=0,Ym=new V,Va=new Kt,Or=new Ot,wc=new V,zo=new V,O1=new V,B1=new Kt,Zm=new V(1,0,0),Jm=new V(0,1,0),$m=new V(0,0,1),Km={type:"added"},z1={type:"removed"},Ga={type:"childadded",child:null},Hf={type:"childremoved",child:null},Wf=!0,qf=!0,_r=class n extends vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ms,i=new Kt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new tt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=Wf,this.matrixWorldAutoUpdate=qf,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.multiply(Va),this}rotateOnWorldAxis(e,t){return Va.setFromAxisAngle(e,t),this.quaternion.premultiply(Va),this}rotateX(e){return this.rotateOnAxis(Zm,e)}rotateY(e){return this.rotateOnAxis(Jm,e)}rotateZ(e){return this.rotateOnAxis($m,e)}translateOnAxis(e,t){return Ym.copy(e).applyQuaternion(this.quaternion),this.position.add(Ym.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zm,e)}translateY(e){return this.translateOnAxis(Jm,e)}translateZ(e){return this.translateOnAxis($m,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Or.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wc.copy(e):wc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Or.lookAt(zo,wc,this.up):Or.lookAt(wc,zo,this.up),this.quaternion.setFromRotationMatrix(Or),r&&(Or.extractRotation(r.matrixWorld),Va.setFromRotationMatrix(Or),this.quaternion.premultiply(Va.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Km),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z1),Hf.child=e,this.dispatchEvent(Hf),Hf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Or.multiply(e.parent.matrixWorld)),e.applyMatrix4(Or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Km),Ga.child=e,this.dispatchEvent(Ga),Ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,O1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,B1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let d=l[h];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qf=e}};_r.DEFAULT_UP=new V(0,1,0);var Hr=class extends _r{constructor(){super(),this.isGroup=!0,this.type="Group"}},V1={type:"move"},ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let w of e.hand.values()){let x=t.getJointPose(w,i),m=this._getHandJoint(h,w);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(V1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Hr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},$0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Xf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=yt.workingColorSpace){if(e=C1(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Xf(a,s,e+1/3),this.g=Xf(a,s,e),this.b=Xf(a,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,t=wi){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wi){let i=$0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}copyLinearToSRGB(e){return this.r=ja(e.r),this.g=ja(e.g),this.b=ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wi){return yt.workingToColorSpace(Kn.copy(this),e),Math.round(Et(Kn.r*255,0,255))*65536+Math.round(Et(Kn.g*255,0,255))*256+Math.round(Et(Kn.b*255,0,255))}getHexString(e=wi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Kn.copy(this),t);let i=Kn.r,r=Kn.g,s=Kn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=wi){yt.workingToColorSpace(Kn.copy(this),e);let t=Kn.r,i=Kn.g,r=Kn.b;return e!==wi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(Ws),Qi.s===0&&(Qi.h=Ws.h),Ws.s===0&&(Ws.h=Qi.h);let i=Of(Qi.h,Ws.h,t),r=Of(Qi.s,Ws.s,t),s=Of(Qi.l,Ws.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new Pt;Pt.NAMES=$0;var Jo=class extends _r{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},er=new V,Br=new V,Yf=new V,zr=new V,Ha=new V,Wa=new V,jm=new V,Zf=new V,Jf=new V,$f=new V,Kf=new jt,jf=new jt,Qf=new jt,$o=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),er.subVectors(e,t),r.cross(er);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){er.subVectors(r,t),Br.subVectors(i,t),Yf.subVectors(e,t);let a=er.dot(er),o=er.dot(Br),l=er.dot(Yf),h=Br.dot(Br),f=Br.dot(Yf),d=a*h-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*l-o*f)*u,g=(a*f-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,zr)===null?!1:zr.x>=0&&zr.y>=0&&zr.x+zr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,zr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,zr.x),l.addScaledVector(a,zr.y),l.addScaledVector(o,zr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Kf.setScalar(0),jf.setScalar(0),Qf.setScalar(0),Kf.fromBufferAttribute(e,t),jf.fromBufferAttribute(e,i),Qf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Kf,s.x),a.addScaledVector(jf,s.y),a.addScaledVector(Qf,s.z),a}static isFrontFacing(e,t,i,r){return er.subVectors(i,t),Br.subVectors(e,t),er.cross(Br).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return er.subVectors(this.c,this.b),Br.subVectors(this.a,this.b),er.cross(Br).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Ha.subVectors(r,i),Wa.subVectors(s,i),Zf.subVectors(e,i);let l=Ha.dot(Zf),h=Wa.dot(Zf);if(l<=0&&h<=0)return t.copy(i);Jf.subVectors(e,r);let f=Ha.dot(Jf),d=Wa.dot(Jf);if(f>=0&&d<=f)return t.copy(r);let u=l*d-f*h;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Ha,a);$f.subVectors(e,s);let p=Ha.dot($f),g=Wa.dot($f);if(g>=0&&p<=g)return t.copy(s);let w=p*h-l*g;if(w<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(Wa,o);let x=f*g-p*d;if(x<=0&&d-f>=0&&p-g>=0)return jm.subVectors(s,r),o=(d-f)/(d-f+(p-g)),t.copy(r).addScaledVector(jm,o);let m=1/(x+w+u);return a=w*m,o=u*m,t.copy(i).addScaledVector(Ha,a).addScaledVector(Wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(tr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(tr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=tr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,tr):tr.fromBufferAttribute(s,a),tr.applyMatrix4(e.matrixWorld),this.expandByPoint(tr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sc.copy(i.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,tr),tr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vo),Mc.subVectors(this.max,Vo),qa.subVectors(e.a,Vo),Xa.subVectors(e.b,Vo),Ya.subVectors(e.c,Vo),!ed(G1,qa,Xa,Ya,Mc)))return!1;fs.subVectors(Xa,qa),ds.subVectors(Ya,Xa),qs.subVectors(qa,Ya);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-qs.z,qs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,qs.z,0,-qs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-qs.y,qs.x,0];return ed(t,qa,Xa,Ya,Mc)?(Tc.crossVectors(fs,ds),t=[Tc.x,Tc.y,Tc.z],ed(t,qa,Xa,Ya,Mc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vr=[new V,new V,new V,new V,new V,new V,new V,new V],tr=new V,Sc=new gs,qa=new V,Xa=new V,Ya=new V,fs=new V,ds=new V,qs=new V,Vo=new V,Mc=new V,Tc=new V,Xs=new V,G1=[1,0,0,0,1,0,0,0,1];function ed(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Xs.fromArray(n,s);let o=r.x*Math.abs(Xs.x)+r.y*Math.abs(Xs.y)+r.z*Math.abs(Xs.z),l=e.dot(Xs),h=t.dot(Xs),f=i.dot(Xs);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var Sn=new V,Ac=new wt,H1=0,Yt=class extends vr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=q0,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=e!==void 0?zd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):I1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):P1(e,this.array)}};var Ko=class extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jo=class extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zi=class extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}},W1=new gs,Go=new V,td=new V,so=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):W1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Go,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(td)),this.expandByPoint(Go.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q1=0,Oi=new Ot,nd=new _r,Za=new V,bi=new gs,Ho=new gs,dr=new V,Ec=new V,Rc=new V,ui=class n extends vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(A1(e)?jo:Ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,i){return Oi.makeTranslation(e,t,i),this.applyMatrix4(Oi),this}scale(e,t,i){return Oi.makeScale(e,t,i),this.applyMatrix4(Oi),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Za).negate(),this.translate(Za.x,Za.y,Za.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ec.addVectors(this.boundingBox.min,bi.min),Rc.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Ec),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new so);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ho.setFromBufferAttribute(o),this.morphTargetsRelative?(Ec.addVectors(bi.min,Ho.min),Rc.addVectors(bi.max,Ho.max),bi.expandByPoint(Ec),bi.expandByPoint(Rc)):(bi.expandByPoint(Ho.min),bi.expandByPoint(Ho.max))}bi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)dr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(dr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)dr.fromBufferAttribute(o,h),l&&(Za.fromBufferAttribute(e,h),dr.add(Za)),r=Math.max(r,i.distanceToSquared(dr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,l[B]=new V;let f=new V,d=new V,u=new V,p=new wt,g=new wt,w=new wt,x=new V,m=new V;function M(B,N,O){h[B]=h[N]=h[O]=1,f.fromBufferAttribute(i,B),d.fromBufferAttribute(i,N),u.fromBufferAttribute(i,O),p.fromBufferAttribute(s,B),g.fromBufferAttribute(s,N),w.fromBufferAttribute(s,O),d.sub(f),u.sub(f),g.sub(p),w.sub(p);let J=1/(g.x*w.y-w.x*g.y);isFinite(J)&&(x.copy(d).multiplyScalar(w.y).addScaledVector(u,-g.y).multiplyScalar(J),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-w.x).multiplyScalar(J),o[B].add(x),o[N].add(x),o[O].add(x),l[B].add(m),l[N].add(m),l[O].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let B=0,N=I.length;B<N;++B){let O=I[B],J=O.start,z=O.count;for(let q=J,K=Math.min(e.count,J+z);q<K;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let E=new V,P=new V,T=new V,v=new V;function A(B){T.fromBufferAttribute(r,B),v.copy(T);let N=o[B];E.copy(N),E.sub(T.multiplyScalar(T.dot(N))).normalize(),E.lengthSq()===0&&(Math.abs(v.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(v,E).normalize()),P.crossVectors(v,N);let J=P.dot(l[B])<0?-1:1;a.setXYZW(B,E.x,E.y,E.z,J)}for(let B=0,N=i.count;B<N;++B)h[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,h=new V,f=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),w=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,x),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,w),h.fromBufferAttribute(i,x),o.add(f),l.add(f),h.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dr.fromBufferAttribute(e,t),dr.normalize(),e.setXYZ(t,dr.x,dr.y,dr.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,d=o.normalized,u=new h.constructor(l.length*f),p=0,g=0;for(let w=0,x=l.length;w<x;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*f;for(let m=0;m<f;m++)u[g++]=h[p++]}return new Yt(u,f,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],h=e(l,i);t.setAttribute(o,h)}let s=this.morphAttributes;for(let o in s){let l=[],h=s[o];for(let f=0,d=h.length;f<d;f++){let u=h[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],d=s[h];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var id=new V,X1=new V,Y1=new tt,nr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=id.subVectors(i,t).cross(X1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(id),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Y1.getNormalMatrix(e),r=this.coplanarPoint(id).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Z1=0,$s=class extends vr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=gl(),this.name="",this.type="Material",this.blending=ho,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=xd,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new nr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new wt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new wt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Gr=new V,rd=new V,Cc=new V,Ic=new V,Qo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gr.copy(this.origin).addScaledVector(this.direction,t),Gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){rd.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Ic.copy(this.origin).sub(rd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Cc),o=Ic.dot(this.direction),l=-Ic.dot(Cc),h=Ic.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*l-o,u=a*o-l,g=s*f,d>=0)if(u>=-g)if(u<=g){let w=1/f;d*=w,u*=w,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+h}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+h):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+h):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+h);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(rd).addScaledVector(Cc,u),p}intersectSphere(e,t){if(e.radius<0)return null;Gr.subVectors(e.center,this.origin);let i=Gr.dot(this.direction),r=Gr.dot(Gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Gr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,w=t.y-a.y,x=t.z-a.z,m=i.x-a.x,M=i.y-a.y,I=i.z-a.z,E=Math.abs(l),P=Math.abs(h),T=Math.abs(f),v,A,B,N,O,J,z,q,K,ne,X,ae;if(E>=P&&E>=T?(B=l,J=d,K=g,ae=m,l>=0?(v=h,A=f,N=u,O=p,z=w,q=x,ne=M,X=I):(v=f,A=h,N=p,O=u,z=x,q=w,ne=I,X=M)):P>=T?(B=h,J=u,K=w,ae=M,h>=0?(v=f,A=l,N=p,O=d,z=x,q=g,ne=I,X=m):(v=l,A=f,N=d,O=p,z=g,q=x,ne=m,X=I)):(B=f,J=p,K=x,ae=I,f>=0?(v=l,A=h,N=d,O=u,z=g,q=w,ne=m,X=M):(v=h,A=l,N=u,O=d,z=w,q=g,ne=M,X=m)),B===0)return null;let $=v/B,oe=A/B,Ce=1/B,Ne=N-$*J,lt=O-oe*J,te=z-$*K,we=q-oe*K,Ue=ne-$*ae,qe=X-oe*ae,Me=Ue*we-qe*te,rt=Ne*qe-lt*Ue,un=te*lt-we*Ne;if(r){if(Me<0||rt<0||un<0)return null}else if((Me<0||rt<0||un<0)&&(Me>0||rt>0||un>0))return null;let Je=Me+rt+un;if(Je===0)return null;let Ut=Ce*(Me*J+rt*K+un*ae);return(Je>0?Ut<0:Ut>0)?null:this.at(Ut/Je,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ks=class extends $s{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qm=new Ot,Ys=new Qo,Pc=new so,e0=new V,Lc=new V,Dc=new V,Nc=new V,t0=new V,n0=new V,i0=new V,Uc=new wt,Fc=new wt,kc=new wt,sd=new jt,Oc=new jt,r0=new V,Bc=new V,nt=class extends _r{constructor(e=new ui,t=new Ks){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Oc.setScalar(0);for(let h=0,f=a.length;h<f;h++){let d=l[h];d!==0&&(sd.fromBufferAttribute(a[h],t),o?Oc.addScaledVector(sd,d):Oc.addScaledVector(sd.sub(i),d))}i.add(Oc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Ys.copy(e.ray).recast(e.near),!(Pc.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Pc,e0)===null||Ys.origin.distanceToSquared(e0)>(e.far-e.near)**2))&&(Qm.copy(s).invert(),Ys.copy(e.ray).applyMatrix4(Qm),!(i.boundingBox!==null&&Ys.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,w=u.length;g<w;g++){let x=u[g],m=a[x.materialIndex],M=Math.max(x.start,p.start),I=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let E=M,P=I;E<P;E+=3){let T=o.getX(E),v=o.getX(E+1),A=o.getX(E+2);r=zc(this,m,e,i,h,f,d,T,v,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let x=g,m=w;x<m;x+=3){let M=o.getX(x),I=o.getX(x+1),E=o.getX(x+2);r=zc(this,a,e,i,h,f,d,M,I,E),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,w=u.length;g<w;g++){let x=u[g],m=a[x.materialIndex],M=Math.max(x.start,p.start),I=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let E=M,P=I;E<P;E+=3){let T=E,v=E+1,A=E+2;r=zc(this,m,e,i,h,f,d,T,v,A),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let x=g,m=w;x<m;x+=3){let M=x,I=x+1,E=x+2;r=zc(this,a,e,i,h,f,d,M,I,E),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function J1(n,e,t,i,r,s,a,o){let l;if(e.side===si?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===bs,o),l===null)return null;Bc.copy(o),Bc.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Bc);return h<t.near||h>t.far?null:{distance:h,point:Bc.clone(),object:n}}function zc(n,e,t,i,r,s,a,o,l,h){n.getVertexAttribute("position",o,Lc),n.getVertexAttribute("position",l,Dc),n.getVertexAttribute("position",h,Nc);let f=J1(n,e,t,i,Lc,Dc,Nc,r0);if(f){let d=new V;$o.getBarycoord(r0,Lc,Dc,Nc,d),r&&(n.getVertexAttribute("uv",o,Uc),n.getVertexAttribute("uv",l,Fc),n.getVertexAttribute("uv",h,kc),f.uv=new wt().addScaledVector(Uc,d.x).addScaledVector(Fc,d.y).addScaledVector(kc,d.z)),s&&(n.getVertexAttribute("uv1",o,Uc),n.getVertexAttribute("uv1",l,Fc),n.getVertexAttribute("uv1",h,kc),f.uv1=new wt().addScaledVector(Uc,d.x).addScaledVector(Fc,d.y).addScaledVector(kc,d.z)),a&&(n.getVertexAttribute("normal",o,t0),n.getVertexAttribute("normal",l,n0),n.getVertexAttribute("normal",h,i0),f.normal=new V().addScaledVector(t0,d.x).addScaledVector(n0,d.y).addScaledVector(i0,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new V,materialIndex:0};$o.getNormal(Lc,Dc,Nc,u.normal),f.face=u,f.barycoord=d}return f}var ao=class extends zn{constructor(e=null,t=1,i=1,r,s,a,o,l,h=on,f=on,d,u){super(null,a,o,l,h,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=new so,$1=new wt(.5,.5),Vc=new V,js=class{constructor(e=new nr,t=new nr,i=new nr,r=new nr,s=new nr,a=new nr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Bi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],h=s[3],f=s[4],d=s[5],u=s[6],p=s[7],g=s[8],w=s[9],x=s[10],m=s[11],M=s[12],I=s[13],E=s[14],P=s[15];if(r[0].setComponents(h-a,p-f,m-g,P-M).normalize(),r[1].setComponents(h+a,p+f,m+g,P+M).normalize(),r[2].setComponents(h+o,p+d,m+w,P+I).normalize(),r[3].setComponents(h-o,p-d,m-w,P-I).normalize(),i)r[4].setComponents(l,u,x,E).normalize(),r[5].setComponents(h-l,p-u,m-x,P-E).normalize();else if(r[4].setComponents(h-l,p-u,m-x,P-E).normalize(),t===Bi)r[5].setComponents(h+l,p+u,m+x,P+E).normalize();else if(t===Xo)r[5].setComponents(l,u,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){Zs.center.set(0,0,0);let t=$1.distanceTo(e.center);return Zs.radius=.7071067811865476+t,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Vc.x=r.normal.x>0?e.max.x:e.min.x,Vc.y=r.normal.y>0?e.max.y:e.min.y,Vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s0=new Ot,oh=class n{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];s0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new js),i[r].setFromProjectionMatrix(s0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new js),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var el=class extends zn{constructor(e=[],t=Yr,i,r,s,a,o,l,h,f){super(e,t,i,r,s,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends zn{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qr=class extends zn{constructor(e,t,i=ir,r,s,a,o=on,l=on,h,f=xr,d=1){if(f!==xr&&f!==Sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new no(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends qr{constructor(e,t=ir,i=Yr,r,s,a=on,o=on,l,h=xr){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oo=class n extends ui{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],h=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new zi(h,3)),this.setAttribute("normal",new zi(f,3)),this.setAttribute("uv",new zi(d,2));function g(w,x,m,M,I,E,P,T,v,A,B){let N=E/v,O=P/A,J=E/2,z=P/2,q=T/2,K=v+1,ne=A+1,X=0,ae=0,$=new V;for(let oe=0;oe<ne;oe++){let Ce=oe*O-z;for(let Ne=0;Ne<K;Ne++){let lt=Ne*N-J;$[w]=lt*M,$[x]=Ce*I,$[m]=q,h.push($.x,$.y,$.z),$[w]=0,$[x]=0,$[m]=T>0?1:-1,f.push($.x,$.y,$.z),d.push(Ne/v),d.push(1-oe/A),X+=1}}for(let oe=0;oe<A;oe++)for(let Ce=0;Ce<v;Ce++){let Ne=u+Ce+K*oe,lt=u+Ce+K*(oe+1),te=u+(Ce+1)+K*(oe+1),we=u+(Ce+1)+K*oe;l.push(Ne,lt,we),l.push(lt,te,we),ae+=6}o.addGroup(p,ae,B),p+=ae,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var il=class n extends ui{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,f=l+1,d=e/o,u=t/l,p=[],g=[],w=[],x=[];for(let m=0;m<f;m++){let M=m*u-a;for(let I=0;I<h;I++){let E=I*d-s;g.push(E,-M,0),w.push(0,0,1),x.push(I/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let I=M+h*m,E=M+h*(m+1),P=M+1+h*(m+1),T=M+1+h*m;p.push(I,E,T),p.push(E,P,T)}this.setIndex(p),this.setAttribute("position",new zi(g,3)),this.setAttribute("normal",new zi(w,3)),this.setAttribute("uv",new zi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ia(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(a0(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(a0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=ia(n[t]);for(let r in i)e[r]=i[r]}return e}function a0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function K1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var K0={clone:ia,merge:jn},j1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yr=class extends $s{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=j1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Pt().setHex(r.value);break;case"v2":this.uniforms[i].value=new wt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xr=class extends yr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var lh=class extends $s{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=k0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends $s{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ja(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hh=class extends vs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:od,endingEnd:od}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ld:s=e,o=2*t-i;break;case cd:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ld:a=e,l=2*i-t;break;case cd:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),w=g*g,x=w*g,m=-u*x+2*u*w-u*g,M=(1+u)*x+(-1.5-2*u)*w+(-.5+u)*g+1,I=(-1-p)*x+(1.5+p)*w+.5*g,E=p*x-p*w;for(let P=0;P!==o;++P)s[P]=m*a[f+P]+M*a[h+P]+I*a[l+P]+E*a[d+P];return s}},uh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(r-t),d=1-f;for(let u=0;u!==o;++u)s[u]=a[h+u]*d+a[l+u]*f;return s}},fh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dh=class extends vs{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(r-t),w=1-g;for(let x=0;x!==o;++x)s[x]=a[h+x]*w+a[l+x]*g;return s}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let w=a[h+g],x=a[l+g],m=p*u+g*2,M=d[m],I=d[m+1],E=e*u+g*2,P=f[E],T=f[E+1],v=t_(i,t,M,P,r);s[g]=j0(v,w,I,T,x)}return s}};function j0(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function e_(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function t_(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=j0(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=e_(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ja(t,this.TimeBufferType),this.values=Ja(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ja(e.times,Array),values:Ja(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Gc(e.settings)&&(i.settings={inTangents:Ja(e.settings.inTangents,Array),outTangents:Ja(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case nh:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break;case ad:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return Xc;case this.InterpolantFactoryMethodBezier:return ad}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Gc(this.settings)&&(o0(this.settings.inTangents,e),o0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Gc(this.settings)&&(l0(this.settings.inTangents,e),l0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&R1(r))for(let o=0,l=r.length;o!==l;++o){let h=r[o];if(isNaN(h)){$e("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Xc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(r)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let w=t[d+g];if(w!==t[u+g]||w!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Gc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function o0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function l0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=nh;var _s=class extends Mi{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Wo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};ph.prototype.ValueTypeName="color";var mh=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};mh.prototype.ValueTypeName="number";var gh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),h=e*o;for(let f=h+o;h!==f;h+=4)Kt.slerpFlat(s,0,a,h-o,a,h,l);return s}},rl=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Mi{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Wo;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};xh.prototype.ValueTypeName="vector";var vh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],g=h[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Q0=new vh,_h=class{constructor(e){this.manager=e!==void 0?e:Q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_h.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hc=new V,Wc=new Kt,pr=new V,sl=class extends _r{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,Wc,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Wc,pr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Hc,Wc,pr),pr.x===1&&pr.y===1&&pr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Wc,pr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ps=new V,c0=new wt,h0=new wt,ri=class extends sl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ih*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(kf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ih*2*Math.atan(Math.tan(kf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,c0,h0),t.subVectors(h0,c0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(kf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yh=class extends sl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $a=-90,Ka=1,lo=class extends _r{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ri($a,Ka,e,t);r.layers=this.layers,this.add(r);let s=new ri($a,Ka,e,t);s.layers=this.layers,this.add(s);let a=new ri($a,Ka,e,t);a.layers=this.layers,this.add(a);let o=new ri($a,Ka,e,t);o.layers=this.layers,this.add(o);let l=new ri($a,Ka,e,t);l.layers=this.layers,this.add(l);let h=new ri($a,Ka,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let h of t)this.remove(h);if(e===Bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,h,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bh=class extends ri{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Gd="\\[\\]\\.:\\/",n_=new RegExp("["+Gd+"]","g"),Hd="[^"+Gd+"]",i_="[^"+Gd.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",Hd),s_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hd),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hd),l_=new RegExp("^"+r_+s_+a_+o_+"$"),c_=["material","materials","bones","map"],qc=["__proto__","constructor","prototype"],hd=class{constructor(e,t,i){let r=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(e){let t=l_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);c_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(qc.includes(i)||qc.includes(t.objectIndex)||qc.includes(r)||qc.includes(s)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=hd;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zT=new Float32Array(1);var u0=new Ot,al=class{constructor(e,t,i=0,r=1/0){this.ray=new Qo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return u0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(u0),this}intersectObject(e,t=!0,i=[]){return ud(e,this,i,t),i.sort(f0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)ud(e[r],this,i,t);return i.sort(f0),i}};function f0(n,e){return n.distance-e.distance}function ud(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)ud(s[a],e,t,!0)}}var Jd=class Jd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Jd.prototype.isMatrix2=!0;var fd=Jd;function Wd(n,e,t,i){let r=h_(i);switch(t){case Ld:return n*e;case Nd:return n*e/r.components*r.byteLength;case Eh:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case Rh:return n*e*2/r.components*r.byteLength;case Dd:return n*e*3/r.components*r.byteLength;case Ai:return n*e*4/r.components*r.byteLength;case Ch:return n*e*4/r.components*r.byteLength;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ph:case Dh:return Math.max(n,16)*Math.max(e,8)/4;case Ih:case Lh:return Math.max(n,8)*Math.max(e,8)/2;case Nh:case Uh:case kh:case Oh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fh:case pl:case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case iu:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ml:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(n){switch(n){case Ti:case Rd:return{byteLength:1,components:1};case uo:case Cd:case rr:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case ir:case Mh:case Vi:return{byteLength:4,components:1};case Id:case Pd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bg(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function f_(n){let e=new WeakMap;function t(l,h){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,f,d),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,f){let d=h.array,u=h.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,d);else{u.sort(r);let p=0;for(let g=1;g<u.length;g++){let w=u[p],x=u[g];x.start<=w.start+w.count+1?w.count=Math.max(w.count,x.start+x.count-w.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,w=u.length;g<w;g++){let x=u[g];n.bufferSubData(f,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(l,h){return l.start-h.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,h),f.version=l.version}}return{get:s,remove:a,update:o}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,__=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b_=`#ifdef USE_BATCHING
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
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,k_=`vec3 transformedNormal = objectNormal;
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
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",H_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q_=`#ifdef USE_GRADIENTMAP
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
}`,ey=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ty=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ny=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ry=`#ifdef USE_ANISOTROPY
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
#endif`,sy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,oy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cy=`PhysicalMaterial material;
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
#endif`,hy=`uniform sampler2D dfgLUT;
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
}`,uy=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,dy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,py=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,my=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_y=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,by=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wy=`#if defined( USE_POINTS_UV )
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
#endif`,Sy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,My=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ty=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Cy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Py=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ly=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uy=`#ifdef USE_NORMALMAP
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
#endif`,Fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,By=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$y=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ky=`float getShadowMask() {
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
}`,jy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,db=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`uniform float backgroundBlurriness;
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vb=`#include <common>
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
}`,_b=`#if DEPTH_PACKING == 3200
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
}`,yb=`#define DISTANCE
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
}`,bb=`#define DISTANCE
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mb=`uniform float scale;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Rb=`#define LAMBERT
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
}`,Cb=`#define LAMBERT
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
}`,Ib=`#define MATCAP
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
}`,Pb=`#define MATCAP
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
}`,Lb=`#define NORMAL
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
}`,Db=`#define NORMAL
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
}`,Nb=`#define PHONG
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
}`,Ub=`#define PHONG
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
}`,Fb=`#define STANDARD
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
}`,kb=`#define STANDARD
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
}`,Ob=`#define TOON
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
}`,Bb=`#define TOON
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
}`,zb=`uniform float size;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Gb=`#include <common>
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
}`,Hb=`uniform vec3 color;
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
}`,Wb=`uniform float rotation;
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
}`,qb=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:d_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:x_,alphatest_pars_fragment:v_,aomap_fragment:__,aomap_pars_fragment:y_,batching_pars_vertex:b_,batching_vertex:w_,begin_vertex:S_,beginnormal_vertex:M_,bsdfs:T_,iridescence_fragment:A_,bumpmap_pars_fragment:E_,clipping_planes_fragment:R_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:I_,clipping_planes_vertex:P_,color_fragment:L_,color_pars_fragment:D_,color_pars_vertex:N_,color_vertex:U_,common:F_,defaultnormal_vertex:k_,displacementmap_pars_vertex:O_,displacementmap_vertex:B_,emissivemap_fragment:z_,emissivemap_pars_fragment:V_,colorspace_fragment:G_,colorspace_pars_fragment:H_,envmap_fragment:W_,envmap_common_pars_fragment:q_,envmap_pars_fragment:X_,envmap_pars_vertex:Y_,envmap_physical_pars_fragment:ry,envmap_vertex:Z_,fog_vertex:J_,fog_pars_vertex:$_,fog_fragment:K_,fog_pars_fragment:j_,gradientmap_pars_fragment:Q_,lightmap_pars_fragment:ey,lights_lambert_fragment:ty,lights_lambert_pars_fragment:ny,lights_pars_begin:iy,lights_toon_fragment:sy,lights_toon_pars_fragment:ay,lights_phong_fragment:oy,lights_phong_pars_fragment:ly,lights_physical_fragment:cy,lights_physical_pars_fragment:hy,lights_fragment_begin:uy,lights_fragment_maps:fy,lights_fragment_end:dy,lightprobes_pars_fragment:py,logdepthbuf_fragment:my,logdepthbuf_pars_fragment:gy,logdepthbuf_pars_vertex:xy,logdepthbuf_vertex:vy,map_fragment:_y,map_pars_fragment:yy,map_particle_fragment:by,map_particle_pars_fragment:wy,metalnessmap_fragment:Sy,metalnessmap_pars_fragment:My,morphinstance_vertex:Ty,morphcolor_vertex:Ay,morphnormal_vertex:Ey,morphtarget_pars_vertex:Ry,morphtarget_vertex:Cy,normal_fragment_begin:Iy,normal_fragment_maps:Py,normal_pars_fragment:Ly,normal_pars_vertex:Dy,normal_vertex:Ny,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:Fy,clearcoat_normal_fragment_maps:ky,clearcoat_pars_fragment:Oy,iridescence_pars_fragment:By,opaque_fragment:zy,packing:Vy,premultiplied_alpha_fragment:Gy,project_vertex:Hy,dithering_fragment:Wy,dithering_pars_fragment:qy,roughnessmap_fragment:Xy,roughnessmap_pars_fragment:Yy,shadowmap_pars_fragment:Zy,shadowmap_pars_vertex:Jy,shadowmap_vertex:$y,shadowmask_pars_fragment:Ky,skinbase_vertex:jy,skinning_pars_vertex:Qy,skinning_vertex:eb,skinnormal_vertex:tb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:rb,tonemapping_pars_fragment:sb,transmission_fragment:ab,transmission_pars_fragment:ob,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:hb,worldpos_vertex:ub,background_vert:fb,background_frag:db,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:xb,depth_vert:vb,depth_frag:_b,distance_vert:yb,distance_frag:bb,equirect_vert:wb,equirect_frag:Sb,linedashed_vert:Mb,linedashed_frag:Tb,meshbasic_vert:Ab,meshbasic_frag:Eb,meshlambert_vert:Rb,meshlambert_frag:Cb,meshmatcap_vert:Ib,meshmatcap_frag:Pb,meshnormal_vert:Lb,meshnormal_frag:Db,meshphong_vert:Nb,meshphong_frag:Ub,meshphysical_vert:Fb,meshphysical_frag:kb,meshtoon_vert:Ob,meshtoon_frag:Bb,points_vert:zb,points_frag:Vb,shadow_vert:Gb,shadow_frag:Hb,sprite_vert:Wb,sprite_frag:qb},_l=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new el(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new oo(5,5,5),s=new yr({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Qs});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===wr&&(t.minFilter=Bn),new lo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},cu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lo(1,10,null),this._boxMesh=new nt(new oo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Yr||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hu(n,e,t){return new _l(n,{minFilter:wr,generateMipmaps:e,type:rr,colorSpace:Js,depthBuffer:t})}function po(n,e,t){return new yr({name:n,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:si,blending:Qs,depthTest:!1,depthWrite:!1})}function eg(n){return po(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function tg(n){return po(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xb=256,ng=256,Yb=512,jd=class{constructor(e){this._cubeMapGenerator=new cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(au(6/s),16),Xb),o=Math.min(2*a,ng),l=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(s*s-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=hu(a,!1,!1),i.texture.minFilter=Bn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zb());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Yr||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(au(r),ng),Yb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zb(){return po("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Tr={basic:{uniforms:jn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:jn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:jn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:jn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:jn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Pt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:jn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:jn([Re.points,Re.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:jn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:jn([Re.common,Re.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:jn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:jn([Re.sprite,Re.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:jn([Re.common,Re.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:jn([Re.lights,Re.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Tr.physical={uniforms:jn([Tr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var ou={r:0,b:0,g:0},Jb=new Ot,wg=new tt;wg.set(-1,0,0,0,1,0,0,0,1);function $b(n,e,t,i,r,s){let a=new Pt(0),o=r===!0?0:1,l,h,f=null,d=0,u=null,p=new WeakMap,g=null;function w(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let v=T.mapping;(v===Yr||v===ws||v===ll||v===cl)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=x(P):T=e.get(T)}return T}function x(P){let T=P.background,v=p.get(P);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(P,v));let A=P.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==A){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new jd(n)),v.renderTarget=g.fromTexture(T,A,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=A}return v.renderTarget.texture}function m(P){let T=!1,v=w(P);v===null?I(a,o):v&&v.isColor&&(I(v,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(P,T){let v=w(T);v&&v.isCubeTexture?(h===void 0&&(h=new nt(new oo(1,1,1),new yr({name:"BackgroundCubeMaterial",uniforms:ia(Tr.backgroundCube.uniforms),vertexShader:Tr.backgroundCube.vertexShader,fragmentShader:Tr.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,B,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(wg),h.material.toneMapped=yt.getTransfer(v.colorSpace)!==zt,(f!==v||d!==v.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new il(2,2),new yr({name:"BackgroundMaterial",uniforms:ia(Tr.background.uniforms),vertexShader:Tr.background.vertexShader,fragmentShader:Tr.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=yt.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function I(P,T){P.getRGB(ou,Vd(n)),t.buffers.color.setClear(ou.r,ou.g,ou.b,T,s)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,I(a,o)},render:m,addToRenderList:M,dispose:E}}function Kb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(O,J,z,q,K){let ne=!1,X=d(O,q,z,J);s!==X&&(s=X,h(s.object)),ne=p(O,q,z,K),ne&&g(O,q,z,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,E(O,J,z,q),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function d(O,J,z,q){let K=q.wireframe===!0,ne=i[J.id];ne===void 0&&(ne={},i[J.id]=ne);let X=O.isInstancedMesh===!0?O.id:0,ae=ne[X];ae===void 0&&(ae={},ne[X]=ae);let $=ae[z.id];$===void 0&&($={},ae[z.id]=$);let oe=$[K];return oe===void 0&&(oe=u(l()),$[K]=oe),oe}function u(O){let J=[],z=[],q=[];for(let K=0;K<t;K++)J[K]=0,z[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:z,attributeDivisors:q,object:O,attributes:{},index:null}}function p(O,J,z,q){let K=s.attributes,ne=J.attributes,X=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Ce=K[$],Ne=ne[$];if(Ne===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Ne=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Ne=O.instanceColor)),Ce===void 0||Ce.attribute!==Ne||Ne&&Ce.data!==Ne.data)return!0;X++}return s.attributesNum!==X||s.index!==q}function g(O,J,z,q){let K={},ne=J.attributes,X=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Ce=ne[$];Ce===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Ce=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Ce=O.instanceColor));let Ne={};Ne.attribute=Ce,Ce&&Ce.data&&(Ne.data=Ce.data),K[$]=Ne,X++}s.attributes=K,s.attributesNum=X,s.index=q}function w(){let O=s.newAttributes;for(let J=0,z=O.length;J<z;J++)O[J]=0}function x(O){m(O,0)}function m(O,J){let z=s.newAttributes,q=s.enabledAttributes,K=s.attributeDivisors;z[O]=1,q[O]===0&&(n.enableVertexAttribArray(O),q[O]=1),K[O]!==J&&(n.vertexAttribDivisor(O,J),K[O]=J)}function M(){let O=s.newAttributes,J=s.enabledAttributes;for(let z=0,q=J.length;z<q;z++)J[z]!==O[z]&&(n.disableVertexAttribArray(z),J[z]=0)}function I(O,J,z,q,K,ne,X){X===!0?n.vertexAttribIPointer(O,J,z,K,ne):n.vertexAttribPointer(O,J,z,q,K,ne)}function E(O,J,z,q){w();let K=q.attributes,ne=z.getAttributes(),X=J.defaultAttributeValues;for(let ae in ne){let $=ne[ae];if($.location>=0){let oe=K[ae];if(oe===void 0&&(ae==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),ae==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let Ce=oe.normalized,Ne=oe.itemSize,lt=e.get(oe);if(lt===void 0)continue;let te=lt.buffer,we=lt.type,Ue=lt.bytesPerElement,qe=we===n.INT||we===n.UNSIGNED_INT||oe.gpuType===Mh;if(oe.isInterleavedBufferAttribute){let Me=oe.data,rt=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,un=oe.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Je=0;Je<$.locationSize;Je++)m($.location+Je,Me.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Je=0;Je<$.locationSize;Je++)x($.location+Je);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Je=0;Je<$.locationSize;Je++)I($.location+Je,Ne/$.locationSize,we,Ce,rt*Ue,(un+Ne/$.locationSize*Je)*Ue,qe)}else{if(oe.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)m($.location+Me,oe.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Me=0;Me<$.locationSize;Me++)x($.location+Me);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Me=0;Me<$.locationSize;Me++)I($.location+Me,Ne/$.locationSize,we,Ce,Ne*Ue,Ne/$.locationSize*Me*Ue,qe)}}else if(X!==void 0){let Ce=X[ae];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv($.location,Ce);break;case 3:n.vertexAttrib3fv($.location,Ce);break;case 4:n.vertexAttrib4fv($.location,Ce);break;default:n.vertexAttrib1fv($.location,Ce)}}}}M()}function P(){B();for(let O in i){let J=i[O];for(let z in J){let q=J[z];for(let K in q){let ne=q[K];for(let X in ne)f(ne[X].object),delete ne[X];delete q[K]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let J=i[O.id];for(let z in J){let q=J[z];for(let K in q){let ne=q[K];for(let X in ne)f(ne[X].object),delete ne[X];delete q[K]}}delete i[O.id]}function v(O){for(let J in i){let z=i[J];for(let q in z){let K=z[q];if(K[O.id]===void 0)continue;let ne=K[O.id];for(let X in ne)f(ne[X].object),delete ne[X];delete K[O.id]}}}function A(O){for(let J in i){let z=i[J],q=O.isInstancedMesh===!0?O.id:0,K=z[q];if(K!==void 0){for(let ne in K){let X=K[ne];for(let ae in X)f(X[ae].object),delete X[ae];delete K[ne]}delete z[q],Object.keys(z).length===0&&delete i[J]}}}function B(){N(),a=!0,s!==r&&(s=r,h(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:w,enableAttribute:x,disableUnusedAttributes:M}}function jb(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Qb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ai&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Ti&&v!==Vi&&!A&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(et("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:E,maxSamples:P,samples:T}}function ew(n){let e=this,t=null,i=0,r=!1,s=!1,a=new nr,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,w=d.clipIntersection,x=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!x)s?f(null):h();else{let M=s?0:i,I=M*4,E=m.clippingState||null;l.value=E,E=f(g,u,I,p);for(let P=0;P!==I;++P)E[P]=t[P];m.clippingState=E,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let w=d!==null?d.length:0,x=null;if(w!==0){if(x=l.value,g!==!0||x===null){let m=p+w*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<m)&&(x=new Float32Array(m));for(let I=0,E=p;I!==w;++I,E+=4)a.copy(d[I]).applyMatrix4(M,o),a.normal.toArray(x,E),x[E+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}var ig=256,tw=3,nw=20,Sg=256,Mg=16,iw=3,rw=new V,sw=new Pt,uu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=rw}=s,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(sw));let x=new lo(i,r,f);return x.position.copy(o),x.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=w,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ig,au(e))}_fromTexture(e,t){e.mapping===Yr||e.mapping===ws?this._setSize(e.image.length===0?ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=hu(e,!1,!1),i=Math.log2(e)-tw;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aw(),this._integrationMaterial=ow());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Mg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-iw)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Sg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lw());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function aw(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function ow(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Mg}},`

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
	`)}function lw(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nw}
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
	`)}function cw(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===ll||p===cl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let w=new _l(g.height);return w.fromEquirectangularTexture(n,u),e.set(u,w),u.addEventListener("dispose",h),o(w.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===ll||p===cl,w=p===Yr||p===ws;if(g||w){let x=t.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new uu(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return g&&M&&M.height>0||w&&M&&l(M)?(i===null&&(i=new uu(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,p){return p===ll?u.mapping=Yr:p===cl&&(u.mapping=ws),u}function l(u){let p=0,g=6;for(let w=0;w<g;w++)u[w]!==void 0&&p++;return p===g}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function hw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&gr("WebGLRenderer: "+i+" extension not supported."),r}}}function uw(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let w=s.get(g);w&&(e.remove(w),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function f(g){let w=g.attributes;for(let x in w)e.update(w[x],n.ARRAY_BUFFER)}function d(g){let w=g.index,x=g.attributes.position,m=0;if(x===void 0)return;let M=w!==null?w.count:x.count-1,I=x.count>=65535?jo:Ko,E=new I(Math.ceil(M/3)*6,1),P=E.array;if(w!==null){let v=w.array;m=w.version;for(let A=0,B=0;A<M;A+=3){let N=v[A+0],O=v[A+1],J=v[A+2];P[B++]=N,P[B++]=O,P[B++]=O,P[B++]=J,P[B++]=J,P[B++]=N}}else{m=x.version;for(let v=0,A=0;v<M;v+=3){let B=v+0,N=v+1,O=v+2;P[A++]=B,P[A++]=N,P[A++]=N,P[A++]=O,P[A++]=O,P[A++]=B}}E.version=m;let T=s.get(g);T&&e.remove(T),s.set(g,E)}function u(g){let w=s.get(g);if(w){let x=g.index;x!==null&&w.version<x.version&&d(g)}else d(g);return s.get(g)}function p(){for(let g in r){let w=r[g].deref();w!==void 0&&l(w)}}return{get:h,update:f,getWireframeAttribute:u,dispose:p}}function fw(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let w=0;for(let x=0;x<p;x++)w+=u[x];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function dw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function pw(n,e,t){let i=new WeakMap,r=new jt;function s(a,o,l){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let B=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),w===!0&&(I=3);let E=o.attributes.position.count*I,P=1;E>e.maxTextureSize&&(P=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let T=new Float32Array(E*P*4*d),v=new Zo(T,E,P,d);v.type=Vi,v.needsUpdate=!0;let A=I*4;for(let N=0;N<d;N++){let O=x[N],J=m[N],z=M[N],q=E*P*4*N;for(let K=0;K<O.count;K++){let ne=K*A;p===!0&&(r.fromBufferAttribute(O,K),T[q+ne+0]=r.x,T[q+ne+1]=r.y,T[q+ne+2]=r.z,T[q+ne+3]=0),g===!0&&(r.fromBufferAttribute(J,K),T[q+ne+4]=r.x,T[q+ne+5]=r.y,T[q+ne+6]=r.z,T[q+ne+7]=0),w===!0&&(r.fromBufferAttribute(z,K),T[q+ne+8]=r.x,T[q+ne+9]=r.y,T[q+ne+10]=r.z,T[q+ne+11]=z.itemSize===4?r.w:1)}}u={count:d,texture:v,size:new wt(E,P)},i.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let w=0;w<h.length;w++)p+=h[w];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function mw(n,e,t,i,r){let s=new WeakMap;function a(h){let f=r.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function o(){s=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var gw={[_d]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[bd]:"CINEON_TONE_MAPPING",[wd]:"ACES_FILMIC_TONE_MAPPING",[Md]:"AGX_TONE_MAPPING",[Td]:"NEUTRAL_TONE_MAPPING",[Sd]:"CUSTOM_TONE_MAPPING"};function xw(n,e,t,i,r,s){let a=new Si(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,f=new ui;f.setAttribute("position",new zi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new zi([0,2,0,0,2,0],2));let d=new Xr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(f,d),p=new yh(-1,1,1,-1,0,1),g=null,w=null,x=!1,m,M=null,I=[],E=!1,P=performance.now();this.setSize=function(T,v){a.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let A=0;A<I.length;A++){let B=I[A];B.setSize&&B.setSize(T,v)}},this.setEffects=function(T){I=T,E=I.length>0&&I[0].isRenderPass===!0;let v=a.width,A=a.height;I.length>0&&o===null&&(o=new Si(v,A,{type:rr,depthBuffer:!1,stencilBuffer:!1}),l=new Si(v,A,{type:rr,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&I.some(N=>N.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&h===null&&(h=new qr(v,A),s===!0&&(h.format=Sr,h.type=na)),a.dispose(),a.depthTexture=B?h:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let N=0;N<I.length;N++){let O=I[N];O.setSize&&O.setSize(v,A),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(T,v){if(x||T.toneMapping===br&&I.length===0)return!1;if(M=v,v!==null){let A=v.width,B=v.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return E===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=br,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=m,x=!0;let v=performance.now(),A=(v-P)/1e3;P=v;let B=a,N=o;for(let O=0;O<I.length;O++){let J=I[O];J.enabled!==!1&&(J.render(T,N,B,A),J.needsSwap!==!1&&(B=N,N=N===o?l:o))}if(g!==T.outputColorSpace||w!==T.toneMapping){g=T.outputColorSpace,w=T.toneMapping,d.defines={},yt.getTransfer(g)===zt&&(d.defines.SRGB_TRANSFER="");let O=gw[w];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(M),T.render(u,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}var Tg=new zn,Ag=new qr(1,1),Eg=new tl(1),Rg=new Zo,Cg=new ah,Ig=new el,rg=[],sg=[],ag=new Float32Array(16),og=new Float32Array(9),lg=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=rg[r];if(s===void 0&&(s=new Float32Array(r),rg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function du(n,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _w(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function bw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function ww(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;lg.set(i),n.uniformMatrix2fv(this.addr,!1,lg),En(t,i)}}function Sw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;og.set(i),n.uniformMatrix3fv(this.addr,!1,og),En(t,i)}}function Mw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;ag.set(i),n.uniformMatrix4fv(this.addr,!1,ag),En(t,i)}}function Tw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function Ew(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function Rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function Cw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function Pw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function Lw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function pu(n){return n.version===0&&(n.compareFunction=Od,n.needsUpdate=!0),n}function Dw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=pu(Ag):s=Tg,t.setTexture2D(e||s,r)}function Nw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Cg,r)}function Uw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=pu(Eg):s=Ig,t.setTextureCube(e||s,r)}function Fw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Rg,r)}function kw(n){switch(n){case 5126:return vw;case 35664:return _w;case 35665:return yw;case 35666:return bw;case 35674:return ww;case 35675:return Sw;case 35676:return Mw;case 5124:case 35670:return Tw;case 35667:case 35671:return Aw;case 35668:case 35672:return Ew;case 35669:case 35673:return Rw;case 5125:return Cw;case 36294:return Iw;case 36295:return Pw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Uw;case 36289:case 36303:case 36311:case 36292:return Fw}}function Ow(n,e){n.uniform1fv(this.addr,e)}function Bw(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function zw(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function Vw(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function Gw(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Hw(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ww(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qw(n,e){n.uniform1iv(this.addr,e)}function Xw(n,e){n.uniform2iv(this.addr,e)}function Yw(n,e){n.uniform3iv(this.addr,e)}function Zw(n,e){n.uniform4iv(this.addr,e)}function Jw(n,e){n.uniform1uiv(this.addr,e)}function $w(n,e){n.uniform2uiv(this.addr,e)}function Kw(n,e){n.uniform3uiv(this.addr,e)}function jw(n,e){n.uniform4uiv(this.addr,e)}function Qw(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=pu(Ag):a=Tg;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function eS(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Cg,s[a])}function tS(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pu(Eg):a=Ig;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function nS(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Rg,s[a])}function iS(n){switch(n){case 5126:return Ow;case 35664:return Bw;case 35665:return zw;case 35666:return Vw;case 35674:return Gw;case 35675:return Hw;case 35676:return Ww;case 5124:case 35670:return qw;case 35667:case 35671:return Xw;case 35668:case 35672:return Yw;case 35669:case 35673:return Zw;case 5125:return Jw;case 36294:return $w;case 36295:return Kw;case 36296:return jw;case 35678:case 36198:case 36298:case 36306:case 35682:return Qw;case 35679:case 36299:case 36307:return eS;case 35680:case 36300:case 36308:case 36293:return tS;case 36289:case 36303:case 36311:case 36292:return nS}}var Qd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kw(t.type)}},ep=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iS(t.type)}},tp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},$d=/(\w+)(\])?(\[|\.)?/g;function cg(n,e){n.seq.push(e),n.map[e.id]=e}function rS(n,e,t){let i=n.name,r=i.length;for($d.lastIndex=0;;){let s=$d.exec(i),a=$d.lastIndex,o=s[1],l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){cg(t,h===void 0?new Qd(o,n,e):new ep(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new tp(o),cg(t,d)),t=d}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);rS(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function hg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var sS=37297,aS=0;function oS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var ug=new tt;function lS(n){yt._getMatrix(ug,yt.workingColorSpace,n);let e=`mat3( ${ug.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(n)){case qo:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+oS(n.getShaderSource(e),o)}else return s}function cS(n,e){let t=lS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hS={[_d]:"Linear",[yd]:"Reinhard",[bd]:"Cineon",[wd]:"ACESFilmic",[Md]:"AgX",[Td]:"Neutral",[Sd]:"Custom"};function uS(n,e){let t=hS[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lu=new V;function fS(){yt.getLuminanceCoefficients(lu);let n=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function pS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function mS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vl(n){return n!==""}function dg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function pg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gS=/^[ \t]*#include +<([\w\d./]+)>/gm;function np(n){return n.replace(gS,xS)}function xS(n,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return np(t)}var vS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(n){return n.replace(vS,_S)}function _S(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function gg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var yS={[ol]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function bS(n){return yS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wS={[ws]:"ENVMAP_MODE_REFRACTION"};function SS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":wS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var MS={[vd]:"ENVMAP_BLENDING_MULTIPLY",[N0]:"ENVMAP_BLENDING_MIX",[U0]:"ENVMAP_BLENDING_ADD"};function TS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":MS[n.combine]||"ENVMAP_BLENDING_NONE"}function AS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bS(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=SS(t),d=TS(t),u=dS(t),p=pS(s),g=r.createProgram(),w,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vl).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vl).join(`
`),x.length>0&&(x+=`
`)):(w=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),x=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==br?"#define TONE_MAPPING":"",t.toneMapping!==br?gt.tonemapping_pars_fragment:"",t.toneMapping!==br?uS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,cS("linearToOutputTexel",t.outputColorSpace),fS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vl).join(`
`)),a=np(a),a=dg(a,t),a=pg(a,t),o=np(o),o=dg(o,t),o=pg(o,t),a=mg(a),o=mg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===Ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+w+a,I=m+x+o,E=hg(r,r.VERTEX_SHADER,M),P=hg(r,r.FRAGMENT_SHADER,I);r.attachShader(g,E),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(N){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(g)||"",J=r.getShaderInfoLog(E)||"",z=r.getShaderInfoLog(P)||"",q=O.trim(),K=J.trim(),ne=z.trim(),X=!0,ae=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,E,P);else{let $=fg(r,E,"vertex"),oe=fg(r,P,"fragment");$e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+$+`
`+oe)}else q!==""?et("WebGLProgram: Program Info Log:",q):(K===""||ne==="")&&(ae=!1);ae&&(N.diagnostics={runnable:X,programLog:q,vertexShader:{log:K,prefix:w},fragmentShader:{log:ne,prefix:x}})}r.deleteShader(E),r.deleteShader(P),v=new fo(r,g),A=mS(r,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,sS)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=aS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=P,this}var ES=0,ip=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rp(e),t.set(e,i)),i}},rp=class{constructor(e){this.id=ES++,this.code=e,this.usedTimes=0}};function RS(n){return n===Ss||n===pl||n===ml}function CS(n,e,t,i,r,s){let a=new io,o=new ip,l=new Set,h=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,A,B,N,O,J){let z=N.fog,q=O.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||K,ne),ae=u[v.type],$=i.precision;v.precision!==null&&($=i.getMaxPrecision(v.precision),$!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",$,"instead."));let oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ce=oe!==void 0?oe.length:0,Ne=0;q.morphAttributes.position!==void 0&&(Ne=1),q.morphAttributes.normal!==void 0&&(Ne=2),q.morphAttributes.color!==void 0&&(Ne=3);let lt,te,we,Ue;if(ae){let Ae=Tr[ae];lt=Ae.vertexShader,te=Ae.fragmentShader}else{lt=v.vertexShader,te=v.fragmentShader;let Ae=o.getVertexShaderStage(v),mt=o.getFragmentShaderStage(v);o.update(v,Ae,mt),we=Ae.id,Ue=mt.id}let qe=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),rt=O.isInstancedMesh===!0,un=O.isBatchedMesh===!0,Je=!!v.map,Ut=!!v.matcap,Ht=!!X,Tt=Ht&&X.isPMREMTexture===!0,kn=!!v.aoMap,fn=!!v.lightMap,Ni=!!v.bumpMap&&v.wireframe===!1,en=!!v.normalMap,Ji=!!v.displacementMap,On=!!v.emissiveMap,_i=!!v.metalnessMap,Ui=!!v.roughnessMap,Fi=v.anisotropy>0,k=v.clearcoat>0,ki=v.diffuseRoughness>0,tn=v.dispersion>0,nn=v.retroreflectivity>0,ve=v.iridescence>0,Mn=v.sheen>0,Ke=v.transmission>0,st=Fi&&!!v.anisotropyMap,C=k&&!!v.clearcoatMap,y=k&&!!v.clearcoatNormalMap,G=k&&!!v.clearcoatRoughnessMap,le=ki&&!!v.diffuseRoughnessMap,ie=ve&&!!v.iridescenceMap,ge=ve&&!!v.iridescenceThicknessMap,_e=Mn&&!!v.sheenColorMap,Q=Mn&&!!v.sheenRoughnessMap,ee=!!v.specularMap,xe=!!v.specularColorMap,ke=!!v.specularIntensityMap,D=Ke&&!!v.transmissionMap,j=Ke&&!!v.thicknessMap,ce=!!v.gradientMap,pe=!!v.alphaMap,Se=v.alphaTest>0,Te=!!v.alphaHash,je=!!v.extensions,he=br;v.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(he=n.toneMapping);let ut=Tt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,He={shaderID:ae,shaderType:v.type,shaderName:v.name,vertexShader:lt,fragmentShader:te,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Ue,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:$,batching:un,batchingColor:un&&O._colorsTexture!==null,instancing:rt,instancingColor:rt&&O.instanceColor!==null,instancingMorph:rt&&O.morphTexture!==null,outputColorSpace:qe===null?n.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Je,matcap:Ut,envMap:Ht,envMapMode:Ht&&X.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?ut.length-1:null,envMapSize:Tt?ut[0].width:null,aoMap:kn,lightMap:fn,bumpMap:Ni,normalMap:en,displacementMap:Ji,emissiveMap:On,normalMapObjectSpace:en&&v.normalMapType===O0,normalMapTangentSpace:en&&v.normalMapType===Ud,packedNormalMap:en&&v.normalMapType===Ud&&RS(v.normalMap.format),metalnessMap:_i,roughnessMap:Ui,anisotropy:Fi,anisotropyMap:st,clearcoat:k,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:ki,diffuseRoughnessMap:le,dispersion:tn,retroreflection:nn,iridescence:ve,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:Mn,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:xe,specularIntensityMap:ke,transmission:Ke,transmissionMap:D,thicknessMap:j,gradientMap:ce,opaque:v.transparent===!1&&v.blending===ho&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:Te,combine:v.combine,mapUv:Je&&p(v.map.channel),aoMapUv:kn&&p(v.aoMap.channel),lightMapUv:fn&&p(v.lightMap.channel),bumpMapUv:Ni&&p(v.bumpMap.channel),normalMapUv:en&&p(v.normalMap.channel),displacementMapUv:Ji&&p(v.displacementMap.channel),emissiveMapUv:On&&p(v.emissiveMap.channel),metalnessMapUv:_i&&p(v.metalnessMap.channel),roughnessMapUv:Ui&&p(v.roughnessMap.channel),anisotropyMapUv:st&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(v.sheenRoughnessMap.channel),specularMapUv:ee&&p(v.specularMap.channel),specularColorMapUv:xe&&p(v.specularColorMap.channel),specularIntensityMapUv:ke&&p(v.specularIntensityMap.channel),transmissionMapUv:D&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:pe&&p(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(en||Fi),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(Je||pe),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&en===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Ne,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Je&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:On&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ai,flipSided:v.side===si,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||un)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function w(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)A.push(B),A.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(A,v),m(A,v)),A.push(v.customProgramCacheKey),A.join()}function x(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function m(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let A=u[v.type],B;if(A){let N=Tr[A];B=K0.clone(N.uniforms)}else B=v.uniforms;return B}function I(v,A){let B=f.get(A);return B!==void 0?++B.usedTimes:(B=new AS(n,A,v,r),h.push(B),f.set(A,B)),B}function E(v){if(--v.usedTimes===0){let A=h.indexOf(v);h[A]=h[h.length-1],h.pop(),f.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:M,acquireProgram:I,releaseProgram:E,releaseShaderCache:P,programs:h,dispose:T}}function IS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function PS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function xg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,w,x,m){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:w,renderOrder:u.renderOrder,z:x,group:m},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=a(u),M.groupOrder=w,M.renderOrder=u.renderOrder,M.z=x,M.group=m),e++,M}function l(u,p,g,w,x,m,M){M.reversedDepth===!0&&(x=-x);let I=o(u,p,g,w,x,m);g.transmission>0?i.push(I):g.transparent===!0?r.push(I):t.push(I)}function h(u,p,g,w,x,m){let M=o(u,p,g,w,x,m);g.transmission>0?i.unshift(M):g.transparent===!0?r.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||PS),i.length>1&&i.sort(p||xg),r.length>1&&r.sort(p||xg)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:h,finish:d,sort:f}}function LS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new vg,n.set(i,[a])):r>=s.length?(a=new vg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function DS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Pt};break;case"SpotLight":t={position:new V,direction:new V,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":t={color:new Pt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function NS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var US=0;function FS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kS(n){let e=new DS,t=NS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Ot,a=new Ot;function o(h){let f=0,d=0,u=0,p=0,g=0,w=0,x=0,m=0,M=0,I=0,E=0,P=0,T=0,v=0,A=0,B=0;h.sort(FS);for(let O=0,J=h.length;O<J;O++){let z=h[O],q=z.color,K=z.intensity,ne=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ss?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*K,d+=q.g*K,u+=q.b*K;else if(z.isSunLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=oe,i.sunShadowMap[g]=X;let Ce=$.getViewportCount();for(let Ne=0;Ne<Ce;Ne++)i.sunShadowMatrix[w+Ne]=$.getMatrix(Ne),i.sunShadowCascade[w+Ne]=$._cascadeData[Ne];w+=Ce,g++}i.sun[p]=ae,p++}else if(z.isDirectionalLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.directionalShadow[x]=oe,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=z.shadow.matrix,P++}i.directional[x]=ae,x++}else if(z.isSpotLight){let ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(q).multiplyScalar(K),ae.distance=ne,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,i.spot[M]=ae;let $=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,$.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[M]=$.matrix,z.castShadow){let oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.spotShadow[M]=oe,i.spotShadowMap[M]=X,v++}M++}else if(z.isRectAreaLight){let ae=e.get(z);ae.color.copy(q).multiplyScalar(K),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),i.rectArea[I]=ae,I++}else if(z.isPointLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,oe.shadowCameraNear=$.camera.near,oe.shadowCameraFar=$.camera.far,i.pointShadow[m]=oe,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=z.shadow.matrix,T++}i.point[m]=ae,m++}else if(z.isHemisphereLight){let ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(K),ae.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[E]=ae,E++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;(N.sunLength!==p||N.directionalLength!==x||N.pointLength!==m||N.spotLength!==M||N.rectAreaLength!==I||N.hemiLength!==E||N.numSunShadows!==g||N.numDirectionalShadows!==P||N.numPointShadows!==T||N.numSpotShadows!==v||N.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=x,i.spot.length=M,i.rectArea.length=I,i.point.length=m,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,N.sunLength=p,N.directionalLength=x,N.pointLength=m,N.spotLength=M,N.rectAreaLength=I,N.hemiLength=E,N.numSunShadows=g,N.numDirectionalShadows=P,N.numPointShadows=T,N.numSpotShadows=v,N.numSpotMaps=A,i.version=US++)}function l(h,f){let d=0,u=0,p=0,g=0,w=0,x=0,m=f.matrixWorldInverse;for(let M=0,I=h.length;M<I;M++){let E=h[M];if(E.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),d++}else if(E.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),u++}else if(E.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),g++}else if(E.isRectAreaLight){let P=i.rectArea[w];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(E.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(E.width*.5,0,0),P.halfHeight.set(0,E.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),w++}else if(E.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(E.matrixWorld),P.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){let P=i.hemi[x];P.direction.setFromMatrixPosition(E.matrixWorld),P.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function _g(n){let e=new kS(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function OS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new _g(n),e.set(r,[o])):s>=a.length?(o=new _g(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var BS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zS=`uniform sampler2D shadow_pass;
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
}`,VS=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],GS=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],yg=new Ot,xl=new V,Kd=new V;function HS(n,e,t){let i=new js,r=new wt,s=new wt,a=new jt,o=new lh,l=new ch,h={},f=t.maxTextureSize,d={[bs]:si,[si]:bs,[ai]:ai},u=new yr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:BS,fragmentShader:zS}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ui;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new nt(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let m=this.type;this.render=function(T,v,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===m0&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ol);let B=n.getRenderTarget(),N=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),J=n.state;J.setBlending(Qs),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let z=m!==this.type;z&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=T.length;q<K;q++){let ne=T[q],X=ne.shadow;if(X===void 0){et("WebGLShadowMap:",ne,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ae=X.getFrameExtents();r.multiply(ae),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ae.x),r.x=s.x*ae.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ae.y),r.y=s.y*ae.y,X.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===co){if(ne.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Si(r.x,r.y,{format:Ss,type:rr,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),X.map.texture.name=ne.name+".shadowMap",X.map.depthTexture=new qr(r.x,r.y,Vi),X.map.depthTexture.name=ne.name+".shadowMapDepth",X.map.depthTexture.format=xr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on}else ne.isPointLight?(X.map=new _l(r.x),X.map.depthTexture=new tl(r.x,ir)):(X.map=new Si(r.x,r.y),X.map.depthTexture=new qr(r.x,r.y,ir)),X.map.depthTexture.name=ne.name+".shadowMap",X.map.depthTexture.format=xr,this.type===ol?(X.map.depthTexture.compareFunction=$?kd:Fd,X.map.depthTexture.minFilter=Bn,X.map.depthTexture.magFilter=Bn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let oe=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ne.isPointLight!==!0&&X.updateMatrices(ne,A);let Ce=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:A.layers;for(let Ne=0;Ne<oe;Ne++){let lt=X.getCamera(Ne);if(ne.isPointLight){let te=X.camera,we=X.matrix,Ue=ne.distance||te.far;Ue!==te.far&&(te.far=Ue,te.updateProjectionMatrix()),xl.setFromMatrixPosition(ne.matrixWorld),te.position.copy(xl),Kd.copy(te.position),Kd.add(VS[Ne]),te.up.copy(GS[Ne]),te.lookAt(Kd),te.updateMatrixWorld(),we.makeTranslation(-xl.x,-xl.y,-xl.z),yg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X._frustum.setFromProjectionMatrix(yg,te.coordinateSystem,te.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ne),n.clear();else{Ne===0&&(n.setRenderTarget(X.map),n.clear());let te=X.getViewport(Ne);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),J.viewport(a)}i=X.getFrustum(Ne),E(v,A,lt,ne,Ce,this.type)}X.isPointLightShadow!==!0&&this.type===co&&M(X,A),X.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(B,N,O)};function M(T,v){let A=e.update(w);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Si(r.x,r.y,{format:Ss,type:rr}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,A,u,w,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,A,p,w,null)}function I(T,v,A,B){let N=null,O=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)N=O;else if(N=A.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let J=N.uuid,z=v.uuid,q=h[J];q===void 0&&(q={},h[J]=q);let K=q[z];K===void 0&&(K=N.clone(),q[z]=K,v.addEventListener("dispose",P)),N=K}if(N.visible=v.visible,N.wireframe=v.wireframe,B===co?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:d[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let J=n.properties.get(N);J.light=A}return N}function E(T,v,A,B,N,O){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===co)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let q=e.update(T),K=T.material;if(Array.isArray(K)){let ne=q.groups;for(let X=0,ae=ne.length;X<ae;X++){let $=ne[X],oe=K[$.materialIndex];if(oe&&oe.visible){let Ce=I(T,oe,B,O);T.onBeforeShadow(n,T,v,A,q,Ce,$),n.renderBufferDirect(A,null,q,Ce,T,$),T.onAfterShadow(n,T,v,A,q,Ce,$)}}}else if(K.visible){let ne=I(T,K,B,O);T.onBeforeShadow(n,T,v,A,q,ne,null),n.renderBufferDirect(A,null,q,ne,T,null),T.onAfterShadow(n,T,v,A,q,ne,null)}}let z=T.children;for(let q=0,K=z.length;q<K;q++)E(z[q],v,A,B,N,O)}function P(T){T.target.removeEventListener("dispose",P);for(let A in h){let B=h[A],N=T.target.uuid;N in B&&(B[N].dispose(),delete B[N])}}}function WS(n,e){function t(){let D=!1,j=new jt,ce=null,pe=new jt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!D&&(n.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){D=Se},setClear:function(Se,Te,je,he,ut){ut===!0&&(Se*=he,Te*=he,je*=he),j.set(Se,Te,je,he),pe.equals(j)===!1&&(n.clearColor(Se,Te,je,he),pe.copy(j))},reset:function(){D=!1,ce=null,pe.set(-1,0,0,0)}}}function i(){let D=!1,j=!1,ce=null,pe=null,Se=null;return{setReversed:function(Te){if(j!==Te){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),j=Te;let he=Se;Se=null,this.setClear(he)}},getReversed:function(){return j},setTest:function(Te){Te?Me(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(Te){ce!==Te&&!D&&(n.depthMask(Te),ce=Te)},setFunc:function(Te){if(j&&(Te=J0[Te]),pe!==Te){switch(Te){case Zc:n.depthFunc(n.NEVER);break;case Jc:n.depthFunc(n.ALWAYS);break;case $c:n.depthFunc(n.LESS);break;case Qa:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case Qc:n.depthFunc(n.GREATER);break;case eh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Te}},setLocked:function(Te){D=Te},setClear:function(Te){Se!==Te&&(Se=Te,j&&(Te=1-Te),n.clearDepth(Te))},reset:function(){D=!1,ce=null,pe=null,Se=null,j=!1}}}function r(){let D=!1,j=null,ce=null,pe=null,Se=null,Te=null,je=null,he=null,ut=null;return{setTest:function(He){D||(He?Me(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(He){j!==He&&!D&&(n.stencilMask(He),j=He)},setFunc:function(He,Ae,mt){(ce!==He||pe!==Ae||Se!==mt)&&(n.stencilFunc(He,Ae,mt),ce=He,pe=Ae,Se=mt)},setOp:function(He,Ae,mt){(Te!==He||je!==Ae||he!==mt)&&(n.stencilOp(He,Ae,mt),Te=He,je=Ae,he=mt)},setLocked:function(He){D=He},setClear:function(He){ut!==He&&(n.clearStencil(He),ut=He)},reset:function(){D=!1,j=null,ce=null,pe=null,Se=null,Te=null,je=null,he=null,ut=null}}}let s=new t,a=new i,o=new r,l={},h=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],w=null,x=!1,m=null,M=null,I=null,E=null,P=null,T=null,v=null,A=new Pt(0,0,0),B=0,N=!1,O=null,J=null,z=null,q=null,K=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ae>=2);let oe=null,Ce={},Ne=n.getParameter(n.SCISSOR_BOX),lt=n.getParameter(n.VIEWPORT),te=new jt().fromArray(Ne),we=new jt().fromArray(lt);function Ue(D,j,ce,pe){let Se=new Uint8Array(4),Te=n.createTexture();n.bindTexture(D,Te),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ce;je++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(j+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Te}let qe={};qe[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),qe[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qe[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(Qa),en(!1),Ji(dd),Me(n.CULL_FACE),fn(Qs);function Me(D){f[D]!==!0&&(n.enable(D),f[D]=!0)}function rt(D){f[D]!==!1&&(n.disable(D),f[D]=!1)}function un(D,j){return D===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[D]===j?!1:(n.bindFramebuffer(D,j),u[D]=j,!0)}function Je(D){return D===n.FRAMEBUFFER&&(D=n.DRAW_FRAMEBUFFER),u[D]||null}function Ut(D,j){let ce=g,pe=!1;if(D){ce=p.get(j),ce===void 0&&(ce=[],p.set(j,ce));let Se=D.textures;if(ce.length!==Se.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,je=Se.length;Te<je;Te++)ce[Te]=n.COLOR_ATTACHMENT0+Te;ce.length=Se.length,pe=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ce)}function Ht(D){return w!==D?(n.useProgram(D),w=D,!0):!1}let Tt={[ta]:n.FUNC_ADD,[x0]:n.FUNC_SUBTRACT,[v0]:n.FUNC_REVERSE_SUBTRACT};Tt[_0]=n.MIN,Tt[y0]=n.MAX;let kn={[b0]:n.ZERO,[w0]:n.ONE,[S0]:n.SRC_COLOR,[gd]:n.SRC_ALPHA,[C0]:n.SRC_ALPHA_SATURATE,[E0]:n.DST_COLOR,[T0]:n.DST_ALPHA,[M0]:n.ONE_MINUS_SRC_COLOR,[xd]:n.ONE_MINUS_SRC_ALPHA,[R0]:n.ONE_MINUS_DST_COLOR,[A0]:n.ONE_MINUS_DST_ALPHA,[I0]:n.CONSTANT_COLOR,[P0]:n.ONE_MINUS_CONSTANT_COLOR,[L0]:n.CONSTANT_ALPHA,[D0]:n.ONE_MINUS_CONSTANT_ALPHA};function fn(D,j,ce,pe,Se,Te,je,he,ut,He){if(D===Qs){x===!0&&(rt(n.BLEND),x=!1);return}if(x===!1&&(Me(n.BLEND),x=!0),D!==g0){if(D!==m||He!==N){if((M!==ta||P!==ta)&&(n.blendEquation(n.FUNC_ADD),M=ta,P=ta),He)switch(D){case ho:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.ONE,n.ONE);break;case pd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case md:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",D);break}else switch(D){case ho:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pd:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case md:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",D);break}I=null,E=null,T=null,v=null,A.set(0,0,0),B=0,m=D,N=He}return}Se=Se||j,Te=Te||ce,je=je||pe,(j!==M||Se!==P)&&(n.blendEquationSeparate(Tt[j],Tt[Se]),M=j,P=Se),(ce!==I||pe!==E||Te!==T||je!==v)&&(n.blendFuncSeparate(kn[ce],kn[pe],kn[Te],kn[je]),I=ce,E=pe,T=Te,v=je),(he.equals(A)===!1||ut!==B)&&(n.blendColor(he.r,he.g,he.b,ut),A.copy(he),B=ut),m=D,N=!1}function Ni(D,j){D.side===ai?rt(n.CULL_FACE):Me(n.CULL_FACE);let ce=D.side===si;j&&(ce=!ce),en(ce),D.blending===ho&&D.transparent===!1?fn(Qs):fn(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);let pe=D.stencilWrite;o.setTest(pe),pe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),_i(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function en(D){O!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),O=D)}function Ji(D){D!==d0?(Me(n.CULL_FACE),D!==J&&(D===dd?n.cullFace(n.BACK):D===p0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),J=D}function On(D){D!==z&&(X&&n.lineWidth(D),z=D)}function _i(D,j,ce){D?(Me(n.POLYGON_OFFSET_FILL),(q!==j||K!==ce)&&(q=j,K=ce,a.getReversed()&&(j=-j,ce=-ce),n.polygonOffset(j,ce))):rt(n.POLYGON_OFFSET_FILL)}function Ui(D){D?Me(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function Fi(D){D===void 0&&(D=n.TEXTURE0+ne-1),oe!==D&&(n.activeTexture(D),oe=D)}function k(D,j,ce){ce===void 0&&(oe===null?ce=n.TEXTURE0+ne-1:ce=oe);let pe=Ce[ce];pe===void 0&&(pe={type:void 0,texture:void 0},Ce[ce]=pe),(pe.type!==D||pe.texture!==j)&&(oe!==ce&&(n.activeTexture(ce),oe=ce),n.bindTexture(D,j||qe[D]),pe.type=D,pe.texture=j)}function ki(){let D=Ce[oe];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function tn(){try{n.compressedTexImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function nn(){try{n.compressedTexImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function ve(){try{n.texSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function Mn(){try{n.texSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function C(){try{n.texStorage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function y(){try{n.texStorage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function G(){try{n.texImage2D(...arguments)}catch(D){$e("WebGLState:",D)}}function le(){try{n.texImage3D(...arguments)}catch(D){$e("WebGLState:",D)}}function ie(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function ge(D,j){d[D]!==j&&(n.pixelStorei(D,j),d[D]=j)}function _e(D){te.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),te.copy(D))}function Q(D){we.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),we.copy(D))}function ee(D,j){let ce=h.get(j);ce===void 0&&(ce=new WeakMap,h.set(j,ce));let pe=ce.get(D);pe===void 0&&(pe=n.getUniformBlockIndex(j,D.name),n.uniformBlockBinding(j,pe,pe),ce.set(D,pe))}function xe(D,j,ce){let Se=h.get(j).get(D);l[Se]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},oe=null,Ce={},u={},l={},p=new WeakMap,g=[],w=null,x=!1,m=null,M=null,I=null,E=null,P=null,T=null,v=null,A=new Pt(0,0,0),B=0,N=!1,O=null,J=null,z=null,q=null,K=null,te.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Me,disable:rt,bindFramebuffer:un,getBoundFramebuffer:Je,drawBuffers:Ut,useProgram:Ht,setBlending:fn,setMaterial:Ni,setFlipSided:en,setCullFace:Ji,setLineWidth:On,setPolygonOffset:_i,setScissorTest:Ui,activeTexture:Fi,bindTexture:k,unbindTexture:ki,compressedTexImage2D:tn,compressedTexImage3D:nn,texImage2D:G,texImage3D:le,pixelStorei:ge,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:C,texStorage3D:y,texSubImage2D:ve,texSubImage3D:Mn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:st,scissor:_e,viewport:Q,reset:ke}}function qS(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new wt,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,w=new FinalizationRegistry(C=>g.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return x?new OffscreenCanvas(C,y):Yo("canvas")}function M(C,y,G){let le=1,ie=st(C);if((ie.width>G||ie.height>G)&&(le=G/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(le*ie.width),_e=Math.floor(le*ie.height);u===void 0&&(u=m(ge,_e));let Q=y?m(ge,_e):u;return Q.width=ge,Q.height=_e,Q.getContext("2d").drawImage(C,0,0,ge,_e),et("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+_e+")."),Q}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function I(C){return C.type===Vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function E(C){n.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,y,G,le,ie,ge=!1){if(C!==null){if(n[C]!==void 0)return n[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),G===n.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),y===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),G===n.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),G===n.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){let ee=ge?qo:yt.getTransfer(ie);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=ee===zt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),G===n.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(C,y){let G;return C?y===null||y===ir||y===na?G=n.DEPTH24_STENCIL8:y===Vi?G=n.DEPTH32F_STENCIL8:y===uo&&(G=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ir||y===na?G=n.DEPTH_COMPONENT24:y===Vi?G=n.DEPTH_COMPONENT32F:y===uo&&(G=n.DEPTH_COMPONENT16),G}function A(C,y){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==Bn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function B(C){let y=new WeakRef(C);i.get(C).__ref=y,g.add(y),w.register(C,y,y)}function N(C){let y=i.get(C).__ref;y!==void 0&&(g.delete(y),w.unregister(y))}function O(C){z(C.target)}function J(C){q(C.target)}function z(C){C.removeEventListener("dispose",O),N(C),ne(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function q(C){C.removeEventListener("dispose",J),N(C),ae(C)}function K(){for(let C of g){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?q(y):z(y))}g.clear(),d.clear()}function ne(C){let y=i.get(C);if(y.__webglInit===void 0)return;let G=C.source,le=p.get(G);if(le){let ie=le[y.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(C),Object.keys(le).length===0&&p.delete(G)}i.remove(C)}function X(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let G=C.source,le=p.get(G);delete le[y.__cacheKey],a.memory.textures--}function ae(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&z(G),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(y.__webglFramebuffer[ie]))for(let ge=0;ge<y.__webglFramebuffer[ie].length;ge++)n.deleteFramebuffer(y.__webglFramebuffer[ie][ge]);else n.deleteFramebuffer(y.__webglFramebuffer[ie]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ie])}else{if(Array.isArray(y.__webglFramebuffer))for(let ie=0;ie<y.__webglFramebuffer.length;ie++)n.deleteFramebuffer(y.__webglFramebuffer[ie]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ie=0;ie<y.__webglColorRenderbuffer.length;ie++)y.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ie]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=C.textures;for(let ie=0,ge=le.length;ie<ge;ie++){let _e=i.get(le[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(le[ie])}i.remove(C)}let $=0;function oe(){$=0}function Ce(){return $}function Ne(C){$=C}function lt(){let C=$;return C>=r.maxTextures&&et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,C}function te(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function we(C,y){let G=i.get(C);if(C.isVideoTexture&&Mn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let le=C.image;if(le===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{fn(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function Ue(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fn(G,C,y);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function qe(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){fn(G,C,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function Me(C,y){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Ni(G,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let rt={[eo]:n.REPEAT,[mr]:n.CLAMP_TO_EDGE,[th]:n.MIRRORED_REPEAT},un={[on]:n.NEAREST,[Sh]:n.NEAREST_MIPMAP_NEAREST,[Ed]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[F0]:n.LINEAR_MIPMAP_NEAREST,[wr]:n.LINEAR_MIPMAP_LINEAR},Je={[z0]:n.NEVER,[Od]:n.ALWAYS,[V0]:n.LESS,[Fd]:n.LEQUAL,[G0]:n.EQUAL,[kd]:n.GEQUAL,[H0]:n.GREATER,[W0]:n.NOTEQUAL};function Ut(C,y){let G=y.magFilter,le=y.minFilter;if(y.type===Vi&&y.format!==xr&&y.format!==Sr&&e.has("OES_texture_float_linear")===!1&&((G!==on||le!==on&&le!==Sh)&&gr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=on,le=le!==on&&le!==Bn&&y.mipmaps.length>0?Sh:on),n.texParameteri(C,n.TEXTURE_WRAP_S,rt[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,rt[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,rt[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,un[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,un[le]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Je[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==Ed&&y.minFilter!==wr||y.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ht(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",O),B(y));let le=y.source,ie=p.get(le);ie===void 0&&(ie={},p.set(le,ie));let ge=te(y);if(ge!==C.__cacheKey){ie[ge]===void 0&&(ie[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[ge].usedTimes++;let _e=ie[C.__cacheKey];_e!==void 0&&(ie[C.__cacheKey].usedTimes--,_e.usedTimes===0&&X(y)),C.__cacheKey=ge,C.__webglTexture=ie[ge].texture}return G}function Tt(C,y,G){return Math.floor(Math.floor(C/G)/y)}function kn(C,y,G,le){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,le,y.data);else{ge.sort((ke,D)=>ke.start-D.start);let _e=0;for(let ke=1;ke<ge.length;ke++){let D=ge[_e],j=ge[ke],ce=D.start+D.count,pe=Tt(j.start,y.width,4),Se=Tt(D.start,y.width,4);j.start<=ce+1&&pe===Se&&Tt(j.start+j.count-1,y.width,4)===pe?D.count=Math.max(D.count,j.start+j.count-D.start):(++_e,ge[_e]=j)}ge.length=_e+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let ke=0,D=ge.length;ke<D;ke++){let j=ge[ke],ce=Math.floor(j.start/4),pe=Math.ceil(j.count/4),Se=ce%y.width,Te=Math.floor(ce/y.width),je=pe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Se,Te,je,he,G,le,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function fn(C,y,G){let le=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=n.TEXTURE_3D);let ie=Ht(C,y),ge=y.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+G);let _e=i.get(ge);if(ge.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=yt.getPrimaries(yt.workingColorSpace),ut=y.colorSpace===Gi?null:yt.getPrimaries(y.colorSpace),He=y.colorSpace===Gi||he===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=M(y.image,!1,r.maxTextureSize);ee=Ke(y,ee);let xe=s.convert(y.format,y.colorSpace),ke=s.convert(y.type),D=T(y.internalFormat,xe,ke,y.normalized,y.colorSpace,y.isVideoTexture);Ut(le,y);let j,ce=y.mipmaps,pe=y.isVideoTexture!==!0,Se=_e.__version===void 0||ie===!0,Te=ge.dataReady,je=A(y,ee);if(y.isDepthTexture)D=v(y.format===Sr,y.type),Se&&(pe?t.texStorage2D(n.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,D,ee.width,ee.height,0,xe,ke,null));else if(y.isDataTexture)if(ce.length>0){pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,D,ce[0].width,ce[0].height);for(let he=0,ut=ce.length;he<ut;he++)j=ce[he],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,xe,ke,j.data):t.texImage2D(n.TEXTURE_2D,he,D,j.width,j.height,0,xe,ke,j.data);y.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(n.TEXTURE_2D,je,D,ee.width,ee.height),Te&&kn(y,ee,xe,ke)):t.texImage2D(n.TEXTURE_2D,0,D,ee.width,ee.height,0,xe,ke,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,D,ce[0].width,ce[0].height,ee.depth);for(let he=0,ut=ce.length;he<ut;he++)if(j=ce[he],y.format!==Ai)if(xe!==null)if(pe){if(Te)if(y.layerUpdates.size>0){let He=Wd(j.width,j.height,y.format,y.type);for(let Ae of y.layerUpdates){let mt=j.data.subarray(Ae*He/j.data.BYTES_PER_ELEMENT,(Ae+1)*He/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ae,j.width,j.height,1,xe,mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,xe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,D,j.width,j.height,ee.depth,0,j.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,xe,ke,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,D,j.width,j.height,ee.depth,0,xe,ke,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,D,ce[0].width,ce[0].height);for(let he=0,ut=ce.length;he<ut;he++)j=ce[he],y.format!==Ai?xe!==null?pe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,xe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,he,D,j.width,j.height,0,j.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,xe,ke,j.data):t.texImage2D(n.TEXTURE_2D,he,D,j.width,j.height,0,xe,ke,j.data)}else if(y.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,D,ee.width,ee.height,ee.depth),Te)if(y.layerUpdates.size>0){let he=Wd(ee.width,ee.height,y.format,y.type);for(let ut of y.layerUpdates){let He=ee.data.subarray(ut*he/ee.data.BYTES_PER_ELEMENT,(ut+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,ee.width,ee.height,1,xe,ke,He)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,ke,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,xe,ke,ee.data);else if(y.isData3DTexture)pe?(Se&&t.texStorage3D(n.TEXTURE_3D,je,D,ee.width,ee.height,ee.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,ke,ee.data)):t.texImage3D(n.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,xe,ke,ee.data);else if(y.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(n.TEXTURE_2D,je,D,ee.width,ee.height);else{let he=ee.width,ut=ee.height;for(let He=0;He<je;He++)t.texImage2D(n.TEXTURE_2D,He,D,he,ut,0,xe,ke,null),he>>=1,ut>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==he){he.appendChild(ee),d.add(y),he.onpaint=mt=>{let wn=mt.changedElements;for(let $i of d)wn.includes($i.image)&&($i.needsUpdate=!0)},he.requestPaint();return}let ut;try{ut=he.getElementImageDefaultSize(ee)}catch(mt){if(mt.name!=="InvalidStateError")throw mt;he.requestPaint();return}let He=Math.ceil(ut.width),Ae=Math.ceil(ut.height);if(He===0||Ae===0)return;(Se||C.__width!==He||C.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,He,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=He,C.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:He,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(pe&&Se){let he=st(ce[0]);t.texStorage2D(n.TEXTURE_2D,je,D,he.width,he.height)}for(let he=0,ut=ce.length;he<ut;he++)j=ce[he],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,xe,ke,j):t.texImage2D(n.TEXTURE_2D,he,D,xe,ke,j);y.generateMipmaps=!1}else if(pe){if(Se){let he=st(ee);t.texStorage2D(n.TEXTURE_2D,je,D,he.width,he.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,ke,ee)}else t.texImage2D(n.TEXTURE_2D,0,D,xe,ke,ee);I(y)&&y.mipmapsAutoUpdate===!0&&E(le),_e.__version=ge.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ni(C,y,G){if(y.image.length!==6)return;let le=Ht(C,y),ie=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ge=i.get(ie);if(ie.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let _e=yt.getPrimaries(yt.workingColorSpace),Q=y.colorSpace===Gi?null:yt.getPrimaries(y.colorSpace),ee=y.colorSpace===Gi||_e===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=y.isCompressedTexture||y.image[0].isCompressedTexture,ke=y.image[0]&&y.image[0].isDataTexture,D=[];for(let Ae=0;Ae<6;Ae++)!xe&&!ke?D[Ae]=M(y.image[Ae],!0,r.maxCubemapSize):D[Ae]=ke?y.image[Ae].image:y.image[Ae],D[Ae]=Ke(y,D[Ae]);let j=D[0],ce=s.convert(y.format,y.colorSpace),pe=s.convert(y.type),Se=T(y.internalFormat,ce,pe,y.normalized,y.colorSpace),Te=y.isVideoTexture!==!0,je=ge.__version===void 0||le===!0,he=ie.dataReady,ut=A(y,j);Ut(n.TEXTURE_CUBE_MAP,y);let He;if(y.isDepthTexture){if(Se=v(y.format===Sr,y.type),je)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,j.width,j.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,j.width,j.height,0,ce,pe,null)}else if(xe){Te&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Se,j.width,j.height);for(let Ae=0;Ae<6;Ae++){He=D[Ae].mipmaps;for(let mt=0;mt<He.length;mt++){let wn=He[mt];y.format!==Ai?ce!==null?Te?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt,0,0,wn.width,wn.height,ce,wn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt,Se,wn.width,wn.height,0,wn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt,0,0,wn.width,wn.height,ce,pe,wn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt,Se,wn.width,wn.height,0,ce,pe,wn.data)}}}else{if(He=y.mipmaps,Te&&je){He.length>0&&ut++;let Ae=st(D[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(ke){Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,D[Ae].width,D[Ae].height,ce,pe,D[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,D[Ae].width,D[Ae].height,0,ce,pe,D[Ae].data);for(let mt=0;mt<He.length;mt++){let $i=He[mt].image[Ae].image;Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt+1,0,0,$i.width,$i.height,ce,pe,$i.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt+1,Se,$i.width,$i.height,0,ce,pe,$i.data)}}else{Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ce,pe,D[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,ce,pe,D[Ae]);for(let mt=0;mt<He.length;mt++){let wn=He[mt];Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt+1,0,0,ce,pe,wn.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,mt+1,Se,ce,pe,wn.image[Ae])}}}I(y)&&y.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ge.__version=ie.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function en(C,y,G,le,ie,ge){let _e=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),ee=T(G.internalFormat,_e,Q,G.normalized,G.colorSpace),xe=i.get(y),ke=i.get(G);if(ke.__renderTarget=y,!xe.__hasExternalTextures){let D=Math.max(1,y.width>>ge),j=Math.max(1,y.height>>ge);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ge,ee,D,j,y.depth,0,_e,Q,null):t.texImage2D(ie,ge,ee,D,j,0,_e,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,ke.__webglTexture,0,nn(y)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,ke.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ji(C,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let le=y.depthTexture,ie=le&&le.isDepthTexture?le.type:null,ge=v(y.stencilBuffer,ie),_e=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(y),ge,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(y),ge,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ge,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,C)}else{let le=y.textures;for(let ie=0;ie<le.length;ie++){let ge=le[ie],_e=s.convert(ge.format,ge.colorSpace),Q=s.convert(ge.type),ee=T(ge.internalFormat,_e,Q,ge.normalized,ge.colorSpace);ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(y),ee,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(y),ee,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ee,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function On(C,y,G){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(y.depthTexture);ie.__renderTarget=y;let ge=le?y.depthTexture.image[0]:y.depthTexture.image;(!ie.__webglTexture||ge.width!==y.width||ge.height!==y.height)&&(ge.width=y.width,ge.height=y.height,y.depthTexture.needsUpdate=!0),le?Me(y.depthTexture,0):we(y.depthTexture,0);let _e=ie.__webglTexture,Q=nn(y),ee=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,xe=y.depthTexture.format===Sr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===xr)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,_e,0);else if(y.depthTexture.format===Sr)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(C){let y=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=le}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)On(y.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?On(y.__webglFramebuffer[0],C,0):On(y.__webglFramebuffer,C,0);else if(G){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=n.createRenderbuffer(),Ji(y.__webglDepthbuffer[le],C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Ji(y.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ui(C,y,G){let le=i.get(C);y!==void 0&&en(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&_i(C)}function Fi(C){let y=C.texture,G=i.get(C),le=i.get(y);C.addEventListener("dispose",J),B(C);let ie=C.textures,ge=C.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=y.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ee=0;ee<y.mipmaps.length;ee++)G.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Q=0,ee=ie.length;Q<ee;Q++){let xe=i.get(ie[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ve(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let xe=s.convert(ee.format,ee.colorSpace),ke=s.convert(ee.type),D=T(ee.internalFormat,xe,ke,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),j=nn(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,D,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Ji(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)en(G.__webglFramebuffer[Q][ee],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else en(G.__webglFramebuffer[Q],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);I(y)?E(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,ee=ie.length;Q<ee;Q++){let xe=ie[Q],ke=i.get(xe),D=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(D,ke.__webglTexture),Ut(D,xe),en(G.__webglFramebuffer,C,xe,n.COLOR_ATTACHMENT0+Q,D,0),I(xe)&&E(D)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,le.__webglTexture),Ut(Q,y),y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)en(G.__webglFramebuffer[ee],C,y,n.COLOR_ATTACHMENT0,Q,ee);else en(G.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,Q,0);I(y)?E(Q):y.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_i(C)}function k(C){let y=C.textures;for(let G=0,le=y.length;G<le;G++){let ie=y[G];if(I(ie)&&ie.mipmapsAutoUpdate===!0){let ge=P(C),_e=i.get(ie).__webglTexture;t.bindTexture(ge,_e),E(ge),t.unbindTexture()}}}let ki=[];function tn(C){if(C.samples>0){if(ve(C)===!1){let y=C.textures,G=C.width,le=C.height,ie=n.COLOR_BUFFER_BIT,ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(C),Q=y.length>1;if(Q)for(let xe=0;xe<y.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let xe=0;xe<y.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let ke=i.get(y[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,G,le,0,0,G,le,ie,n.NEAREST),l===!0&&(ki.length=0,ki.push(n.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&ki.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ki))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<y.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let ke=i.get(y[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function nn(C){return Math.min(r.maxSamples,C.samples)}function ve(C){let y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mn(C){let y=a.render.frame;f.get(C)!==y&&(f.set(C,y),C.update())}function Ke(C,y){let G=C.colorSpace,le=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Js&&G!==Gi&&(yt.getTransfer(G)===zt?(le!==Ai||ie!==Ti)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),y}function st(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=lt,this.resetTextureUnits=oe,this.getTextureUnits=Ce,this.setTextureUnits=Ne,this.setTexture2D=we,this.setTexture2DArray=Ue,this.setTexture3D=qe,this.setTextureCube=Me,this.rebindTextures=Ui,this.setupRenderTarget=Fi,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=en,this.useMultisampledRTT=ve,this.dispose=K}function XS(n,e){function t(i,r=Gi){let s,a=yt.getTransfer(r);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Id)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rd)return n.BYTE;if(i===Cd)return n.SHORT;if(i===uo)return n.UNSIGNED_SHORT;if(i===Mh)return n.INT;if(i===ir)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===Ld)return n.ALPHA;if(i===Dd)return n.RGB;if(i===Ai)return n.RGBA;if(i===xr)return n.DEPTH_COMPONENT;if(i===Sr)return n.DEPTH_STENCIL;if(i===Nd)return n.RED;if(i===Eh)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ch)return n.RGBA_INTEGER;if(i===hl||i===ul||i===fl||i===dl)if(a===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Ph||i===Lh||i===Dh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ih)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ph)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nh||i===Uh||i===Fh||i===kh||i===Oh||i===pl||i===Bh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nh||i===Uh)return a===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kh)return s.COMPRESSED_R11_EAC;if(i===Oh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===pl)return s.COMPRESSED_RG11_EAC;if(i===Bh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Vh||i===Gh||i===Hh||i===Wh||i===qh||i===Xh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$h)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return a===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===tu||i===nu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===eu)return a===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===ru||i===ml||i===su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===iu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var YS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZS=`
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

}`,sp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yr({vertexShader:YS,fragmentShader:ZS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new il(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ap=class extends vr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,h=null,f=null,d=null,u=null,p=null,g=null,w=typeof XRWebGLBinding<"u",x=new sp,m={},M=t.getContextAttributes(),I=null,E=null,P=[],T=[],v=new wt,A=null,B=null,N=new ri;N.viewport=new jt;let O=new ri;O.viewport=new jt;let J=[N,O],z=new bh,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=P[te];return we===void 0&&(we=new ro,P[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=P[te];return we===void 0&&(we=new ro,P[te]=we),we.getGripSpace()},this.getHand=function(te){let we=P[te];return we===void 0&&(we=new ro,P[te]=we),we.getHandSpace()};function ne(te){let we=T.indexOf(te.inputSource);if(we===-1)return;let Ue=P[we];Ue!==void 0&&(Ue.update(te.inputSource,te.frame,h||a),Ue.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ae);for(let te=0;te<P.length;te++){let we=T[te];we!==null&&(T[te]=null,P[te].disconnect(we))}q=null,K=null,x.reset();for(let te in m)delete m[te];if(e.setRenderTarget(I),p=null,u=null,d=null,r=null,E=null,lt.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),B!==null){let te=B.camera;te.fov=B.fov,te.zoom=B.zoom,te.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,qe=null,Me=null;M.depth&&(Me=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=M.stencil?Sr:xr,qe=M.stencil?na:ir);let rt={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(rt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Si(u.textureWidth,u.textureHeight,{format:Ai,type:Ti,depthTexture:new qr(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ue={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Si(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),lt.setContext(r),lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(te){for(let we=0;we<te.removed.length;we++){let Ue=te.removed[we],qe=T.indexOf(Ue);qe>=0&&(T[qe]=null,P[qe].disconnect(Ue))}for(let we=0;we<te.added.length;we++){let Ue=te.added[we],qe=T.indexOf(Ue);if(qe===-1){for(let rt=0;rt<P.length;rt++)if(rt>=T.length){T.push(Ue),qe=rt;break}else if(T[rt]===null){T[rt]=Ue,qe=rt;break}if(qe===-1)break}let Me=P[qe];Me&&Me.connect(Ue)}}function $(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let we=te.near,Ue=te.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(Ue=x.depthFar)),z.near=O.near=N.near=we,z.far=O.far=N.far=Ue,(q!==z.near||K!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,K=z.far),z.layers.mask=te.layers.mask|6,N.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let qe=te.parent,Me=z.cameras;$(z,qe);for(let rt=0;rt<Me.length;rt++)$(Me[rt],qe);z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),B===null&&te.isPerspectiveCamera&&(B={camera:te,fov:te.fov,zoom:te.zoom}),oe(te,z,qe)};function oe(te,we,Ue){Ue===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Ue.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ih*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(te){return m[te]};let Ce=null;function Ne(te,we){if(f=we.getViewerPose(h||a),g=we,f!==null){let Ue=f.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let qe=!1;Ue.length!==z.cameras.length&&(z.cameras.length=0,qe=!0);for(let Je=0;Je<Ue.length;Je++){let Ut=Ue[Je],Ht=null;if(p!==null)Ht=p.getViewport(Ut);else{let kn=d.getViewSubImage(u,Ut);Ht=kn.viewport,Je===0&&(e.setRenderTargetTextures(E,kn.colorTexture,kn.depthStencilTexture),e.setRenderTarget(E))}let Tt=J[Je];Tt===void 0&&(Tt=new ri,Tt.layers.enable(Je),Tt.viewport=new jt,J[Je]=Tt),Tt.matrix.fromArray(Ut.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Ut.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),Je===0&&(z.matrix.copy(Tt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),qe===!0&&z.cameras.push(Tt)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){d=i.getBinding();let Je=d.getDepthInformation(Ue[0]);Je&&Je.isValid&&Je.texture&&x.init(Je,r.renderState)}if(Me&&Me.includes("camera-access")&&w){e.state.unbindTexture(),d=i.getBinding();for(let Je=0;Je<Ue.length;Je++){let Ut=Ue[Je].camera;if(Ut){let Ht=m[Ut];Ht||(Ht=new nl,m[Ut]=Ht);let Tt=d.getCameraImage(Ut);Ht.sourceTexture=Tt}}}}for(let Ue=0;Ue<P.length;Ue++){let qe=T[Ue],Me=P[Ue];qe!==null&&Me!==void 0&&Me.update(qe,we,h||a)}Ce&&Ce(te,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let lt=new bg;lt.setAnimationLoop(Ne),this.setAnimationLoop=function(te){Ce=te},this.dispose=function(){}}},JS=new Ot,Pg=new tt;Pg.set(-1,0,0,0,1,0,0,0,1);function $S(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Vd(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,M,I,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),d(x,m)):m.isMeshPhongMaterial?(s(x,m),f(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,E)):m.isMeshMatcapMaterial?(s(x,m),g(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),w(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,M,I):m.isSpriteMaterial?h(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===si&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===si&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let M=e.get(m),I=M.envMap,E=M.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(JS.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Pg),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,M,I){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*M,x.scale.value=I*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,M){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===si&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function w(x,m){let M=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function KS(n,e,t,i){let r={},s={};function a(M,I){let E=I.program;i.uniformBlockBinding(M,E,r[M.id])}function o(M,I){let E=r[M.id];E===void 0&&(g(M),E=l(M),r[M.id]=E,M.addEventListener("dispose",x));let P=I.program;i.updateUBOMapping(M,P);let T=e.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function l(M){let I=n.createBuffer(),E=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,E,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function h(M){let I=r[M.id],E=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,v=E.length;T<v;T++){let A=E[T];if(Array.isArray(A))for(let B=0,N=A.length;B<N;B++)f(A[B],T,B,P);else f(A,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,I,E,P){if(u(M,I,E,P)===!0){let T=M.__offset,v=M.value;if(Array.isArray(v)){let A=0;for(let B=0;B<v.length;B++){let N=v[B],O=w(N,!0);d(N,M.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function d(M,I,E){typeof M=="number"||typeof M=="boolean"?I[E]=M:M.isMatrix3?(I[E]=M.elements[0],I[E+1]=M.elements[1],I[E+2]=M.elements[2],I[E+3]=0,I[E+4]=M.elements[3],I[E+5]=M.elements[4],I[E+6]=M.elements[5],I[E+7]=0,I[E+8]=M.elements[6],I[E+9]=M.elements[7],I[E+10]=M.elements[8],I[E+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-E),E):M.toArray(I,E)}function u(M,I,E,P){let T=M.value,v=I+"_"+E;if(Array.isArray(T)){P[v]===void 0&&(P[v]=[]);let A=P[v],B=!1;for(let N=0;N<T.length;N++)p(T[N],A,N)===!0&&(B=!0);return B}return p(T,P,v)}function p(M,I,E){if(I[E]===void 0)return typeof M=="number"||typeof M=="boolean"?I[E]=M:ArrayBuffer.isView(M)?I[E]=M.slice():I[E]=M.clone(),!0;{let P=I[E];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return I[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function g(M){let I=M.uniforms,E=0,P=16;for(let v=0,A=I.length;v<A;v++){let B=Array.isArray(I[v])?I[v]:[I[v]];for(let N=0,O=B.length;N<O;N++){let J=B[N],z=Array.isArray(J.value)?J.value:[J.value],q=Array.isArray(I[v])||Array.isArray(J.value),K=E;for(let X=0,ae=z.length;X<ae;X++){let $=z[X],oe=w($,q),Ce=E%P,Ne=Ce%oe.boundary,lt=Ce+Ne;E+=Ne,lt!==0&&P-lt<oe.storage&&(E+=P-lt),X===0&&(K=E),E+=oe.storage}let ne=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ne((E-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}let T=E%P;return T>0&&(E+=P-T),M.__size=E,M.__cache={},this}function w(M,I){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function x(M){let I=M.target;I.removeEventListener("dispose",x),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:o,dispose:m}}var jS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mr=null;function QS(){return Mr===null&&(Mr=new ao(jS,16,16,Ss,rr),Mr.name="DFG_LUT",Mr.minFilter=Bn,Mr.magFilter=Bn,Mr.wrapS=mr,Mr.wrapT=mr,Mr.generateMipmaps=!1,Mr.needsUpdate=!0),Mr}var fu=class{constructor(e={}){let{canvas:t=X0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let w=p,x=new Set([Ch,Rh,Eh]),m=new Set([Ti,ir,uo,na,Th,Ah]),M=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,v=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,O=!1,J=null,z=null,q=null,K=null;this._outputColorSpace=wi;let ne=0,X=0,ae=null,$=-1,oe=null,Ce=new jt,Ne=new jt,lt=null,te=new Pt(0),we=0,Ue=t.width,qe=t.height,Me=1,rt=null,un=null,Je=new jt(0,0,Ue,qe),Ut=new jt(0,0,Ue,qe),Ht=!1,Tt=new js,kn=new oh,fn=!1,Ni=!1,en=new Ot,Ji=new V,On=new jt,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ui=!1;function Fi(){return ae===null?Me:1}let k=i;function ki(b,F){return t.getContext(b,F)}let tn,nn,ve,Mn,Ke,st,C,y,G,le,ie,ge,_e,Q,ee,xe,ke,D,j,ce,pe,Se,Te;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),k===null){let F="webgl2";if(k=ki(F,b),k===null)throw ki(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),$e("WebGLRenderer: "+b.message),b}function je(){tn=new hw(k),tn.init(),pe=new XS(k,tn),nn=new Qb(k,tn,e,pe),ve=new WS(k,tn),nn.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),z=k.createFramebuffer(),q=k.createFramebuffer(),K=k.createFramebuffer(),Mn=new dw(k),Ke=new IS,st=new qS(k,tn,ve,Ke,nn,pe,Mn),C=new cw(N),y=new f_(k),Se=new Kb(k,y),G=new uw(k,y,Mn,Se),le=new mw(k,G,y,Se,Mn),D=new pw(k,nn,st),ee=new ew(Ke),ie=new CS(N,C,tn,nn,Se,ee),ge=new $S(N,Ke),_e=new LS,Q=new OS(tn),ke=new $b(N,C,ve,le,g,l),xe=new HS(N,le,nn),Te=new KS(k,Mn,nn,ve),j=new jb(k,tn,Mn),ce=new fw(k,tn,Mn),Mn.programs=ie.programs,N.capabilities=nn,N.extensions=tn,N.properties=Ke,N.renderLists=_e,N.shadowMap=xe,N.state=ve,N.info=Mn}w!==Ti&&(B=new xw(w,t.width,t.height,o,r,s));let he=new ap(N,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=tn.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=tn.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b===void 0||b===Me||(Me=b,this.setSize(Ue,qe,!1))},this.getSize=function(b){return b.set(Ue,qe)},this.setSize=function(b,F,Y=!0){if(he.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=b,qe=F,t.width=Math.floor(b*Me),t.height=Math.floor(F*Me),Y===!0&&(t.style.width=b+"px",t.style.height=F+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Ue*Me,qe*Me).floor()},this.setDrawingBufferSize=function(b,F,Y){Ue=b,qe=F,Me=Y,t.width=Math.floor(b*Y),t.height=Math.floor(F*Y),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(w===Ti){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ce)},this.getViewport=function(b){return b.copy(Je)},this.setViewport=function(b,F,Y,H){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,F,Y,H),ve.viewport(Ce.copy(Je).multiplyScalar(Fi()).round())},this.getScissor=function(b){return b.copy(Ut)},this.setScissor=function(b,F,Y,H){b.isVector4?Ut.set(b.x,b.y,b.z,b.w):Ut.set(b,F,Y,H),ve.scissor(Ne.copy(Ut).multiplyScalar(Fi()).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(b){ve.setScissorTest(Ht=b)},this.setOpaqueSort=function(b){rt=b},this.setTransparentSort=function(b){un=b},this.getClearColor=function(b){return b.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let H=0;if(b){let W=!1;if(ae!==null){let ye=ae.texture.format;W=x.has(ye)}if(W){let ye=ae.texture.type,Be=m.has(ye),be=ke.getClearColor(),Ie=ke.getClearAlpha(),Xe=be.r,Qe=be.g,At=be.b;Be?(M[0]=Xe,M[1]=Qe,M[2]=At,M[3]=Ie,k.clearBufferuiv(k.COLOR,0,M)):(I[0]=Xe,I[1]=Qe,I[2]=At,I[3]=Ie,k.clearBufferiv(k.COLOR,0,I))}else H|=k.COLOR_BUFFER_BIT}F&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),J=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),B!==null&&B.dispose(),ke.dispose(),_e.dispose(),Q.dispose(),st.dispose(),Ke.dispose(),C.dispose(),le.dispose(),G.dispose(),Se.dispose(),Te.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",Pm),he.removeEventListener("sessionend",Lm),Vs.stop()};function ut(b){b.preventDefault(),Bd("WebGLRenderer: Context Lost."),O=!0}function He(){Bd("WebGLRenderer: Context Restored."),O=!1;let b=Mn.autoReset,F=xe.enabled,Y=xe.autoUpdate,H=xe.needsUpdate,W=xe.type;je(),Mn.autoReset=b,xe.enabled=F,xe.autoUpdate=Y,xe.needsUpdate=H,xe.type=W}function Ae(b){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function mt(b){let F=b.target;F.removeEventListener("dispose",mt),wn(F)}function wn(b){$i(b),Ke.remove(b)}function $i(b){let F=Ke.get(b).programs;F!==void 0&&(F.forEach(function(Y){ie.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,H,W,ye){F===null&&(F=_i);let Be=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=w1(b,F,Y,H,W);ve.setMaterial(H,Be);let Ie=Y.index,Xe=1;if(H.wireframe===!0){if(Ie=G.getWireframeAttribute(Y),Ie===void 0)return;Xe=2}let Qe=Y.drawRange,At=Y.attributes.position,Ve=Qe.start*Xe,_t=(Qe.start+Qe.count)*Xe;ye!==null&&(Ve=Math.max(Ve,ye.start*Xe),_t=Math.min(_t,(ye.start+ye.count)*Xe)),Ie!==null?(Ve=Math.max(Ve,0),_t=Math.min(_t,Ie.count)):At!=null&&(Ve=Math.max(Ve,0),_t=Math.min(_t,At.count));let dn=_t-Ve;if(dn<0||dn===1/0)return;Se.setup(W,H,be,Y,Ie);let Xt,Wt=j;if(Ie!==null&&(Xt=y.get(Ie),Wt=ce,Wt.setIndex(Xt)),W.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*Fi()),Wt.setMode(k.LINES)):Wt.setMode(k.TRIANGLES);else if(W.isLine){let Zn=H.linewidth;Zn===void 0&&(Zn=1),ve.setLineWidth(Zn*Fi()),W.isLineSegments?Wt.setMode(k.LINES):W.isLineLoop?Wt.setMode(k.LINE_LOOP):Wt.setMode(k.LINE_STRIP)}else W.isPoints?Wt.setMode(k.POINTS):W.isSprite&&Wt.setMode(k.TRIANGLES);if(W.isBatchedMesh)if(tn.get("WEBGL_multi_draw"))Wt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Zn=W._multiDrawStarts,ze=W._multiDrawCounts,ii=W._multiDrawCount,kt=Ie?y.get(Ie).bytesPerElement:1,Gs=Ke.get(H).currentProgram.getUniforms();for(let Jn=0;Jn<ii;Jn++)Gs.setValue(k,"_gl_DrawID",Jn),Wt.render(Zn[Jn]/kt,ze[Jn])}else if(W.isInstancedMesh)Wt.renderInstances(Ve,dn,W.count);else if(Y.isInstancedBufferGeometry){let Zn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ze=Math.min(Y.instanceCount,Zn);Wt.renderInstances(Ve,dn,ze)}else Wt.render(Ve,dn)};function Im(b,F,Y,H){J!==null&&b.isNodeMaterial&&J.setObject(H,b),fn===!0&&ee.setState(b,Y,!1),b.transparent===!0&&b.side===ai&&b.forceSinglePass===!1?(b.side=si,b.needsUpdate=!0,Bo(b,F,H),b.side=bs,b.needsUpdate=!0,Bo(b,F,H),b.side=ai):Bo(b,F,H)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),J!==null&&J.renderStart(b,F,Y),T=Q.get(Y),T.init(F),A.push(T),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),J!==null&&J.updateLights(T.state.lightsArray),Ni=this.localClippingEnabled,fn=ee.init(this.clippingPlanes,Ni),fn===!0&&ee.setGlobalState(this.clippingPlanes,F),J!==null&&xe.render(T.state.shadowsArray,Y,F);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Be=0;Be<ye.length;Be++){let be=ye[Be];Im(be,Y,F,W),H.add(be)}else Im(ye,Y,F,W),H.add(ye)}),T=A.pop(),J!==null&&J.renderEnd(),H},this.compileAsync=function(b,F,Y=null){let H=this.compile(b,F,Y);return new Promise(W=>{function ye(){if(H.forEach(function(Be){let Ie=Ke.get(Be).currentProgram;(Ie===void 0||Ie.isReady())&&H.delete(Be)}),H.size===0){W(b);return}setTimeout(ye,10)}tn.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Nf=null;function y1(b){Nf&&Nf(b)}function Pm(){Vs.stop()}function Lm(){Vs.start()}let Vs=new bg;Vs.setAnimationLoop(y1),typeof self<"u"&&Vs.setContext(self),this.setAnimationLoop=function(b){Nf=b,he.setAnimationLoop(b),b===null?Vs.stop():Vs.start()},he.addEventListener("sessionstart",Pm),he.addEventListener("sessionend",Lm),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;J!==null&&J.renderStart(b,F);let Y=he.enabled===!0&&he.isPresenting===!0,H=B!==null&&(ae===null||Y)&&B.begin(N,ae);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),b.isScene===!0&&b.onBeforeRender(N,b,F,ae),T=Q.get(b,A.length),T.init(F),T.state.textureUnits=st.getTextureUnits(),A.push(T),en.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?kn.setFromArrayCamera(F):Tt.setFromProjectionMatrix(en,Bi,F.reversedDepth),Ni=this.localClippingEnabled,fn=ee.init(this.clippingPlanes,Ni),P=_e.get(b,v.length),P.init(),v.push(P),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Be=N.xr.getDepthSensingMesh();Be!==null&&Uf(Be,F,-1/0,N.sortObjects)}Uf(b,F,0,N.sortObjects),P.finish(),J!==null&&J.updateLights(T.state.lightsArray),N.sortObjects===!0&&P.sort(rt,un),Ui=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Ui&&ke.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),fn===!0&&ee.beginShadows();let W=T.state.shadowsArray;if(xe.render(W,b,F),fn===!0&&ee.endShadows(),(H&&B.hasRenderPass())===!1){let Be=P.opaque,be=P.transmissive;if(T.setupLights(),F.isArrayCamera){let Ie=F.cameras;if(be.length>0)for(let Xe=0,Qe=Ie.length;Xe<Qe;Xe++){let At=Ie[Xe];Nm(Be,be,b,At)}Ui&&ke.render(b);for(let Xe=0,Qe=Ie.length;Xe<Qe;Xe++){let At=Ie[Xe];Dm(P,b,At,At.viewport)}}else be.length>0&&Nm(Be,be,b,F),Ui&&ke.render(b),Dm(P,b,F)}ae!==null&&X===0&&(st.updateMultisampleRenderTarget(ae),st.updateRenderTargetMipmap(ae)),H&&B.end(N),b.isScene===!0&&b.onAfterRender(N,b,F),Se.resetDefaultState(),$=-1,oe=null,A.pop(),A.length>0?(T=A[A.length-1],st.setTextureUnits(T.state.textureUnits),fn===!0&&ee.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,J!==null&&J.renderEnd()};function Uf(b,F,Y,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Be=F.isArrayCamera?kn:Tt;if(!b.frustumCulled||b.intersectsFrustum(Be)){H&&On.setFromMatrixPosition(b.matrixWorld).applyMatrix4(en);let be=le.update(b),Ie=b.material;Ie.visible&&P.push(b,be,Ie,Y,On.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Be=F.isArrayCamera?kn:Tt;if(!b.frustumCulled||b.intersectsFrustum(Be)){let be=le.update(b),Ie=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),On.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),On.copy(be.boundingSphere.center)),On.applyMatrix4(b.matrixWorld).applyMatrix4(en)),Array.isArray(Ie)){let Xe=be.groups;for(let Qe=0,At=Xe.length;Qe<At;Qe++){let Ve=Xe[Qe],_t=Ie[Ve.materialIndex];_t&&_t.visible&&P.push(b,be,_t,Y,On.z,Ve,F)}}else Ie.visible&&P.push(b,be,Ie,Y,On.z,null,F)}}}let ye=b.children;for(let Be=0,be=ye.length;Be<be;Be++)Uf(ye[Be],F,Y,H)}function Dm(b,F,Y,H){let{opaque:W,transmissive:ye,transparent:Be}=b;T.setupLightsView(Y),fn===!0&&ee.setGlobalState(N.clippingPlanes,Y),H&&ve.viewport(Ce.copy(H)),W.length>0&&_c(W,F,Y),ye.length>0&&_c(ye,F,Y),Be.length>0&&_c(Be,F,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Nm(b,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Ve=tn.has("EXT_color_buffer_half_float")||tn.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Si(1,1,{generateMipmaps:!0,type:Ve?rr:Ti,minFilter:wr,samples:Math.max(4,nn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let ye=T.state.transmissionRenderTarget[H.id],Be=H.viewport||Ce;ye.setSize(Be.z*N.transmissionResolutionScale,Be.w*N.transmissionResolutionScale);let be=N.getRenderTarget(),Ie=N.getActiveCubeFace(),Xe=N.getActiveMipmapLevel();N.setRenderTarget(ye),N.getClearColor(te),we=N.getClearAlpha(),we<1&&N.setClearColor(16777215,.5),N.clear(),Ui&&ke.render(Y);let Qe=N.toneMapping;N.toneMapping=br;let At=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),fn===!0&&ee.setGlobalState(N.clippingPlanes,H),_c(b,Y,H),st.updateMultisampleRenderTarget(ye),st.updateRenderTargetMipmap(ye),tn.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let _t=0,dn=F.length;_t<dn;_t++){let Xt=F[_t],{object:Wt,geometry:Zn,material:ze,group:ii}=Xt;if(ze.side===ai&&Wt.layers.test(H.layers)){let kt=ze.side;ze.side=si,ze.needsUpdate=!0,Um(Wt,Y,H,Zn,ze,ii),ze.side=kt,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(st.updateMultisampleRenderTarget(ye),st.updateRenderTargetMipmap(ye))}N.setRenderTarget(be,Ie,Xe),N.setClearColor(te,we),At!==void 0&&(H.viewport=At),N.toneMapping=Qe}function _c(b,F,Y){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ye=b.length;W<ye;W++){let Be=b[W],{object:be,geometry:Ie,group:Xe}=Be,Qe=Be.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),be.layers.test(Y.layers)&&Um(be,F,Y,Ie,Qe,Xe)}}function Um(b,F,Y,H,W,ye){J!==null&&W.isNodeMaterial&&J.setObject(b,W),b.onBeforeRender(N,F,Y,H,W,ye),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(N,F,Y,H,b,ye),W.transparent===!0&&W.side===ai&&W.forceSinglePass===!1?(W.side=si,W.needsUpdate=!0,N.renderBufferDirect(Y,F,H,W,b,ye),W.side=bs,W.needsUpdate=!0,N.renderBufferDirect(Y,F,H,W,b,ye),W.side=ai):N.renderBufferDirect(Y,F,H,W,b,ye),b.onAfterRender(N,F,Y,H,W,ye)}function Fm(b){let F=0;for(let Y of b)Y.texture!==null&&F++;return F}function Bo(b,F,Y){F.isScene!==!0&&(F=_i);let H=Ke.get(b),W=T.state.lights,ye=T.state.shadowsArray,Be=W.state.version,be=ie.getParameters(b,W.state,ye,F,Y,T.state.lightProbeGridArray),Ie=ie.getProgramCacheKey(be),Xe=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=C.get(b.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Xe===void 0&&(b.addEventListener("dispose",mt),Xe=new Map,H.programs=Xe,H.programVariants=new Map);let At=Xe.get(Ie);if(At!==void 0){if(H.currentProgram===At&&H.lightsStateVersion===Be)return Om(b,be),At}else be.uniforms=ie.getUniforms(b),J!==null&&b.isNodeMaterial&&J.build(b,Y,be),b.onBeforeCompile(be,N),At=ie.acquireProgram(be,Ie),Xe.set(Ie,At),H.uniforms=be.uniforms;let Ve=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),Om(b,be),H.needsLights=M1(b),H.lightsStateVersion=Be,H.needsLights&&(Ve.ambientLightColor.value=W.state.ambient,Ve.sunLights.value=W.state.sun,Ve.sunLightShadows.value=W.state.sunShadow,Ve.directionalLights.value=W.state.directional,Ve.directionalLightShadows.value=W.state.directionalShadow,Ve.spotLights.value=W.state.spot,Ve.spotLightShadows.value=W.state.spotShadow,Ve.rectAreaLights.value=W.state.rectArea,Ve.ltc_1.value=W.state.rectAreaLTC1,Ve.ltc_2.value=W.state.rectAreaLTC2,Ve.pointLights.value=W.state.point,Ve.pointLightShadows.value=W.state.pointShadow,Ve.hemisphereLights.value=W.state.hemi,Ve.sunShadowMatrix.value=W.state.sunShadowMatrix,Ve.sunShadowCascade.value=W.state.sunShadowCascade,Ve.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ve.spotLightMatrix.value=W.state.spotLightMatrix,Ve.spotLightMap.value=W.state.spotLightMap,Ve.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Fm(T.state.lightProbeGridArray),H.currentProgram=At,H.uniformsList=null,At}function b1(b,F,Y,H,W){let ye=Ke.get(b),Be=ye.currentProgram.id+","+H+","+W,be=ye.programVariants.get(Be);return be===void 0?(be=Bo(b,F,Y),ye.programVariants.set(Be,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=W),be}function km(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=fo.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Om(b,F){let Y=Ke.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function w1(b,F,Y,H,W){F.isScene!==!0&&(F=_i),st.resetTextureUnits();let ye=F.fog,Be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,be=ae===null?N.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:yt.workingColorSpace,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Xe=C.get(H.envMap||Be,Ie),Qe=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,At=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ve=!!Y.morphAttributes.position,_t=!!Y.morphAttributes.normal,dn=!!Y.morphAttributes.color,Xt=br;H.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Xt=N.toneMapping);let Wt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Zn=Wt!==void 0?Wt.length:0,ze=Ke.get(H),ii=T.state.lights;if(fn===!0&&(Ni===!0||b!==oe)){let Jt=b===oe&&H.id===$;ee.setState(H,b,Jt)}let kt=!1,Gs=!1;H.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==ii.state.version||W.isBatchedMesh&&ze.batching===!1||!W.isBatchedMesh&&ze.batching===!0||W.isBatchedMesh&&ze.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&ze.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&ze.instancing===!1||!W.isInstancedMesh&&ze.instancing===!0||W.isSkinnedMesh&&ze.skinning===!1||!W.isSkinnedMesh&&ze.skinning===!0||W.isInstancedMesh&&ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ze.instancingMorph===!1&&W.morphTexture!==null||ze.envMap!==Xe||H.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ee.numPlanes||ze.numIntersection!==ee.numIntersection)||ze.vertexAlphas!==Qe||ze.vertexTangents!==At||ze.morphTargets!==Ve||ze.morphNormals!==_t||ze.morphColors!==dn||ze.morphTargetsCount!==Zn||ze.numLightProbeGrids!==Fm(T.state.lightProbeGridArray)?kt=!0:(ze.outputColorSpace!==be||ze.toneMapping!==Xt)&&(Gs=!0):(kt=!0,ze.__version=H.version);let Jn=ze.currentProgram;(kt===!0||Gs===!0)&&(Jn=Gs===!0?b1(H,F,W,be,Xt):Bo(H,F,W),J&&H.isNodeMaterial&&J.onUpdateProgram(H,Jn,ze));let yc=!1,hs=!1,Hs=!1,It=Jn.getUniforms(),Ln=ze.uniforms;if(ve.useProgram(Jn.program)&&(yc=!0,hs=!0,Hs=!0),H.id!==$&&($=H.id,hs=!0),yc||oe!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),It.setValue(k,"projectionMatrix",b.projectionMatrix),It.setValue(k,"viewMatrix",b.matrixWorldInverse);let Tn=It.map.cameraPosition;Tn!==void 0&&Tn.setValue(k,Ji.setFromMatrixPosition(b.matrixWorld)),nn.logarithmicDepthBuffer&&It.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&It.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),oe!==b&&(oe=b,hs=!0,Hs=!0)}if(ze.needsLights&&(ii.state.sunShadowMap.length>0&&It.setValue(k,"sunShadowMap",ii.state.sunShadowMap,st),ii.state.directionalShadowMap.length>0&&It.setValue(k,"directionalShadowMap",ii.state.directionalShadowMap,st),ii.state.spotShadowMap.length>0&&It.setValue(k,"spotShadowMap",ii.state.spotShadowMap,st),ii.state.pointShadowMap.length>0&&It.setValue(k,"pointShadowMap",ii.state.pointShadowMap,st)),W.isSkinnedMesh){It.setOptional(k,W,"bindMatrix"),It.setOptional(k,W,"bindMatrixInverse");let Jt=W.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),It.setValue(k,"boneTexture",Jt.boneTexture,st))}W.isBatchedMesh&&(It.setOptional(k,W,"batchingTexture"),It.setValue(k,"batchingTexture",W._matricesTexture,st),It.setOptional(k,W,"batchingIdTexture"),It.setValue(k,"batchingIdTexture",W._indirectTexture,st),It.setOptional(k,W,"batchingColorTexture"),W._colorsTexture!==null&&It.setValue(k,"batchingColorTexture",W._colorsTexture,st));let Ki=Y.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&D.update(W,Y,Jn),(hs||ze.receiveShadow!==W.receiveShadow)&&(ze.receiveShadow=W.receiveShadow,It.setValue(k,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=QS()),hs){if(It.setValue(k,"toneMappingExposure",N.toneMappingExposure),ze.needsLights&&S1(Ln,Hs),ye&&H.fog===!0&&ge.refreshFogUniforms(Ln,ye),ge.refreshMaterialUniforms(Ln,H,Me,qe,T.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Jt=E,Tn=0;for(let fr of T.state.lightProbeGridArray)fr.texture!==null&&(Jt.textures[Tn]=fr.texture,Jt.min[Tn]=fr.boundingBox.min,Jt.max[Tn]=fr.boundingBox.max,Jt.resolution[Tn]=fr.resolution,Jt.intensity[Tn]=fr.intensity,Tn++);for(let fr in Jt)Jt[fr].length=Tn;Ln.probesSH.value=Jt.textures,Ln.probesMin.value=Jt.min,Ln.probesMax.value=Jt.max,Ln.probesResolution.value=Jt.resolution,Ln.probesIntensity.value=Jt.intensity}fo.upload(k,km(ze),Ln,st)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fo.upload(k,km(ze),Ln,st),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&It.setValue(k,"center",W.center),It.setValue(k,"modelViewMatrix",W.modelViewMatrix),It.setValue(k,"normalMatrix",W.normalMatrix),It.setValue(k,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Jt=H.uniformsGroups;for(let Tn=0,fr=Jt.length;Tn<fr;Tn++){let zm=Jt[Tn];Te.update(zm,Jn),Te.bind(zm,Jn)}}return Jn}function S1(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function M1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(b,F,Y){let H=Ke.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ke.get(b.texture).__webglTexture=F,Ke.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let Y=Ke.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Y=0){ae=b,ne=F,X=Y;let H=null,W=!1,ye=!1;if(b){let be=Ke.get(b);if(be.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,be.__webglFramebuffer),Ce.copy(b.viewport),Ne.copy(b.scissor),lt=b.scissorTest,ve.viewport(Ce),ve.scissor(Ne),ve.setScissorTest(lt),$=-1;return}else if(be.__webglFramebuffer===void 0)st.setupRenderTarget(b);else if(be.__hasExternalTextures)st.rebindTextures(b,Ke.get(b.texture).__webglTexture,Ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Ke.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");st.setupDepthRenderbuffer(b)}}let Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);let Xe=Ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Xe[F])?H=Xe[F][Y]:H=Xe[F],W=!0):b.samples>0&&st.useMultisampledRTT(b)===!1?H=Ke.get(b).__webglMultisampledFramebuffer:Array.isArray(Xe)?H=Xe[Y]:H=Xe,Ce.copy(b.viewport),Ne.copy(b.scissor),lt=b.scissorTest}else Ce.copy(Je).multiplyScalar(Me).round(),Ne.copy(Ut).multiplyScalar(Me).round(),lt=Ht;if(Y!==0&&(H=z),ve.bindFramebuffer(k.FRAMEBUFFER,H)&&ve.drawBuffers(b,H),ve.viewport(Ce),ve.scissor(Ne),ve.setScissorTest(lt),W){let be=Ke.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Y)}else if(ye){let be=F;for(let Ie=0;Ie<b.textures.length;Ie++){let Xe=Ke.get(b.textures[Ie]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ie,Xe.__webglTexture,Y,be)}}else if(b!==null&&Y!==0){let be=Ke.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,be.__webglTexture,Y)}$=-1};function Bm(b){let F=Ke.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=nn.textureFormatReadable(b.format),F.__typeReadable=nn.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,Y,H,W,ye,Be,be=0){if(!(b&&b.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let Xe=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);try{let Qe=b.textures[be],At=Qe.format,Ve=Qe.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let _t=Bm(Qe);if(_t.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-W&&k.readPixels(F,Y,H,W,pe.convert(At),pe.convert(Ve),ye)}finally{ve.bindFramebuffer(k.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,H,W,ye,Be,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-W){let Xe=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Ie);let Qe=b.textures[be],At=Qe.format,Ve=Qe.type;b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+be);let _t=Bm(Qe);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,dn),k.bufferData(k.PIXEL_PACK_BUFFER,ye.byteLength,k.STREAM_READ),k.readPixels(F,Y,H,W,pe.convert(At),pe.convert(Ve),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(k.READ_FRAMEBUFFER,Xe);let Xt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Z0(k,Xt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,dn),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ye),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(dn),k.deleteSync(Xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(b.image.width*H),ye=Math.floor(b.image.height*H),Be=F!==null?F.x:0,be=F!==null?F.y:0;st.setTexture2D(b,0),ve.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,Y,0,0,Be,be,W,ye),ve.unbindTexture()},this.copyTextureToTexture=function(b,F,Y=null,H=null,W=0,ye=0){let Be,be,Ie,Xe,Qe,At,Ve,_t,dn,Xt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Y!==null)Be=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,Qe=Y.min.y,At=Y.isBox3?Y.min.z:0;else{let It=Math.pow(2,-W);Be=Math.floor(b.width*It),be=Math.floor(b.height*It),b.isDataArrayTexture?Ie=Xt.depth:b.isData3DTexture?Ie=Math.floor(Xt.depth*It):Ie=1,Xe=0,Qe=0,At=0}H!==null?(Ve=H.x,_t=H.y,dn=H.z):(Ve=0,_t=0,dn=0);let Wt=pe.convert(F.format),Zn=pe.convert(F.type),ze;F.isData3DTexture?(st.setTexture3D(F,0),ze=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(st.setTexture2DArray(F,0),ze=k.TEXTURE_2D_ARRAY):(st.setTexture2D(F,0),ze=k.TEXTURE_2D),ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let ii=ve.getParameter(k.UNPACK_ROW_LENGTH),kt=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),Gs=ve.getParameter(k.UNPACK_SKIP_PIXELS),Jn=ve.getParameter(k.UNPACK_SKIP_ROWS),yc=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,Xt.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xt.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,At);let hs=b.isDataArrayTexture||b.isData3DTexture,Hs=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let It=Ke.get(b),Ln=Ke.get(F),Ki=Ke.get(It.__renderTarget),Jt=Ke.get(Ln.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Ki.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Tn=0;Tn<Ie;Tn++)hs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(b).__webglTexture,W,At+Tn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ke.get(F).__webglTexture,ye,dn+Tn)),k.blitFramebuffer(Xe,Qe,Xe+Be,Qe+be,Ve,_t,Ve+Be,_t+be,k.DEPTH_BUFFER_BIT,k.NEAREST);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ke.has(b)){let It=Ke.get(b),Ln=Ke.get(F);ve.bindFramebuffer(k.READ_FRAMEBUFFER,q),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,K);for(let Ki=0;Ki<Ie;Ki++)hs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,W,At+Ki):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,W),Hs?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ln.__webglTexture,ye,dn+Ki):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ln.__webglTexture,ye),W!==0?k.blitFramebuffer(Xe,Qe,Xe+Be,Qe+be,Ve,_t,Ve+Be,_t+be,k.COLOR_BUFFER_BIT,k.NEAREST):Hs?k.copyTexSubImage3D(ze,ye,Ve,_t,dn+Ki,Xe,Qe,Be,be):k.copyTexSubImage2D(ze,ye,Ve,_t,Xe,Qe,Be,be);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Hs?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(ze,ye,Ve,_t,dn,Be,be,Ie,Wt,Zn,Xt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(ze,ye,Ve,_t,dn,Xt.width,Xt.height,Ie,Wt,Xt.data):k.texSubImage3D(ze,ye,Ve,_t,dn,Be,be,Ie,Wt,Zn,Xt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ye,Ve,_t,Be,be,Wt,Zn,Xt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ye,Ve,_t,Xt.width,Xt.height,Wt,Xt.data):k.texSubImage2D(k.TEXTURE_2D,ye,Ve,_t,Be,be,Wt,Zn,Xt);ve.pixelStorei(k.UNPACK_ROW_LENGTH,ii),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,kt),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Gs),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Jn),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,yc),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&k.generateMipmap(ze),ve.unbindTexture()},this.initRenderTarget=function(b){Ke.get(b).__webglFramebuffer===void 0&&st.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?st.setTextureCube(b,0):b.isData3DTexture?st.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?st.setTexture2DArray(b,0):st.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){ne=0,X=0,ae=null,ve.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var Ei=Uint8Array,go=Uint16Array,eM=Int32Array,Lg=new Ei([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Dg=new Ei([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),tM=new Ei([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ng=function(n,e){for(var t=new go(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new eM(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Ug=Ng(Lg,2),Fg=Ug.b,nM=Ug.r;Fg[28]=258,nM[258]=28;var kg=Ng(Dg,0),iM=kg.b,CR=kg.r,cp=new go(32768);for(Bt=0;Bt<32768;++Bt)Zr=(Bt&43690)>>1|(Bt&21845)<<1,Zr=(Zr&52428)>>2|(Zr&13107)<<2,Zr=(Zr&61680)>>4|(Zr&3855)<<4,cp[Bt]=((Zr&65280)>>8|(Zr&255)<<8)>>1;var Zr,Bt,yl=(function(n,e,t){for(var i=n.length,r=0,s=new go(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new go(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new go(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var h=r<<4|n[r],f=e-n[r],d=a[n[r]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)o[cp[d]>>l]=h}else for(o=new go(i),r=0;r<i;++r)n[r]&&(o[r]=cp[a[n[r]-1]++]>>15-n[r]);return o}),bl=new Ei(288);for(Bt=0;Bt<144;++Bt)bl[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)bl[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)bl[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)bl[Bt]=8;var Bt,Og=new Ei(32);for(Bt=0;Bt<32;++Bt)Og[Bt]=5;var Bt;var rM=yl(bl,9,1);var sM=yl(Og,5,1),op=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},sr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},lp=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},aM=function(n){return(n+7)/8|0},oM=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ei(n.subarray(e,t))};var lM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ar=function(n,e,t){var i=new Error(e||lM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ar),!t)throw i;return i},cM=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ei(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Ei(r*3));var h=function(Je){var Ut=t.length;if(Je>Ut){var Ht=new Ei(Math.max(Ut*2,Je));Ht.set(t),t=Ht}},f=e.f||0,d=e.p||0,u=e.b||0,p=e.l,g=e.d,w=e.m,x=e.n,m=r*8;do{if(!p){f=sr(n,d,1);var M=sr(n,d+1,3);if(d+=3,M)if(M==1)p=rM,g=sM,w=9,x=5;else if(M==2){var T=sr(n,d,31)+257,v=sr(n,d+10,15)+4,A=T+sr(n,d+5,31)+1;d+=14;for(var B=new Ei(A),N=new Ei(19),O=0;O<v;++O)N[tM[O]]=sr(n,d+O*3,7);d+=v*3;for(var J=op(N),z=(1<<J)-1,q=yl(N,J,1),O=0;O<A;){var K=q[sr(n,d,z)];d+=K&15;var I=K>>4;if(I<16)B[O++]=I;else{var ne=0,X=0;for(I==16?(X=3+sr(n,d,3),d+=2,ne=B[O-1]):I==17?(X=3+sr(n,d,7),d+=3):I==18&&(X=11+sr(n,d,127),d+=7);X--;)B[O++]=ne}}var ae=B.subarray(0,T),$=B.subarray(T);w=op(ae),x=op($),p=yl(ae,w,1),g=yl($,x,1)}else ar(1);else{var I=aM(d)+4,E=n[I-4]|n[I-3]<<8,P=I+E;if(P>r){l&&ar(0);break}o&&h(u+E),t.set(n.subarray(I,P),u),e.b=u+=E,e.p=d=P*8,e.f=f;continue}if(d>m){l&&ar(0);break}}o&&h(u+131072);for(var oe=(1<<w)-1,Ce=(1<<x)-1,Ne=d;;Ne=d){var ne=p[lp(n,d)&oe],lt=ne>>4;if(d+=ne&15,d>m){l&&ar(0);break}if(ne||ar(2),lt<256)t[u++]=lt;else if(lt==256){Ne=d,p=null;break}else{var te=lt-254;if(lt>264){var O=lt-257,we=Lg[O];te=sr(n,d,(1<<we)-1)+Fg[O],d+=we}var Ue=g[lp(n,d)&Ce],qe=Ue>>4;Ue||ar(3),d+=Ue&15;var $=iM[qe];if(qe>3){var we=Dg[qe];$+=lp(n,d)&(1<<we)-1,d+=we}if(d>m){l&&ar(0);break}o&&h(u+131072);var Me=u+te;if(u<$){var rt=s-$,un=Math.min($,Me);for(rt+u<0&&ar(3);u<un;++u)t[u]=i[rt+u]}for(;u<Me;++u)t[u]=t[u-$]}}e.l=p,e.p=Ne,e.b=u,e.f=f,p&&(f=1,e.m=w,e.d=g,e.n=x)}while(!f);return u!=t.length&&a?oM(t,0,u):t.subarray(0,u)};var hM=new Ei(0);var uM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ar(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},fM=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function mu(n,e){var t=uM(n);return t+8>n.length&&ar(6,"invalid gzip data"),cM(n.subarray(t,-8),{i:2},e&&e.out||new Ei(fM(n)),e&&e.dictionary)}var dM=typeof TextDecoder<"u"&&new TextDecoder,pM=0;try{dM.decode(hM,{stream:!0}),pM=1}catch{}async function or(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let h=await a.blob();return clearTimeout(r),h}let o=[],l=a.body.getReader();for(;;){let{done:h,value:f}=await l.read();if(h)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function gu(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}yt.enabled=!1;var $r=document.querySelector("canvas"),Vn=(()=>{try{return new fu({canvas:$r,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw gu("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Vn.outputColorSpace=Js;var ht=new Jo,me=new ri(66,.5,.012,60);me.rotation.order="YXZ";ht.add(me);var Ri=(n=0,e=0,t=0)=>new V(n,e,t),Pe={lamp:{value:Ri()},corr:{value:Ri()},moon:{value:Ri()},tube:{value:Ri()},spill:{value:Ri()},amb:{value:Ri()},lampAt:{value:Ri(1.162,1.07,.292)},torchAt:{value:Ri()},torchTo:{value:Ri(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:Ri()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:Ri(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:Ri(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},vu=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,_u=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,yu=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,mM=vu+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+_u+`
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
  o=vec4(grade(col*gain),1.);}`,gM=vu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+_u+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,xM=vu+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+_u+`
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
  o=vec4(grade(c),1.);}`,bu=n=>{let e={};for(let t in Pe)e[t]=Pe[t];return Object.assign(e,n)};function Rn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:h=n==="D"||n==="Q",gain:f=1,probe:d=[.1,.1,.3]}){let u={};i&&(u.FLOOR=1),r&&(u.FIG=1),s&&(u.VCOL=1),a&&(u.PIC=1),o&&(u.MORPH=1),l&&(u.OUT=1),h&&(u.HUT=1),n==="Q"&&(u.HFIG=1);let p=n?xu[n]:{};return new Xr({glslVersion:Ms,vertexShader:yu,fragmentShader:mM,defines:u,side:ai,uniforms:bu({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:Ri(...d)}})})}var vM=()=>new Xr({glslVersion:Ms,vertexShader:yu,fragmentShader:gM,side:ai,uniforms:bu({})}),wl=n=>new Xr({glslVersion:Ms,vertexShader:yu,fragmentShader:xM,side:ai,uniforms:bu({side:{value:n}})}),Jr=(n,e={},t={})=>new Xr({glslVersion:Ms,vertexShader:yu,fragmentShader:vu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+_u+n,side:ai,uniforms:bu(e),...t}),xu={};function Sl(n,e){return or(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new zn(t);return i.flipY=!1,i.colorSpace=Gi,i.anisotropy=4,i.needsUpdate=!0,i})}function zg(n){let e=new xs(n);return e.colorSpace=Gi,e.anisotropy=8,e.minFilter=wr,e}function _M(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let d=Float32Array.from({length:f*f},t);return(u,p,g=f)=>{u*=f,p*=g;let w=Math.floor(u),x=Math.floor(p),m=u-w,M=p-x;m=m*m*(3-2*m),M=M*M*(3-2*M);let I=(E,P)=>d[(E%f+f)%f+(P%g+g)%g*f];return(I(w,x)*(1-m)+I(w+1,x)*m)*(1-M)+(I(w,x+1)*(1-m)+I(w+1,x+1)*m)*M}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let f=0,d=0;f<512;f++)for(let u=0;u<512;u++,d+=4){let p=u/512,g=f/512,w=s(p,g)*.16+a(p,g)*.4+o(p,g)*.44;e[d]=255*Math.min(1,Math.max(0,.5+(w-.5)*1.5+(r(p,g)-.5)*.1));let x=Math.sin(u*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[d+1]=255*Math.min(1,Math.max(0,.5+x+(a(p,g)-.5)*.5+(s(p,g)-.5)*.3)),e[d+2]=255*Math.min(1,Math.max(0,.5+(o(p,g)-.5)*.5+(l(p,g,16)-.5)*.4+(a(p,g)>.84?.3:0))),e[d+3]=255*Math.min(1,Math.max(0,.5+(l(p,g,8)-.5)*.9+(o(p,g,13)-.5)*.5))}let h=new ao(e,512,512,Ai);return h.wrapS=h.wrapT=eo,h.minFilter=wr,h.magFilter=Bn,h.generateMipmaps=!0,h.needsUpdate=!0,h}var re={},Kr={};function Ci(n,e,t,i,r){let s=new ui;return s.setAttribute("position",new Yt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Yt(e,4,!0):new Yt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Yt(t,2,!0):new Yt(t,2)),i&&s.setAttribute("prop",new Yt(i,4,!0)),s.setIndex(new Yt(r,1)),s}var hp=n=>n[0]===31&&n[1]===139?mu(n):n;function up(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let d=0;d<a.nv;d++)for(let u=0;u<3;u++)l[d*3+u]=a.min[u]+o[d*4+u]/65535*a.ext[u];let h=Ci(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new nt(h,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,ht.add(f),re[a.name]=f}return r}async function Vg(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([or(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>Sl(n+r,e))]);return xu.D={col:i[0],l1:i[1],l2:i[2]},xu.Q={col:i[3]},up(hp(new Uint8Array(t)),r=>Rn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function Gg(){let n=hp(new Uint8Array(await(await or("assets/men.bin.gz")).arrayBuffer())),e={};return up(n,()=>{let t=Rn({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=re[t],ht.remove(re[t]),delete re[t]}),e}var Bg={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function Hg(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Pe.tDet.value=_M();let s=or(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),hp(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,h,f])=>{let d=await Sl(r+f,i);(xu[l]||={})[h]=d}));let o=up(await s,l=>l.name in Bg?Jr(`void main(){o=vec4(grade(${Bg[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Jr("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):vM():Rn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Kr[l]=o.pics[l]}function vn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),h=[];for(let f=0,d=0;f<=i;f++)for(let u=0;u<=t;u++,d++)s.set([(u/t-.5)*n,(.5-f/i)*e,0],d*3),a.set([0,0,1],d*3),o.set([u/t,1-f/i],d*2),f<i&&u<t&&h.push(d,d+t+1,d+1,d+1,d+t+1,d+t+2);return Ci(s,a,o,l,new Uint16Array(h))}function Wg(n,e){let t=e.rot,i=new Ot().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var ct={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function xo(){let n=innerWidth,e=innerHeight;Vn.setPixelRatio(ct.scale),Vn.setSize(n,e,!1),me.aspect=n/e,me.userData.wide=n>e,Pe.res.value.set(Vn.domElement.width,Vn.domElement.height,1),me.updateProjectionMatrix()}function qg(n){if(n>.2||ct.lock)return;ct.ms+=(n*1e3-ct.ms)*.06,ct.fps=1e3/ct.ms;let e=ct.half?36:21.5,t=Math.abs(ct.ms-33.3)<1.6;if(ct.ms>e){if(ct.good=0,++ct.bad<46)return;if(ct.bad=0,t&&ct.step?.at30){ct.scale=ct.step.scale,ct.half=!0,ct.step=null,xo();return}ct.scale>.95?(ct.step={scale:ct.scale,at30:t},ct.scale=Math.max(.9,ct.scale*.84),xo()):ct.half||(ct.half=!0,ct.ms=33)}else ct.bad=0,!ct.half&&ct.ms<17.4&&ct.scale<ct.max&&++ct.good>600&&(ct.good=0,ct.scale=Math.min(ct.max,ct.scale*1.1),xo())}function Xg(){Object.assign(ct,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:Ar,cos:BR,PI:Rr,abs:fp,min:Yg,max:Ml,exp:Ts,hypot:dp,atan2:Zg,asin:Jg,sqrt:zR}=Math,xt=(n,e=0,t=1)=>Ml(e,Yg(t,n)),ft=n=>(n=xt(n),n*n*(3-2*n)),Er=(n,e,t)=>n+(e-n)*t,at={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.8,.5,.8],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[.98,1.26,2.74],at:[1.52,.8,2.6],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},pp=n=>Zg(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),mp=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Jg(e[1]/dp(...e))},S={at:"cover",p:new V(...at.cover.p),yaw:pp(at.cover),pitch:mp(at.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},$g=(n,e)=>{let t=(n-e)%(2*Rr);return e+(t>Rr?t-2*Rr:t<-Rr?t+2*Rr:t)};function dt(n,e){if(S.at===n&&S.t>=1)return S.ox*=.999,Promise.resolve(!0);S.glance=null;let t=at[n],i=S.p.clone(),r=new V(...t.p),s=dp(i.x-r.x,i.z-r.z),a=S.yaw+S.ox,o=$g(pp(t),a);if(S.from={a:i,b:r,yaw:a,pitch:S.pitch+S.oy,y1:o,p1:mp(t),mid:null,d:s,fov:S.fov,f1:t.fov||0},t.hut)t.mid&&(S.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)S.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=Er(l.x,.1,Ml(i.z,r.z)>1.9?.9:.25),l.y=Ml(i.y,r.y,1.5),S.from.mid=l}return S.dur=e||xt(.55+s*.62,.6,t.out?3.6:3),S.t=0,S.at=n,S.ox=S.oy=S.vx=S.vy=0,S.stepped=0,S.onArrive?.(!1),new Promise(l=>S.onArrive=l)}function gp(n,e){let t=1.55/innerHeight*1.25;S.vx=n*t,S.vy=e*t,S.ox+=S.vx,S.oy+=S.vy}function Lt(n,e,t,i=1){let[r,s,a]=at[S.at].look,o=r<5,l=$g(Zg(-(n-S.p.x),-(t-S.p.z)),S.yaw+S.ox)-S.yaw,h=Jg(xt((e-S.p.y)/dp(n-S.p.x,e-S.p.y,t-S.p.z),-1,1))-S.pitch;o&&(l=xt(l,-r*.8,r*.8),h=xt(h,-a*.8,s*.8)),S.glance={yaw:l,pitch:h,k:i,t:o?1.2:3}}function Kg(n){let e=at[S.at];if(S.phase+=n,S.t<1){let I=S.from;S.t=Yg(1,S.t+n/S.dur);let E=ft(S.t);if(I.mid){let T=1-E;S.p.set(0,0,0).addScaledVector(I.a,T*T).addScaledVector(I.mid,2*T*E).addScaledVector(I.b,E*E)}else S.p.lerpVectors(I.a,I.b,E);let P=ft(S.t*(I.mid?1.05:1.25));if(S.yaw=Er(I.yaw,I.y1,P),S.pitch=Er(I.pitch,I.p1,ft(S.t*1.1-.1))-(I.d>1?.1*Ar(Rr*S.t):0),S.fov=Er(I.fov,I.f1,E),I.d>.8){let T=Ml(1,Math.round(I.d/.68)),v=S.t*T;S.bob=Ar(Rr*(v%1))*.026*Ar(Rr*xt(S.t*1.15)),Math.floor(v)>S.stepped&&(S.stepped=Math.floor(v),S.onStep?.())}if(S.t===1){let T=S.onArrive;S.onArrive=null,S.bob=0,T?.(!0)}}if(S.glance&&(S.glance.t-=n)<0&&(S.glance=null),S.glance&&!S.grab){let I=S.glance,E=1-Ts(-n*2.6*I.k);S.ox+=(I.yaw-S.ox)*E,S.oy+=(I.pitch-S.oy)*E,fp(I.yaw-S.ox)<.03&&(S.glance=null)}if(S.grab)S.glance=null;else{S.ox+=S.vx*n*60*.9,S.oy+=S.vy*n*60*.9;let I=Ts(-n*5.2);S.vx*=I,S.vy*=I}let[t,i,r]=e.look,s=1-Ts(-n*9),a=S.t<1?S.from.p1:S.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&fp(S.ox)>t&&(S.ox=Er(S.ox,Math.sign(S.ox)*t,s)),S.oy>l&&(S.oy=Er(S.oy,l,s)),S.oy<o&&(S.oy=Er(S.oy,o,s)),t<5){let I=Ts(-n*(S.grab?0:.9));S.ox*=I,S.oy*=I}let h=S.at==="upper"?0:S.breath,f=S.phase,d=Ar(f*1.45)*h,u=Ar(f*.61+1)*.6+Ar(f*.37)*.4;S.shake*=Ts(-n*4.2),S.jolt*=Ts(-n*7),S.roll+=(S.rollTo-S.roll)*(1-Ts(-n*3));let p=S.shake,g=S.yaw+S.ox+.0065*u+p*.02*Ar(f*47),w=S.pitch+S.oy+.0042*d+p*.024*Ar(f*53)-S.jolt*.03;me.position.copy(S.p).add(S.extra),me.position.y+=.0042*d-S.bob+p*.006*Ar(f*61),me.position.x+=.004*u+Ar(Rr*S.stepped)*S.bob,me.rotation.set(w,g,S.roll+.004*u-S.vx*.22,"YXZ");let x=me.aspect>1,m=S.fov||(x?48:xt(66+(.46-me.aspect)*60,60,74));x&&S.fov&&(m=S.fov*.8),S.scanZoom=(S.scanZoom||0)+((S.at==="field"?1:0)-(S.scanZoom||0))*(1-Ts(-n*5));let M=360/Rr*Math.atan(.405/me.aspect);m+=Ml(0,M-m)*S.scanZoom,fp(me.fov-m)>.01&&(me.fov=m,me.updateProjectionMatrix()),me.updateMatrixWorld(),Pe.eye.value.copy(me.position)}function Ii(n){let e=at[n];S.at=n,S.t=1,S.p.set(...e.p),S.yaw=pp(e),S.pitch=mp(e),S.ox=S.oy=S.vx=S.vy=S.bob=0,S.fov=e.fov||0,S.roll=S.rollTo=0,S.glance=null,S.onArrive=null,S.extra.set(0,0,0)}var St={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new Kt,tips:{},tap:0},Hi,jr,As;async function nx(){let n=new Uint8Array(await(await or("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=mu(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);As=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=As.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(As.poses.length*i*6/4)*4+i*4,As.tri*3),Hi={},jr={},As.poses.forEach((l,h)=>{let f=new Int16Array(e,s+h*i*6,i*3),d=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)d[p]=f[p]/32767*As.scale;for(let p=0;p<r.length;p+=3){let g=r[p]*3,w=r[p+1]*3,x=r[p+2]*3,m=d[w]-d[g],M=d[w+1]-d[g+1],I=d[w+2]-d[g+2],E=d[x]-d[g],P=d[x+1]-d[g+1],T=d[x+2]-d[g+2],v=M*T-I*P,A=I*E-m*T,B=m*P-M*E;for(let N of[g,w,x])u[N]+=v,u[N+1]+=A,u[N+2]+=B}for(let p=0;p<i*3;p+=3){let g=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=g,u[p+1]/=g,u[p+2]/=g}Hi[l]=d,jr[l]=u});let a=new Uint8Array(e,s+Math.ceil(As.poses.length*i*6/4)*4,i*4);[a,r]=yM(a,r),i=a.length/4;let o=Ci(Hi.relax.slice(),jr.relax.slice(),new Float32Array(i*2),a,r);St.mesh=new nt(o,Rn({vcol:!0,live:1,probe:[.12,.08,.3]})),St.mesh.frustumCulled=!1,St.mesh.visible=!1,St.tips=As.tips,ht.add(St.mesh)}function yM(n,e){let t=n.length/4,i=Hi.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let m=0;m<t;m++){let M=[0,1,2].map(I=>Math.round(i[m*3+I]*2e4)).join();r.has(M)||r.set(M,m),s[m]=r.get(M)}for(let m=0;m<e.length;m+=3)for(let M=0;M<3;M++){let I=e[m+M],E=e[m+(M+1)%3],P=s[I]<s[E]?s[I]+"_"+s[E]:s[E]+"_"+s[I];a.has(P)?a.set(P,null):a.set(P,[I,E])}let l=[...a.values()].filter(Boolean),h=Math.max(...l.map(([m])=>i[m*3+2]));l=l.filter(([m,M])=>i[m*3+2]>h-.05&&i[M*3+2]>h-.05);let f=[...new Set(l.flat())],d=new Map(f.map((m,M)=>[m,M])),u=St.ring=f.length,p=[[.1,1.12],[.62,1.7]],g=t+u*p.length,w=[...e];l.forEach(([m,M])=>{let I=[m,M],E=P=>P;p.forEach((P,T)=>{let v=N=>t+T*u+d.get(N),A=T?t+(T-1)*u+d.get(m):m,B=T?t+(T-1)*u+d.get(M):M;w.push(B,A,v(m),B,v(m),v(M))})});for(let m in Hi){let M=new Float32Array(g*3),I=new Float32Array(g*3),E=[0,0,0];M.set(Hi[m]),I.set(jr[m]);for(let P of f)for(let T=0;T<3;T++)E[T]+=Hi[m][P*3+T]/u;p.forEach(([P,T],v)=>f.forEach((A,B)=>{let N=(t+v*u+B)*3;for(let O=0;O<3;O++)M[N+O]=E[O]+(Hi[m][A*3+O]-E[O])*(O<2?T:0)+(O===2?P:0),I[N+O]=jr[m][A*3+O]})),Hi[m]=M,jr[m]=I}let x=new Uint8Array(g*4);return x.set(n),p.forEach((m,M)=>f.forEach((I,E)=>x.set(n.subarray(I*4,I*4+4),(t+M*u+E)*4))),[x,new Uint16Array(w)]}var jg=new V,Tl=new V,Es=new V,Qg=new Ot,ra=new V,ex=new V,wu=new Kt,tx=new V;function _n(n,e,t="i"){St.mesh&&(St.pose!==e&&(bM(),St.pose=e,St.blend=0),St.target=n,St.tip=t,!St.on&&St.k<.02&&(St.k=0,St.fresh=!0),St.on=!0)}St.gripPose=()=>({p:Hi.grip,n:jr.grip});St.poses=()=>({P:Hi,N:jr});var Wi=()=>{St.on=!1},Su,xp;function bM(){let n=St.mesh.geometry;Su=n.attributes.position.array.slice(),xp=n.attributes.normal.array.slice()}function ix(n){let e=St;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Su){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,h=Hi[e.pose],f=jr[e.pose],d=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<o.length;u++)o[u]=Su[u]+(h[u]-Su[u])*d,l[u]=xp[u]+(f[u]-xp[u])*d;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();ra.copy(t.at),tx.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(me.matrixWorld),t.arm?Es.copy(t.arm):Es.copy(tx).sub(ra),Es.normalize(),Tl.copy(t.up||me.up),Tl.addScaledVector(Es,-Tl.dot(Es)).normalize(),jg.crossVectors(Tl,Es),Qg.makeBasis(jg,Tl,Es),wu.setFromRotationMatrix(Qg);let i=e.tips[e.pose][e.tip];ex.set(i[0],i[1],i[2]).applyQuaternion(wu),ra.sub(ex);let r=1-e.k;ra.addScaledVector(Es,r*.34+e.tap*.035),ra.y-=r*.16,e.fresh&&(e.pos.copy(ra),e.q.copy(wu),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(ra,s),e.q.slerp(wu,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var wM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},sx=[],ax=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{sx[e]=await createImageBitmap(await or(`assets/${n}.jpg`))})),ox=()=>Promise.all(Object.entries(wM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),rx=11,Qt=()=>(rx=Math.imul(rx,1664525)+1013904223>>>0)/4294967296,Ru="#1b2450";var Au="#8c2420";function vo(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Qt()*n,h=Qt()*e,f=(.05+Qt()*.3)*n,d=s.createRadialGradient(l,h,0,l,h,f);d.addColorStop(0,`rgba(${Qt()<.5?"96,70,36":"225,215,185"},${.05*i})`),d.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=d,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${Qt()*.22})`,s.beginPath(),s.arc(Qt()*n,Qt()*e,Qt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function it(n,e,t,i,r,s="lee",a=Ru,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(Qt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let h of e.split(" "))n.globalAlpha=.82+Qt()*.18,n.fillText(h,l,(Qt()-.5)*r*.07),l+=n.measureText(h+" ").width}n.restore()}var qi=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Eu(n,e,t,i,r=Ru,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(Qt()+.3)+(a/9%s-s/2)*2);n.stroke()}function El(n,e,t,i=1,r=Ru,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var Gn=768,Al=1040,_p=[Gn,Al],SM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Qr=n=>330+n*62;function Rl(n,e,t=!0){let[i,r]=vo(Gn,Al);if(t)for(let s of[Gn*.3,Gn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return it(r,n,56,122,40,"form","#22262c"),it(r,e,56,164,25,"form","#3b3f45"),qi(r,50,182,Gn-50,182,4),[i,r]}function lx(n=[],e=!1){let[t,i]=Rl("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return it(i,"DATE",56,232,24,"form","#3b3f45"),it(i,e?"29 Aug 96":"28 Aug 96",134,232,36),it(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),it(i,e?"0600 h":"2230 h",582,232,36),it(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),it(i,"PRESENT",596,282,23,"form","#3b3f45"),SM.forEach((r,s)=>{qi(i,50,Qr(s)+18,Gn-50,Qr(s)+18,1.5,"rgba(40,50,60,.35)"),it(i,s+1+"",66,Qr(s),29,"form","#22262c"),it(i,"REC "+r,126,Qr(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Qr(s)-32,40,40)}),qi(i,50,840,Gn-50,840,4),it(i,"STRENGTH",56,898,28,"form","#22262c"),it(i,"PRESENT",300,898,28,"form","#22262c"),it(i,"ABSENT",540,898,28,"form","#22262c"),it(i,"8",212,902,50),it(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),qi(i,250,984,Gn-60,984,1.5),it(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&El(i,650,Qr(s)-12)),t}var yp=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[l,...h]=Array.isArray(o)?o:[o];if(it(n,l,60,t,r,i,a),h[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(l).width;Eu(n,56,t-r*.28,f,a),Eu(n,60,t-r*.18,f-10,a,3)}}t+=s});function cx(){let[n,e]=Rl("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let t=0;t<12;t++)qi(e,50,250+t*62,Gn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return yp(e,["2230  Last parade. 8 present.","2240  Lights out.",["2245  Call for stretcher.","x"],"2245  Guardroom. No report.","2246  Ravi back in bed."],244,"lee",37,62,Ru),n}function hx(){let[n,e]=Rl("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)qi(e,50,250+t*62,Gn-50,250+t*62,1.2,"rgba(60,80,110,.3)");yp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)it(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return it(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",Au,-.05),n}function ux(){let[n,e]=Rl("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)qi(e,50,250+t*62,Gn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return yp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function Cl(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Rl(n,e);for(let r=0;r<12;r++)qi(i,50,250+r*62,Gn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function fx(){let[n,e]=vo(Gn,Al,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Qt()*Gn,Qt()*Al,1+Qt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),it(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),it(e,"A COY",160,700,27,"form","#3b3f45"),it(e,"P. TEKONG",430,700,27,"form","#3b3f45"),it(e,"From  Jan 87",160,768,40),it(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Gn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Gn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Qt()*.7})`,e.beginPath(),e.ellipse(Qt()*Gn,Qt()*Al*.5,Qt()*9,Qt()*3,Qt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var lr=(n,e,t,i,r=1)=>{let[s,a]=vo(n,e,t,r);return i(a,n,e),s},Hn={p_orders:n=>lr(512,708,"#d2ccb8",(e,t)=>{it(e,"STANDING ORDERS",60,70,43,"form","#20242a"),it(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),qi(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])it(e,r,36,i,31,"form","#262a30"),i+=53;qi(e,86,i-40,470,i-40,4,Au)}),p_card:()=>lr(512,711,"#d8d2bd",(n,e)=>{it(n,"TELEPHONE",120,84,50,"form",Au),qi(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{it(n,t,40,220+r*118,47,"form","#22262c"),it(n,i+"",418,226+r*118,72,"form","#22262c"),qi(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>lr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=Au,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>Tu("REC RAVI"),p_nameLee:()=>Tu("REC LEE W M"),p_bunk1:()=>Tu("LEE"),p_bunk2:()=>Tu("RAVI"),p_torch:()=>lr(384,82,"#b9ae8c",n=>it(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>lr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Mu(44),p_out42:()=>Mu(42),p_out43:()=>Mu(43),p_out44:()=>Mu(44),p_str42:()=>vp(42,"7","1"),p_str43:()=>vp(43,"8","-"),p_str44:()=>vp(44,"8","-"),p_note:()=>lr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>it(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),it(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>lr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),it(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),it(e,"Amma",128,396,64,"ravi","#5b1f2c"),it(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?it(e,"Lee",236,488,46,"lee","#1b2450"):it(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>lr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Mu=n=>lr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),vp=(n,e,t)=>lr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),it(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&it(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(Qt()*r,100+Qt()*340),i.rotate(-.4+Qt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Tu=n=>lr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function dx(){let[n,e]=vo(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function px(){let[n,e]=vo(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Rs(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Rs=n=>(62+n*29.5)*Math.PI/180;function mx(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Rs(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Rs(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Cr=n=>zg(n);function gx(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function xx(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Qt()*.3})`,e.fillRect(0,t,64,1);return n}function Cu(n){let[e,t]=vo(360,522,"#e4dfd0",.4),i=sx[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),it(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Ap={};Ff(Ap,{V:()=>ue,W:()=>_,book:()=>We,build:()=>Sp,closeBook:()=>EM,dialAt:()=>kl,dialPoint:()=>Tp,fig:()=>Dt,flip:()=>is,hitBox:()=>Pr,holdPencil:()=>fa,onPlane:()=>da,pagePoint:()=>ns,pages:()=>ua,pic:()=>ln,rayAt:()=>li,screen:()=>Fl,track:()=>Ou,update:()=>Mp});var{sin:rn,cos:di,PI:pi,abs:Ul,min:_o,max:ts,exp:Qn,atan2:MM,hypot:bx}=Math,ue=(n,e,t)=>new V(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},ln={},Pl={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},We={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Wn(n,e,t,i=1,r=!1){let s=Kr[n],a=new nt(vn(s.w,s.h),Rn({tex:Cr(e),pic:!0,live:i,probe:t,out:r}));return Wg(a,s),n==="p_dial"&&a.translateZ(.0032),ht.add(a),ln[n]=a,a}var ku=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Cr(e),this.mesh=new nt(vn(We.w*(i?1.04:1),We.h*(i?1.03:1),1,r),Rn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(We.x,We.y+.013-t*.0012,We.z-We.h/2),this.mesh.frustumCulled=!1,ht.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=We.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=We.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let h=0;h<=s;h++){let f=h/s,d=this.stiff?this.f*pi*.985:pi*.985*ft(xt(this.f*1.7-.7*(1-f)))+l*f*f*3;for(let u=0;u<2;u++)e.position.setXYZ(h*2+u,u?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(h*2+u,0,di(d),-rn(d));i+=rn(d)*a,r+=di(d)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&We.top===this.i?1:0;t!==(this.l||0)&&(this.l=Ul(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Qn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Qn(-e*30)):Ul(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Qn(-e*7.5)),this.bend())}},ns=(n,e,t=.002)=>ue(We.x+(n-.5)*We.w,We.y+.013+t,We.z-We.h/2+e*We.h),Fu,ha,wx,Sx,oa,Cs,Iu,wp,la;function TM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,h=0)=>{e.beginPath(),e.ellipse(s,a,o,l,h,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Ou(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,h=.3],f)=>{let d=s===3?.2:.125,u=di(l),p=rn(l);for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let x=g*d,m=w*h;e.push(a-x*u+m*p,.003+f*2e-5,o+x*p+m*u),t.push(0,1,0),i.push((s+.5+g*.98)/4,.5+w)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),la.geometry.dispose(),la.geometry=Ci(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),la.visible=n.length>0}function AM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new nt(vn(.78,1.05),new Ks({map:new xs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-pi/2,i.visible=!1,ht.add(i),i}function Sp(){let n=new nt(vn(34,14),wl(1));n.position.set(0,3,13),n.rotation.y=pi,ht.add(n);let e=new nt(vn(150,40),wl(-1));e.position.set(0,3,-7),ht.add(e),Wn("p_orders",Hn.p_orders(),[.35,.08,.4]),Wn("p_card",Hn.p_card(),[.25,.05,.4]),Wn("p_calendar",Hn.p_calendar(),[.3,.1,.4]),Wn("p_44",Hn.p_44(),[.05,.15,.4]),Wn("p_nameRavi",Hn.p_nameRavi(),[.12,.2,.4]),Wn("p_nameLee",Hn.p_nameLee(),[.12,.2,.4]),Wn("p_bunk1",Hn.p_bunk1(),[.05,.25,.4]),Wn("p_bunk2",Hn.p_bunk2(),[.05,.25,.4]),Wn("p_torch",Hn.p_torch(),[.2,.05,.4]),Wn("p_cig",Hn.p_cig(),[.02,.1,.2]),Wn("p_clock",dx(),[.6,.2,.5]),Wn("p_note",Hn.p_note(),[.1,.1,.2]),Wn("p_birthday",Hn.p_birthday(),[.02,.08,.15]),Wn("p_photo",Cu(),[.1,.1,.2]),Kr.p_bag&&(Wn("p_bag",Hn.p_bag(),[.05,.15,.5]),re.kitbag.attach(ln.p_bag),ln.p_bag.rotateZ(pi),_.bagY=re.kitbag.position.y);let t=(u,p,g)=>{let w=vn(u,p);w.translate(0,p*.42,0);let x=new nt(w,Jr("void main(){o=vec4(grade(vec3(.004)),1.);}"));return x.position.set(.2,2.79,.0445+g),ht.add(x),x};wx=t(.01,.058,0),Sx=t(.007,.086,6e-4);let i=(u,p,g,w)=>{re[p].attach(u),u.position.set(g,w,-.0112),u.rotation.set(0,pi,0)};i(ln.p_note,"lockRavi",-.155,.47),i(ln.p_photo,"lockRavi",-.125,.28),re.lockRavi.attach(ln.p_nameRavi),re.lockLee.attach(ln.p_nameLee),ln.p_nameRavi.position.set(-.138,.63,.0092),ln.p_nameLee.position.set(-.138,.63,.0092),re.door.attach(re.bolt),re.door.attach(re.handle),re.door.attach(ln.p_44),re.torch.attach(ln.p_torch),_.boltX=re.bolt.position.x;let r=Wn("p_dial",px(),[.2,.04,.4]);Fu=new nt(vn(.114,.114),Rn({tex:Cr(mx()),pic:!0,live:1,probe:[.2,.04,.4]})),Fu.position.z=.0022,r.add(Fu),Iu=new nt(vn(.03,.006),Rn({tex:Cr(gx()),pic:!0,live:1})),Iu.position.set(di(-.24)*.048,rn(-.24)*.048,.0034),Iu.rotation.z=-.24,r.add(Iu),ha=new nt(IM(),Jr("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),ha.frustumCulled=!1,ht.add(ha);let s=new nt(RM(We.w*1.04,.012,We.h*1.03),Rn({tex:Cr(xx()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(We.x,We.y+2e-4,We.z),ht.add(s),We.board=s,oa=new Hr;let a=new nt(CM(),Rn({vcol:!0,live:1}));oa.add(a),oa.visible=!1,ht.add(oa);let o=St.mesh.geometry.clone(),l=St.gripPose(),h=o.attributes.position.array,f=o.attributes.normal.array;for(let u=0;u<h.length;u+=3)h[u]=-l.p[u],h[u+1]=l.p[u+1],h[u+2]=l.p[u+2],f[u]=-l.n[u],f[u+1]=l.n[u+1],f[u+2]=l.n[u+2];let d=o.index.array;for(let u=0;u<d.length;u+=3){let p=d[u];d[u]=d[u+1],d[u+1]=p}Cs=new nt(o,Rn({vcol:!0,live:1,probe:[.11,.07,.24]})),Cs.frustumCulled=!1,Cs.visible=!1,ht.add(Cs);for(let u of[42,43,44])for(let p of["p_out","p_str"]){let g=Wn(p+u,Hn[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&re.door.attach(g)}la=new nt(vn(.01,.01),new Ks({map:new xs(TM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),la.frustumCulled=!1,la.visible=!1,ht.add(la),re.strayboot.visible=!1,_.home={recv:{p:re.receiver.position.clone(),q:re.receiver.quaternion.clone()},torch:{p:re.torch.position.clone(),q:re.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])re[u].visible=!1;wp=AM()}function ua(n){for(let e of We.sheets)ht.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();We.top=0,We.sheets=[new ku(fx(),0,!0),...n.map((e,t)=>new ku(e,t+1))],We.top=0}function is(n){let e=We,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function EM(){for(let n of We.sheets)n.to=0;We.top=0}function RM(n,e,t){let i=vn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([h,f,d,u],p)=>{for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(h[0]+f[0]*g+d[0]*w,h[1]+f[1]*g+d[1]*w,h[2]+f[2]*g+d[2]*w),s.push(...u),a.push(g+.5,w+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Ci(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function CM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],h)=>{for(let f=0;f<s;f++){let d=f/s*2*pi;if(e.push(a*di(d),o,a*rn(d)),t.push(di(d),0,rn(d)),i.push(...l.map(u=>(u/255)**2*255),255),h){let u=(h-1)*s+f,p=(h-1)*s+(f+1)%s;r.push(u,u+s,p,p,u+s,p+s)}}}),Ci(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var aa=300,oi=5;function IM(){let n=[];for(let e=0;e<aa-1;e++)for(let t=0;t<oi;t++){let i=e*oi+t,r=e*oi+(t+1)%oi;n.push(i,i+oi,r,r,i+oi,r+oi)}return Ci(new Float32Array(aa*oi*3),new Float32Array(aa*oi*3),new Float32Array(aa*oi*2),new Uint8Array(aa*oi*4),new Uint16Array(n))}var Pu=ue(),Lu=ue(),Ll=ue(),Du=ue(),vx=ue(),Dl=ue(),Nu=ue(),Uu=ue(),bp=ue(),sa=ue();function PM(){Pu.set(1.625+.235*ft(_.recv),.778,.19+.05*_.recv),Lu.set(-.098,-.03,0).applyQuaternion(re.receiver.quaternion).add(re.receiver.position);let n=Pu.distanceTo(Lu);Ll.addVectors(Pu,Lu).multiplyScalar(.5),Ll.y-=ts(.02,.42-n*.5),Ll.z-=.02,Ll.x-=.16-.26*_.recv;let e=ha.geometry.attributes.position,t=ha.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Pu,(1-a)*(1-a)).addScaledVector(Ll,2*a*(1-a)).addScaledVector(Lu,a*a),r=.0068,s=40;for(let a=0;a<aa;a++){let o=a/(aa-1);i(o,Du),i(_o(1,o+.01),vx),Nu.subVectors(vx,i(ts(0,o-.01),Dl)).normalize(),Uu.set(0,0,1).cross(Nu).normalize(),bp.crossVectors(Nu,Uu);let l=o*s*2*pi,h=r*ft(o*14)*ft((1-o)*14);Du.y=ts(Du.y,.7725),Dl.copy(Du).addScaledVector(Uu,di(l)*h).addScaledVector(bp,rn(l)*h);for(let f=0;f<oi;f++){let d=f/oi*2*pi;sa.set(0,0,0).addScaledVector(Uu,di(l)*di(d)).addScaledVector(bp,rn(l)*di(d)).addScaledVector(Nu,rn(d)),e.setXYZ(a*oi+f,Dl.x+sa.x*.0021,Dl.y+sa.y*.0021,Dl.z+sa.z*.0021),t.setXYZ(a*oi+f,sa.x,sa.y,sa.z)}}e.needsUpdate=t.needsUpdate=!0}var Nl=new Kt,es=ue(),Mx=new Ot,Ir=ue(),ca=ue(),yo=ue(),LM=(n,e,t,i)=>(Ir.copy(e).normalize(),ca.copy(t).addScaledVector(Ir,-t.dot(Ir)).normalize(),yo.crossVectors(Ir,ca),n.setFromRotationMatrix(Mx.makeBasis(Ir,ca,yo))),Dt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},fi=0;function Mp(n,e){fi+=n,Pe.time.value=fi;for(let v in _.L)_.L[v]+=(_.T[v]-_.L[v])*(1-Qn(-n*(v==="spill"?9:5)));let t=_.L,i=1-.05*(rn(fi*31)>.93?1:0)-.02*rn(fi*7.3),r=_.flicker>0?rn(fi*43)+rn(fi*71)>.1?1:.12:1;_.flicker=ts(0,_.flicker-n),Pe.lamp.value.set(...Pl.lamp).multiplyScalar(t.lamp*(1+.012*rn(fi*13))*r),Pe.corr.value.set(...Pl.corr).lerp(es.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=ts(0,(_.dip||0)-n);let s=Pe.flash.value;Pe.moon.value.set(...Pl.moon).lerp(es.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Pe.tube.value.set(...Pl.tube).multiplyScalar(t.tube*(_.tubeF??1)),Pe.spill.value.set(...Pl.spill).multiplyScalar(t.spill*i),Pe.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Pe.moon.value,.012),Pe.dawn.value=_.dawn,Pe.away.value.set(ts(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),ts(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),ft(Ul(_.door)/1.2)),Pe.gap.value=t.corr*.95*i*(1-ft(_.door*3)),Pe.flash.value*=Qn(-n*7);let a=-rn(me.rotation.y)*di(me.rotation.x),o=-di(me.rotation.y)*di(me.rotation.x),l=1.35-me.position.x,h=.25-me.position.z,f=bx(l,h),d=ft(((a*l+o*h)/f-.35)/.5)*ft((3.2-f)/2)*_o(1,t.lamp);d=ts(d,ft(-me.rotation.x*1.4-.5)*(f<1?1:0),_o(1,t.tube),_o(1,t.spill*1.4)*(S.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),me.position.z<-.1&&(d=.3+.55*_o(1,me.position.x>-3.6?_.corrF??1:me.position.x>-9?_.midF??1:_.farF??1));let u=_.hut?_.hut*_.expo:_.expo*Er(4.1,1,d)*(!_.torch&&["lockRavi","lockLee","low"].includes(S.at)?1.7:1);Pe.expo.value+=(u-Pe.expo.value)*(1-Qn(-n*(u<Pe.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-Qn(-n*3.4)),_.rattle*=Qn(-n*7),re.door.material?.uniforms&&(re.door.material.uniforms.gain.value=Er(1,.26,ft(Ul(_.door)/1.2))),re.door.rotation.y=_.door+_.rattle*.012*rn(fi*58),re.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*rn(fi*77),re.bolt.rotation.x=-_.boltTurn||0,re.handle.rotation.z=-_.handle*.62-_.rattle*.03*rn(fi*49);for(let v of["lockRavi","lockLee"])_[v]+=(_[v+"To"]-_[v])*(1-Qn(-n*5)),re[v].rotation.y=_[v];_.fanV+=(_.fan-_.fanV)*(1-Qn(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,re.fan0.rotation.y=_.fanA,re.fan1.rotation.y=-_.fanA*.93+1;let p=_.home.recv,g=re.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-Qn(-n*7));let w=ft(_.recv),x=me.aspect>1,m=S.at==="dial"?.022:0;es.set((x?.125:.07)+m,-.047-m,-.128).applyMatrix4(me.matrixWorld),LM(Nl,Ir.set(-.2,-.62,-.74).transformDirection(me.matrixWorld).clone(),ca.set(.85,-.42,.1).transformDirection(me.matrixWorld).clone()),g.position.lerpVectors(p.p,es,w),g.position.y+=rn(w*pi)*.05,g.quaternion.slerpQuaternions(p.q,Nl,w),_.ring&&!_.held&&(g.position.y+=Ul(rn(fi*95))*.0016*_.ring,g.rotation.z+=rn(fi*88)*.006*_.ring),g.material.uniforms.live.value=w,g.material.uniforms.probe.value.set(.15,.08,.3),(w>.002||_.ring||!ha.done)&&(PM(),ha.done=w<=.002&&!_.ring),ln.p_dial.material.uniforms.live.value=1,Fu.rotation.z=-_.dial;for(let v of We.sheets)v.step(n);Sx.rotation.z=-_.minutes/60*2*pi,wx.rotation.z=-_.minutes/720*2*pi;let M=re.torch,I=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-Qn(-n*6));let E=ft(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(S.at)||_.stow?1:0)-(_.low||0))*(1-Qn(-n*5)),es.set((x?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*rn(fi*1.4),-.335).applyMatrix4(me.matrixWorld);let P=ca.set(.02,.1,-1).transformDirection(me.matrixWorld).clone();if(_.aim||=P.clone(),_.aim.lerp(P,1-Qn(-n*9)).normalize(),yo.copy(_.aim),Ir.set(0,1,0).cross(yo).normalize(),ca.crossVectors(yo,Ir),Nl.setFromRotationMatrix(Mx.makeBasis(Ir,ca,yo)),E>.001){let v=_.torchFix||=NM();Nl.multiply(v),M.position.lerpVectors(I.p,es,E),M.quaternion.slerpQuaternions(I.q,Nl,E)}M.material.uniforms.live.value=E,M.material.uniforms.probe.value.set(.04,.03,.12),Pe.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Pe.torch.value)*(1-Qn(-n*22)),_.torchSelf&&!_.torch?(Pe.torch.value+=(.9*(_.torchF??1)-Pe.torch.value)*(1-Qn(-n*30)),Pe.torchAt.value.set(1.93,.83,.6),Pe.torchTo.value.set(-.02,-.015,1).normalize()):(Pe.torchTo.value.copy(_.aim),Pe.torchAt.value.copy(es.set(-.1,-.09,-.34).applyMatrix4(me.matrixWorld))),Cs.visible=E>.5,Cs.visible&&(Cs.position.set((x?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*rn(fi*1.4),-.215).applyMatrix4(me.matrixWorld),Cs.quaternion.copy(me.quaternion).multiply(DM));let T=Dt.it.on?Dt.it:Dt.ravi.on?Dt.ravi:null;wp.visible=!!T&&T.z>-2,T&&wp.position.set(T.x,.006,T.z+.27);for(let v in Dt){let A=Dt[v],B=re["fig_"+v];B.visible=A.on,A.on&&(B.position.set(A.x,A.y||0,A.z),B.rotation.set(A.rx||0,A.yaw,A.rz||0),B.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),B.material.uniforms.gain.value=v==="it"?.07:.5)}}var DM=new Kt().setFromAxisAngle(ue(1,0,0),.38).multiply(new Kt().setFromAxisAngle(ue(0,0,1),.95)).multiply(new Kt().setFromAxisAngle(ue(0,1,0),-.22));function NM(){return new Kt().setFromAxisAngle(ue(0,1,0),34*pi/180).multiply(new Kt().setFromAxisAngle(ue(1,0,0),pi/2)).invert()}function fa(n,e,t=!0){oa.visible=t,n&&(oa.position.copy(n),oa.quaternion.setFromUnitVectors(es.set(0,1,0),Ir.copy(e).normalize()))}var _x=new al,yx=new wt,iC=ue();function li(n,e){return yx.set(n/innerWidth*2-1,1-e/innerHeight*2),_x.setFromCamera(yx,me),_x.ray}function da(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,ue()):null}function Pr(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[h,f,d,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),g=(d-u/2-h)*p,w=(d+u/2-h)*p;if(g>w&&([g,w]=[w,g]),o=ts(o,g),l=_o(l,w),o>l)return null}return o}function Fl(n){let e=n.clone().project(me);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function kl(n,e,t=li(n,e)){let i=ln.p_dial,r=ue(0,0,1).applyQuaternion(i.quaternion),s=es.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,ue()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:MM(o.y,o.x),r:bx(o.x,o.y),p:a}}var Tp=(n,e)=>{let t=Rs(n)-e;return ue(di(t)*.0383,rn(t)*.0383,.004).applyQuaternion(ln.p_dial.quaternion).add(ln.p_dial.position)};var bo=[],se={now:0},R=n=>new Promise(e=>bo.push({at:se.now+n,ok:e})),De=(n,e=1/0)=>new Promise(t=>bo.push({test:n,at:se.now+e,ok:t}));function Tx(n){se.now+=n;let e=bo;bo=[];for(let t of e)t.test?.()?t.ok(!0):se.now>=t.at?t.ok(!1):bo.push(t)}var Ep=()=>{bo=[]};var Ex=["present","wrong","nobody","two","seven"],Rx=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",Ax=2,UM=()=>{try{return JSON.parse(localStorage.getItem(Rx))||{}}catch{return{}}},Rp=()=>({nights:0,found:[],resume:null,met:!1}),Cx=new URLSearchParams(location.search).has("range"),Cp=UM();Cx&&Object.assign(Cp,Rp(),{rhythm:null});var Ye=Object.assign({captions:2,bright:1,sound:1,sway:1},Rp(),Cp,Cp.edition===Ax?null:Rp(),{edition:Ax}),cr=()=>{try{Cx||localStorage.setItem(Rx,JSON.stringify(Ye))}catch{}};function Ol(){let n=Ye.rhythm;return Array.isArray(n)&&n.length===2&&n.every(e=>Number.isFinite(e)&&e>=.06&&e<=.96)?n:null}var c={};function Ip(n){for(let e in c)delete c[e];Object.assign(c,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}Ip("range");var Ix={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Oe,rs,Vl,zl,Np,Is,xa,wo,Pp,va={},zu={},Bu=new Set,Dn={ready:!1,vol:1,muffle:0,inside:0},Lp={},Px=["voice","fx","rain","air","night","fan","dread","zinc"],FM={rain(){pa("rain",.19,{at:[0,2,9]}),pa("rain",.11,{via:Np,at:[0,1.5,-2.4],rate:.93})},night(){pa("night",.1,{at:[0,1.5,10]})},zinc(){pa("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){pa("air",.1,{})},fan(){pa("fan",.07,{at:[0,2.7,2.6]})},dread(){pa("dread",0,{},"dread")}},Lx=n=>Promise.all(Px.map(e=>or(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Lp[e]=t,n?.(),Dx(e)}).catch(()=>{Dn.missing=!0})));async function Dx(n){let e=Lp[n];!Oe||!e||(Lp[n]=null,await new Promise(t=>{Oe.decodeAudioData(e,r=>{va[n]=r,t()},t)?.catch?.(t)}),va[n]&&FM[n]?.())}async function Vu(){if(Oe){Oe.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Oe=new(window.AudioContext||window.webkitAudioContext),Dn.ctx=Oe,Oe.resume();let n=Oe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,rs=Oe.createGain(),rs.gain.value=0,rs.gain.linearRampToValueAtTime(1,Oe.currentTime+1.2),rs.connect(n);let e=Oe.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Oe.destination),Dn.out=n,Vl=Oe.createGain(),Vl.connect(rs),zl=Oe.createConvolver(),zl.buffer=kM(1.25,3.1,3600);let t=Oe.createGain();t.gain.value=.55,zl.connect(t),t.connect(rs),Is=Oe.createBiquadFilter(),Is.type="lowpass",Is.frequency.value=900,Is.Q.value=.3,xa=Oe.createGain(),xa.gain.value=.8,Np=Is,Is.connect(xa),xa.connect(Vl);let i=Oe.createGain();i.gain.value=.5,xa.connect(i),i.connect(zl),wo=Oe.createBiquadFilter(),wo.type="highpass",wo.frequency.value=420;let r=Oe.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Oe.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Oe.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,h)=>Math.tanh((h/512-1)*2.6)*.7),Pp=Oe.createGain();let o=Oe.createStereoPanner?Oe.createStereoPanner():Oe.createGain();o.pan&&(o.pan.value=.72),wo.connect(r),r.connect(s),s.connect(a),a.connect(Pp),Pp.connect(o),o.connect(rs),Px.forEach(Dx),Dn.ready=!0}function kM(n,e,t){let i=Oe.sampleRate*n|0,r=Oe.createBuffer(2,i,Oe.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let h=l/i,f=Math.exp(-2*Math.PI*(t*(1-.75*h))/Oe.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[l]=o*Math.pow(1-h,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Oe.sampleRate|0]+=.22}return r}function Nx(n,e=1.1,t=1.15){let i=Oe.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Ux(i,n),i}var Ux=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function U(n,e={}){let t=Ix[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Oe||!t||!va[t[0]?"fx":"voice"])return r;let s=Oe.createBufferSource(),a=Oe.createGain(),o=a,l,h=Oe.currentTime+(e.delay||0)+.003;if(s.buffer=va[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let d=Oe.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,a.connect(d),o=d}if(e.at&&(l=Nx(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(wo);else if(e.via==="out")o.connect(Np);else{o.connect(Vl);let d=e.wet??(e.via==="head"?0:.5);if(d){let u=Oe.createGain();u.gain.value=d,(e.at?l:o).connect(u),u.connect(zl)}}s.start(h,t[1],t[2]+.03);let f={len:i,stop(d=.08){try{a.gain.setTargetAtTime(0,Oe.currentTime,d/3),s.stop(Oe.currentTime+d)}catch{}},move(d){l&&Ux(l,d)},gain(d,u=.1){a.gain.setTargetAtTime(d,Oe.currentTime,u)}};if(e.face&&s.buffer.copyFromChannel){let d=new Float32Array(960),u=s.buffer;f.energy=()=>{let p=Oe.currentTime-h;if(p<0||p>=i||!Bu.has(f))return 0;let g=Math.floor((t[1]+p)*u.sampleRate);if(g+d.length>u.length)return 0;u.copyFromChannel(d,0,g);let w=0;for(let x=0;x<d.length;x+=4)w+=d[x]**2;return Math.min(1,Math.sqrt(w/(d.length/4))*7)}}return Bu.add(f),s.onended=()=>{Bu.delete(f),s.disconnect(),a.disconnect(),l?.disconnect()},f}function pa(n,e,t,i){if(!va[n])return;let r=Oe.createBufferSource(),s=Oe.createGain(),a=s;if(r.buffer=va[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=Nx(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||Vl),r.start(0,Math.random()*va[n].duration);let o=i||n+(t.via?"Out":"");Dp[o]!=null&&(s.gain.value=e*Dp[o]),zu[o]={v:s,g:e,s:r}}var Dp={zinc:0},pt=(n,e,t=.8)=>{Dp[n]=e;let i=zu[n];i&&i.v.gain.setTargetAtTime(e*i.g,Oe.currentTime,t)},Ft=(n,e=1.6)=>{let t=zu.dread;t&&t.v.gain.setTargetAtTime(n,Oe.currentTime,e)};function qt(n=0,e=.25,t=0){if(!Oe)return;let i=Oe.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=zu[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Bl;function Gt(n){if(!Oe)return;if(Bl){let h=Bl;Bl=null,h.g.gain.setTargetAtTime(0,Oe.currentTime,.01),setTimeout(()=>{h.o.stop(),h.n?.stop()},90)}if(!n)return;let e=Oe.createGain(),t=Oe.createOscillator();t.frequency.value=425;let i=Oe.currentTime,r=Oe.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(wo),n==="ring"){r.gain.setValueAtTime(0,i);for(let h=0;h<12;h++)for(let[f,d]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+h*3+f),r.gain.setValueAtTime(0,i+.5+h*3+d)}if(n==="busy")for(let h=0;h<40;h++)r.gain.setValueAtTime(.055,i+h*1.5),r.gain.setValueAtTime(0,i+h*1.5+.75);t.start(),Bl={g:e,o:t};let s=Oe.createBufferSource(),a=Oe.sampleRate*2,o=Oe.createBuffer(1,a,Oe.sampleRate),l=o.getChannelData(0);for(let h=0;h<a;h++)l[h]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Bl.n=s}var ma=new V,ga=new V;function Fx(n){if(!Oe)return;let e=Oe.listener,t=me.position;ma.set(0,0,-1).applyQuaternion(me.quaternion),ga.set(0,1,0).applyQuaternion(me.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=ma.x,e.forwardY.value=ma.y,e.forwardZ.value=ma.z,e.upX.value=ga.x,e.upY.value=ga.y,e.upZ.value=ga.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(ma.x,ma.y,ma.z,ga.x,ga.y,ga.z));let i=850+1700*Dn.muffle+9e3*Dn.inside,r=1-Math.exp(-n*8);Is.frequency.value+=(i-Is.frequency.value)*r,xa.gain.value+=(.8+.55*Dn.muffle+.3*Dn.inside-xa.gain.value)*r}var Gu=n=>{Oe&&(n?Oe.suspend():Oe.resume())},Up=()=>{for(let n of Bu)n.stop(.05);Gt(null)},Hu=n=>{Dn.vol=n,rs&&rs.gain.setTargetAtTime(n,Oe.currentTime,.1)};var Ls=n=>document.querySelector(n),Ps=Ls("#cap"),Hl=Ls("#hint"),Gl=Ls("#card"),_a=Ls("#mark"),ya=Ls("#form"),Ox=0,kp=0;function fe(n,e="",t=2.6,i=1){if(Ye.captions<i)return;if(Ps.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Ps.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ps.append(r),Ps.className="on",Ox=se.now+t}async function Ge(n,e=4){fe(n,"",e-.25,0),await R(e)}function Mt(n,e=6){Hl.textContent=n,Hl.className="on",kp=se.now+e}var Rt=()=>{kp=0,Hl.className=""};async function Lr(n,e,t=4.2){Gl.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Gl.append(s)}Gl.className="on",await R(t),Gl.className="",await R(1.1)}var mi=null;function Nt(n,e=1.2){return mi={a:Pe.shut.value,b:n,t:0,d:e},R(e)}function Wu(n){let e=innerHeight<510&&innerWidth>innerHeight&&(S.at==="book"||S.at==="orders");if(e!==Wu.reading&&(Wu.reading=e,Ps.style.top=e?"env(safe-area-inset-top, 0px)":"",Ps.style.bottom=e?"auto":""),se.now>Ox&&(Ps.className=""),se.now>kp&&(Hl.className=""),mi){mi.t=Math.min(1,mi.t+n/mi.d);let t=mi.t*mi.t*(3-2*mi.t);Pe.shut.value=mi.a+(mi.b-mi.a)*t,mi.t===1&&(mi=null)}}var Bx=()=>{Ls("#glint").hidden=!0,Ps.className=Hl.className=Gl.className="",mi=null},kx=0,zx=n=>{clearTimeout(kx),_a.classList.remove("rest"),kx=setTimeout(()=>_a.classList.add("rest"),n)},Ds=n=>{_a.hidden=!n,n&&zx(9e3)};addEventListener("pointerdown",n=>{!_a.hidden&&n.clientY<innerHeight*.16&&zx(4e3)},!0);var ba={on:!1},Wl={again(){}},OM=[["Captions",()=>["off","voices","voices and sounds"][Ye.captions],()=>{Ye.captions=(Ye.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((Ye.bright-.75)/.25)]||"normal",()=>{Ye.bright=Ye.bright>=1.5?.75:Ye.bright+.25}],["Sound",()=>["off","half","full"][Math.round(Ye.sound*2)],()=>{Ye.sound=Ye.sound>=1?0:Ye.sound+.5,Hu(Ye.sound)}],["Head movement",()=>Ye.sway?"natural":"steady",()=>{Ye.sway=Ye.sway?0:1}]];function Vx(){Ls("#task").textContent=Wl.task?.()||"Listen to Ravi.";let n=ya.querySelector("ul");n.innerHTML="";for(let[e,t,i]of OM){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),cr(),Vx()},r.append(s),n.append(r)}ya.querySelector("#found").textContent=`Nights on record: ${Ye.found.length} of ${Ex.length}`}function So(n){ba.on!==n&&(ba.on=n,ya.hidden=!n,Gu(n),n&&Vx())}_a.onclick=()=>So(!0);ya.querySelector("#back").onclick=()=>So(!1);ya.querySelector("#again").onclick=()=>{So(!1),Wl.again()};ya.addEventListener("click",n=>{n.target===ya&&So(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!_a.hidden?So(!0):document.hidden?Gu(!0):ba.on||Gu(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!_a.hidden&&So(!ba.on)});var Fp=/[?&]fps/.test(location.search)?Ls("#fps"):null;Fp&&(Fp.hidden=!1,setInterval(()=>{Fp.textContent=`${Math.round(ct.fps)} fps  ${ct.ms.toFixed(1)} ms  x${ct.scale.toFixed(2)}${ct.half?"  steady 30":""}`},400));var nm={};Ff(nm,{FOOT:()=>Yp,SLEEPERS:()=>ks,addTargets:()=>$p,bookPoint:()=>Ta,boxAt:()=>hr,buzz:()=>Fe,cancel:()=>rf,coverAt:()=>ss,down:()=>Kp,drawRoll:()=>Xi,hangUp:()=>Un,holeMax:()=>Kl,inspect:()=>Jl,lift:()=>Ma,move:()=>jp,newRoll:()=>Co,on:()=>Ee,pen:()=>Le,penHold:()=>Fs,penRest:()=>vi,pencilAt:()=>tv,pick:()=>ov,putBack:()=>Ra,resetTouch:()=>tm,rollPage:()=>Cn,stepTouch:()=>em,touch:()=>Nn,up:()=>Qp,walk:()=>ti,writeTick:()=>Io});var{PI:BM,cos:Gp,sin:Hp,exp:zM}=Math,Ns=(n,e,t)=>new V(n,e,t);function Gx([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[h,f]of[[n[1],0],[e[1],l]])for(let d=0;d<l;d++){let u=d/l*2*BM;if(r.push(Gp(u)*t,h,Hp(u)*t),s.push(Gp(u),0,Hp(u)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(d+1)%l;o.push(d,d+l,p,p,d+l,p+l)}}return new nt(Ci(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),Rn({vcol:!0,live:1}))}var Zu=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Xu(){let n=Gx([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Gx([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Op=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Ze={on:!1,at:Ns(0,0,0),arm:Ns(0,0,-1),up:Ns(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},ei,wa,Wp,qu,Xx,ql=[],Xl=[];function Yx(){let{P:n,N:e}=St.poses(),t=St.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Bp[0],i[o+1]*=Bp[1],i[o+2]*=Bp[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let h=0,f=0,d=0;if(l)for(let u=0;u<o.length;u+=3)Math.abs(o[u+2]-zp+.006)<.006&&(h-=o[u],f+=o[u+1],d++);for(let u=0;u<o.length;u+=3)if(o[u]=-o[u],l&&o[u+2]>zp){let p=o[u]-h/d,g=o[u+1]-f/d,w=Math.min(1,.02/Math.hypot(p,g));o[u+2]=zp,o[u]=h/d+p*w,o[u+1]=f/d+g*w}return o},a=o=>{o=s(o);let l=St.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};wa=[s(n.fist,!0),s(e.fist),a(n.fist)],Wp=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(wa[0]),t.attributes.normal.array.set(wa[1]),Xx=Rn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),qu=Rn({vcol:!0,live:1}),Zu(qu),ei=Op(new nt(t,qu)),ei.visible=!1,ht.add(ei);for(let o=0;o<2;o++){let l=Op(Xu());Op(l.head),l.visible=!1,ht.add(l),ql.push(l)}for(let o=0;o<2;o++){let l=Xu();l.visible=!1,l.frustumCulled=!1,ht.add(l),Xl.push(l)}}var Hx=-1,Bp=[.4,.47,.58],zp=.045,Wx=Ns(),Vp=Ns(),Mo=Ns(),qx=new Ot,Sa=Ns(),Yu=Ns(0,1,0),VM=[[.04,-.026,-.047],[.04,-.012,-.05]],GM=[.018,-.033,-.062];function Zx(n){ei.visible=Ze.on||Ze.k>.02,Ze.k+=((Ze.on?1:0)-Ze.k)*(1-zM(-n*5));for(let e of ql)e.visible=!1;if(ei.visible){ei.material=Pe.bare.value?qu:Xx;for(let e of ql)e.material=e.head.material=ei.material;if(Ze.hold?.(),Ze.open+(Ze.bare?2:0)!==Hx){Hx=Ze.open+(Ze.bare?2:0);let e=Ze.bare?2:0,t=ei.geometry.attributes.position,i=ei.geometry.attributes.normal,r=Ze.open*Ze.open*(3-2*Ze.open);for(let s=0;s<t.array.length;s++)t.array[s]=wa[e][s]+(Wp[e][s]-wa[e][s])*r,i.array[s]=wa[1][s]+(Wp[1][s]-wa[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Mo.copy(Ze.arm).normalize(),Vp.copy(Ze.up).addScaledVector(Mo,-Ze.up.dot(Mo)).normalize(),Wx.crossVectors(Vp,Mo),qx.makeBasis(Wx,Vp,Mo),ei.quaternion.setFromRotationMatrix(qx),ei.position.copy(Ze.at).addScaledVector(Mo,Ze.hold?0:(1-Ze.k)*.3),ei.updateMatrixWorld(),ql.forEach((e,t)=>{if(!Ze.show[t])return;if(e.visible=!0,Ze.open>.5){e.position.copy(Sa.set(...GM)).applyMatrix4(ei.matrixWorld),e.quaternion.setFromUnitVectors(Yu,Sa.set(-.9,0,-.42).normalize().transformDirection(ei.matrixWorld));return}let i=Sa.set(1,.1*(t?1:-1),-.12).normalize().transformDirection(ei.matrixWorld).clone();e.quaternion.setFromUnitVectors(Yu,i),e.position.copy(Sa.set(...VM[t])).applyMatrix4(ei.matrixWorld).addScaledVector(i,-.03+.016+.034*Ze.pull[t])})}}var Ju=n=>ql[n].head.localToWorld(Sa.set(0,.042,0)).clone(),To=[1.585,.7735,.545],Jx=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Yu,Sa.set(Hp(r),0,Gp(r)))};function Dr(n){for(let e of Xl)e.visible=!1;n==="desk"&&Jx(Xl[0],...To,2.2)}function $x(n,e){let t=Xl[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Yu,Sa.copy(e).normalize())}function Us(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Xl[s];a.visible=s<n,s<n&&Jx(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Vt,min:Aa,max:Ea,exp:Ao,hypot:Ro,PI:ef,floor:DC}=Math,Ee={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){}},Fe=n=>{try{navigator.vibrate?.(n)}catch{}},Zp=ue(0,1,0),Jp={sx:.2,sy:-.42,sz:-.3},ci=0;function Nn(n,e,t,i=.55,r=Zp){_n(()=>({at:n,up:r}),e,t),ci=se.now+i}var xi=(n=.12)=>{ci=se.now+n};async function ti(n){let e=at[S.at].out,t=at[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(S.at)&&!await ti("d44")||n!=="open"&&!await ti("open"))||t&&!e&&!["door","open"].includes(S.at)&&!await ti("open"))return!1;_.held&&!["desk","dial"].includes(n)&&Un(),c.lifted&&Ra(),S.at!==n&&((at[n].stand||at[S.at].stand)&&U("cloth",{g:.25}),Wi(),Ee.look(n));let i=await dt(n);return i&&e&&n==="open"&&S.at==="open"&&c.phase==="night"&&Ee.returned(),i&&n==="book"&&S.at==="book"&&c.phase==="night"&&Ee.page(We.top),i}var HM=n=>!n.at||n.at.includes(S.at)&&S.t>.8;function Ma(){_.held||(_.held=!0,_.ring=0,U("pick",{at:[1.72,.9,.25],g:.8}),Fe(12),_n(()=>({at:ue(.012,.012,.022).applyQuaternion(re.receiver.quaternion).add(re.receiver.position),up:ue(1,.3,.55).transformDirection(me.matrixWorld)}),"grip","m"),ci=1/0,Ee.lift())}function Un(){_.held&&(_.held=!1,Gt(null),U("clack",{at:[1.72,.85,.25],g:.7}),xi(.4),Ee.hang())}var Ur=null,Kl=n=>Rs(n)+.24;function WM(n,e){return Ur={i:n,turn:0,full:!1,back:!1,last:0},ci=1/0,_n(()=>({at:Tp(n,_.dial),up:ue(0,1,.3),...Jp}),"point","i"),{move(t,i){let{a:r,r:s}=kl(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));ev(xt(Ur.turn+a,0,Kl(n)))}e=r},up(t){if(t.cancelled)Ur.full=!1;else if(!t.moved){Ur.auto=!0;return}Ur.back=!0,xi(.2)}}}function ev(n){let e=Ur;e.turn=n,_.dial=n,Vt(n-e.last)>.13&&(e.last=n,U("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Kl(e.i)-.07&&(e.full=!0,U("tap",{at:[1.71,.85,.33],g:.9}),Fe(10))}function qM(n){let e=Ur;if(e&&(e.auto&&(ev(Aa(Kl(e.i),e.turn+n*7)),e.full&&e.turn>=Kl(e.i)-.001&&(e.auto=!1,e.back=!0,xi(.1))),e.back&&(e.turn=Ea(0,e.turn-n*5.6),_.dial=e.turn,Vt(e.turn-e.last)>.24&&(e.last=e.turn,U("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Ur=null,e.full&&Ee.digit(t)}}var tf=_p[0],Eo=_p[1],hr=n=>({x:650,y:Qr(n)-12}),Ta=n=>{let e=da(n,1,We.y+.015);return e&&{u:(e.x-We.x)/We.w+.5,v:(e.z-We.z)/We.h+.5,p:e}},Cn={base:null,page:null,ticks:[],smudge:0,seven:0},XM=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Co(n,e=!1){let t=Cn;return t.base=lx([],e),t.total=n.every(i=>i),t.page=XM(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,Xi(),t.page}function Xi(n=-1,e=1){let t=Cn,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),c.deciding&&(i.save(),i.fillStyle="rgba(172,65,20,.15)",i.fillRect(102,599,400,56),i.strokeStyle="#872f1b",i.lineWidth=4,i.strokeRect(617,600,66,55),i.restore()),c.phase==="roll"&&c.verdict==="missing"&&it(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=hr(a);El(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=hr(5);El(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&El(i,s.x,s.y)}t.total&&(it(i,"8",440,904,54,"lee","#1b2450"),t.seven||it(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&Eu(i,432,886,44,"#3a3836",5),it(i,"7",486,904,54,"lee","#3a3836"),it(i,"1",658,904,50,"lee","#3a3836"));let r=We.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var ju=ue(.8,.46,.6).normalize();function tv(n,e,t=.002,i=!1){let r=ns(n,e,t);return i?fa(r.clone().addScaledVector(ju,.1695),ju.clone().negate()):fa(r,ju),r}var Le={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Fs(n=!0){Le.on=n,n?(Le.lay=!1,_n(()=>({at:Le.p.clone().addScaledVector(ju,Le.rub?.07:.06),up:ue(-.45,1,.25),...Jp}),"pinch","i"),ci=1/0):xi(0)}function vi(){Le.on=!1,Le.lay=!0,xi(0)}var $l=null;function YM(){let n=c.phase==="night"&&!c.busy&&!c.corrected&&S.at==="book"&&S.t>=1&&We.top===1&&We.sheets[1]?.f<.05&&(c.reveal||c.read.has("faizal"))&&!gi?.h&&!qn;if(n&&!Le.on){let e=hr(5);Le.offer=Le.rub=!0,Le.tu=e.x/tf+.02,Le.tv=e.y/Eo+.03,Le.tup=.012,Fs()}else!n&&Le.offer&&(Le.offer=!1,gi?.h?c.rubbing||(Le.on=Le.rub=!1,Le.lay=!0):(Le.rub=!1,vi()))}function Io(n){$l={i:n,k:0},U("tick",{at:[1.46,.78,.45],g:.8})}function ZM(n){qn?.alone&&(S.at==="book"&&We.top===1?iv(n):nf()),YM();let e=1-Ao(-n*13);if(Le.u+=(Le.tu-Le.u)*e,Le.v+=(Le.tv-Le.v)*e,Le.up+=(Le.tup-Le.up)*e,$l){let t=$l;t.k=Aa(1,t.k+n*2.6);let i=hr(t.i),r=Aa(1,t.k*2.6),s=Ea(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Le.u=Le.tu=a/tf,Le.v=Le.tv=o/Eo,Le.up=6e-4,Le.tup=6e-4,Xi(t.i,t.k),t.k===1&&(Cn.ticks[t.i]=1,Xi(),$l=null,Le.tup=.018)}if(Le.on)Le.p=tv(Le.u,Le.v,Le.up,Le.rub);else if(Le.lay){let t=We.sheets[We.top];t&&t.canvas===Cn.page&&t.f<.05?fa(ns(.93,.86,.005),ue(-.04,.012,-1)):fa(ns(1.1,.86,-.012),ue(.06,.01,-1))}else fa(null,Zp,!1)}var qn=null;function JM(n){let e=n.x0,t=n.y0,i=se.now,r=0,s=null,a=hr(5),o={u:a.x/tf,v:a.y/Eo};return Le.offer=!1,qn={at:{...o},home:o,begun:!1,sound:0,alone:!1},c.rubbing=Le.rub=!0,Fs(),Le.tup=.001,Le.tu=o.u,Le.tv=o.v,{step(l){!s&&(qn?.begun||se.now-i>.4)&&iv(l)},move(l,h){if(s)return s.move(l,h);if(!qn)return;let f=Ta(li(l,h)),d=Ro(l-e,h-t);if(e=l,t=h,r+=d,!f)return;let u=Vt(f.u-o.u)>.15||Vt(f.v-o.v)>.075;if(u&&!qn.begun)return qn=null,c.rubbing=Le.rub=!1,vi(),s=rv(n),s.move(l,h);qn.at.u=xt(f.u,o.u-.05,o.u+.05),qn.at.v=xt(f.v,o.v-.03,o.v+.03),!u&&(qn.begun||r+(c.scrubs||0)>(Vt(l-n.x0)>Vt(h-n.y0)?12:42))&&nv(Aa(d,40)/700)},up(l){if(s)return s.up(l);qn&&(qn.begun||(c.scrubs=(c.scrubs||0)+r,U("tap",{at:[1.46,.78,.47],g:.3}),Ee.dab()),c.rub>.5&&!c.corrected&&!l?.cancelled?qn.alone=!0:nf())}}}function nf(){qn=null,c.rubbing=Le.rub=!1,c.corrected||vi()}function nv(n){if(c.corrected||c.busy||c.phase!=="night")return;let e=qn;e.begun||(e.begun=!0,Ee.pull("rub")),c.rub=Aa(c.rubMax??1,c.rub+n),Cn.ticks[5]=0,Cn.smudge=Ea(.1,c.rub),Xi(),se.now>e.sound&&(e.sound=se.now+.17,U("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),c.rub>=1&&(c.corrected=!0,nf(),Ee.rubbed())}function iv(n){let e=qn;if(!e)return;if(c.busy||c.phase!=="night"){nf();return}let t=se.now*15;Le.tu=e.at.u+.03*Math.sin(t),Le.tv=e.at.v+.012*Math.sin(t+.5),nv(n*(e.alone?.36:.27))}function rv(n){let e=We,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Vt(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,U("page",{at:[1.4,.78,.45],g:.55,rate:.95}),_n(()=>({at:ns(.8,xt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(ef*xt(r.f))),up:ue(-.2,1,.2),...Jp}),"pinch","i"),ci=1/0}r&&(r.to=i>0?xt(o):xt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(is(i),Ee.page(e.top)):r.to=i>0?0:1,xi(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Ta(li(s.x,s.y));a&&a.v>.55&&e.top<t?(is(1),U("page",{at:[1.4,.78,.45],g:.55}),Ee.page(e.top)):a&&a.v<.2&&e.top>1&&(is(-1),U("page",{at:[1.4,.78,.45],g:.55}),Ee.page(e.top))}}}}var ot=null,Xp=new V,Kx=new Kt;function Jl(n){let e=ln[n];if(ot)return;ot={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},ht.attach(e),ot.p1=e.position.clone(),ot.q1=e.quaternion.clone(),c.lifted=n,U("page",{g:.35,rate:1.25});let t=Kr[n].w,i=Kr[n].h,r=Math.tan(me.fov*ef/360);ot.d=Ea(t/(2*r*me.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),_n(()=>({at:ue(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:ue(.5,.45,.7).transformDirection(me.matrixWorld)}),"pinch","t"),ci=1/0,Ee.find(n)}function Ra(){!ot||!ot.to||(ot.to=0,xi(.05),U("page",{g:.25,rate:1.1}))}function $M(n){if(!ot)return;ot.k+=(ot.to-ot.k)*(1-Ao(-n*8));let e=ft(ot.k),t=ot.m;Xp.set(0,.012+.002*Math.sin(se.now*1.3),-ot.d).applyMatrix4(me.matrixWorld),Kx.copy(me.quaternion),ot.to||(ot.parent.updateWorldMatrix(!0,!1),ot.p1.copy(ot.p0).applyMatrix4(ot.parent.matrixWorld),ot.parent.getWorldQuaternion(ot.q1),ot.q1.multiply(ot.q0)),t.position.lerpVectors(ot.p1,Xp,e),t.quaternion.slerpQuaternions(ot.q1,Kx,e),!ot.to&&ot.k<.02&&(ot.parent.add(t),t.position.copy(ot.p0),t.quaternion.copy(ot.q0),t.material.uniforms.probe.value.copy(ot.pr),ot=null,c.lifted=null)}var KM=(n,e)=>{let t=da(li(n,e),2,.006);return t?ue(xt(t.x,-.4,.42),xt(t.y,.5,1.95),.004):ue(0,1.3,.004)};function jM(n){let e=KM(n.x0,n.y0),t=se.now,i=!1,r=!1;return _n(()=>({at:e,up:Zp,sx:.22,sy:-.34}),"fist","k"),ci=1/0,{step(){if(!i&&!r&&se.now-t>.34){i=!0,c.pressing=!0,at.press.p[0]=xt(e.x+.14,-.26,.3),at.press.at[0]=xt(e.x-.12,-.45,.3);let s=ue(xt(e.x,-.36,.3),xt(e.y,1.12,1.42),.004);_n(()=>({at:s,up:ue(0,.25,1),arm:ue(.42,-.75,.55)}),"palm","p"),U("cloth",{g:.3}),dt("press",.7),Ee.press(!0)}},move(s,a,o,l){if(i)gp(o*.5,l*.5);else if(Ro(s-n.x0,a-n.y0)>22&&se.now-t<.3)return r=!0,Wi(),"look"},up(s){r=!0,i?(c.pressing=!1,Ee.press(!1),xi(.05),S.at==="press"&&dt("door",.6)):S.at==="door"&&!s.cancelled&&(St.tap=1,U("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=Ea(_.rattle,.12),Fe(14),xi(.5),Ee.knock(se.now))}}}var QM=()=>ue(-.385+_.bolt*.083,1.15,.058),Yl={at:[-.38,1.15,.05]};function e2(n){let e=da(li(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=se.now;c.bolting=!0,_n(()=>({at:QM(),up:ue(.1,1,.25)}),"pinch","i"),ci=1/0,U("bolt_move",{...Yl,g:.35,rate:1.2});let l=f=>{let d=_.bolt;_.bolt=f,Vt(f-r)>.16&&(r=f,U("bolt_move",{...Yl,g:.7,rate:.92+Math.random()*.16}),Fe(8)),(f===0&&d>0||f===1&&d<1)&&(U("bolt_clack",{...Yl,g:1}),Fe(22))},h=!1;return{step(f){if(h||!c.siege||!_.bolt||i>.97||se.now-o<.15)return;let d=Ea(0,_.bolt-.42*f);t-=_.bolt-d,l(d),a=d},move(f){Vt(f-n.x0)>6&&(h=!0);let d=da(li(f,n.y0),2,.05);if(!d||!h)return;let u=t+(d.x-e)/.083*.82;!c.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=xt(u,0,c.allowBolt?1:Ea(.46,i)),s*(u-a)>0?a=u:Vt(u-a)>.07&&(s=Math.sign(u-a),a=u),l(u)},up(f){c.bolting=!1,xi(.15),!c.allowBolt&&h&&_.bolt>i&&!f?.cancelled&&(U("rattle",{...Yl,g:.6}),Ee.locked("bolt"));let d=_.bolt,u=!c.allowBolt||f?.cancelled?d>.95&&c.allowBolt?1:0:d>.97?1:d<.1||s<=0?0:d>.4?1:0;u!==d&&(U("bolt_clack",{...Yl,g:.9}),Fe(18)),_.bolt=u,u||(_.creep=0),u===1&&i<.97&&Ee.unbolt()}}}function t2(n){let e=0,t=!1,i=()=>{t||(t=!0,xi(.25),Fe(10),Ee.push())},r=()=>{Us(1,.3,.16,e)};return r(),_n(()=>({at:ue(-.022,.012,.335-.14*e),up:ue(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),ci=1/0,U("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=xt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function n2(){let n=se.now,e=_.bolt>.9&&c.allowBolt,t=!1,i=0;_n(()=>({at:ue(-.33,.995-.03*_.handle,.05),up:ue(0,.5,1)}),"grip","m"),ci=1/0;let r=()=>{t||(t=!0,Ee.open())};return{step(){t||(_.handle=Aa(1,_.handle+.2),e?se.now-n>.3&&r():se.now>i&&(i=se.now+1.1,_.rattle=.7,U("rattle",{at:[-.35,1,.04],g:.7}),Fe([10,40,10]),Ee.locked()))},move(){},up(s){xi(.3),e&&!s.cancelled&&r()}}}var Nr=null,Yp=.98;function ss(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Yp+(t-Yp)*n.scale.x,n.scale.y=1+.1*Math.sin(e*ef),n===re.ravicover&&i2(n.visible,e)}function i2(n,e){let t=re.kitbag;t.position.y=_.bagY-(n?.1*(1-ft(xt(e*1.3))):0),n&&(t.visible=e>.08)}function r2(n){Nr=null;let e=re.ravishape.visible?re.ravishape:re.ravicover,t=0,i=!1;_n(()=>({at:ue(2.38-1.2*t,.9-.12*t,2.42),up:ue(0,1,0)}),"grip","m"),ci=1/0;let r=0;return{move(s,a){i||(t=xt(Ro(s-n.x0,a-n.y0)/(innerHeight*.24)),Vt(t-r)>.3&&(r=t,U("blanket",{at:[1.7,.8,2.5],g:.6})),ss(e,ft(t)*.9),t>=1&&(i=!0,xi(.1),ss(e,0),Ee.pull(e===re.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.45,Ee.tug?.(),U("blanket",{at:[1.7,.8,2.5],g:.55}),ss(e,ft(t)*.9),Fe(9)),xi(.1),Nr={o:e,k:ft(t)*.9})}}}var cn=(...n)=>e=>Pr(e,n),qp=new Kt,$u=new V,Ku=new V,Zl=(n,e=.012)=>t=>{let i=ln[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(qp).invert(),$u.copy(t.origin).sub(Xp.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(qp),Ku.copy(t.direction).applyQuaternion(qp);let r=-$u.z/Ku.z;if(!(r>0))return null;let s=$u.x+Ku.x*r,a=$u.y+Ku.y*r;return Vt(s)>=Kr[n].w/2+e||Vt(a)>=Kr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},ks=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),s2=()=>c.phase!=="hut"&&c.phase!=="title"&&c.phase!=="roll"&&c.phase!=="last"&&c.phase!=="end",bt=()=>s2()&&!c.busy,sv=()=>bt()&&_.door<.15,jx=()=>sv()||c.morning===1&&_.door<.15,av=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function a2(n,e,t){let i=n>=4,r="padlock"+n;if(at[r]||(at[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await ti(r)||!bt())return;Nn(ue(e,.99,t),"pinch","i",.54),U("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Fe(14),Ee.find("padlock"+n);let s=c.triedLocks||=new Set;if(s.add(n),s.size!==2||c.lockEcho||(c.lockEcho=!0,await R(1.3),!bt()||S.at!==r||c.ringing||c.siege))return;let[a,o]=av[[...s][0]];U("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),fe("(The first padlock rattles again.)","",2.5,2)}async function o2(){if(!(!await ti("drawer")||!bt())&&(Nn(ue(1.72,.655,.69),"grip","m",.6),U("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Fe([15,65,18]),Ee.find("drawer"),S.shake=.12,fe("(The drawer sticks.)","",1.6,2),await R(.82),!(!bt()||S.at!=="drawer"||c.ringing||c.siege)&&!c.drawerEcho)){c.drawerEcho=!0;for(let n=0;n<2;n++)U("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await R(.4);fe("(Two knocks from inside the drawer.)","",2.8,2)}}var Qu=[{id:"drawer",when:bt,hit:cn(1.72,.65,.675,.43,.13,.055),tap:o2},...av.map(([n,e],t)=>({id:"padlock"+t,when:bt,hit:cn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>a2(t,n,e)})),{id:"answerLee",when:()=>c.answerNow,hit:()=>0,tap:()=>{c.triedAnswer=!0,c.answerNow=!1,Fe(12)}},{id:"watchPhone",when:()=>c.watch==="lift"||c.watch==="drop",hit:cn(1.72,.87,.26,.36,.28,.34),tap:()=>{c.watch==="lift"?Ma():Un()}},{id:"tapping",when:()=>c.tapping&&_.held,hit:()=>.001,tap:()=>{St.tap=.8,U("tap",{via:"phone",g:1.6,rate:.8}),Fe(12),Ee.tapped(se.now)}},{id:"match",when:()=>bt()&&c.phase==="night"&&c.match==="desk"&&(c.tested||["desk","book","dial"].includes(S.at)),hit:n=>Pr(n,[To[0],To[1],To[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(S.at)&&!await ti("desk")||c.opened||c.reveal||c.match!=="desk"||(Nn(ue(...To),"pinch","i",.5,ue(.3,1,.2)),Ee.take())}},{id:"push",when:()=>bt()&&c.match==="pocket",at:["gap"],hit:()=>.001,grab:t2},{id:"title",when:()=>c.phase==="title",hit:()=>0,tap:()=>Ee.title()},{id:"putback",when:()=>ot&&ot.to,hit:()=>0,tap:Ra},{id:"decision",when:()=>c.deciding&&!c.verdict,at:["book"],hit:n=>{let e=Ta(n);return e&&Math.abs(e.v*Eo-628)<49&&e.u>0&&e.u<=1?.001:null},tap:n=>{let e=Ta(li(n.x0,n.y0));e&&(c.verdict=e.u<.68?"missing":"present",Fe(18))}},{id:"tick",when:()=>c.phase==="roll"||c.phase==="last"&&S.at==="book",at:["book"],hit:n=>{let e=Ta(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Eo+12-Qr(0))/62);return t<0||t>7||e.v<.26?null:(Qu.row=t,.01)},tap:()=>Ee.tick(Qu.row)},{id:"rub",when:()=>c.phase==="night"&&bt()&&!c.corrected&&We.sheets[We.top]?.canvas===Cn.page&&We.sheets[We.top].f<.05,at:["book"],hit:n=>{let e=Ta(n),t=hr(5);return e&&Vt(e.u-t.x/tf)<.12&&Vt(e.v-t.y/Eo)<.052?.01:null},grab:JM},{id:"page",when:()=>bt()&&c.phase!=="last",at:["book"],hit:cn(1.4,.78,.475,.26,.04,.36),grab:rv},{id:"book",when:()=>bt()&&S.at!=="book",hit:cn(1.4,.78,.475,.26,.05,.36),go:"book"},{id:"dial",when:()=>(bt()||c.watch==="dial")&&!Ur&&!(c.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=kl(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=kl(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Vt(e.a-Rs(r));s=Aa(s,Vt(s-2*ef)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||Ma(),WM(t,e.a))}},{id:"phone",when:bt,hit:cn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){Un();return}if(S.at==="dial"||c.ringing&&S.at==="desk")Ma();else{let n=c.ringing;await ti(n?"desk":"dial")&&(n||c.ringing)&&Ma()}}},{id:"torch",when:()=>bt()&&!_.torch,hit:cn(1.94,.77,.48,.17,.12,.22),tap:async()=>{S.at!=="desk"&&S.at!=="dial"&&!await ti("desk")||(_.torch=!0,_.torchOn=!0,U("torch",{g:.7}),U("cloth",{g:.3}),Fe(12),Ee.find("torch"))}},{id:"leaf",when:()=>bt()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:cn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Nn(ue(.4,1,.8),"palm","p",.5),Ee.shut()}},{id:"out",when:()=>bt()&&_.door>.7,at:["open","door"],hit:cn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>bt()&&_.door>.7&&at[S.at].out,hit:cn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:bt,at:["d"+n],hit:Zl("p_str"+n,.02),tap:()=>{let e=ln["p_str"+n].position;Nn(ue(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),U("tap",{at:[e.x,e.y,e.z],g:.4}),Ee.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>bt()&&at[S.at].out,hit:cn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(S.at!=="d"+n){ti("d"+n);return}let e=at[S.at].at[0]+.5;Nn(ue(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)U("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Ee.other(n)}})),{id:"bolt",when:jx,at:["door"],hit:n=>{let e=Pr(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:e2},{id:"handle",when:jx,at:["door"],hit:n=>{let e=Pr(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:n2},{id:"switch",when:bt,at:["door","lockRavi","orders"],hit:cn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Nn(ue(-.65,1.32,.035),"point","i",.5),U("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Ee.switch()}},{id:"gap",when:sv,at:["door"],hit:cn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:bt,at:["door"],hit:n=>_.door<.1?Pr(n,[0,1.15,0,.92,1.8,.03]):null,grab:jM},{id:"knockout",when:()=>c.shutOut,hit:n=>Pr(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=ue(xt(li(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Nn(e,"fist","k",.5),U("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,Fe(14),Ee.knock(se.now)}},{id:"door",when:()=>bt()&&S.at!=="door"&&!at[S.at].out&&_.door<.7,hit:cn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>bt()&&!["door","open"].includes(S.at)&&!at[S.at].out&&_.door>.7,hit:cn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>bt()&&!_.held,at:["desk","dial"],hit:Zl("p_card",.012),tap:()=>Jl("p_card")},{id:"lever",when:bt,at:["desk","dial"],hit:cn(1.575,1.66,.02,.12,.26,.08),tap:()=>{U("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Fe(8),Ee.lever()}},{id:"orders",when:bt,hit:cn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>bt()&&Vt(_.lockRavi)>1,at:["lockRavi"],hit:Zl(n,.026),tap:()=>Jl(n)})),{id:"p_birthday",when:()=>bt()&&Vt(_.lockRavi)>1,at:["lockRavi"],hit:Zl("p_birthday",.03),tap:()=>Jl("p_birthday")},{id:"p_cig",when:()=>bt()&&Vt(_.lockLee)>1,at:["lockLee"],hit:Zl("p_cig",.03),tap:()=>Jl("p_cig")},{id:"boots",when:()=>bt()&&Vt(_.lockLee)>1,at:["lockLee","low"],hit:cn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{S.at!=="low"&&!await ti("low")||(Nn(ue(-1.52,.2,.46),"point","i",.9),U("drip",{at:[-1.5,.2,.4],g:.8}),Ee.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:bt,hit:cn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(S.at!==n){let t=!["lockRavi","lockLee","low"].includes(S.at);if(!await ti(n))return;if(Vt(_[n+"To"])>1||t&&c.found.size<1){n==="lockRavi"&&Vt(_.lockRaviTo)>1&&Lt(-.76,1.27,.5,.9);return}}Vt(_[n+"To"])<1?l2(n,e):n==="lockRavi"&&(U("page",{g:.25}),Lt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>bt()&&!c.bare,at:["bed"],hit:cn(1.95,.68,2.55,1.95,.6,1),grab:r2},{id:"bedRavi",when:bt,hit:cn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...ks.map(n=>({id:"sleep",when:bt,hit:cn(...n.box),tap:async()=>{Ro(me.position.x-n.at[0],me.position.z-n.at[2])>2.9?await ti(n.at[2]>4?"aisle":"bed")&&Lt(...n.at):Ee.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:bt,hit:cn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],$p=n=>Qu.unshift(...n);function l2(n,e){let t=Vt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,Nn(ue(e+.22,1.15,.56),"pinch","i",.5),U(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Fe(12),t&&(Ee.find(n),n==="lockRavi"&&Lt(-.76,1.27,.5,.9))}var c2=["door","lockRavi","lockLee","bed","aisle","window","desk"];function h2(n,e){let t=da(li(n,e),1,0);if(t&&at[S.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Vt(t.x)>2.9)return null;let i=null,r=9;for(let s of c2){let a=Ro(at[s].p[0]-t.x,at[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var u2=new Set(["in","count42","count43","count44","d42","d43","knockout","putback"]);function ov(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=li(n+r,e+s);for(let l of Qu){if(c.phase==="night"&&at[S.at].out&&!u2.has(l.id)||l.when&&!l.when()||l.at&&!HM(l))continue;let h=l.hit(o);h==null||h!==h||h+a<i&&(i=h+a,t=l)}if(t&&!r&&!s)break}return t}function Qx(n){_.held&&Un(),ti(n)}var gi=null;function Kp(n,e,t,i){if(Ee.any(),gi){if(!i)return;rf(gi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:se.now,moved:!1,h:null,target:null};if(gi=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(S.at)){r.target={tap(){_.torchOn=!_.torchOn,U("torch",{g:.6,rate:_.torchOn?1:.92}),Fe(8)}};return}r.target=ov(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function jp(n,e,t){let i=gi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Ro(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&c.phase!=="title"&&(S.grab=!0,gp(r,s))}function Qp(n){let e=gi;if(!e||e.id!==n)return;if(gi=null,S.grab=!1,e.h){e.h.up(e);return}if(e.moved){let i=at[S.at].up;i&&S.t>=1&&bt()&&Vt(e.x-e.x0)>innerWidth*.3&&Vt(e.x-e.x0)>Vt(e.y-e.y0)*1.3&&Qx(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==S.at&&ti(t.go);else if(bt()){let i=h2(e.x,e.y),r=at[S.at].up;r?Qx(r):_.held?Un():i&&i!==S.at&&ti(i)}}}var rf=n=>{if(gi&&(n==null||n===gi.id)){let e=gi;gi=null,S.grab=!1,e.cancelled=!0,e.h?.up(e)}};function em(n){gi?.h?.step?.(n),qM(n),ZM(n),$M(n),_.handle>.01&&(_.handle*=Ao(-n*5)),Nr&&(Nr.k*=Ao(-n*7),ss(Nr.o,Nr.k),Nr.k<.01&&(ss(Nr.o,0),Nr=null)),_.boltTurn=(_.boltTurn||0)+((c.bolting?.5:0)-(_.boltTurn||0))*(1-Ao(-n*12)),Dn.muffle+=((c.pressing?1:S.at==="gap"?.7:S.at==="door"?.25:0)-Dn.muffle)*(1-Ao(-n*6)),Dn.inside=ft(Vt(_.door)/1.2),se.now>ci&&(Wi(),ci=1/0)}function tm(){gi=null,Ur=null,$l=null,Nr=null,ci=0,Dr(""),Le.on=Le.lay=Le.rub=Le.offer=!1,qn=null,_.dial=0,ot&&(ot.m.material.uniforms.probe.value.copy(ot.pr),ot.parent.add(ot.m),ot.m.position.copy(ot.p0),ot.m.quaternion.copy(ot.q0),ot=null),c.lifted=null,Wi(),_.held=!1}var{abs:Ca,sign:lv,max:f2,min:d2,exp:cv,random:p2,sin:m2}=Math,de={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},Po=()=>de.kind==="ravi",hv={it:.7,ravi:.46};function jl(n,e){Object.assign(de,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),de.speed=n==="it"?1.12:.52}var Fr=()=>{de.on=!1,Dt.it.on=Dt.ravi.on=!1,Pe.sil.value.y=0,Pe.feet.value.z=0},im=async(n,e)=>{de.tx=n,e&&(de.speed=e),await De(()=>Ca(de.x-de.tx)<.02)};function g2(){let n=[de.x,.1,-1],e=de.quiet?.35:.9;Po()?de.foot++%2?U("drag",{at:n,via:"out",g:e*.8,rate:.95+p2()*.1}):U("boot"+de.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):U("boot"+de.foot++%3,{at:n,via:"out",g:e,rate:1})}function uv(n){let e=de,t=Pe.sil.value,i=Pe.feet.value;if(e.on){let r=e.tx-e.x;if(Ca(r)>.02){let d=d2(Ca(r),e.speed*n);e.x+=lv(r)*d,e.stride+=d,e.stride>hv[e.kind]&&(e.stride=0,g2())}else e.x=e.tx;let s=Ca(r)>.02,a=Po()?m2(e.stride/hv.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*ft((9-Ca(e.x))/4),.16);let o=s?.06:0,l=e.down?.26:.11;i.set(e.x-l+o,e.x+l-o,Ca(e.x)<1.3?1:0);let h=Dt[e.kind],f=Dt[e.kind==="it"?"ravi":"it"];if(f.on=!1,h.lit=e.kind==="it"&&at[S.at].out?.4:void 0,h.on=Ca(e.x)<(at[S.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&S.at!=="gap"),at[S.at].out&&!Po()&&s){let d=Math.floor(e.x/.8)*.8;d!==e.q&&(e.q=d,_.dip=.13)}else e.q=e.x;h.x=e.q+.02,h.z=e.z??(at[S.at].out?-1.15:-.78)-(e.back||0)-(Po()&&S.at==="gap"?.16:0),h.yaw=s?lv(r)*1.57:e.face??(e.away?3.14:0),h.y=Po()?-.03:0,h.rz=Po()?S.at==="gap"?.28:.12:0}else t.y*=cv(-n*6),i.z*=cv(-n*8)}async function Os(n=[.55,.55],e={}){let t=n.length+1;e.silent||fe(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)U(e.sound||"knock"+i%3,{at:[de.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=f2(_.rattle,.22*(e.g??1)),Fe(S.at==="press"||S.at==="door"?18:0),i<t-1&&await R(n[i])}function sf(n=1){U("thump",{at:[de.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,S.shake=S.at==="press"?.8*n:S.at==="door"?.4*n:.12,Fe([30,30,40])}var pn=(...n)=>new V(...n),af={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},of={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function am([n,e,t,i]){let r=pn(...t).normalize(),s=pn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:pn(...n),pivot:pn(...e),axes:new tt().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var hi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function x2(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let h=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(h)||r.set(h,l),i[l]=r.get(h)}for(let l=0;l<t.length;l+=3){let h=s(t[l]);i[s(t[l+1])]=h,i[s(t[l+2])]=h}let a=new Map;for(let l=0;l<e.count;l++){let h=s(l);a.has(h)||a.set(h,{count:0,at:pn()});let f=a.get(h);f.count++,f.at.add(pn().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,h)=>h.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var fv={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},rm=pn(0,1,0);function v2(n,e){let[t,i,r]=fv[e],s=pn(...t),a=i*Math.PI/180,o=g=>g.clone().sub(s).applyAxisAngle(rm,-a);if(e==="slump")return o;let l=[],h=[],f=[],d=[];for(let g of[-1,1]){let w=l.length/3;for(let x=0;x<=6;x++)for(let m=0;m<=6;m++){let M=x/6,I=m/6,E=g*(.01+.049*M+I*(.052-.018*M)),P=.032*M-.062*I*(1-M)-.018*I*M,T=r-.076*M*M+.011*Math.sin(I*Math.PI)-.014*I*M+.002,v=pn(E,P,T).applyAxisAngle(rm,a).add(s);if(l.push(...v.toArray()),h.push(I,M),d.push(E,P,T,4),x&&m){let A=w+x*7+m;f.push(A-8,A-7,A,A-8,A,A-1)}}}let u=new ui;u.setAttribute("position",new Yt(new Float32Array(l),3)),u.setAttribute("uv",new Yt(new Float32Array(h),2)),u.setAttribute("prop",new Yt(new Float32Array(l.length/3*4),4)),u.setAttribute("anatomy",new Yt(new Float32Array(d),4)),u.setIndex(f),u.computeVertexNormals();let p=new nt(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var _2=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:pn(...n),x:pn(...e),y:pn(...t),z:pn(...e).cross(pn(...t)).normalize()}));function y2(n,e,t){let{c:i,x:r,y:s,z:a}=_2[e],o=n.clone().sub(i),l=o.dot(s),h=hi(-.006,.075,o.dot(r)),f=t*h*(e?1:.16+.84*hi(.012,.043,l));n.addScaledVector(a,-.034*f).addScaledVector(r,-.021*f).addScaledVector(s,-.26*l*h);let d=(1-hi(-.061,-.034,l))*(1-hi(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*d*t).addScaledVector(r,.012*d*t)}var sm=new WeakMap;function om(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(sm.has(r))throw Error("Use makeRecruit for a second character");sm.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=am(of[e]),h=l.clone().transpose(),f=v2(n,e),d=x2(r),u=new Float32Array(a.count*4),p=pn(),g=pn(),w=pn();for(let x=0;x<a.count;x++){p.fromBufferAttribute(a,x),g.copy(p).sub(o).applyMatrix3(h);let{x:m,y:M,z:I}=g,E=Math.abs(m),P=d.at(x),T=0;if(P===d.head){T=1;let v=hi(.04,.096,-M),A=hi(-.068,.008,I),B=1-hi(.009,.023,E),N=v*(1-hi(.012,.048,E)),O=(t.jaw-1)*v+(t.cheek-1)*(1-hi(.015,.062,Math.abs(M+.033)));w.set(m*O,-t.chin*N,t.chin*N+(t.nose-1)*Math.max(0,I-.018)*B*(1-hi(.03,.05,Math.abs(M+.032)))+t.brow*(1-hi(.006,.021,Math.abs(M-.02)))),p.addScaledVector(w.applyMatrix3(l),A*hi(-.142,-.112,M))}else if(P===d.cloth){T=2,g.copy(f(p));let v=(1-hi(.12,.22,Math.abs(g.y+.09)))*(1-hi(.16,.25,Math.abs(g.x)))*(1-hi(.13,.21,g.z)),A=.0028*Math.sin(162*g.y+19*g.x+1.5*Math.sin(44*g.x));w.set(g.x*(t.build-1),0,A),p.addScaledVector(w.applyAxisAngle(rm,fv[e][1]*Math.PI/180),v)}else e==="sit"&&P.count>550&&P.at.z>.32?(T=5,y2(p,P.at.y<.3?1:0,t.fingerCurl)):P.count>500&&P.count<1300&&e!=="slump"?T=5:P.count<100&&Math.abs(M)<.042&&E<.068&&I>-.02&&(T=3);a.setXYZ(x,p.x,p.y,p.z),u.set([g.x,g.y,g.z,T],4*x)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Yt(u,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:pn(...t.eyes)},mouthMap:{value:pn(...t.mouth)},complexion:{value:pn(...t.skin)},crop:{value:pn(...t.hair)},hairline:{value:t.hairline},fabric:{value:pn(...t.shirt)}}),s.needsUpdate=!0}function dv(n,e={},t=n.material.uniforms.portrait?.value){let i=sm.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new nt(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),om(o,i.pose,{...af,...e},t),o}var{sin:Fn,cos:b2,exp:Ia,random:lf,max:r5,min:s5,PI:cf,abs:a5}=Math,ni=(n,e,t)=>new V(n,e,t),pv=["lean","sit","fallen","slump"],L={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ni(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ni(4.42,-1.22,-1.46),beamAim:ni(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},Ql={lean:ni(),sit:ni()},mn={},uf=[];async function _v(n,e={}){if(!of[n])throw Error("Unknown recruit pose");if(!await Pa())throw Error("Character assets unavailable");let t=re[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Sl(e.texture,()=>{}):void 0;return dv(t,e,i)}var Pa=()=>L.ready||=Promise.all([Vg(),Sl(af.texture,()=>{}).catch(()=>null)]).then(([n,e])=>(uf=n,w2(e),L.ok=!0,!0)).catch(n=>(console.warn("hut",n),L.ready=null,!1));function as(n,e){return n.layers.set(1),n.frustumCulled=!1,ht.add(n),mn[e]=n,n}var Lo=(n,e)=>Jr(n,e,{transparent:!0,depthWrite:!1,blending:ea});function w2(n){for(let o of uf)re[o].layers.set(1),re[o].visible=!0;St.mesh.layers.enable(1);for(let[o,l,h]of[[0,-26,0],[24,0,-cf/2],[-24,0,cf/2]]){let f=new nt(vn(90,40),wl(-1));f.position.set(o,6,l),f.rotation.y=h,as(f,"sky"+h)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,l,h]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let f=new nt(vn(h,7),Lo(o<-3?e.replace("i<3","i<2"):e,{dense:{value:l}}));f.position.set(0,2.6,o),as(f,"rain"+o)}let t=new nt(vn(9,7),Lo(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=cf/2,t.position.set(7.5,2.4,-2),as(t,"rainside");let i=Xu();Zu(i.material),Zu(i.head.material),as(i,"stick"),i.head.layers.set(1),as(new nt(vn(.13,.17),Lo("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),as(new nt(vn(.05,.05),Lo("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new nt(A2(.053,.015,.036),Rn({tex:Cr(T2()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,as(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,h,f]of s){let d=new nt(vn(2.6*f,2.6*f),Lo("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));d.position.set(o,l,h),as(d,"camp"+o).face=!0}let a=new nt(vn(.07,.07),Lo("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-cf/2,as(a,"lens");for(let o of["lean","sit"]){let l=re["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}re.extra.userData.far=re.extra.position.clone(),re.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(of)){let h=re[o==="door"?"fig_ravi":"ravi_"+o];if(n&&om(h,o,af,n),o==="slump"||o==="door")continue;let f=h.material;f.defines.RAVI=f.defines["RAVI_"+o.toUpperCase()]=1;let{origin:d,pivot:u,axes:p}=am(l);Object.assign(f.uniforms,{eyeMid:{value:d},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}S2(re.ravi_sit.geometry,mv(re.ravi_sit.geometry,[.432,.15,.44])),mv(re.ravi_slump.geometry,[-.346,-.048,-.21]),Ql.lean.set(...xv.lean),Ql.sit.set(...xv.sit)}var yv={sit:!0,lean:!0,fallen:!0};function mv(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let p=0;p<r;p++){let g=[0,1,2].map(w=>Math.round(t[p*3+w]*2e3)).join();a.has(g)||(a.set(g,o.length),o.push(o.length)),s[p]=a.get(g)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let g=l(s[i[p]]);o[l(s[i[p+1]])]=g,o[l(s[i[p+2]])]=g}let h=1,f=0;for(let p=0;p<r;p++){let g=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);g<h&&(h=g,f=l(s[p]))}let d=[],u=[];for(let p=0;p<i.length;p+=3)(l(s[i[p]])===f?u:d).push(i[p],i[p+1],i[p+2]);return i.set([...d,...u]),n.index.needsUpdate=!0,n.parts=[i.length,d.length],{p:t,n:r,id:s,par:o,rest:d}}function S2(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let g=0;g<t;g++)a[i[g]]=ni(e[g*3],e[g*3+1],e[g*3+2]);let h=new Map;for(let g=0;g<s.length;g+=3)for(let w=0;w<3;w++){let x=i[s[g+w]],m=i[s[g+(w+1)%3]],M=Math.min(x,m)*65536+Math.max(x,m);h.set(M,(h.get(M)||0)+1),o.has(x)||o.set(x,[]),o.has(m)||o.set(m,[]),o.get(x).push(m),o.get(m).push(x)}let f=[],d=ni(.43,.24,.305);for(let[g,w]of h)if(w===1)for(let x of[g%65536,g/65536|0])a[x].distanceTo(d)<.075&&l[x]&&(l[x]=0,f.push(x));for(;f.length;){let g=f.shift();for(let w of o.get(g)){let x=l[g]+a[g].distanceTo(a[w]);x<l[w]-1e-6&&x<.34&&(l[w]=x,f.push(w))}}let u=n.attributes.prop,p=u.array;for(let g=0;g<t;g++)p[g*4+3]=255*ft((.3-l[i[g]])/.14);u.needsUpdate=!0,n.cuffs=l.filter(g=>!g).length}var M2=ni(.35,.32,.07),lm=ni(.314,-.275,.909),bv=ni(.32,.585,.74).normalize(),hf=lm.clone().cross(bv).normalize(),gv=Math.acos(lm.clone().normalize().dot(bv)),ff=(n,e)=>{let t=re["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function df(n,e){let t=re.ravi_sit,i=t.material.uniforms.offer.value;i[0]=hf.x,i[1]=hf.y,i[2]=hf.z,i[3]=gv*n,ff("sit",e);let r=lm.clone().normalize().applyAxisAngle(hf,gv*n);return t.updateMatrixWorld(),{at:M2.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var xv={lean:[.31,.895,.23],sit:[.3,.99,.31]};function T2(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function A2(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,h,f,d,u,p,g,w,x],m)=>{let M=ni(d,u,p).cross(ni(g,w,x)).normalize(),I=m===2||m===3;for(let[E,P]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+d*E+g*P,h+u*E+w*P,f+p*E+x*P),s.push(M.x,M.y,M.z),a.push(I?E+.5:.5+E*.02,I?P+.5:.06);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),Ci(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function La(n){L.on=n,_.hut=n?L.expo:0,me.layers.set(n?1:0),me.far=60,Pe.bare.value=n?1:0,Pe.lampAt.value.set(1.162,1.07,.292),St.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Dt.it.on=Dt.ravi.on=!1,Pe.gap.value=0)}function ur(n){if(L.pose=n,L.voice=null,L.glance=L.nod=L.tilt=L.brow=L.smile=L.clasp=0,L.arm=-.12,L.blinkAt=sn+1.35,L.shiftAt=sn+.6,L.eyeX=L.eyeY=0,yv[n]){let e=re["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&df(0)}}function E2(n){let e=re["ravi_"+L.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=L.pose==="fallen",o=L.pose==="sit",l=sn-L.blinkAt;i[0]=ft(l/.065)*(1-ft((l-.075)/.115)),l>.19&&(L.blinkAt=sn+(a?1.2:2.4)+lf()*2.6),sn>=L.shiftAt&&(L.shiftAt=sn+.55+lf()*1.8,L.eyeX=(lf()-.5)*.003,L.eyeY=(lf()-.7)*.002);let h=1-Ia(-n*4.6),f=1-Ia(-n*21),d=L.voice?.energy?.()||0;if(i[1]+=(d-i[1])*(1-Ia(-n*(d>i[1]?32:16))),i[2]+=(L.brow+.32*d-i[2])*h,i[3]+=(L.smile-i[3])*h,s[0]+=(L.eyeX+xt(L.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(L.eyeY-.008*L.nod-s[1])*f,t[0]+=(L.glance+.02*Fn(sn*1.6)-t[0])*h,t[1]+=(L.nod+.017*Fn(sn*2.3)+.044*i[1]-t[1])*h,r[0]+=(L.arm+.035*Fn(sn*1.9)-r[0])*(1-Ia(-n*3.2)),r[1]+=((L.clasp?.05:.52+.27*Fn(sn*4.3))-r[1])*h,r[2]+=(L.tilt+(a?.013:.009)*Fn(sn*1.23)-r[2])*h,o){let u=b2(r[0]),p=Fn(r[0]);Ql.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),Ql.sit.applyQuaternion(re.ravi_sit.quaternion).add(re.ravi_sit.position)}}var R2=ni(0,1,0),wv=ni(),vv=ni(),C2=new Kt,sn=0,Da=(n,e,t)=>wv.set(n,e,t).applyMatrix4(me.matrixWorld).clone();function Sv(n){if(!L.on)return;sn+=n;for(let i of pv){let r=re["ravi_"+i];if(r.visible=L.pose===i,r.visible&&r.userData.q){let s=.006*Fn(sn*1.3)+.003*Fn(sn*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*Fn(sn*1.3)}if(i==="fallen"&&r.visible){let s=.01*Fn(sn*2.1)+.006*Fn(sn*5.3);r.rotation.set(s,.5*s,s)}}yv[L.pose]&&E2(n),L.near?re.extra.position.set(-.18,-.12,-5.4):re.extra.position.copy(re.extra.userData.far),re.extra.visible=L.extra,re.hutphone.visible=L.handset,re.morningphone.visible=!L.handset,re.huttorch.visible=L.torch,mn.lens.visible=L.torch;for(let i in mn)i.startsWith("rain")&&(mn[i].visible=L.rain>.02);for(let i in mn)mn[i].face&&(mn[i].quaternion.copy(me.quaternion),mn[i].visible=!L.morning);L.flame+=(L.flameTo-L.flame)*(1-Ia(-n*(L.flameTo>L.flame?16:9)));let e=L.flame*(.9+.07*Fn(sn*19)+.05*Fn(sn*31+1)+.03*Fn(sn*47));_.L.lamp=_.T.lamp=0,Pe.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Pe.lampAt.value.copy(L.at).add(wv.set(.002*Fn(sn*23),.022,.002*Fn(sn*17))),mn.stick.visible=L.stick>0,mn.stick.visible&&(mn.stick.position.copy(L.base||=ni(1,1,.5)),mn.stick.quaternion.setFromUnitVectors(R2,vv.copy(L.at).sub(L.base).normalize())),mn.flame.visible=L.flame>.02,mn.flame.position.copy(L.at).y+=.021,mn.flame.quaternion.copy(me.quaternion),mn.box.visible=L.box,L.box&&(mn.box.position.copy(Da(-.068,-.145-.2*(1-ft(L.boxK??1)),-.44)),mn.box.quaternion.copy(me.quaternion).multiply(C2.setFromAxisAngle(vv.set(1,.25,.1).normalize(),.75)));let t=Ql[L.pose];L.ember+=(L.emberTo-L.ember)*(1-Ia(-n*2.4)),mn.ember.visible=!!t&&L.ember>.02,t&&(mn.ember.position.copy(t),mn.ember.quaternion.copy(me.quaternion),mn.ember.material.uniforms.k.value=L.ember*(.8+.2*Fn(sn*9))),L.beam+=(L.beamTo-L.beam)*(1-Ia(-n*6)),Pe.torch.value=(L.pose==="fallen"?.52:1)*L.beam*(.94+.06*Fn(sn*27)),Pe.torchAt.value.copy(L.beamAt),Pe.torchTo.value.copy(L.beamAim).sub(L.beamAt).normalize();for(let i of pv)re["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Pe.amb.value.multiplyScalar(1.4),_.hut=L.expo,Pe.gap.value=0}var pf=()=>{let n=me.layers.mask,e={};me.layers.set(1);for(let t of uf)e[t]=re[t].visible,re[t].visible=!0;Vn.compile(ht,me),Vn.render(ht,me);for(let t of uf)re[t].visible=e[t];me.layers.mask=n};var{random:dm,hypot:b5,min:hm,max:ec,PI:I2,sin:P2}=Math,Mv=ue(0,1,0),Do=[.2,1,.15],mf=[.8,.45,-.06],um=[11,1.5,-6],Z={},tc;Z.hold=()=>Ev();var Av=n=>{tc=n};async function yn(n,e=.5,t={}){let i=await tc(n,"Ravi",{at:Z.voice||Do,g:2.1,wet:.15,ref:1.2,face:!!L.pose,...t},e);return L.voice=i,await R(i.len+e),L.voice=null,!0}var No=async(n,e=.4)=>{let t=await tc(n,"You",{via:"head",g:1},e);await R(t.len+e)},fm=(n,e=!0)=>{Pe.flash.value=n,R(.1).then(()=>{Pe.flash.value=n*.75}),R(.22).then(()=>{Pe.flash.value=ec(Pe.flash.value,n*.9)}),e&&U("thunder"+(dm()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},L2=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},cm=()=>Da(-.068+.03*Z.k,-.132+.007*Z.k,-.43);function Ev(){let n=()=>(Z.lit?ue(-.42,.9,-.05):ue(-.92,.34,-.12)).normalize().transformDirection(me.matrixWorld);L.stick=1,_n(()=>{let e=L.at.clone().addScaledVector(n(),-.046);return L.base=e,{at:e,up:Z.lit?ue(.75,.55,.35).transformDirection(me.matrixWorld):ue(-.3,1,.2),sx:Z.lit?.44:.3,sy:Z.lit?-.56:-.46,sz:Z.lit?-.12:-.02}},"pinch","i")}var D2=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!Z.strike||(i=ec(i,Math.hypot(s-n.x0,a-n.y0)/e),Z.k=.8-1.65*xt(i),!r&&i>.18&&(r=!0,U("strike",{at:[.95,.95,.45],g:1,rate:.95+dm()*.1}),Fe(10)),i>=1&&(t=!0,Z.struck=!0))},up(s){t||!Z.strike||(Z.k=.8,!(s?.cancelled||!r)&&(Z.tries++,L.flame=.95,Fe(12),Mt("Swipe across the box",3)))}}};function Tv(n,e){if(!Z.scan)return;let t=li(n,e);L.beamAt.copy(t.origin),t.at(12,L.beamAim),Z.aimed||(Z.aimed=!0,Rt(),Fe(9))}function xf(n){Z.scan=n,n?(Z.aimed=!1,L.beamAt.copy(S.p),L.beamAim.set(-5,1,-9),L.beamTo=3.5,U("torch",{via:"head",g:.44}),dt("field",.88)):(Rt(),dt("talk",.86),L.beam=L.beamTo=0,L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78))}$p([{id:"hutLine",when:()=>L.on&&Z.prank&&!Z.checked,hit:n=>{let e=re.hutphone.position;return Pr(n,[e.x,e.y,e.z,.44,.56,.35])},tap:()=>{Z.checked=!0;let n=re.hutphone.position.clone();Nn(n,"grip","m",.58),Fe(12),U("pick",{at:n.toArray(),g:.6}),U("ring",{via:"phone",delay:.22,g:.3}),U("clack",{at:n.toArray(),delay:.74,g:.5})}},{id:"sweep",when:()=>L.on&&Z.scan,hit:()=>.001,grab:n=>(Tv(n.x0,n.y0),{move:Tv,up(){}})},{id:"strike",when:()=>L.on&&Z.strike,hit:()=>.001,grab:D2},{id:"crate",when:()=>L.on&&Z.knock,hit:()=>.001,tap:n=>{Z.taps.push(se.now);let e=li(n.x0,n.y0),t=(mf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,ue()):ue(...mf);Nn(ue(xt(i.x,.62,.98),mf[1],xt(i.z,-.16,.08)),"fist","k",.5),U("knock1",{at:mf,g:1.2,rate:1.15}),Fe(14)}},{id:"draw",when:()=>L.on&&Z.draw,hit:()=>.001,grab:n=>{let e=a=>{let o=Ju(a),l=Fl(o);return Math.hypot(l.x-n.x0,l.y-n.y0)};Z.pick=e(0)<e(1)?0:1;let t=Z.pick;Rv(t),Fe(8);let i=0,r=!1,s=a=>{Z.pulled=ec(Z.pulled,a),Ze.pull[t]=Z.pulled};return Z.pulled=0,Ze.pull[1-t]=0,{step(a){r&&s(hm(1,Z.pulled+a*1.6))},move(a,o){i=ec(i,Math.hypot(a-n.x0,o-n.y0)),s(xt(i/(innerHeight*.13)))},up(){if(Z.pulled<1&&Z.draw){let a=()=>{Z.pulled<1&&Z.draw&&(s(hm(1,Z.pulled+.08)),R(.03).then(a))};a()}}}}},{id:"run",when:()=>L.on&&Z.run,hit:()=>.001,tap:()=>{Z.gone=!0}},{id:"hold",when:()=>L.on&&Z.reach,hit:()=>.001,grab:()=>(Z.holding=!0,U("grip",{at:[4.4,-.4,-1.8],g:1}),Fe([18,30,18]),{move(){},up(){Z.holding=!1}})},{id:"receiver",when:()=>L.on&&Z.receiver,hit:()=>.001,tap:()=>{Z.lifted=!0}}]);async function _f(){for(let o in Z)delete Z[o];Object.assign(Z,{k:.8,tries:0,taps:[]}),c.phase="hut";let n=Pa(),e=!1;if(await Lr("2150","Pulau Tekong \xB7 Firing range. I\u2019m Lee. My buddy Ravi and I had sneaked out for a smoke.",3.6),n.then(o=>{e=o?"yes":"no"}),await De(()=>e,14),e!=="yes")return;pf(),La(!0),Object.assign(L,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),ur("lean"),L2({moon:.3,spill:.22}),Object.assign(_.L,_.T),Ii("hut"),pt("fan",0,.1),pt("zinc",1,1.2),pt("rain",.7,1),pt("rainOut",0,.1),pt("night",.8,1),S.onStep=()=>L.on&&U("mud"+(Z.step=((Z.step||0)+1)%3),{at:[S.p.x,.05,S.p.z],g:.9}),await Nt(0,1.8),await R(.5),await yn("h_lee",.5),fm(.22),await R(.5),await yn("h_light",.3),L.box=!0;for(let o=0;o<=12;o++)L.boxK=o/12,await R(.03);L.at.copy(cm()),Z.lit=!1,Ev(),Z.strike=!0;let t=se.now,i=!1;for(;!Z.struck&&se.now-t<24;)L.at.copy(cm()),!i&&se.now-t>1.6&&!Z.tries&&(i=!0,Mt("Swipe across the box",9)),await De(()=>Z.struck,.001);Z.strike=!1,Rt(),U("flare",{at:[.9,1,.45],g:1.1}),Fe([10,20,30]),L.flame=1.6,L.flameTo=1,Z.lit=!0,L.expo=2;let r=cm(),s=ue(.375,.925,.285);await R(.45);for(let o=1;o<=40;o++)L.at.lerpVectors(r,s,ft(o/40)).y+=.05*P2(o/40*I2),o===8&&(L.box=!1),await R(.028);await R(.35),L.emberTo=1,U("puff",{at:Do,g:.5,rate:1.5}),await R(1.1),L.emberTo=.5;let a=ue(.6,1,.33);for(let o=1;o<=24;o++)L.at.lerpVectors(s,a,ft(o/24)),await R(.03);U("puff",{at:Do,g:.8}),await yn("h_last",.9),L.flameTo=.55,await R(.7),L.flame=0,L.flameTo=0,U("fizz",{at:[.6,1,.3],g:.8}),L.stick=0,Wi(),await R(.35),ur(""),await R(.75),ur("sit"),L.expo=2.5,U("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await R(.07);U("tap",{at:[-.3,.6,.5],g:.9}),await R(.4),_.tubeF=1,await R(1),O2(),L.smile=.35,L.tilt=.035,L.arm=-.22,L.brow=.5,L.glance=-.3,xf(!0),Mt("Drag to aim the torch",3.5),await yn("h_paint",.35),L.glance=0,await No("y_what",.25),xf(!1),L.smile=1,L.brow=.95,L.arm=-.6,L.tilt=-.07,await yn("h_smile",.8),L.arm=-.12,L.emberTo=1,U("puff",{at:Do,g:.5}),await R(1.1),L.emberTo=.45,L.arm=-.5,L.brow=0,L.glance=.38,L.smile=.8,S.grab||Lt(...re.hutphone.position.toArray(),1.3),Z.prank=!0,await yn("h_prank",.7),Z.prank=!1,L.glance=0,vf(),await R(.3),L.smile=.55,L.tilt=-.05,L.arm=-.4,await yn("h_sunday",.5),L.arm=-.68,L.smile=.95,L.brow=.5,await yn("h_cook",.3),await No("y_come",.5),await Ge("He\u2019d saved two dollars a day for her cake.",3),await N2(),await U2(),L.brow=.6,L.tilt=.045,L.smile=.2,await yn("h_ans",.5),await No("h_can",.4),L.smile=.8,L.nod=.12,await yn("h_thank",1),L.nod=0,await Ge("I\u2019d have to let him in after lights out. \u201CHow do I know it\u2019s you?\u201D",4),L.tilt=-.08,L.brow=-.35,L.arm=-.36,await yn("h_knock",.3),Lt(.62,.55,0,.9),await R(.3),await yn("h_try",.1),L.nod=.2,L.arm=-.67,await B2(),L.nod=0,L.smile=.75,L.tilt=.055,vf(),await yn("h_see",1.1),await z2()}async function N2(){Z.listening=!0,L.smile=0,L.arm=-.12,L.tilt=0,L.glance=.17,pt("zinc",.3,.5),pt("rain",.25,.5),pt("night",.2,.4),await R(1.7),L.brow=.8,await yn("h_who",.9),L.glance=0,await No("y_nobody",.6),L.glance=-.42,L.brow=-.3,xf(!0),await R(1.3);let n=re.extra.userData.far.clone().add(ue(0,1.03,0)),e=ue(),t=ue(),i=()=>Z.aimed&&e.subVectors(L.beamAim,L.beamAt).normalize().dot(t.subVectors(n,L.beamAt).normalize())>.994;L.extra=!0,fm(1),await R(.6),Z.sawExtra=await De(i,4.2),Z.sawExtra&&await R(.45),L.extra=!1,L.beamTo=0,U("torch",{via:"head",g:.35}),await R(.38),L.near=Z.sawExtra;let r=L.near?[-.18,0,-5.4]:n.toArray();U("mud1",{at:r,ref:5,g:1.35}),fe(L.near?"(A wet step. Much closer.)":"(A footstep at the end of the row.)","",2,2),Z.aimed||L.beamAim.copy(n),await R(.33),L.extra=!0,L.beamTo=2.4,fm(.85,!1),L.near&&Fe(22),await R(L.near?.82:1.3),L.extra=L.near=!1,await R(.62),xf(!1),await R(.55),L.glance=0,L.brow=.2,vf(),pt("zinc",1,.8),pt("rain",.7,.8),pt("night",.8,.8),await yn("h_rain",.5),L.smile=.3,Z.listening=!1,await R(.5)}async function U2(){Z.listening=!0,L.smile=0,L.arm=-.7,L.brow=-.8,L.glance=.65,U("mud0",{at:[6,0,-4],g:1.4,ref:4}),fe("(Boots in the mud.)","",2,2),await R(.65),U("torch",{at:[-.3,.6,.5],g:.8}),_.tubeF=.025,L.emberTo=.03,S.grab||Lt(4,1.1,-5,1.3),_.T.spill=1,await Ge("Sergeant. Ten metres away. Neither of us said a word.",3.4),_.T.spill=.22,await F2();for(let n=0;n<5;n++)U("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await R(.5);vf(),L.glance=0,_.tubeF=.7,L.emberTo=.45,Z.listening=!1,await R(.7)}async function F2(){let n=ue(.62,.84,.16),e=0;L.glance=0,L.brow=.2,_.tubeF=.42,dt("draw",1.5),Object.assign(Ze,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Ze.hold=()=>{let s=df(e,!0);Ze.at.copy(s.at).addScaledVector(s.arm,-.018),Ze.arm.copy(s.arm),Ze.up.copy(s.arm).cross(Mv).normalize().lerp(Mv,1-e)},U("cloth",{at:Do,g:.5});for(let s=1;s<=24;s++)e=ft(s/24),await R(.03);if(await R(.4),Z.draw=!0,Z.pick=-1,Z.pulled=0,Ge("We couldn\u2019t risk being seen together. Long match goes first. Short one waits.",4),R(4.6).then(()=>{Z.draw&&Z.pick<0&&Mt("Pull one out",8)}),await De(()=>Z.pulled>=1,17),Z.draw=!1,Rt(),Z.pulled<1)for(Z.pick=ec(0,Z.pick),Rv(Z.pick);Z.pulled<1;)Z.pulled=hm(1,Z.pulled+.07),Ze.pull[Z.pick]=Z.pulled,await R(.03);let t=Z.pick,i=Ju(t);Ze.show[t]=!1,Fe(16),U("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Da(.015,-.055,-.38);L.at.copy(i),L.base=null,k2();for(let s=1;s<=20;s++)L.at.lerpVectors(i,r,ft(s/20)),await R(.03);Ze.pull[1-t]=-.9,await R(.5),U("cloth",{at:Do,g:.4});for(let s=23;s>=0;s--)e=ft(s/24),await R(.03);await Ge("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)L.at.lerpVectors(r,Da(.12,-.42,-.3),ft(s/14)),await R(.03);L.stick=0,Wi(),U("cloth",{via:"head",g:.3}),Ze.show=[!1,!1],Ze.on=!1,Ze.k=0,Ze.hold=null,df(0),await dt("hut",1.2)}var Rv=n=>_n(()=>({at:Ju(n).add(ue(0,.001,0)),up:ue(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),k2=()=>{L.stick=1,_n(()=>{let n=ue(-.3,.95,.05).normalize().transformDirection(me.matrixWorld);return L.base=L.at.clone().addScaledVector(n,-.046),{at:L.base,up:ue(1,.25,.35).transformDirection(me.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},vf=()=>{S.grab||Lt(.19,.99,.2,1.25)};async function O2(){for(;L.on&&L.pose==="sit"&&_.T.tube&&(await R(5+dm()*6),!!_.T.tube);)Z.listening||(_.tubeF=.25,await R(.07),_.tubeF=1,await R(.09),_.tubeF=.5,await R(.05),_.tubeF=1)}async function B2(){let n=0;for(let e=0;e<4;e++){Z.taps=[],Z.knock=!0;let t=se.now;if(e||R(3.5).then(()=>{Z.knock&&!Z.taps.length&&Mt("Knock on the crate",8)}),await De(()=>Z.taps.length&&se.now-Z.taps[Z.taps.length-1]>.95,11),Z.knock=!1,Rt(),Z.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)U("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await R(.4);if(fe("(He knocks. One, two, three.)","",2.4,2),!Z.taps.length&&n>1)break;await R(.7)}Ye.rhythm=Z.taps.length===3?[Z.taps[1]-Z.taps[0],Z.taps[2]-Z.taps[1]]:null,await R(.25);for(let e=0;e<2;e++)U("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await R(.36);fe("(Ravi knocks twice.)","",2,2),await R(.7)}async function z2(){U("whistle",{at:um,g:1.3,ref:4}),fe("(A whistle.)","",2,2),await R(.6);let n=tc("s_who","Sergeant",{at:um,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,S.grab||Lt(4,1.1,-5,1.6),await n,await R(.7),_.T.tube=0,_.tubeF=0,U("torch",{at:[-.3,.6,.5],g:.9}),L.emberTo=L.ember=0,L.torch=!1,ur(""),Z.run=!0,yn("h_run",.1,{at:[1.2,1.4,-1.4]}),Mt("Tap to run",6),await De(()=>Z.gone,5),Z.run=!1,Rt();for(let e=0;e<8;++e)U("mud"+e%3,{at:[-1+e*.58,.1,1-e*.34],delay:.2+e*.31,g:.45+e*.09,ref:2.1,rate:.82});Ft(.25,.5),S.breath=3,L.expo=3,await dt("hutout",.95),pt("zinc",.35,.6),pt("rain",1.6,.4),Fe(10),await dt("plank",1.25),U("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),dt("across",.9),await R(.35),fe("(The plank. Something heavy, behind you.)","",2.6,2),S.shake=.5,Fe([30,40,60]),await De(()=>S.t>=1,2),await R(.5),ur("fallen"),L.brow=-.9,L.tilt=-.12,Z.voice=[4.1,-.8,-1.8],await No("y_ravi",.1),L.beamTo=1.5,_.T.spill=.5,await dt("edge",1.7),Ft(0,1),await R(.4),await yn("h_leg",.6),await V2()}async function V2(){let n=se.now,e=!1;Z.reach=!0;let t=0,i=0,r=!1,s=se.now,a=[()=>yn("h_go",.5),()=>yn("h_come",.4),()=>No("h_prom",.9)],o=!1,l=!1,h=()=>_n(()=>({at:ue(...gf),up:ue(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>_n(()=>({at:ue(gf[0]+.17,gf[1]+.17,gf[2]+.03),up:ue(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(R(.9).then(()=>{Z.reach&&!Z.holding&&f()});;){await R(.05);let p=se.now-n,g=!r&&!Z.holding&&p>20;if(!r&&!Z.holding&&t&&!o&&i<3&&p>2&&!e&&(e=!0,Mt("Hold on until he finishes",6),Fe([12,70,12])),!!Z.holding!==r)if(r=!!Z.holding,L.clasp=r,L.tilt=r?-.035:-.12,L.brow=r?.65:-.9,r)Rt(),t++,S.shake=.12,h();else{if(i>=3&&!o)break;n=se.now,e=!1,f(),o||(o=!0,yn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&se.now-s>2.6&&!l&&(l=!0,Mt("Hold his hand",9)),(r||g)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(g||!r)break;if(!Z.whistled)Z.whistled=se.now,U("whistle",{at:um,g:.8,ref:4}),fe("(Last parade.)","",2.4,2);else if(se.now-Z.whistled>3.4&&!Z.tipped)Z.tipped=!0,Mt("Let go",9);else if(se.now-Z.whistled>26)break}}Z.reach=!1,Rt(),Wi(),Fe(24),U("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await R(.5),U("torch",{at:[4.6,-.6,-1.7],g:.6}),L.beamTo=0,S.oy+=.1,await R(.7),await dt("across",1.1),await yn("h_dont",.2,{g:1.6}),pt("rain",.16,.35),pt("night",.05,.35),await R(.7);let d=[7,1.5,-6];U("mud1",{at:d,g:1.2,ref:5}),S.grab||Lt(...d,1.2),await R(.88);let u=await tc("h_lee","Ahead, in the trees",{at:d,g:2,ref:6},.2);await R(u.len+.45),await dt("edge",1.15),L.brow=.9,L.glance=-.55,L.beamTo=.95,await Ge("Ravi was still below me. He was staring at the same trees.",4),L.beamTo=0,L.glance=0,await Nt(1,.9);for(let p=0;p<6;p++)U("mud"+p%3,{via:"head",g:.7-p*.07}),await R(.27);yf(),await R(.5),await Lr("2230","Bunk 44 \xB7 Roll call. I made it back alone. I was the one keeping count.",4.8),await Ge("Ravi was still in the drain. I had to get him help.",3.4)}var gf=[4.39,-.36,-1.67],Cv=()=>{L.on&&yf()};function yf(){Ze.on=!1,Ze.k=0,La(!1),S.onStep=null,S.breath=1,Gt(null),Wi(),L.stick=0,L.box=!1,L.beam=L.beamTo=0,_.tubeF=1,ur(""),pt("zinc",0,.4),pt("rain",1,.6),pt("rainOut",1,.4),pt("night",1,.6),pt("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}var pm={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var Zt=[1.95,.75,2.55],Pi=[1.72,.88,.24],nc=0,bn=()=>se.now>=nc,mm=()=>{nc=0};async function In(n,e,t,i=.3){for(;!bn();)await De(bn);let r=U(n,t),s=r.len||1.5;return nc=se.now+s+i,fe(pm[n],e,s+.7),r}var gn=async(n,e=.3)=>{let t=await In(n,"",{via:"head",g:.95},e);await R(t.len+e)},Xn=async(n,e=.3)=>{let t=await In(n,"You",{via:"head",g:1,wet:.35},e);await R(t.len+e)},xn=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await In(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await R(r.len+t)};async function hn(n,e=.5,t={}){if(!_.held)return!1;let i=await In(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await De(()=>!_.held,i.len+e);return r&&(i.stop(),nc=se.now),!r}var Na=async(n,e=.4)=>_.held?(await Xn(n,e),_.held):!1;async function Ua(n,e=.4,t={}){for(;!bn();)await De(bn);let i=U(n,_.held?{via:"phone",g:1.15}:{at:Pi,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;nc=se.now+r+e,fe(pm[n],t.who||"Phone",r+.7),await R(r+e)}var os=async(n=.8,e=.6)=>{U("crackle",_.held?{via:"phone",g:e}:{at:Pi,g:e}),await R(n)},Fa=()=>{_.held&&Gt("tone")};async function ic(n,e,t){for(await R(Math.random()*3);;)if(t()){let i=U("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});c.breaths.push(i),await R(i.len+.3+Math.random()*1.4)}else await R(.4)}var Bs=()=>{for(let n of c.breaths)n.stop(.25);c.breaths=[]},an=async(n,e)=>{await R(n),e()};var{PI:G2,random:H2}=Math,ka={42:-12.5,43:-6.4,44:0},Yn=()=>!!at[S.at].out,kr=()=>_.doorTo>.5,rc=G2/2;function W2(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),rc+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function q2(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),rc+.12]),t.push([3,i+.16,-.62-.04*(r%3),rc-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,rc-.5]);return[...t,[3,e,-.46,rc,.5],[0,e-.2,-.52,.5]]}var X2=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,o=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(o),a-(i++%2?.1:-.1)*Math.sin(o),o])}return n},sc=[null,0,!1];function Uo(n,e,t=sc[2]){sc=[n,e,t];let i=n==="it"?W2:q2,r=[-15.4,ka[42],ka[43],ka[44]],s=t?X2():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));Ou(s),re.strayboot.visible=n==="ravi"&&e>1}async function Oa(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await R(.05+H2()*.11);_[n]=e,Math.abs(S.p.z)>0&&U("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var Iv=()=>Uo(sc[0]||"it",sc[1],!0);function Pv(){sc=[null,0,!1],_.farF=_.midF=1,_.dip=0,Ou([]),re.strayboot.visible=!1}async function Lv(n){await R(1),U("sleep"+(n===42?0:2),{at:[ka[n],1,.6],g:1.1,lp:900}),await R(.5),U("sleep1",{at:[ka[n]+1,1,1.2],g:.8,lp:800}),fe(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:Y2,PI:gm,sin:Z2}=Math,ac=null,Fo=!1;function J2(){let n=re.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=h=>{let f=t[h*3],d=t[h*3+1],u=t[h*3+2],p=Math.abs(f),g=Math.abs(u-5.55)<.56,w=Math.abs(u-2.55)<.56&&f<0;return(g||w)&&p>1.085&&p<2.94&&(d>.522&&d<1.02||d>1.452&&d<2.05)};for(let h=0;h<i.length;h+=3)(a(i[h])&&a(i[h+1])&&a(i[h+2])?s:r).push(i[h],i[h+1],i[h+2]);let o=h=>{let f=new ui;for(let d in e.attributes)f.setAttribute(d,e.attributes[d]);return f.setIndex(new Yt(new i.constructor(h),1)),f},l=new nt(o(s),n.material);l.position.copy(n.position),n.geometry=o(r),ht.add(l),re.sleepers=l}var Dv=()=>Gg().then(n=>{J2(),ac=ks.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},ht.add(a),a})}).catch(n=>console.warn("men",n));function ls(n){if(Fo=n&&!!ac,!!ac){re.sleepers.visible=!Fo;for(let e of ac){if(e.visible=Fo,!Fo)continue;let{top:t,side:i}=e.userData,r=Y2(me.position.x-e.position.x,me.position.z-e.position.z),s=-i*gm/2,a=r-s;a-=Math.round(a/(2*gm))*2*gm,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var Nv=()=>Fo;function Uv(n){if(Fo)for(let e of ac)e.rotation.z=.006*Z2(n*.9+e.position.z)}var wm={};Ff(wm,{allPresent:()=>oc,nobodyLooked:()=>vm,rescueMorning:()=>bf,setTitle:()=>bm,strengthSeven:()=>ym,twoOfUs:()=>_m,wrongRavi:()=>xm});var{random:Fv,max:oI,PI:$2}=Math;function K2(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.corrF=1,_.minutes=360,_.creep=0,c.still=!1,c.siege=!1,c.ringing=!1,Pe.hut.value=0,_.torch=!1,Pn.on=!1,ls(!1),Fr(),qt(.35,1),pt("night",.3),Ft(0)}async function j2(n,e,t){if(!L.ok&&!await Promise.race([Pa(),R(8)]))return!1;for(let r in Z)typeof Z[r]!="function"&&delete Z[r];let i=c.phase;return c.phase="hut",Q2(),pf(),La(!0),Object.assign(L,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),ur(t),_.dawn=e?0:1,_.tubeF=1,Object.assign(_.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),Ii(n),S.onStep=()=>L.on&&U("mud"+(Z.step=((Z.step||0)+1)%3),{at:[S.p.x,.05,S.p.z],g:.5}),()=>{yf(),c.phase=i}}var Q2=()=>{pt("fan",0,.1),pt("rain",.08,.4),pt("rainOut",0,.1),pt("zinc",0,.1),pt("night",.5,.5)};async function Ov(n,e,t){let i=ue(...n),r=ue(...e).normalize(),s=ue(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=o=>{Ze.arm.copy(r),Ze.at.copy(i).addScaledVector(r,-.018),Ze.up.copy(s).applyAxisAngle(r,o)};Object.assign(Ze,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await R(1.4),U("cloth",{at:n,g:.5});for(let o=1;o<=26;o++)a($2*.94*ft(o/26)),await R(.03);await R(.35),Ze.show=[!0,!1];for(let o=1;o<=30;o++)Ze.open=o/30,await R(.03);Fe(12),await R(.8)}async function oc(n){if(n!=="caught"){if(c.opened)return;cc(),_.corrF=.5,dt("open",1.2),await R(n==="early"?1.4:.4),_.doorTo=1.5,U("door_open",{at:[0,1,0],g:.9}),Object.assign(Pn,{on:!0,x:.34,y:1.44,z:-.62}),_.T.spill=1.6,qt(.2,.2),Fe(24),await R(1.7),Dt.it.on=!0,Object.assign(Dt.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await Xn("y_yes",.5);for(let i=0;i<=50;i++)Pn.x=.34-.72*ft(i/50),_.T.spill=1.6-.5*ft(i/50),await R(.03);fe("(The torch goes over you. It does not stop.)","",3,2),await R(2.4),Pn.on=!1,_.T.spill=.2,await R(.7),Nt(1,1.1),await R(.5),Dt.it.on=!1,await Sm("(Boots. Past you, and on.)","(Your bed takes a weight.)"),U("door_open",{at:[0,1,0],g:.7,rate:1.2}),await R(1.2)}await R(.45),_.doorTo=0,_.T.spill=0,_.T.lamp=.7;let e=n==="caught";c.lockedOutside=e,e?await Nt(0,1):(Gv(),_.T.tube=.22,_.tubeF=1,await Nt(0,1.1),await dt("turn",1.45),Lt(1.95,1.6,2.55,1.4)),await Ge(e?"I pounded on the door until my hands hurt. Inside, Sergeant started counting.":"Sergeant stepped past me. He opened my book and started calling names.",4.1);let t=[2.24,1.66,2.55];e||(U("blanket",{at:t,g:1,ref:2}),await dt("upper",1.6),await Ge("I held my breath. My blanket kept moving.",3.1)),await xn("s_lee",[.2,1.6,.65],.2),c.answerNow=!0,Mt(e?"Tap to call out to Sergeant":"Tap to answer your name",5),await De(()=>c.triedAnswer,5),c.answerNow=!1,Rt(),c.stolenAt=se.now,U("bed2",{at:t,g:1.2}),await R(.28),U("present",{at:t,g:1.8,ref:2,wet:.45}),fe("Present, Sergeant.",e?"Your voice, inside Bunk 44":"Your voice, from the top bunk",2.6,0),Fe([18,60,20]),await R(2.8),c.triedAnswer&&await Xn("y_yes",.35),await xn("s_lim",[.2,1.6,.65],.2),U("r_lim",{at:[-1.95,1.5,5.55],g:1.6,ref:3}),fe("Present, Sergeant.","Lim",2),await R(2.4),U("tick",{at:[1.46,.78,.45],g:1.3,ref:3}),await Ge(c.triedAnswer?"I shouted until my throat hurt. He\u2019d already moved on to Lim.":"I never opened my mouth. He ticked my name anyway.",4),await Nt(1,1.2),lc("present")}async function xm(){Pe.shut.value<.9&&await Nt(1,1),await Bv(!0),lc("wrong")}async function Bv(n){await Ge(n?"At dawn I checked the bed. The uniform was there. Nobody in it.":"I held the door until dawn. Only then did I tell Sergeant where I\u2019d left Ravi.",4.5),await Ge(n?"I told Sergeant about the drain. He sent me to lead the search.":"Sergeant gave me a stretcher and told me to show him the way.",4);for(let t=0;t<5;t++)U("mud"+t%3,{via:"head",delay:t*.39,g:.5});await Lr("0640","Firing range \xB7 Search party. We followed the drag marks from the drain to the hut.",4.6);let e=await j2("back",!1,"slump");if(!e){await Ge("We found Ravi under the field phone. We were too late.",4);return}if(U("koel",{at:[6,5,-14],g:.5,ref:5}),await Nt(0,2.4),await R(1.2),await dt("found",3.2),await R(1),Z.receiver=!0,Z.lifted=!1,U("crackle",{at:[.45,.2,1],g:.5}),an(4,()=>{Z.receiver&&!Z.lifted&&Mt("Tap the receiver in Ravi\u2019s hand",8)}),await De(()=>Z.lifted,12),Z.receiver=!1,Rt(),Nn(ue(.47,.24,.98),"grip","m",2.8,ue(0,1,.3)),U("cloth",{g:.4}),await R(.9),U("crackle",{via:"phone",g:.35}),await Ge("The line was still open. I could hear our fan turning in Bunk 44.",4.2),await Ge("The medic checked Ravi\u2019s wrist. Then he took off his beret.",4.3),n){ff("slump",!0);let t=Ov([.117,.112,1.107],[.62,.42,.62]);dt("otherhand",1.6),await Ge("His other hand was shut.",2.6),await t,await Ge("His match was as long as mine. He\u2019d made sure I got away first.",4.8),await Ge("I\u2019d let something else sleep in his bed.",3.8)}await Nt(1,1.8),Ze.on=!1,Ze.k=0,ff("slump",!1),e()}async function vm(){c.opened||c.ended||(c.opened=c.busy=!0,c.ringing=!1,_.held&&Un(),await Nt(1,2),await R(.8),await Bv(!1),await Ge("I\u2019d spent the night keeping something out. Ravi had spent it waiting for me.",4.6),lc("nobody"))}async function _m(){Pe.shut.value<.9&&await Nt(1,1),await Lr("0600","Bunk 44 \xB7 First parade. I had slipped Ravi into bed without reporting the fall.",4.3),await zv(),await xn("s_lee",kv),await Xn("present",.6),await xn("s_ravi",kv,.3);let n=(e,t)=>U("r_ravi",{at:e,g:t,wet:.5,ref:1.4});n(Zt,1.5),fe("Present, Sergeant.","Ravi",2.2),await R(1.5),n([-.1,1.5,.5],1.7),fe("Present, Sergeant.","Ravi, behind you",2.4),Fe([16,60,16]),Ft(.3,.3),await R(1.2),S.grab||Lt(.9,.9,1.6,.9),await R(1.4),c.expect=5,Fs(),Sf(5),an(3,()=>{c.expect===5&&Mt("Tick the box",6)}),await De(()=>c.done===5,12),Rt(),c.expect=-1,vi(),await R(.8),await Ge("Sergeant looked up. He looked at his book. He wrote eight.",4),await Ge("Ravi was back. Last night\u2019s false tick was still in the book.",4.5),c.ringing=!0,await R(5.2),await Nt(1,1.8),c.ringing=!1,_.ring=0,lc("two")}var kv=[.3,1.65,3.6];async function zv(){K2(),c.phase="last",c.done=c.expect=-1,c.bare=!0,hc("shape"),c.shape=!1,c.breath=!0,ic(Zt,1,()=>c.phase==="last"),ua([Co([1,1,1,1,1,0,1,1],!0),Cl()[0]]),wf(),vi(),Ii("book"),U("koel",{at:[2,4,14],g:.5,ref:5}),await R(1),await Nt(0,2.4),await R(1)}async function ym(){if(c.opened)return;let n=c.real==="range";cc(),["door","open"].includes(S.at)?dt("open",.9):await dt("open",1.4),_.corrF=.8,_.doorTo=1.5,Object.assign(Pn,{on:!0,x:.16,y:1.46,z:-.66}),_.T.spill=1.7,qt(.6,.3),await R(1.4);let e=[.2,1.6,-.4];n?(await xn("s_seven",e,.5),await xn("x_who",e,.6),await gn("truth",.4),await Xn("y_name",.7),await xn("x_go",e,.3)):(Dt.ravi.on=!0,Object.assign(Dt.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),Lt(-.24,.62,-.62,1.2),await R(1.2),await Xn("y_ravi",.7),await xn("s_seven",e,.5),await gn("truth",.5)),U("buzz",{at:[0,3,3.7],g:.6}),_.T.tube=.95;for(let t of[.3,1,.2])_.tubeF=t,await R(.09);_.tubeF=1,Pn.on=!1;for(let t=0;t<8;t++)U("boot"+t%3,{at:[-1+Fv()*2,.1,2+Fv()*3],g:.7,delay:.3+t*.17});return await R(1.4),await Nt(1,1.5),Dt.ravi.on=!1,_.T.tube=0,_.doorTo=_.door=0,bf()}async function bf(n){c.rescue=n,await Lr("0600",n==="honest"?"Bunk 44 \xB7 Sergeant found Ravi in the drain. One hand was clenched shut.":n==="evidence"?"Bunk 44 \xB7 The search party found Ravi on the track from the range.":c.real==="range"?"Bunk 44 \xB7 The search party brought Ravi back in the jeep.":"Bunk 44 \xB7 The medic dressed Ravi\u2019s leg. He slept in his own bed.",3.2),await zv(),c.phase="epilogue",Ii("bed"),S.pitch+=.04,await R(.6),dt("bedside",2.4),await Ov([1.6,.8,2.57],[.88,-.4,-.16],!0);let e=await In("e_long","Ravi",{at:Zt,g:1.7,wet:.35,ref:1.3},.3);await R(e.len+1.1),await Ge("I asked him why he\u2019d let me go first.",3.2),e=await In("e_why","Ravi",{at:Zt,g:1.7,wet:.35,ref:1.3},.3),await R(e.len+1.6),qt(.05,.1),c.breath=!1,de.x=0,await Ge("Sergeant made me read both entries out loud.",4.2),await Ge("Seven at last parade. Eight only when Ravi came back.",4.3),await Nt(1,1.4),Ze.on=Ze.bare=!1,Ze.k=0,lc("seven")}var eT={present:["All present","The book still said eight. When Sergeant called my name, the voice in my bed answered first.","On Sunday I stood outside Ravi\u2019s flat. His mum called my name. From inside, I heard myself answer."],wrong:["The wrong Ravi","I opened the door for the voice I knew. The real Ravi died waiting for help at the range.","On Sunday his mum rang to thank me for bringing him home. Behind her I heard it again. \u201CThank you, Lee.\u201D"],nobody:["Nobody went looking","I kept the door shut. I never corrected the count. The search began at first light, too late for Ravi.","I took his birthday card to his mum. She asked if he\u2019d been alone. That was the last time I lied for him."],two:["Two of us","I brought my buddy inside. I kept the accident out of the book. At parade, two voices answered to his name.","On Sunday the phone rang halfway through lunch. When his mum reached for it, we both grabbed her wrist."],seven:["Strength seven","I crossed out the lie. Sergeant accounted for seven men and sent help for the eighth. Ravi and I got two weeks\u2019 confinement.","His mum brought the cake to the camp gate. Ravi lit the candle with his match. I\u2019ve still got mine."]},Vv=()=>{},bm=n=>{Vv=n};async function lc(n){if(c.ended)return;c.ended=c.busy=!0,c.phase="end",Ye.resume=null,Ye.nights++,Ye.found.includes(n)||Ye.found.push(n),cr(),Ds(!1),document.querySelector("#glint").hidden=!0,Rt(),Pe.shut.value<.9&&await Nt(1,1),Bs(),c.breath=c.ringing=!1,qt(0,.65),Gt(null);let e=document.querySelector("#outcome"),[t,i,r]=eT[n];e.querySelector("#archive").textContent="BUNK 44   /   ENDING   \xB7   "+Ye.found.length+" OF 5 FOUND",e.querySelector("h1").textContent=t,e.querySelector("p").textContent=n==="present"&&c.lockedOutside?"I was locked outside. When Sergeant called my name, someone inside answered in my voice.":n==="seven"&&c.real==="door"?"I corrected the count and told Sergeant what happened. He found Ravi against our door and called the medic. Two weeks\u2019 confinement for both of us.":i,c.rescue&&(e.querySelector("p").textContent=c.rescue==="honest"?"I left Ravi\u2019s box empty. Sergeant got to him before he had to crawl out. We both got two weeks\u2019 confinement.":"Faizal\u2019s entry showed me how to stop it. I corrected the count and called for help. We both got two weeks\u2019 confinement."),e.querySelector("#retry").textContent=c.rescue==="honest"?"What if I\u2019d covered for Ravi? \xB7 22:58":"Replay from 22:58 \xB7 Bunk 44",e.querySelector("aside").textContent=r;let s=a=>{c.turnable&&(c.turnable=!1,e.hidden=!0,Ye.resume=a?null:{real:c.rescue==="honest"?"range":c.real==="range"?"door":"range"},Ye.met=!a,cr(),Vv(),Pe.shut.value=0,Ee.title())};e.querySelector("#retry").onclick=()=>s(!1),e.querySelector("#full").onclick=()=>s(!0),c.turnable=!0,e.hidden=!1,e.scrollTop=0}async function cs(n){c.reveal||c.opened||c.ended||(c.reveal=!0,c.ringing=!1,c.call=c.recall=null,_.creep=0,c.tapping=!1,Rt(),c.siege||(c.siege=c.still=!0,Bs(),c.breath=!1,_.fan=0,pt("fan",0,1)),c.real==="range"&&de.on&&(qt(.4,.6),Fr()),n==="dial"?(Gt("ring"),fe("(It rings.)","",2.4,2),await De(()=>!_.held,3.2)):(await R(2.2),fe(c.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await R(1.4),c.ringing=!0,an(5,()=>{c.ringing&&!_.held&&Mt("Lift the receiver",8)}),await De(()=>_.held,17),c.ringing=!1,Rt()),_.held&&Gt("open"),c.busy=!0,await os(.6),_.held||(U("pick",{at:[1.72,.9,.25],g:.9}),fe("(The receiver lifts off by itself.)","",2.2,2),await R(1.6)),await Ua("g_1",.4,{who:"Guardroom"}),await Xn("y_missing",.5),await Ge("I gave him my name. Lee. Duty recruit, Bunk 44.",3.5),pt("rain",.2,.6),pt("night",0,.4),await Ua("x_lee",1.1,{who:"Sergeant"}),await Xn("y_yes",1.2),await Ua("x_hell",.1,{who:"Sergeant"}),qt(.04,.12),Fe([20,50,20]),c.lifted&&Ra(),await R(1),await os(1.7,.45),await Ua("present",.5,{who:"On the line, in your voice"}),_.held&&Un(),await tT(),await gn("t_answered",.3),S.at==="turn"&&await dt("desk",1.25),S.at!=="book"&&Tf(1),await Ge("Sergeant was bringing the other Lee upstairs for a head count.",4),await Ge(c.read.has("faizal")?"Faizal\u2019s last entry. He rubbed out the false tick. The knocking stopped.":"I could keep that door shut. Or I could cross out Ravi\u2019s tick and tell the truth.",4.5),c.busy=!1,c.choiceReady=!0,nT())}async function tT(){await R(.5);let n=!at[S.at].out;n&&dt("turn",1.7),await R(1.5),_.T.lamp=.25,qt(0,.2),U("buzz",{at:[0,3,3.7],g:.8}),ls(!0),_.T.tube=_.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])_.tubeF=e,await R(t);_.tubeF=1,Ft(.9,.08),Fe([30,30,90]),S.shake=.25,await R(1.2),S.grab||Lt(-1.5,1.35,3.3,.8),await R(1.5),S.grab||Lt(.7,1.45,5.5,.8),await R(1.3),n&&(S.grab||Lt(2.05,1.55,2.55,1.5),await R(.8),await Ge("The top bunk above Ravi\u2019s was mine. Still empty.",3.3));for(let e of[.2,1,.1])_.tubeF=e,await R(.05);_.tubeF=0,_.T.tube=_.L.tube=0,U("ping",{at:[0,3,3.7],g:.5}),ls(!1),Ft(.1,.5),await R(1.1),_.T.lamp=1.5,qt(.6,1),await R(.6)}async function nT(){c.allowBolt=!0,c.atDoor=!0,_.corrF=.7,fe("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;an(5,()=>{!c.corrected&&!c.confessing&&S.at!=="book"&&Mt("Correct the roll call or hold the door shut",6)});for(let t=0;t<n&&!c.corrected&&!c.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])U("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await De(()=>c.corrected||c.opened,.6)}if(!(c.corrected||c.opened)&&(c.arrived=!0,await uc(c.real==="range"?"x_open":"x_here"),!zs())){await Mm(),Mf(15),c.waiting=!0,an(3,()=>{!zs()&&!c.confessing&&S.at!=="book"&&Mt("Hold it shut, or put it right",7)});for(let t=0;t<7&&!zs();t++){if(await De(()=>zs()||c.heldOut>8,6.5),zs())return;if(c.heldOut>8){if(c.waiting=!1,c.real==="range"){iT();return}_.creep=0,U("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),fc(!0);return}if(!c.confessing){if(t%2?await uc("x_open"):await Mm(),zs())return;!_.creep&&!c.pressing&&Mf(11)}}zs()||fc(!0)}}var zs=()=>c.corrected||c.opened||c.ended,uc=async n=>{for(;!bn();)await De(bn);if(zs()&&!c.corrected)return;let e=await In(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await De(()=>c.opened,e.len+.3)};async function Mm(){for(let n=0;n<4;n++)U("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),_.rattle=1,Fe(S.at==="press"?40:20),await R(.34)}var fc=async()=>{c.opened||c.corrected||c.ended||oc(c.arrived?"door":"early")};async function iT(){_.creep=0,await uc("s_out");for(let n=0;n<10;n++){for(let e of[0,1])U("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&fe("(The boots go away. Two pairs.)","",3,2),await R(.58)}c.corrected||c.opened||(await R(1.5),vm())}async function Hv(){if(c.confessing)return;c.confessing=!0;let n=se.now;De(()=>(c.rubMax=xt(.45+(se.now-n)/9,0,.96),c.rubMax>=.96)),await gn("scared",.25),await gn("present",.3),c.rubMax=1}Ee.rubbed=async()=>{if(c.early)return Xv();if(c.corrected=!0,_.creep=0,c.waiting=!1,Rt(),Le.rub=!1,ko("p_orders",0),qt(0,.05),Ft(0,.2),_.corrF=1,fe("(Everything stops.)","",2.4,2),await R(.3),U("write",{at:[1.44,.78,.52],g:.9}),Le.tu=502/768,Le.tv=890/1040,Le.tup=.001,await R(.45),Cn.seven=1,Xi(),Fe(18),await R(.6),vi(),await R(1.3),qt(1,1.4),_.fan=1,pt("fan",1,1),c.still=!1,c.breath=!0,!c.arrived){fe("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)U("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await R(.3)}await uc(c.real==="range"?"x_gone":"x_here"),c.allowBolt=!0,an(2.5,()=>{c.letIn||Mt("Open the door",9)});let n=0;for(;!await De(()=>c.letIn,9)&&n++<2;)await Mm(),await uc("x_open");ym()};var Pn={on:!1,x:.1,y:1.45,z:-.7,k:0},Yi;function Wv(n){Yi||(Yi=new nt(vn(3.4,3.4),Jr("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:ea})),Yi.frustumCulled=!1,Yi.visible=!1,ht.add(Yi)),Pn.k+=((Pn.on?1:0)-Pn.k)*(1-Math.exp(-n*9)),Yi.visible=Pn.k>.01,Yi.visible&&(Yi.position.set(Pn.x,Pn.y,Pn.z),Yi.quaternion.copy(me.quaternion),Yi.material.uniforms.k.value=Pn.k*(.93+.07*Math.sin(se.now*23)))}var qv=()=>{Pn.on=!1,Pn.k=0,Yi&&(Yi.visible=!1)};var{random:Af,abs:Oo,max:Ef,min:dc,sin:Rf}=Math,Li=Symbol("cut"),vt=()=>c.phase!=="night"||c.opened||c.ended||c.reveal;async function Ct(n){if(await De(vt,n)||vt())throw Li}async function Zi(n,e=1,t=.3){if(vt())throw Li;let i=await In(n,"Door",{at:[de.x,de.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await De(vt,i.len+t))throw i.stop(.05),Li}var rT=n=>(...e)=>n(...e).catch(t=>{if(t!==Li)throw t}),Kv=rT(async()=>{if(c.siege||c.reveal)return;c.siege=!0,c.allowBolt=!1;let n=c.real==="range";c.breath=!1,Bs(),_.fan=0,pt("fan",0,1.2),pt("night",.1,.8),pt("rain",.55,1),Ft(.18,3),c.still=!0,await Ct(c.hurry?.8:2.2);let e=Yn()||kr();if(e){(!Yn()||!n)&&Oa("farF"),fe(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)U(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Ct(n?.62:.9);(!Yn()||!n)&&Oa("midF"),await Ct(.6),e=Yn()||kr()}else _.farF=_.midF=0;if(jl(n?"it":"ravi",e?n?-13.6:-7.6:n?c.hurry?-4.4:-7:-4.2),fe(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),Uo(n?"it":"ravi",2),await im(n&&!c.hurry&&!e?3.4:n?-.02:.03,n&&(c.hurry||e)?1.35:0),vt())throw Li;if(Uo(n?"it":"ravi",3),kr()&&(c.atDoor=!0,await Ct(.5),kr())){n?Cf():pc();return}if(n&&de.x>.5&&(c.hurry||await Ct(1.6),fe("(The boots come back.)","",2.4,2),await im(-.02,c.hurry?1.5:.95)),n&&_.bolt>.5&&(await Ct(1.4),_.handle=1,U("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),fe("(The handle. The bolt is open.)","",3,2),await Ct(c.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,Cf();return}return sT(),S.at!=="orders"&&ko("p_orders",1),await Ct(c.hurry?.5:1.4),c.allowBolt=!0,c.atDoor=!0,n?oT():cT()});async function sT(){for(let n=0;n<7;n++)_.corrF=.25+Af()*.6,await R(.05+Af()*.09);_.corrF=.82}var aT=n=>{_.held?c.recall=()=>an(1.6,()=>{vt()||c.busy||(c.ringing=!0,c.call=n)}):(c.ringing=!0,c.call=n)};async function jv(n,e=26){let t=!1;aT(async()=>{await n(),t=!0}),Ye.nights||an(9,()=>{c.ringing&&!_.held&&Mt("Lift the receiver",7)});let i=se.now;if(await De(()=>vt()||t||c.talking||!c.recall&&se.now-i>e,90),vt())throw Li;if(!t&&!c.talking)return c.ringing=!1,c.call=null,!1;if(await De(()=>vt()||t,90),vt())throw Li;return!0}function Mf(n,e=1){if(c.pressing){sf(.7);return}let t=Ef(.3,1-_.bolt);_.creep=t/n,_.creepCap=Ef(e,_.bolt),_.creepWarn=1-t*.4,fe("(The bolt is sliding open.)","",3.4,2)}async function oT(){let n=Ol();if(n?await Os(n,{sound:"knock1",rate:1.15,text:"(The same three knocks I made on the crate.)"}):await Os([.62,.62]),await Ct(1.8),await gn("ours"),await Ct(.6),await Zi("h_lee"),await Ct(2.4),c.hurry){await Zi("h_dont",1.1),await Ct(2.4),cs("ring");return}await Zi("h_come"),await Ct(4),await jv(lT),await Ct(2.5),await e1(),await Ct(c.result?4:1.5),await Zi("h_dont",1.05),await Ct(3),Mf(12,Ye.nights?1:.9),await Ct(c.result?13:10),sf(.9),await Ct(2.5),!c.result&&c.tested&&await t1(18),cs("ring")}async function lT(){if(Gt("open"),await R(.6),!(!await hn("p_still",.4)||!await hn("p_follow",.5)||!await Na("y_door",.4))&&!(de.on&&!vt()&&(await Zi("h_dont",1.1,.1).catch(()=>0),!await hn("p_notme",.6)))&&await Qv()){if(de.on&&!vt()&&_.held){let n=await In("y_door","Outside, in your voice",{at:[0,1.45,-.2],via:"out",g:2.2},.2);if(await De(vt,n.len+.75)){n.stop(.05);return}}await hn("p_nine",.4)&&(await os(.7),Fa())}}async function cT(){if(await Os([.9,1.15],{g:.7,low:!0}),await Ct(2),await gn("ours"),await Zi("d_lah",.95),await Ct(4),c.hurry){await Zi("d_cold",.85),await Ct(2.4),cs("ring");return}await Os([.95,1.2],{g:.6,low:!0}),await Ct(2.4),await Zi("d_cold",.85),de.down=1,U("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,fe("(Something slides down the door.)","",3,2),await Ct(4),await jv(Tm)&&(_.held&&(Mt("Put the receiver down",5),await De(()=>!_.held||vt(),6),Rt()),!vt()&&!_.held&&await hT()),await Ct(1.5),await Zi("d_hear",.8),await Ct(2.5),await e1(),await Ct(5),await Os([1,1.35],{g:.5,low:!0}),await Ct(5),await Zi("d_leave",.75),await Ct(c.result?16:11),!c.result&&c.tested&&await t1(18),cs("ring")}async function Tm(){Gt("open"),await R(.6),!(!await hn("p_lee",.35)||!await hn("p_hut",.5)||!await Na("y_door",.9))&&await hn("y_door",.9,{who:"Phone, in your voice"})&&(qt(.25,.1,4),await Qv()&&await hn("h_dont",.3)&&(await os(.8,.8),Fa()))}async function hT(){await Ct(1.6);let n=Ol();if(n&&!_.held){fe("(My three knocks. Inside the receiver.)","",2.4,2);for(let e of[...n,1.2]){if(_.held)return;U("knock1",{at:Pi,g:1.1,rate:1.15}),Fe(12),await Ct(e)}}_.held||(U("crackle",{at:Pi,g:.6}),fe("(The phone is on its cradle.)","",2.4,2),await Ct(1.3),!_.held&&(await Ua("h_come",.3,{who:"Phone, hung up"}),Ft(.35,.4),an(3,()=>vt()||Ft(.15))))}async function Qv(){for(let n=0;n<2;n++){c.taps=[],c.tapping=!0;let e=se.now;if(n||R(1).then(()=>{c.tapping&&!c.taps.length&&Mt("Tap three times to send the signal",8)}),await De(()=>!_.held||c.taps.length&&se.now-c.taps[c.taps.length-1]>.95||!c.taps.length&&se.now-e>9,14),c.tapping=!1,Rt(),!_.held)return!1;if(!c.taps.length){for(let t=0;t<3;t++)U("tap",{via:"phone",g:1.6,rate:.8}),Fe(12),await R(.42);fe("(You tap it. One, two, three.)","",2.2,2),c.taps.length=3}if(await R(.8),!_.held)return!1;if(c.taps.length===3){for(let t=0;t<2;t++)U("knock2",{via:"phone",g:.9}),t||fe("(Two knocks, on the line.)","",2.4,2),await R(.4);return c.phoneKnows=!0,await R(1.1),_.held}if(U("knock2",{via:"phone",g:.7}),fe("(One knock. Then he waits.)","",2.4,2),await R(1.4),!_.held)return!1}return!0}var Yv=0;Ee.knock=async n=>{if(c.shutOut){c.outs=(c.outs||0)+1;return}c.knocks.push(n),c.touchedDoor=!0;let e=++Yv;if(await R(1),e!==Yv)return;let t=c.knocks;if(c.knocks=[],!de.on||!c.atDoor||vt()||Oo(de.x)>.6)return;bn()||await De(bn);let i=c.real==="door";await R(i?.4:.15),t.length===3?(await Os([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),c.doorKnows=!0):await Os([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function e1(){c.checkDoor=!0;let n=Ye.nights<2;if(!c.doorKnows&&(S.at==="desk"&&Lt(0,1.25,0,.9),await De(()=>vt()||c.doorKnows,6),vt()||!c.doorKnows&&(Mt(["door","press"].includes(S.at)?"Knock three times":"Knock on the door, three times",9),await De(()=>vt()||c.doorKnows,15),Rt(),vt()))||(c.checkDoor=!1,await Ct(.9),c.doorKnows&&c.phoneKnows?(await Ge("Two back from the phone. Two back from the door.",3.2),await gn("t_loud",.8)):(c.doorKnows||c.phoneKnows)&&await Ge("Anyone listening at the range would know the answer.",3.3),vt())||(await gn("t_never",.3),!c.result&&c.match!=="under"&&await Ge("The match. Ravi kept the other one. We\u2019d never said a word about it.",4.6),vt())||(c.tested=!0,c.match==="desk"&&(_.flicker=.5),await De(()=>vt()||c.result,c.match==="under"?8:n?48:36),vt()))throw Li;c.result&&await Ct(4)}async function t1(n){if(c.match==="pocket"||c.match==="under"){if(await De(()=>vt()||c.result,n),vt())throw Li;await Ct(8)}}Ee.push=async()=>{c.match="under",U("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)Us(1,.16,-.34,t,.3),await R(.03);if(Dr(""),c.touchedDoor=!0,await R(2.2),!(de.on&&c.atDoor&&!vt()&&Oo(de.x)<.6)){fe("(Nobody takes it.)","",2.4,2),await R(.8);for(let t=0;t<=1;t+=.12)Us(1,-.2,.2,t),await R(.03);c.match="pocket",await R(.6),Dr("");return}let e=c.real==="door";U("cloth",{at:[de.x,.2,-.3],via:"out",g:1.2}),await R(1.5),U("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)Us(e?2:1,-.32,.19,t,.5),await R(.035);Fe(e?[12,80,12]:12),c.match="back",fe(e?"(Two matches.)":"(One match.)","",2.6,2),await R(1.5),c.result=e?"two":"one",!vt()&&(e?(Zi("d_kept",.9).catch(()=>0),await R(2.4),vt()||await Ge("I\u2019d sent one. He\u2019d added his. Ravi was outside.",3)):(Ft(.4,.3),await Ge("Just mine. Whatever was outside didn\u2019t have Ravi\u2019s match.",3.8),vt()||Ft(.18,2)))};Ee.press=n=>{c.touchedDoor=!0,n&&(c.ear=se.now,!de.on&&!c.reveal&&c.phase==="night"&&!(se.now<c.earSaid)&&an(.9,()=>{c.pressing&&!de.on&&bn()&&(c.earSaid=se.now+9,fe(Zv[dc(c.ears=(c.ears||0)+1,Zv.length)-1],"",3,2))}),c.siege&&!vt()&&uT())};var Zv=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function uT(){let n=++c.listened;if(await R(1.5),!c.pressing||vt()||n!==c.listened||(c.atDoor||(await De(()=>!c.pressing||vt()||c.atDoor),await R(2)),!c.pressing||vt()||n!==c.listened))return;let e=c.real==="range",t=[de.x,de.down?.6:1.42,-.1],i;e?(i=U("sleep1",{at:t,via:"out",g:1.5,rate:.8}),fe("(Slow breathing, right against the wood.)","",3,2)):(i=U("gasp",{at:t,via:"out",g:1.2}),fe("(Short, shaking breaths.)","",3,2)),await De(()=>!c.pressing||vt(),4.2),i.stop(.2),!(!c.pressing||vt()||!e)&&(await R(1.4),c.pressing&&!vt()&&bn()&&Zi("h_lee",.8).catch(()=>0))}function n1(){if(!c.opened){if(c.corrected){c.letIn=!0;return}if(c.reveal){c.busy||fc(!0);return}if(!c.siege||!c.atDoor){fT();return}c.real==="range"?Cf():pc()}}Ee.unbolt=async()=>{if(c.corrected||!c.atDoor||c.reveal){c.corrected&&(c.letIn=!0);return}Fe(30),c.real==="door"&&(_.handle=1,U("drag",{at:[0,.5,-.2],via:"out",g:.9}),fe("(He pulls himself up by the handle.)","",2.6,2)),await R(c.real==="range"?1.3:2.6),_.bolt>.9&&!vt()&&n1()};Ee.open=()=>{if(c.morning){c.morning=2;return}n1()};async function fT(){kr()||c.busy||(_.held&&Un(),U("latch",{at:[-.3,1,0],g:.8}),U("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,dt("open",1),await R(1.7),kr()&&!de.on&&fe("(Rain. Nobody.)","",2.4,2))}Ee.shut=async()=>{kr()&&(_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,0],g:.6,rate:1.25}),await R(.75),U("latch",{at:[0,1,0],g:1}),Fe(18),!Yn()&&!c.opened&&S.at==="open"&&dt("door",.7),await R(2.2),_.bolt>.5&&!kr()&&!c.opened&&!c.boltTold&&(c.boltTold=!0,fe("(The bolt is still back.)","",2.6,2)))};Ee.locked=n=>{if(n==="bolt"){c.talking||fe(c.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}fe(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function cc(){c.opened=!0,Ds(!1),c.lifted&&Ra(),c.busy=!0,c.ringing=!1,_.creep=0,Rt(),_.held&&Un(),kr()||(U("latch",{at:[-.3,1,0],g:1}),U("door_open",{at:[0,1,0],g:1})),qt(.25,.2)}var dT=()=>{S.at==="low"?dt("lockLee",.6).then(()=>Lt(0,1.4,-.5,1.6)):["door","open"].includes(S.at)?Lt(0,1.4,-.5,1.6):dt("away",1.5)};async function Cf(n){c.opened||c.busy||(cc(),c.slid=n,n?(_.corrF=.03,await R(.2),dT()):["door","open"].includes(S.at)||dt("open",1.1),await R(.35),de.inside=!0,_.doorTo=1.5,_.T.spill=n?.06:.7,_.T.lamp=.35,_.corrF=n?.5:.7,Ft(.4,.8),await R(1.5),U("drip",{at:[0,.1,-.6],g:.8}),fe("(Nobody.)","",1.6,2),await R(1.7),await pT(),await R(.9),U("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),fe("Thank you, Lee.","Ravi",2.6),await R(1.7),await gT(),xm())}async function pT(){U("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await R(.32),de.away=de.inside=!1,de.back=0,de.on=!0,de.kind="it",de.x=de.tx=-.02,_.T.spill=.5,Ft(.8,.1),Fe([20,30,60]),mT()}async function mT(){let n=-1.02;de.z=n;for(let e=0;e<26&&c.phase!=="end";e++)e%6===5&&(_.corrF=.02,U("buzz",{at:[0,2.7,-1.7],g:.5}),await R(.13),de.z=n=dc(-.4,n+.16),await R(.09)),_.corrF=.5+Af()*.12,await R(.1+Af()*.12)}async function gT(){_.corrF=.2;for(let n=0;n<2;n++)U("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await R(.5);Nt(1,.75);for(let n=0,e=de.z??-.6;n<40;n++)de.z=e+n*.03,await R(.02);de.z=void 0,Fr(),_.corrF=1,_.torchF=1,await Sm("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function Sm(n,e){fe(n,"",2,2);for(let t=0;t<4;t++)U("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await R(.52);U("bed",{at:Zt,g:1}),fe(e,"",1.9,2),await R(1.7),U("sleep1",{at:Zt,g:.9}),await R(1.5)}async function pc(){if(c.opened||c.busy)return;cc();let n=Yn();!n&&!["door","open"].includes(S.at)&&dt("open",1.1),await R(.4),de.down=0,Dt.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(de.tx=de.x,de.face=1.4,Oo(S.p.x-de.x)>3&&(dt("d44",xt(Oo(S.p.x)*.28,1,3.4)),await De(()=>S.t>=1,4)),de.face=S.p.x>de.x?1.4:-1.4);let e=n&&Oo(S.p.x-de.x)<1.3,[t,i]=n?[de.x,-1.15]:[0,-.72];await R(.7),Lt(t-.12,.42,e?i+.2:i,1.7),await R(1.5),Lt(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await R(.8),await gn("wasravi",.1),(n||S.at!=="open")&&await dt("open",1.3),jl("ravi",0),de.face=0;let r=ue(.08,1.04,0);_.T.spill=.32,_.corrF=.28,Lt(0,1.28,0,1.4),U("drag",{at:[0,.1,-.3],g:.8});for(let s=0;s<=48;s++){let a=s/48;de.z=-.72+1.47*(a*a*(3-2*a)),de.x=de.tx=.06*Rf(a*6.28),r.set(de.x+.08,1.08+.04*Rf(a*6.28),de.z+.14),s===25&&(U("blanket",{at:[0,1,.2],g:.8}),Nn(r,"grip","m",1.25),Fe(20)),s===30&&(gn("pulled",.5),S.shake=.17),s===40&&Nt(1,.55),await R(.045)}await R(.22),de.z=void 0,U("door_open",{at:[0,1,0],g:.7,rate:1.2}),Fr(),_.doorTo=0,_.T.spill=0,await R(1.8),U("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await R(1),U("ring",{at:Pi,g:.6}),await gn("secondlater",.6),_m()}async function Am(){if(c.opened||c.busy)return;c.opened=c.busy=c.siege=!0,Ds(!1),Rt(),_.creep=0,c.ringing=!1,_.held&&Un();let n=de.x;U("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,de.inside=!0,qt(.3,.1),Fe([20,30,60]),Ft(.7,.2),S.shake=.5,await R(.5),fe("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=dc(n,S.p.x-.6);i<5;i++)U("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await R(.5);_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await R(.55),U("latch",{at:[0,1,-.1],g:1.3}),S.shake=.4,Fr(),dt("shut",Ef(1,dc(3.2,Oo(S.p.x)*.3))),await R(.7),U("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await R(.35),U("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),fe("(The bolt, from the inside.)","",2.8,2),_.bolt=0,Fe(30),Ft(.15,1),await De(()=>S.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await R(.09);qt(1,2),c.knocks=[],c.shutOut=!0;let e=async i=>{let r=c.outs||0;if(await De(()=>(c.outs||0)>r,i),(c.outs||0)===r){fe("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)U("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,Fe(14),await R(.42)}await R(1.5)},t=async(i,r,s="Inside")=>{let a=await In(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await R(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await R(.9);for(let i=0;i<4;i++)U("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await R(.5);U("bed",{at:Zt,via:"out",g:2}),fe("(Somebody gets into your bed.)","",2.6,2),await R(2.2),_.corrF=.05,await R(.1),_.corrF=.4,await R(.12),c.shutOut=!1,await Nt(1,.5),_.corrF=1,oc("caught")}var Jv=0,$v=!1;function i1(n){if(_.creep&&!c.opened)if(c.bolting)_.bolt<.02&&(_.creep=0);else if(c.pressing)c.held=(c.held||0)+n,c.held>2.4&&(c.held=0,_.creep=0,sf(.9));else{let t=Rf(se.now*5.1)+Rf(se.now*8.3)>-.5?1.45:.1;["book","gap"].includes(S.at)&&(t*=.5),_.bolt=dc(1,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,fe("(The bolt is nearly out.)","",3,2),U("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),Fe(20)),se.now>Jv&&(Jv=se.now+1.6,U("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),c.reveal?fc(!0):Cf(!0))}c.siege&&c.pressing&&!c.bolting&&!c.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=Ef(0,_.bolt-.15*n),_.bolt||(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),Fe(22))),c.waiting&&(c.pressing||c.bolting)&&(c.heldOut=(c.heldOut||0)+n);let e=Yn()&&S.t>.5;e!==$v&&($v=e,pt("rainOut",e?3:1,.5)),e&&de.on&&c.siege&&!c.opened&&!c.busy&&!c.reveal&&de.x>S.p.x-(c.real==="range"?1.1:1.6)&&de.x<S.p.x+1.2&&(c.real==="range"?Am():pc()),de.on&&c.siege&&c.real==="range"&&!c.busy&&!c.reveal&&(de.x>-10.4&&de.x<-6&&_.farF>.9&&Oa("farF"),de.x>-5&&de.x<0&&_.midF>.9&&Oa("midF")),c.phase==="night"&&(_.T.amb=["low","lockLee","lockRavi"].includes(S.at)?S.at==="low"?3.4:2.2:1),S.breath+=((c.pressing?.35:c.siege?1.9:1)*(Ye.sway?1:.15)-S.breath)*.02}var{random:Di,abs:mc,max:rP,min:sP,sin:xT,floor:aP,PI:vT}=Math;Av(In);async function _T(){let n=0;for(;;){if(!c.ringing||_.held){n=0,_.ring=0,await R(.15);continue}let e=c.call===Cm&&!c.siege;++n;let t=e&&n>=6&&n%3===0;U("ring",{at:Pi,g:.85,wet:.6}),t&&U("ring",{at:Zt,g:.78,ref:2,lp:950,delay:.33}),fe(t?"(A second ring, from Ravi\u2019s bed.)":"(The duty phone.)","",2,2),_.ring=1;let i=()=>_.held||!c.ringing;await De(i,1.65),_.ring=0,e&&n===4&&!i()&&U("bed2",{at:Zt,g:1}),await De(i,e&&n>=9?.55:1.2)}}async function yT(){for(;;)await R(7),c.phase!=="title"&&c.phase!=="roll"&&(_.minutes++,c.breaths.length>20&&c.breaths.splice(0,10))}async function bT(){for(;;)await R(24+Di()*38),c.phase==="night"&&!c.still&&gc(Di()<.5?.5:.9)}function gc(n=1){Pe.flash.value=n,an(.11,()=>{Pe.flash.value=n*.8}),U("thunder"+(Di()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var r1={},ko=(n,e)=>{r1[n]||=[ln[n].material.uniforms.tCol.value,Cr(n==="p_photo"?Cu(!0):Hn[n](!0))],ln[n].material.uniforms.tCol.value=r1[n][e]};function wT(){Cv(),Up(),Ep(),Bx(),tm(),Fr(),mm(),ls(!1),qv(),Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),Pv(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(de,{z:void 0,back:0,quiet:!1,inside:!1}),Dt.ravi.warm=0,re.leeCover&&(re.leeCover.visible=!1),hc("cover"),Pe.sat.value=1,Pe.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])ko(n,0);c.breaths=[],Ft(0),qt(1,.5)}function hc(n){re.ravicover.visible=n==="cover",re.ravioff.visible=n==="bare",re.kitbag.visible=n!=="shape",re.ravishape.visible=n==="shape",ss(re.ravicover,0),ss(re.ravishape,0)}function xc(){wT();let n=Ye.resume;Ip(n?.real||(Ye.nights===0?"range":Ye.nights===1?"door":Di()<.5?"range":"door")),c.breaths=[],c.phase="title",Ds(!1),document.querySelector("#outcome").hidden=!0,ua([c1(),Cl()[0]]),Ii("cover"),Le.on=Le.lay=!1,Mt(Ye.resume?"Tap to resume \xB7 Bunk 44, 2258":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),(async()=>{for(;c.phase==="title";)await R(4+Di()*5),c.phase==="title"&&(_.flicker=.12+Di()*.3)})()}bm(xc);var c1=()=>Co(Ye.resume?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),wf=()=>{let n=We.sheets[0];n.f=n.to=1,n.bend(),We.top=1},h1=async()=>{},u1=n=>{h1=n};Ee.title=async()=>{if(!(c.phase!=="title"||c.opening)){if(c.opening=!0,Rt(),h1(),De(()=>Dn.missing,40).then(n=>n&&Mt("Some sounds could not load. Captions are on.",6)),U("cover",{at:[1.4,.78,.5],g:.9}),Fe(14),is(1),Ds(!0),_T(),yT(),bT(),Ye.resume){await R(1),await Nt(1,.8),await Lr("2258","Bunk 44 \xB7 I marked Ravi present while he was still at the range. Then I heard him climb into bed.",5.8),f1();return}c.eve=!0,await R(1.1),await Nt(1,.9),await _f(),c.phase="roll",ua([c1(),Cl()[0]]),wf(),Ii("cover"),Nt(0,1.6),ST()}};Wl.again=()=>{Ye.resume=null,Ye.met=!1,cr(),xc()};Wl.task=()=>c.watch?{lift:"Lift the duty phone to call for help.",dial:"Tap 9 on the dial for the guardroom.",drop:"Tap the phone to hang up."}[c.watch]:c.phase==="hut"?Z.receiver?"Search party \xB7 Tap the receiver in Ravi\u2019s hand.":Z.reach?Z.whistled?"Let go. Go back for help.":"Hold Ravi\u2019s hand until he finishes speaking.":Z.run?"Tap to run from the patrol.":Z.knock?"Tap the crate three times. Listen to his reply.":Z.draw?"Pull one match. The long one goes back first.":Z.scan?"Drag the torch across the seven targets.":Z.strike?"Swipe across the matchbox to light a match.":"Firing range \xB7 You\u2019re Lee. Stay quiet and listen to your buddy Ravi.":c.watch?{lift:"Lift the receiver.",dial:"Dial 9 for the guardroom.",drop:"Put the receiver down."}[c.watch]:c.deciding?"Tap Ravi\u2019s name to report him missing. Tap his box to cover for him.":c.phase==="roll"||c.phase==="last"?"Roll call \xB7 Tap the row when Sergeant calls a name.":c.tapping?"Tap the receiver three times. Listen for two taps back.":c.corrected?Rm()?.[0]||"You reported seven. Listen for Sergeant.":c.confessing?"Keep holding Ravi\u2019s tick until the count changes to seven.":c.reveal&&!c.choiceReady?c.ringing?"Answer the guardroom phone on the desk.":"Listen to Sergeant. Who is he speaking to?":c.talking?c.siege?"Listen to the call. Is the same voice outside?":"Listen to the call. Find out where Ravi is.":c.opened?"Watch what happens to the count.":Rm()?.[0]||(c.siege?"Listen at the door. Check who is outside before you let him in.":"Find Ravi. The range is extension 5. The guardroom is 9.");var Sf=n=>{let e=hr(n);Le.tu=(e.x+4)/768,Le.tv=(e.y+2)/1040,Le.tup=.016};async function If(n,e){c.expect=n,Sf(n);let t=0;for(;!Cn.ticks[n]&&t<e&&!await De(()=>c.done===n,1.7);)t+=1.7,Le.up=.001,U("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});c.expect=-1,c.done!==n&&Io(n),await De(()=>Cn.ticks[n]),c.done=-1}Ee.tick=n=>{c.deciding||(c.expect>=0&&mc(n-c.expect)<=1?(c.done=c.expect,c.expect=-1,Io(c.done),Fe(10)):Le.on&&(Le.up=.001,U("tap",{at:[1.46,.78,.45],g:.25,rate:1.5})))};async function ST(){_.minutes=1350,c.phase="roll",c.expect=c.done=-1,dt("book",1.7),U("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await R(.18),_.tubeF=1.1,await R(.09),_.tubeF=.2,await R(.16),_.tubeF=1;let n=!!c.eve||!Ye.nights;if(n||c.eve){for(let i=0;i<3;i++)U("drip",{at:[1.3,.1,.9],g:.7,delay:.4+i*.8});await R(.9),await xn("s_wet",void 0,.35),await Xn("y_toilet",.5),await xn("s_mud",void 0,.9)}await R(n?.4:1),Sf(2),Le.u=.95,Le.v=.7,Fs(),await R(.25);let e=i=>In(i,"",{at:ks.find(r=>r.n===i.slice(2)).at.map((r,s)=>s===1?1.5:s===0?r*.5:r),g:2,wet:.7},.05);n&&(xn("s_hafiz"),await R(.75),await e("r_hafiz"),await R(.25),Io(2),await R(1),xn("s_lee"),await R(.65),Xn("present",.05),an(1.6,()=>{Cn.ticks[3]||Mt("Tick the box",5)}),await R(.5),await If(3,14),Rt(),await R(.35),xn("s_lim"),await R(.6),await e("r_lim"),await If(4,9)),await Ge("If I told him where Ravi was, we\u2019d both lose our first book-out. Sunday was his mum\u2019s birthday.",5.8),await xn("s_ravi"),pt("fan",.3,.6),vi(),c.deciding=!0,c.expect=5,Xi(),Mt("Tap Ravi\u2019s name to report him missing, or tick his box to cover for him",9999);let t=()=>!!c.verdict;if(!await De(t,4)){for(let i=0;i<3&&!t();i++)U("boot"+i,{at:[.35,.1,4-i*.7],g:.8}),await De(t,.62);t()||await xn("s_ravi2",[.4,1.65,2.2])}if(await De(t),c.deciding=!1,c.expect=-1,Rt(),Xi(),pt("fan",1),c.verdict==="missing")return await Xn("y_missing",.4),await Ge("I told him about the drain. The broken plank just before the range hut.",4),Cn.seven=1,Cn.ticks[6]=Cn.ticks[7]=1,Xi(),await xn("s_seven"),await xn("x_go"),await Nt(1,1),_.T.tube=0,Em("honest");Fs(),Io(5),await De(()=>Cn.ticks[5]),await R(.55),await Xn("present",.5),gc(.25),await R(.8),n&&(xn("s_tan"),await R(.55),await e("r_tan"),await If(6,9),await R(.25),xn("s_wee"),await R(.55),await e("r_wee"),await If(7,9)),await R(.4),vi(),await xn("s_out"),U("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let i=n?0:2;i<4;i++)U("boot"+i%3,{at:[.2,.1,1.5-i*.8],g:.7-i*.12}),await R(.55);U("door_open",{at:[0,1,0],g:.5,rate:1.15}),await R(.5),await Nt(1,n?1.6:.9),U("latch",{at:[0,1,0],g:.6}),qt(.25,.8),await R(.6),await Em(),await Lr("2258","Bunk 44 \xB7 I thought Ravi had made it back. I could hear him breathing.",4.8),f1()}async function Em(n){if(n!=="evidence"&&(_.minutes=1365),Ii("desk"),qt(.85,1),await Nt(0,1.5),n?await Ge(n==="honest"?"Sergeant ran for the drain. He left me one job. Get a stretcher.":"Seven present. One missing. I had to get the guardroom to send help.",4.6):(await gn("promised",.4),await Ge("The guardroom had a jeep. One call and they could bring him back.",4)),c.watch="lift",an(3,()=>{c.watch==="lift"&&Mt("Lift the receiver",7)}),await De(()=>_.held,13),Rt(),_.held||Ma(),c.watch="dial",c.dialled=null,dt("dial",.9),await R(1.1),an(3.2,()=>{c.watch==="dial"&&c.dialled==null&&Mt("Nine for the guardroom",7)}),await De(()=>c.dialled===9,17),Rt(),c.watch="",Gt("ring"),fe("(It rings.)","",2,2),await R(2.6),Gt("open"),await R(.4),await hn("g_1",.9),n){await Xn("y_missing",.4),await Ge("I gave him the location. Then he asked me to count the men again.",4),U("blanket",{at:Zt,g:.9});let t=await In("present","My voice, from Ravi\u2019s bed",{at:Zt,g:1.7,ref:2},.2);return await R(t.len+.5),await hn("g_again",.4),await Ge("\u201CIgnore that. It\u2019s seven. Send the stretcher.\u201D",3.6),await hn("g_go",.4),Un(),await Ge("I kept my thumb over his empty box until I heard the jeep.",4),await Nt(1,1),bf(n)}U("latch",{at:[0,1,0],g:.9});for(let t=0;t<4;t++)U("boot"+t%3,{at:[.5*t,.1,.75*t],g:.65}),await R(.55);U("bed2",{at:Zt,g:1.2}),await Ge("Wet boots across the floor. I knew that squeak. Ravi\u2019s bed.",3.8),qt(.12,.8);let e=Ol();if(e&&c.eve){await R(1.2),fe("(My three knocks. From Ravi\u2019s bed.)","",2.2,2);for(let t of[...e,1.25])U("knock1",{at:Zt,g:1.5,rate:1.15,ref:2}),Fe(14),await R(t)}else await R(3);await In("h_thank","Ravi\u2019s bed",{at:Zt,g:1.5,wet:.5,ref:1.6},.2),S.grab||Lt(...Zt,1.5),Fe([14,60,14]),await R(1.7),await Ge("He\u2019d made it. I could keep us both out of trouble.",3.6),dt("desk",1),await R(1.1),c.watch="drop",Mt("Put the receiver down",12),await De(()=>!_.held,12),Rt(),c.watch="",_.held&&Un(),U("ping",{at:[1.16,1.07,.29],g:.5}),_.T.lamp=0,_.flicker=.25,Ft(.6,.15),await R(1.5),await Nt(1,.5),Ft(0,1.5),_.T.lamp=1.5,qt(.25,.6),c.eve&&(Ye.met=!0,cr()),await R(.7)}async function f1(){c.phase="night",Ye.resume={real:c.real},cr(),_.minutes=1378,_.tubeF=1,Pe.sat.value=.9,Pe.hut.value=c.real==="range"?1:0,Pe.hutman.value=c.real==="range"?.6:0,_.T.lamp=1.5,ua([Co([1,1,1,1,1,1,1,1]),cx(),ux(),hx()]),wf();for(let e of We.sheets)e.bend();vi(),Ii("desk"),S.oy=-.06,c.match="desk",Dr("desk"),qt(1,1.6),ks.forEach((e,t)=>{t!==1&&t!==4&&ic(e.at,t%3,()=>c.breath)}),ic(Zt,1,()=>c.breath&&c.bedBreath),c.breath=c.bedBreath=!0;let n=!Ye.nights;await R(n?.4:.3),await Nt(0,n?2:1.2),IT()}var d1=async n=>{c.talking=!0,await n(),c.talking=c.out=!1;let e=c.wish;c.wish=null,e!=null&&_.held&&Ee.digit(e)};Ee.lift=()=>{if(c.dialDone=!1,Rt(),c.ringing){c.ringing=!1;let n=c.call;c.call=null,n&&d1(n)}else c.reveal||Gt("tone")};Ee.hang=()=>{if(c.recall){let n=c.recall;c.recall=null,n()}};async function Cm(n=!1){c.rang=!0,Gt("open"),await R(.6),(n||await Na("y_hello",.4))&&await hn("p_lee",.35)&&await Na("y_where",.3)&&await hn("p_hut",.5)&&await hn("p_said",.8)&&await Na("y_count",.8)&&await hn("p_who",1)&&await hn("p_crawl",.3),_.held&&(await os(.9,.5),Fa(),await De(()=>!_.held,3.5),_.held&&Un()),MT(),c.siege||await Ge(c.found.has("bed")?"I\u2019d pulled that blanket back myself. Nobody there. So who had thanked me?":"If Ravi was calling from the range, who had climbed into his bed?",4.6),c.answered=!0}async function MT(){if(!(_.torch||_.torchSelf)){_.torchSelf=!0,U("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Di()<.5?.15:1,await R(.05+Di()*.12);for(_.torchF=.85;!_.torch&&(await R(4+Di()*5),!_.torch);)_.torchF=.1,await R(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var TT={boots:async()=>{await R(.6),!c.remembered&&(c.remembered=!0,c.eve||(await gn("smoke"),await gn("couldnt",.5),await gn("promised",.4),await Ge("The guardroom had a jeep. One call and they could bring him back.",4)),await gn("nobody",.5))},p_birthday:()=>{if(!c.siege)return Ge("He\u2019d borrowed my blue pen for that last line.",3.6)}};Ee.find=async n=>{let e=!c.found.has(n);if(c.found.add(n),c.foundAt=se.now,c.changed?.has(n)){c.changed.delete(n),await R(.7),c.lifted===n&&(Ft(.3,.4),await Ge(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Ft(0,2));return}e&&TT[n]?.()};Ee.pull=n=>{if(n==="rub"){AT();return}Rt(),c.bare=!0,c.shape=!1,c.bareAt=se.now,hc("bare"),U("blanket",{at:[1.7,.7,2.5],g:.9}),c.found.add("bed"),c.bedBreath=!1,Bs(),n==="cover"&&(c.breath=!1,qt(.35,.1,3),fe("(The breathing stops.)","",3,2),Ft(.35,.4),an(5,()=>{c.breath=!c.still,Ft(.1)})),n==="shape"&&(U("h_thank",{at:Zt,g:1.1,lp:1700}),fe("Thank you, Lee.","Under the blanket",2.6),qt(.2,.08,3),S.shake=.5,Fe([20,30,60]),Ft(.8,.1),an(2.5,()=>Ft(.1)))};var p1=()=>!c.siege&&!c.reveal&&(c.answered||c.message)&&c.read.has("faizal");async function Xv(){return Ep(),Up(),mm(),Rt(),vi(),document.querySelector("#glint").hidden=!0,Object.assign(c,{phase:"roll",siege:!1,ringing:!1,talking:!1,busy:!1,watch:"",expect:-1,call:null,recall:null,breath:!1}),Cn.seven=1,Xi(),await Ge("The tick came off. The breathing stopped.",3.2),await Nt(1,.8),Em("evidence")}function AT(){if(c.early=p1(),c.early){c.rubMax=1;return}if(c.reveal&&c.choiceReady){Hv();return}c.rubMax=.3,!c.smeared&&(c.smeared=!0,an(1.4,()=>{!c.corrected&&!c.reveal&&fe("The pencil mark kept coming back. I had to tell Sergeant what I\u2019d done.","",4.4,0)}))}var ET=["m_bed","m_back"];async function m1(n){let e=ET.find(t=>!c["said_"+t]);return!e||c.siege?!1:(c["said_"+e]=!0,U("blanket",{at:n.at,g:.3}),await R(.4),await In(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Ee.murmur=async n=>{(n.t||0)>se.now||(n.t=se.now+7,!(bn()&&await m1(n))&&(U("blanket",{at:n.at,g:.3}),await R(.5),U("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),fe("Present, Sergeant\u2026","Asleep",2.2)))};Ee.switch=async()=>{_.T.tube=.35,_.tubeF=1,U("buzz",{at:[0,3,3.7],g:.5}),await R(.12),_.tubeF=.1,await R(.2),_.tubeF=1.2,await R(.1),_.tubeF=0,_.T.tube=0,U("ping",{at:[0,3,3.7],g:.3})};Ee.page=n=>{let e=["","roll","tonight","faizal","yeo"][n];e&&(c.read.add(e),e!=="roll"&&(c.found.add(e),c.foundAt=se.now))};Ee.any=()=>{c.lastTouch=se.now};Ee.other=n=>{c.found.add("d"+n),Lv(n)};Ee.dust=n=>{fe({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),c.found.add("count"+n)};Ee.lever=()=>fe("(Rusted open.)","",2,2);Ee.tug=()=>Mt("Pull it off",4);Ee.dab=()=>{c.confessing||Mt("Rub it out",4)};Ee.look=n=>{at[n].out&&c.found.add(n==="d44"?"hall":n),n==="gap"&&c.siege&&(c.looks++,de.on&&c.real==="range"&&(de.away=c.looks===2,de.back=c.looks===1?0:c.looks===2?.25:-.42),de.on&&c.looks===3&&U("heart",{via:"head",g:.5}))};Ee.take=async()=>{c.match="pocket",Dr(""),U("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),c.found.add("match"),c.siege?S.at!=="gap"&&(await R(.6),Mt("Push it under the door",7)):(await R(.3),bn()&&Ge("The match. I\u2019d kept it.",2.8))};var Pf=ue(),Lf=(n,e,t,i=1.2)=>(Pf.set(n,e,t).project(me),Pf.z<1&&mc(Pf.x)<i&&mc(Pf.y)<i),s1={bed:{when:()=>c.bare&&!c.shape&&S.at!=="bed"&&se.now-c.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>Lf(...n)),do(){hc("shape"),c.shape=!0,c.bare=!1,c.bedBreath=!0,U("bed2",{at:Zt,g:1}),fe("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>c.found.has("p_birthday")&&a1("p_birthday"),do(){o1("p_birthday")}},photo:{when:()=>c.found.has("p_photo")&&a1("p_photo"),do(){o1("p_photo")}},floor:{when:()=>se.now-c.t0>26&&!Yn()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!Lf(...n)),do(){Iv(),c.wet=!0;for(let n=0;n<3;n++)U("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});fe("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>se.now-c.t0>38&&bn()&&!c.ringing&&!_.held&&!c.lifted&&!Yn()&&S.t>=1,do(){let n=Di()<.5?"goh":"lim";m1(ks.find(e=>e.n===n))}}},a1=n=>c.lifted!==n&&!["lockRavi","lockLee","low"].includes(S.at)&&se.now-(c.foundAt||0)>5&&!Lf(-.9,1.2,.5,1.1);function o1(n){ko(n,1),(c.changed||=new Set).add(n),mc(_.lockRaviTo)<1&&(_.lockRaviTo=2.6),U("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),fe("(Ravi\u2019s locker door swings.)","",2.6,2)}async function RT(){let n=["card","photo","floor","mate"].sort(()=>Di()-.5);Ye.nights?n.length=3:n=["floor","mate",Di()<.5?"card":"photo"],n=["bed",...n];let e=0;for(;!c.siege&&!c.reveal&&c.phase==="night";){if(await R(.35),c.wet&&!c.wetSeen&&!Yn()&&Lf(.3,0,1.4,.8)&&bn()&&(c.wetSeen=!0,Ft(.3,.4),Ge("Wet boots. Coming in. None going out.",3.4).then(()=>Ft(0,2)),c.found.add("wet")),se.now-e<11||c.talking||c.ringing)continue;let t=n.find(i=>s1[i].when());t&&(e=se.now,n.splice(n.indexOf(t),1),s1[t].do())}}Ee.returned=()=>{c.opened||c.ended||c.reveal||c.atDoor||(c.returnedAt=se.now,Ee.shut(),!c.siege&&!c.talking&&bn()&&fe(c.found.has("count44")?"Eight on the door. Only seven of us inside.":"I\u2019d left Ravi at the range. I could still call for help.","",3.5,0))};function Rm(){if(!(c.busy||c.opened||c.ended||c.rubbing||c.bolting||c.pressing||c.tapping)){if(c.lifted)return c.ringing?["Tap to put it down. The phone is ringing."]:null;if(Yn())return S.at==="d44"||S.at==="hall"?["Tap the open doorway to go back inside",[0,1,-.12]]:[c.ringing?"Phone in Bunk 44. Tap the floor towards it.":"Tap the corridor floor towards Bunk 44",[S.p.x+4,.15,-1.2]];if(c.corrected&&c.allowBolt&&!c.letIn)return S.at==="door"?["Slide the bolt right for Sergeant",[-.38,1.15,.05]]:S.at==="book"?["Tap beside the book to step back"]:["Tap the door to meet Sergeant",[0,1,0]];if(!(c.corrected||c.talking||c.rang&&!c.answered&&!c.siege)){if(S.at==="dial"&&!c.ringing&&!c.recall&&!c.talking&&!c.reveal&&!c.out&&!c.dialDone)return[c.siege||c.answered?"Tap 9 to report Ravi missing":"Tap 5 to ring the firing range"];if(_.held)return[c.recall?"Put the receiver down to take the call":"Tap the phone to hang up",Pi];if(!(c.returnedAt&&S.at==="open"&&!_.doorTo)){if(c.returnedAt&&(!c.ringing||se.now-c.returnedAt<10)&&S.at==="door"&&_.bolt>.5&&!_.doorTo&&!c.atDoor&&!c.reveal)return["Slide the bolt left to lock the door",[-.31,1.15,.04]];if(c.ringing)return at[S.at].up&&S.at!=="dial"?["Tap away from the close-up to reach the ringing phone"]:["Tap the ringing phone on the desk",Pi];if(at[S.at].up&&S.at!=="book"&&S.at!=="gap"&&(c.choiceReady||c.tested))return["Tap beside the object to step back"];if(c.reveal&&c.choiceReady&&c.allowBolt&&!c.confessing){if(S.at==="gap")return["Swipe sideways to stand up"];if(S.at!=="book")return["Tap the strength book on the desk",[1.4,.78,.48]];let n=hr(5);return We.top>1?["Swipe down to the roll call"]:["Hold your finger on Ravi\u2019s tick to erase it",ns(n.x/768,n.y/1040).toArray()]}if(c.checkDoor&&!c.doorKnows&&!c.reveal)return at[S.at].up&&S.at!=="press"?["Tap away from the close-up to step back"]:S.at==="door"?["Tap the wood three times"]:["Tap the door to get closer",[0,1,0]];if(c.tested&&!c.result&&!c.reveal){if(S.at==="gap"&&c.match==="desk")return["Swipe sideways to stand up"];if(S.at==="book")return["Tap beside the book to step back to the desk"];if(c.match==="desk")return["Take the match beside the book",[1.585,.78,.55]];if(c.match==="pocket")return S.at==="gap"?["Slide the match under the door"]:S.at!=="door"?["Tap the door to get closer",[0,1,0]]:["Tap the gap at the foot of the door",[0,.12,.1]]}if(c.result&&!c.reveal&&S.at==="gap")return["Swipe sideways to stand up"];if(c.result&&!c.reveal)return c.result==="two"?["Slide the bolt right to let him in, or dial 9 for help",[-.38,1.15,.05]]:["Keep the bolt shut. Tap the phone and dial 9.",Pi];if(!(c.siege||c.reveal)){if(p1()&&S.at==="book"){let n=hr(5);return We.top===1?["Hold Ravi\u2019s tick to correct the count now",ns(n.x/768,n.y/1040).toArray()]:["Swipe down to correct the roll, or tap beside the book to listen"]}return c.smeared&&c.answered&&!c.told?S.at==="book"?["Swipe sideways to reach the phone"]:["Tap the phone and dial 9 for the guardroom",Pi]:c.smeared?S.at==="book"?["Tap beside the book to look up"]:["Hold the door to listen",[0,1,0]]:c.answered||c.told||c.message?S.at!=="book"?c.read.has("faizal")?S.at==="door"?["Hold the wood to listen down the corridor"]:["Tap the door to listen for Ravi",[0,1,0]]:["Check the old entries in the strength book",[1.4,.78,.48]]:We.top<3?["Swipe up through the book to March 1987"]:We.top>3?["Swipe down to March 1987"]:["Tap beside the book to look up"]:at[S.at].up?["Swipe sideways to step back"]:S.at==="bed"&&!c.found.has("bed")?["Pull the blanket off the lower bunk",Zt]:c.missed||c.found.has("bed")||se.now-c.t0>15?["Tap the desk phone. Dial 5 for the range.",Pi]:["Tap Ravi\u2019s lower bunk to check who\u2019s breathing",Zt]}}}}}async function CT(){let n,e=0,t,i=document.querySelector("#glint");for(;c.phase==="night"&&!c.ended&&!c.opened;){await R(.35);let r=Rm();if(i.hidden=!0,t&&r?.[0]===n&&!S.grab&&S.t===1&&se.now-e>1.1&&se.now-e<6.7&&document.querySelector("#hint.on")?.textContent===n){let{x:l,y:h,front:f}=Fl(t);S.t===1&&!S.glance&&f&&l>10&&h>10&&l<innerWidth-10&&h<innerHeight-10&&(i.hidden=!1,i.style.left=l+"px",i.style.top=h+"px")}if(n&&n!==r?.[0]&&(document.querySelector("#hint").textContent===n&&Rt(),n=null),!r||S.t<1||S.grab||!bn()||se.now-c.lastTouch<1.2||n&&se.now-e<12||!c.ringing&&!c.returnedAt&&!c.reveal&&se.now-c.lastTouch<5)continue;let[s,a]=r;t=a&&!Yn()?ue(...a):null;let o=n!==s;n=s,e=se.now,Mt(s,7),o&&a&&!at[S.at].up&&!c.lifted&&!_.held&&!c.pressing&&Lt(...a,.86)}i.hidden=!0}async function IT(){c.t0=c.lastTouch=se.now,c.allowBolt=!0;let n=!Ye.nights,e=()=>se.now-c.t0,t=()=>_.held||c.busy||c.talking;if(CT(),PT(),RT(),c.real==="range"&&an(20+Di()*10,LT),an(n?1.4:.8,()=>{fe("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),S.at==="desk"&&!S.grab&&Lt(...Zt,.8)}),n&&an(6.5,()=>{S.at==="desk"&&se.now-c.lastTouch>4&&Mt("Drag to look around. Touch what you want to reach.",9)}),await De(()=>c.rang||c.smeared||c.returnedAt&&se.now-c.returnedAt>4||e()>17&&c.found.size>=2||e()>32),await De(()=>c.rang||!c.lifted&&bn()&&!Yn(),14),c.opened||c.ended||c.reveal)return;if(!c.rang){let s=48,a=se.now;for(c.call=Cm;!c.rang&&!c.opened&&!c.reveal&&s>0;)c.ringing=!_.held,await R(.25),!Yn()&&!_.held&&!c.talking&&!c.lifted&&S.t>=1&&(s-=se.now-a),a=se.now;if(c.opened||c.ended||c.reveal)return;c.rang||(c.ringing=!1,c.call=null,c.missed=!0,await Ge("Hafiz picked it up. He went very quiet.",3.8),await Ge("\u201CLee. It\u2019s Ravi. He dragged himself to the hut. Why did you tell Sergeant he was here?\u201D",5.6),c.message=!0)}c.missed||await De(()=>c.answered,90),!c.read.has("faizal")&&!c.smeared&&!Yn()&&!c.lifted&&!c.talking&&(Tf(3),await R(1.5),c.talking||await Ge("A loose page in the duty book. Same bunk. Nine years earlier.",4));let i=async s=>{let a=se.now,o=()=>c.siege||c.smeared||c.ear>a+4&&se.now-c.ear>1.6&&c.pressing;await De(o,n?s:s*.7),await De(()=>o()||se.now-(c.foundAt||0)>8&&!c.lifted,14)},r=()=>c.siege||c.smeared;await i(9),r()||(await l1(42,["first"]),!r()&&!t()&&await Ge("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await l1(43,["second"]),await R(1.5),!r()&&!t()&&(await Ge("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await Ge("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),await De(()=>!c.peek&&!c.talking,30),await De(()=>!c.rubbing,6),Kv()}async function PT(){let n=se.now,e=0,t=new Set,i=(r,s,a)=>{se.now-c.lastTouch>3&&!c.lifted&&S.at==="desk"&&Lt(r,s,a,.7)};for(;!c.siege&&!c.reveal&&c.phase==="night";)if(await R(1.5),c.found.size!==e&&(e=c.found.size,n=c.foundAt=se.now),!(se.now-n<11||!bn()||_.held||c.ringing)){if(n=se.now,!c.found.has("bed")&&!t.has("bed"))t.add("bed"),U("bed2",{at:Zt,g:.9}),fe("(Ravi\u2019s bed creaks.)","",2.6,2),i(...Zt);else if(!c.found.has("lockRavi")&&!t.has("r"))t.add("r"),U("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),fe("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!c.found.has("faizal")&&!t.has("p"))t.add("p"),S.at!=="book"&&Tf();else if(!c.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),fe("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)U("drip",{at:[-1.5,.3,.4],g:1.1}),await R(.9)}else if(!c.found.has("hall")&&!t.has("o")){t.add("o"),fe("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)U("drip",{at:[-.4,.1,-1],via:"out",g:2}),await R(.8)}}}async function l1(n,e){let t=ka[n],i=n===42?"farF":"midF",r=()=>S.at==="d42"||n===43&&S.at==="d43",s=c.real==="range";if(r()){U("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,fe(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)U(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await De(()=>!r(),s?.62:.95);if(r()&&s){de.on=!0,de.x=de.tx=S.p.x-1,Am();return}if(r()){c.siege=!0,_[i]=.85,jl("ravi",S.p.x-1),de.tx=de.x,pc();return}}await Oa(i),U("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),fe("(Far down the corridor, a door handle.)","",2.6,2),await R(1.4),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await R(.5),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await R(1.1),Uo(s?"it":"ravi",n-41);for(let a of e)await gn(a);_[i]=.3,await R(.12),_[i]=.02,await R(.2),_[i]=.5}async function LT(){c.phase!=="night"||de.on||c.siege||(Dt.it.on=!0,Object.assign(Dt.it,{x:-.95,z:8.6,y:-.12,yaw:vT,lit:0}),gc(1),await R(.42),de.on||(Dt.it.on=!1),Dt.it.y=0,delete Dt.it.lit)}function Tf(n=3){if(S.at!=="book"){for(_.flicker=.7,U("page",{at:[1.4,.8,.45],g:.9}),fe("(A page turns on the desk.)","",2.6,2);We.top<n&&is(1););for(;We.top>n&&is(-1););S.at==="desk"&&Lt(1.4,.78,.45)}}Ee.tapped=n=>{c.taps?.push(n)};Ee.digit=async n=>{if(_.held){if(c.dialDone=!0,c.watch==="dial"){c.dialled=n,n!==9&&(Gt("busy"),fe("(Engaged.)","",2,2));return}if(!c.reveal){if(c.talking){c.wish=n;return}Gt(null),c.out=!0,d1(async()=>{if(await R(.35),!!_.held){if(n===9)return NT();if(n===5)return DT();if(n===2||n===4){Gt("ring"),fe("(It rings. Nobody picks up.)","",3,2);return}Gt("busy"),fe("(Engaged.)","",2,2)}})}}};var g1=()=>!_.held||c.wish!=null;async function DT(){Gt("ring"),fe("(It rings.)","",2.4,2);let n=!c.rang||c.real==="range"||c.siege;if(!await De(g1,n?4.6:11)){if(!n){U("crackle",{via:"phone",g:.5}),Gt("tone"),fe("(Nobody picks up.)","",3,2);return}if(!c.rang&&!c.siege)return c.missed=!1,c.ringing=!1,c.call=null,Cm(!0);if(c.real!=="range")return Tm();Gt("open"),await R(.8),c.found.add("hut"),await hn("p_lee",.6)&&await hn(c.siege?"p_notme":"p_nine",.6)&&(await os(.7,.5),Fa())}}async function NT(){if(c.siege)return cs("dial");Gt("ring"),fe("(It rings.)","",2.4,2),!await De(g1,3.4)&&(Gt("open"),await R(.4),await hn("g_1",.5)&&(c.told&&!await hn("g_again",.4)||(await Xn("y_missing",.5),_.held&&(c.told=!0,await hn("g_book",.4),Fa()))))}function Gv(){if(!re.leeCover){let n=re.ravishape.clone();n.geometry=re.ravishape.geometry.clone();let e=n.geometry.attributes.position,t=new Float32Array(e.count),i=new Float32Array(e.count);for(let r=0;r<e.count;r++){let s=e.getX(r),a=e.getY(r),o=e.getZ(r);t[r]=a+.075*Math.exp(-((s+.36)**2/.12))*Math.max(0,Math.min(1,a/.05)),i[r]=.044*Math.min(1,Math.max(0,a/.21))*Math.exp(-((s-.23)**2/.105+o*o/.078))}n.userData={base:t,rise:i},n.scale.set(1,1,1),n.position.set(2.01,1.46,2.55),re.leeCover=n,ht.add(n)}re.leeCover.visible=!0,c.occupiedAt=se.now}function UT(){let n=re.leeCover;if(!n?.visible||c.ended)return;let{base:e,rise:t}=n.userData,i=n.geometry.attributes.position,r=se.now-c.occupiedAt,s=c.stolenAt==null?.5-.5*Math.cos(1.75*r):.5-.5*Math.cos(1.75*(c.stolenAt-c.occupiedAt)),a=c.stolenAt==null?s:s*Math.exp(-5*(se.now-c.stolenAt));for(let o=0;o<i.count;o++)i.setY(o,e[o]+t[o]*a);i.needsUpdate=!0}var x1=n=>{i1(n),FT(),UT()};function FT(){let n=re.ravishape.visible?re.ravishape:re.ravicover;c.phase!=="night"||!n.visible||mc(n.scale.x-1)>.001||(n.scale.y=1+(c.bedBreath&&!c.still?.055*(.5+.5*xT(se.now*1.55)):0))}var v1=n=>document.querySelector(n);function vc(n){Tx(n),x1(n),uv(n),em(n),_.expo=Ye.bright,Kg(n),Mp(n),Sv(n),Uv(se.now),Zx(n),Wv(n),ix(n),Wu(n),Fx(n)}var Df=0;function _1(n){if(requestAnimationFrame(_1),window.HOLD){Df=n;return}let e=(n-Df)/1e3;ct.half&&e<.0265||(Df=n,!ba.on&&(vc(Math.min(.05,e)),Vn.render(ht,me),qg(e)))}function kT(){$r.addEventListener("pointerdown",n=>{n.preventDefault();try{$r.setPointerCapture(n.pointerId)}catch{}Vu(),Kp(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),$r.addEventListener("pointermove",n=>jp(n.pointerId,n.clientX,n.clientY)),$r.addEventListener("pointerup",n=>Qp(n.pointerId)),$r.addEventListener("pointercancel",n=>rf(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Dn.ctx&&Vu(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Xg());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])$r.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function OT(){let n=v1("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Vn.getContext())throw Error("webgl");Lx(),await Promise.all([Hg(i=>t(i*.95)),nx(),ox(),ax()]),Sp(),Yx(),addEventListener("resize",()=>{xo(),ba.on&&Vn.render(ht,me)}),xo(),u1(async()=>{await Vu(),Hu(Ye.sound)}),xc(),vc(1/60),Vn.compile(ht,me);for(let i in re)re[i].userData.v=re[i].visible,re[i].visible=!0;Vn.render(ht,me);for(let i in re)re[i].visible=re[i].userData.v;vc(1/60),Vn.render(ht,me),t(1),kT(),$r.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),v1("#load").classList.add("gone"),requestAnimationFrame(i=>{Df=i,_1(i)}),Pa(),Dv()}catch(i){console.error(i),gu("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:L,E:Z,wake:ls,awake:Nv,fist:Ze,match:{lay:Dr,slide:Us,carry:$x},hut:{show:La,pose:ur,chest:Da,evening:_f,recruit:_v},endings:wm,reveal:cs,glare:Pn,reach:_n,drop:Wi,G:c,W:_,U:Pe,V:de,rig:S,reset:Ii,ST:at,world:Ap,obj:re,hand:St,cam:me,perf:ct,clock:se,touch:nm,saved:Ye,save:cr,play:U,A:Dn,fig:Dt,lightning:gc,frame:vc,title:xc,gl:Vn,scene:ht,async run(n,e=1/30){for(let t=0;t<n;t+=e)vc(e),await 0,await 0,await 0,await 0},draw:()=>Vn.render(ht,me)});OT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
