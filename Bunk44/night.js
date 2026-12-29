(()=>{var h1=Object.defineProperty;var Rf=(n,e)=>{for(var t in e)h1(n,t,{get:e[t],enumerable:!0})};var Qm=0,sd=1,e0=2;var sl=1,t0=2,oo=3,bs=0,ti=1,ni=2,Zs=0,lo=1,Js=2,ad=3,od=4,n0=5;var $s=100,i0=101,r0=102,s0=103,a0=104,o0=200,l0=201,c0=202,h0=203,ld=204,cd=205,u0=206,f0=207,d0=208,p0=209,m0=210,g0=211,x0=212,v0=213,_0=214,Wc=0,qc=1,Xc=2,Ka=3,Yc=4,Zc=5,Jc=6,$c=7,hd=0,y0=1,b0=2,xr=0,ud=1,fd=2,dd=3,pd=4,md=5,gd=6,xd=7;var vd=300,Vr=301,ws=302,al=303,ol=304,ja=1e3,ur=1001,Kc=1002,an=1003,_h=1004;var _d=1005;var kn=1006,w0=1007;var vr=1008;var bi=1009,yd=1010,bd=1011,co=1012,yh=1013,er=1014,Fi=1015,tr=1016,bh=1017,wh=1018,Ks=1020,wd=35902,Sd=35899,Md=1021,Td=1022,wi=1023,dr=1026,_r=1027,Ad=1028,Sh=1029,Ss=1030,Mh=1031;var Th=1033,ll=33776,cl=33777,hl=33778,ul=33779,Ah=35840,Eh=35841,Rh=35842,Ch=35843,Ih=36196,Ph=37492,Lh=37496,Dh=37488,Nh=37489,fl=37490,Uh=37491,Fh=37808,Oh=37809,kh=37810,Bh=37811,zh=37812,Vh=37813,Gh=37814,Hh=37815,Wh=37816,qh=37817,Xh=37818,Yh=37819,Zh=37820,Jh=37821,$h=36492,Kh=36494,jh=36495,Qh=36283,eu=36284,dl=36285,tu=36286;var Go=2300,jc=2301,Gc=2302,jf=2303,Qf=2400,ed=2401,td=2402;var S0=3200;var Ed=0,M0=1,Oi="",vi="srgb",Ws="srgb-linear",Ho="linear",Vt="srgb";var Hc=7680;var T0=519,A0=512,E0=513,R0=514,Rd=515,C0=516,I0=517,Cd=518,Id=519,P0=35044;var Ms="300 es",Di=2e3,Wo=2001;function u1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var f1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(f1.Float16Array=Float16Array);function d1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function qo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L0(){let n=qo("canvas");return n.style.display="block",n}var Em={},Qa=null;function Pd(...n){let e="THREE."+n.shift();Qa?Qa("log",e,...n):console.log(e,...n)}function D0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=D0(n);let e="THREE."+n.shift();if(Qa)Qa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=D0(n);let e="THREE."+n.shift();if(Qa)Qa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function fr(...n){let e=n.join(" ");e in Em||(Em[e]=!0,et(...n))}function N0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var U0={[Wc]:Wc,[Xc]:Jc,[Yc]:Yc,[Ka]:Zc,[qc]:qc,[Jc]:Xc,[$c]:$c,[Zc]:Ka},pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Cf=Math.PI/180,Qc=180/Math.PI;function pl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Tt(n,e,t){return Math.max(e,Math.min(t,n))}function p1(n,e){return(n%e+e)%e}function If(n,e,t){return(1-t)*n+t*e}function nu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ld(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function m1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function g1(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ld(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Od=class Od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Od.prototype.isVector2=!0;var yt=Od,$t=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],u=i[r+3],h=s[a+0],p=s[a+1],g=s[a+2],w=s[a+3];if(u!==w||l!==h||c!==p||f!==g){let v=l*h+c*p+f*g+u*w;v<0&&(h=-h,p=-p,g=-g,w=-w,v=-v);let m=1-o;if(v<.9995){let S=Math.acos(v),I=Math.sin(S);m=Math.sin(m*S)/I,o=Math.sin(o*S)/I,l=l*m+h*o,c=c*m+p*o,f=f*m+g*o,u=u*m+w*o}else{l=l*m+h*o,c=c*m+p*o,f=f*m+g*o,u=u*m+w*o;let S=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=S,c*=S,f*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],u=s[a],h=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*u+l*p-c*h,e[t+1]=l*g+f*h+c*u-o*p,e[t+2]=c*g+f*p+o*h-l*u,e[t+3]=f*g-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),u=o(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*f*u+c*p*g,this._y=c*p*u-h*f*g,this._z=c*f*g+h*p*u,this._w=c*f*u-h*p*g;break;case"YXZ":this._x=h*f*u+c*p*g,this._y=c*p*u-h*f*g,this._z=c*f*g-h*p*u,this._w=c*f*u+h*p*g;break;case"ZXY":this._x=h*f*u-c*p*g,this._y=c*p*u+h*f*g,this._z=c*f*g+h*p*u,this._w=c*f*u-h*p*g;break;case"ZYX":this._x=h*f*u-c*p*g,this._y=c*p*u+h*f*g,this._z=c*f*g-h*p*u,this._w=c*f*u+h*p*g;break;case"YZX":this._x=h*f*u+c*p*g,this._y=c*p*u+h*f*g,this._z=c*f*g-h*p*u,this._w=c*f*u-h*p*g;break;case"XZY":this._x=h*f*u-c*p*g,this._y=c*p*u-h*f*g,this._z=c*f*g+h*p*u,this._w=c*f*u+h*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],u=t[10],h=i+o+u;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kd=class kd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*f,this.y=i+l*f+o*c-s*u,this.z=r+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Pf.copy(this).projectOnVector(e),this.sub(Pf)}reflect(e){return this.sub(Pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kd.prototype.isVector3=!0;var V=kd,Pf=new V,Rm=new $t,Bd=class Bd{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],u=i[7],h=i[2],p=i[5],g=i[8],w=r[0],v=r[3],m=r[6],S=r[1],I=r[4],C=r[7],P=r[2],M=r[5],x=r[8];return s[0]=a*w+o*S+l*P,s[3]=a*v+o*I+l*M,s[6]=a*m+o*C+l*x,s[1]=c*w+f*S+u*P,s[4]=c*v+f*I+u*M,s[7]=c*m+f*C+u*x,s[2]=h*w+p*S+g*P,s[5]=h*v+p*I+g*M,s[8]=h*m+p*C+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=f*a-o*c,h=o*l-f*s,p=c*s-a*l,g=t*u+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=u*w,e[1]=(r*c-f*i)*w,e[2]=(o*i-r*a)*w,e[3]=h*w,e[4]=(f*t-r*l)*w,e[5]=(r*s-o*t)*w,e[6]=p*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lf.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lf.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bd.prototype.isMatrix3=!0;var tt=Bd,Lf=new tt,Cm=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Im=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function x1(){let n={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Vt&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(r.r=$a(r.r),r.g=$a(r.g),r.b=$a(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?Ho:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ws]:{primaries:e,whitePoint:i,transfer:Ho,toXYZ:Cm,fromXYZ:Im,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:Cm,fromXYZ:Im,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}var vt=x1();function kr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $a(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Oa,eh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Oa===void 0&&(Oa=qo("canvas")),Oa.width=e.width,Oa.height=e.height;let r=Oa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Oa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=kr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kr(t[i]/255)*255):t[i]=kr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},v1=0,eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=pl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Df(r[a].image)):s.push(Df(r[a]))}else s=Df(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Df(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var _1=0,Nf=new V,Bn=class n extends pr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ur,r=ur,s=kn,a=vr,o=wi,l=bi,c=n.DEFAULT_ANISOTROPY,f=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=pl(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nf).x}get height(){return this.source.getSize(Nf).y}get depth(){return this.source.getSize(Nf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=vd;Bn.DEFAULT_ANISOTROPY=1;var zd=class zd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],u=l[8],h=l[1],p=l[5],g=l[9],w=l[2],v=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-w)<.01&&Math.abs(g-v)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+w)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,C=(p+1)/2,P=(m+1)/2,M=(f+h)/4,x=(u+w)/4,A=(g+v)/4;return I>C&&I>P?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=M/i,s=x/i):C>P?C<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(C),i=M/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=x/s,r=A/s),this.set(i,r,s,t),this}let S=Math.sqrt((v-g)*(v-g)+(u-w)*(u-w)+(h-f)*(h-f));return Math.abs(S)<.001&&(S=1),this.x=(v-g)/S,this.y=(u-w)/S,this.z=(h-f)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};zd.prototype.isVector4=!0;var Kt=zd,th=class extends pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Bn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends th{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xo=class extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nh=class extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var vh=class vh{constructor(e,t,i,r,s,a,o,l,c,f,u,h,p,g,w,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,u,h,p,g,w,v)}set(e,t,i,r,s,a,o,l,c,f,u,h,p,g,w,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=u,m[14]=h,m[3]=p,m[7]=g,m[11]=w,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ka.setFromMatrixColumn(e,0).length(),s=1/ka.setFromMatrixColumn(e,1).length(),a=1/ka.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let h=a*f,p=a*u,g=o*f,w=o*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=h-w*c,t[9]=-o*l,t[2]=w-h*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*f,p=l*u,g=c*f,w=c*u;t[0]=h+w*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=w+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*f,p=l*u,g=c*f,w=c*u;t[0]=h-w*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=w-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*f,p=a*u,g=o*f,w=o*u;t[0]=l*f,t[4]=g*c-p,t[8]=h*c+w,t[1]=l*u,t[5]=w*c+h,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*f,t[4]=w-h*u,t[8]=g*u+p,t[1]=u,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*u+g,t[10]=h-w*u}else if(e.order==="XZY"){let h=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=h*u+w,t[5]=a*f,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*f,t[10]=w*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y1,e,b1)}lookAt(e,t,i){let r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),us.crossVectors(i,gi),us.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),us.crossVectors(i,gi)),us.normalize(),xc.crossVectors(gi,us),r[0]=us.x,r[4]=xc.x,r[8]=gi.x,r[1]=us.y,r[5]=xc.y,r[9]=gi.y,r[2]=us.z,r[6]=xc.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],u=i[5],h=i[9],p=i[13],g=i[2],w=i[6],v=i[10],m=i[14],S=i[3],I=i[7],C=i[11],P=i[15],M=r[0],x=r[4],A=r[8],B=r[12],D=r[1],k=r[5],Z=r[9],z=r[13],q=r[2],$=r[6],ne=r[10],X=r[14],re=r[3],J=r[7],se=r[11],Ce=r[15];return s[0]=a*M+o*D+l*q+c*re,s[4]=a*x+o*k+l*$+c*J,s[8]=a*A+o*Z+l*ne+c*se,s[12]=a*B+o*z+l*X+c*Ce,s[1]=f*M+u*D+h*q+p*re,s[5]=f*x+u*k+h*$+p*J,s[9]=f*A+u*Z+h*ne+p*se,s[13]=f*B+u*z+h*X+p*Ce,s[2]=g*M+w*D+v*q+m*re,s[6]=g*x+w*k+v*$+m*J,s[10]=g*A+w*Z+v*ne+m*se,s[14]=g*B+w*z+v*X+m*Ce,s[3]=S*M+I*D+C*q+P*re,s[7]=S*x+I*k+C*$+P*J,s[11]=S*A+I*Z+C*ne+P*se,s[15]=S*B+I*z+C*X+P*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],u=e[6],h=e[10],p=e[14],g=e[3],w=e[7],v=e[11],m=e[15],S=l*p-c*h,I=o*p-c*u,C=o*h-l*u,P=a*p-c*f,M=a*h-l*f,x=a*u-o*f;return t*(w*S-v*I+m*C)-i*(g*S-v*P+m*M)+r*(g*I-w*P+m*x)-s*(g*C-w*M+v*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],u=e[9],h=e[10],p=e[11],g=e[12],w=e[13],v=e[14],m=e[15],S=t*o-i*a,I=t*l-r*a,C=t*c-s*a,P=i*l-r*o,M=i*c-s*o,x=r*c-s*l,A=f*w-u*g,B=f*v-h*g,D=f*m-p*g,k=u*v-h*w,Z=u*m-p*w,z=h*m-p*v,q=S*z-I*Z+C*k+P*D-M*B+x*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/q;return e[0]=(o*z-l*Z+c*k)*$,e[1]=(r*Z-i*z-s*k)*$,e[2]=(w*x-v*M+m*P)*$,e[3]=(h*M-u*x-p*P)*$,e[4]=(l*D-a*z-c*B)*$,e[5]=(t*z-r*D+s*B)*$,e[6]=(v*C-g*x-m*I)*$,e[7]=(f*x-h*C+p*I)*$,e[8]=(a*Z-o*D+c*A)*$,e[9]=(i*D-t*Z-s*A)*$,e[10]=(g*M-w*C+m*S)*$,e[11]=(u*C-f*M-p*S)*$,e[12]=(o*B-a*k-l*A)*$,e[13]=(t*k-i*B+r*A)*$,e[14]=(w*I-g*P-v*S)*$,e[15]=(f*P-u*I+h*S)*$,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,u=o+o,h=s*c,p=s*f,g=s*u,w=a*f,v=a*u,m=o*u,S=l*c,I=l*f,C=l*u,P=i.x,M=i.y,x=i.z;return r[0]=(1-(w+m))*P,r[1]=(p+C)*P,r[2]=(g-I)*P,r[3]=0,r[4]=(p-C)*M,r[5]=(1-(h+m))*M,r[6]=(v+S)*M,r[7]=0,r[8]=(g+I)*x,r[9]=(v-S)*x,r[10]=(1-(h+w))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=ka.set(r[0],r[1],r[2]).length(),o=ka.set(r[4],r[5],r[6]).length(),l=ka.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ji.copy(this);let c=1/a,f=1/o,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=f,Ji.elements[5]*=f,Ji.elements[6]*=f,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,t.setFromRotationMatrix(Ji),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Di,l=!1){let c=this.elements,f=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r),g,w;if(l)g=s/(a-s),w=a*s/(a-s);else if(o===Di)g=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===Wo)g=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Di,l=!1){let c=this.elements,f=2/(t-e),u=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r),g,w;if(l)g=1/(a-s),w=a/(a-s);else if(o===Di)g=-2/(a-s),w=-(a+s)/(a-s);else if(o===Wo)g=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};vh.prototype.isMatrix4=!0;var Bt=vh,ka=new V,Ji=new Bt,y1=new V(0,0,0),b1=new V(1,1,1),us=new V,xc=new V,gi=new V,Pm=new Bt,Lm=new $t,ms=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],u=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Pm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lm.setFromEuler(this),this.setFromQuaternion(Lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ms.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},w1=0,Dm=new V,Ba=new $t,Lr=new Bt,vc=new V,ko=new V,S1=new V,M1=new $t,Nm=new V(1,0,0),Um=new V(0,1,0),Fm=new V(0,0,1),Om={type:"added"},T1={type:"removed"},za={type:"childadded",child:null},Uf={type:"childremoved",child:null},Ff=!0,Of=!0,mr=class n extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=pl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ms,i=new $t,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new tt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Ff,this.matrixWorldAutoUpdate=Of,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ba.setFromAxisAngle(e,t),this.quaternion.multiply(Ba),this}rotateOnWorldAxis(e,t){return Ba.setFromAxisAngle(e,t),this.quaternion.premultiply(Ba),this}rotateX(e){return this.rotateOnAxis(Nm,e)}rotateY(e){return this.rotateOnAxis(Um,e)}rotateZ(e){return this.rotateOnAxis(Fm,e)}translateOnAxis(e,t){return Dm.copy(e).applyQuaternion(this.quaternion),this.position.add(Dm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nm,e)}translateY(e){return this.translateOnAxis(Um,e)}translateZ(e){return this.translateOnAxis(Fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vc.copy(e):vc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lr.lookAt(ko,vc,this.up):Lr.lookAt(vc,ko,this.up),this.quaternion.setFromRotationMatrix(Lr),r&&(Lr.extractRotation(r.matrixWorld),Ba.setFromRotationMatrix(Lr),this.quaternion.premultiply(Ba.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Om),za.child=e,this.dispatchEvent(za),za.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T1),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Om),za.child=e,this.dispatchEvent(za),za.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,S1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,M1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),h=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ff}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ff=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Of}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Of=e}};mr.DEFAULT_UP=new V(0,1,0);var Or=class extends mr{constructor(){super(),this.isGroup=!0,this.type="Group"}},A1={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let v=t.getJointPose(w,i),m=this._getHandJoint(c,w);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=f.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Or;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},F0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},Bs={h:0,s:0,l:0};function kf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var It=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=p1(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=kf(a,s,e+1/3),this.g=kf(a,s,e),this.b=kf(a,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=vi){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let i=F0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}copyLinearToSRGB(e){return this.r=$a(e.r),this.g=$a(e.g),this.b=$a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return vt.workingToColorSpace(Zn.copy(this),e),Math.round(Tt(Zn.r*255,0,255))*65536+Math.round(Tt(Zn.g*255,0,255))*256+Math.round(Tt(Zn.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Zn.copy(this),t);let i=Zn.r,r=Zn.g,s=Zn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=vi){vt.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,i=Zn.g,r=Zn.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(Bs),$i.s===0&&($i.h=Bs.h),Bs.s===0&&(Bs.h=$i.h);let i=If($i.h,Bs.h,t),r=If($i.s,Bs.s,t),s=If($i.l,Bs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new It;It.NAMES=F0;var Yo=class extends mr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ms,this.environmentIntensity=1,this.environmentRotation=new ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ki=new V,Dr=new V,Bf=new V,Nr=new V,Va=new V,Ga=new V,km=new V,zf=new V,Vf=new V,Gf=new V,Hf=new Kt,Wf=new Kt,qf=new Kt,Zo=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ki.subVectors(e,t),r.cross(Ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ki.subVectors(r,t),Dr.subVectors(i,t),Bf.subVectors(e,t);let a=Ki.dot(Ki),o=Ki.dot(Dr),l=Ki.dot(Bf),c=Dr.dot(Dr),f=Dr.dot(Bf),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let h=1/u,p=(c*l-o*f)*h,g=(a*f-o*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Nr)===null?!1:Nr.x>=0&&Nr.y>=0&&Nr.x+Nr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Nr.x),l.addScaledVector(a,Nr.y),l.addScaledVector(o,Nr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Hf.setScalar(0),Wf.setScalar(0),qf.setScalar(0),Hf.fromBufferAttribute(e,t),Wf.fromBufferAttribute(e,i),qf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Hf,s.x),a.addScaledVector(Wf,s.y),a.addScaledVector(qf,s.z),a}static isFrontFacing(e,t,i,r){return Ki.subVectors(i,t),Dr.subVectors(e,t),Ki.cross(Dr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Dr.subVectors(this.a,this.b),Ki.cross(Dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Va.subVectors(r,i),Ga.subVectors(s,i),zf.subVectors(e,i);let l=Va.dot(zf),c=Ga.dot(zf);if(l<=0&&c<=0)return t.copy(i);Vf.subVectors(e,r);let f=Va.dot(Vf),u=Ga.dot(Vf);if(f>=0&&u<=f)return t.copy(r);let h=l*u-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Va,a);Gf.subVectors(e,s);let p=Va.dot(Gf),g=Ga.dot(Gf);if(g>=0&&p<=g)return t.copy(s);let w=p*c-l*g;if(w<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Ga,o);let v=f*g-p*u;if(v<=0&&u-f>=0&&p-g>=0)return km.subVectors(s,r),o=(u-f)/(u-f+(p-g)),t.copy(r).addScaledVector(km,o);let m=1/(v+w+h);return a=w*m,o=h*m,t.copy(i).addScaledVector(Va,a).addScaledVector(Ga,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ji):ji.fromBufferAttribute(s,a),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_c.copy(i.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Bo),yc.subVectors(this.max,Bo),Ha.subVectors(e.a,Bo),Wa.subVectors(e.b,Bo),qa.subVectors(e.c,Bo),!Xf(E1,Ha,Wa,qa,yc)))return!1;fs.subVectors(Wa,Ha),ds.subVectors(qa,Wa),zs.subVectors(Ha,qa);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-zs.z,zs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,zs.z,0,-zs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-zs.y,zs.x,0];return Xf(t,Ha,Wa,qa,yc)?(bc.crossVectors(fs,ds),t=[bc.x,bc.y,bc.z],Xf(t,Ha,Wa,qa,yc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ur=[new V,new V,new V,new V,new V,new V,new V,new V],ji=new V,_c=new gs,Ha=new V,Wa=new V,qa=new V,fs=new V,ds=new V,zs=new V,Bo=new V,yc=new V,bc=new V,Vs=new V,E1=[1,0,0,0,1,0,0,0,1];function Xf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Vs.fromArray(n,s);let o=r.x*Math.abs(Vs.x)+r.y*Math.abs(Vs.y)+r.z*Math.abs(Vs.z),l=e.dot(Vs),c=t.dot(Vs),f=i.dot(Vs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var vn=new V,wc=new yt,R1=0,_n=class extends pr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:R1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=P0,this.updateRanges=[],this.gpuType=Fi,this.version=0,this._normalizationScale=e!==void 0?Ld(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wc.fromBufferAttribute(this,t),wc.applyMatrix3(e),this.setXY(t,wc.x,wc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):m1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):g1(e,this.array)}};var Jo=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $o=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ni=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},C1=new gs,zo=new V,Yf=new V,io=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):C1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Yf)),this.expandByPoint(zo.copy(e.center).sub(Yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},I1=0,Li=new Bt,Zf=new mr,Xa=new V,xi=new gs,Vo=new gs,cr=new V,Sc=new V,Mc=new V,Ui=class n extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I1++}),this.uuid=pl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(u1(e)?$o:Jo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,i){return Li.makeTranslation(e,t,i),this.applyMatrix4(Li),this}scale(e,t,i){return Li.makeScale(e,t,i),this.applyMatrix4(Li),this}lookAt(e){return Zf.lookAt(e),Zf.updateMatrix(),this.applyMatrix4(Zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xa).negate(),this.translate(Xa.x,Xa.y,Xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ni(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];xi.setFromBufferAttribute(s),this.morphTargetsRelative?(Sc.addVectors(this.boundingBox.min,xi.min),Mc.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Sc),this.boundingBox.expandByPoint(Mc)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new io);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Vo.setFromBufferAttribute(o),this.morphTargetsRelative?(Sc.addVectors(xi.min,Vo.min),Mc.addVectors(xi.max,Vo.max),xi.expandByPoint(Sc),xi.expandByPoint(Mc)):(xi.expandByPoint(Vo.min),xi.expandByPoint(Vo.max))}xi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)cr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(cr));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)cr.fromBufferAttribute(o,c),l&&(Xa.fromBufferAttribute(e,c),cr.add(Xa)),r=Math.max(r,i.distanceToSquared(cr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,l[B]=new V;let f=new V,u=new V,h=new V,p=new yt,g=new yt,w=new yt,v=new V,m=new V;function S(B,D,k){c[B]=c[D]=c[k]=1,f.fromBufferAttribute(i,B),u.fromBufferAttribute(i,D),h.fromBufferAttribute(i,k),p.fromBufferAttribute(s,B),g.fromBufferAttribute(s,D),w.fromBufferAttribute(s,k),u.sub(f),h.sub(f),g.sub(p),w.sub(p);let Z=1/(g.x*w.y-w.x*g.y);isFinite(Z)&&(v.copy(u).multiplyScalar(w.y).addScaledVector(h,-g.y).multiplyScalar(Z),m.copy(h).multiplyScalar(g.x).addScaledVector(u,-w.x).multiplyScalar(Z),o[B].add(v),o[D].add(v),o[k].add(v),l[B].add(m),l[D].add(m),l[k].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let B=0,D=I.length;B<D;++B){let k=I[B],Z=k.start,z=k.count;for(let q=Z,$=Math.min(e.count,Z+z);q<$;q+=3)S(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let C=new V,P=new V,M=new V,x=new V;function A(B){M.fromBufferAttribute(r,B),x.copy(M);let D=o[B];C.copy(D),C.sub(M.multiplyScalar(M.dot(D))).normalize(),C.lengthSq()===0&&(Math.abs(x.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(x,C).normalize()),P.crossVectors(x,D);let Z=P.dot(l[B])<0?-1:1;a.setXYZW(B,C.x,C.y,C.z,Z)}for(let B=0,D=i.count;B<D;++B)c[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,f=new V,u=new V;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),w=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,v),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,v),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),f.subVectors(a,s),u.subVectors(r,s),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cr.fromBufferAttribute(e,t),cr.normalize(),e.setXYZ(t,cr.x,cr.y,cr.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,u=o.normalized,h=new c.constructor(l.length*f),p=0,g=0;for(let w=0,v=l.length;w<v;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*f;for(let m=0;m<f;m++)h[g++]=c[p++]}return new _n(h,f,u)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,u=c.length;f<u;f++){let h=c[f],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let u=0,h=c.length;u<h;u++){let p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],u=s[c];for(let h=0,p=u.length;h<p;h++)f.push(u[h].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jf=new V,P1=new V,L1=new tt,Qi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Jf.subVectors(i,t).cross(P1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Jf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||L1.getNormalMatrix(e),r=this.coplanarPoint(Jf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},D1=0,qs=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=pl(),this.name="",this.type="Material",this.blending=lo,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ld,this.blendDst=cd,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hc,this.stencilZFail=Hc,this.stencilZPass=Hc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new It().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Qi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fr=new V,$f=new V,Tc=new V,Ac=new V,Ko=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fr.copy(this.origin).addScaledVector(this.direction,t),Fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$f.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ac.copy(this.origin).sub($f);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Tc),o=Ac.dot(this.direction),l=-Ac.dot(Tc),c=Ac.lengthSq(),f=Math.abs(1-a*a),u,h,p,g;if(f>0)if(u=a*l-o,h=a*o-l,g=s*f,u>=0)if(h>=-g)if(h<=g){let w=1/f;u*=w,h*=w,p=u*(u+a*h+2*o)+h*(a*u+h+2*l)+c}else h=s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h=-s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-g?(u=Math.max(0,-(-a*s+o)),h=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c):h<=g?(u=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(u=Math.max(0,-(a*s+o)),h=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+h*(h+2*l)+c);else h=a>0?-s:s,u=Math.max(0,-(a*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($f).addScaledVector(Tc,h),p}intersectSphere(e,t){if(e.radius<0)return null;Fr.subVectors(e.center,this.origin);let i=Fr.dot(this.direction),r=Fr.dot(Fr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),f>=0?(s=(e.min.y-h.y)*f,a=(e.max.y-h.y)*f):(s=(e.max.y-h.y)*f,a=(e.min.y-h.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,u=e.x-a.x,h=e.y-a.y,p=e.z-a.z,g=t.x-a.x,w=t.y-a.y,v=t.z-a.z,m=i.x-a.x,S=i.y-a.y,I=i.z-a.z,C=Math.abs(l),P=Math.abs(c),M=Math.abs(f),x,A,B,D,k,Z,z,q,$,ne,X,re;if(C>=P&&C>=M?(B=l,Z=u,$=g,re=m,l>=0?(x=c,A=f,D=h,k=p,z=w,q=v,ne=S,X=I):(x=f,A=c,D=p,k=h,z=v,q=w,ne=I,X=S)):P>=M?(B=c,Z=h,$=w,re=S,c>=0?(x=f,A=l,D=p,k=u,z=v,q=g,ne=I,X=m):(x=l,A=f,D=u,k=p,z=g,q=v,ne=m,X=I)):(B=f,Z=p,$=v,re=I,f>=0?(x=l,A=c,D=u,k=h,z=g,q=w,ne=m,X=S):(x=c,A=l,D=h,k=u,z=w,q=g,ne=S,X=m)),B===0)return null;let J=x/B,se=A/B,Ce=1/B,De=D-J*Z,st=k-se*Z,te=z-J*$,we=q-se*$,Ne=ne-J*re,We=X-se*re,Me=Ne*we-We*te,nt=De*We-st*Ne,cn=te*st-we*De;if(r){if(Me<0||nt<0||cn<0)return null}else if((Me<0||nt<0||cn<0)&&(Me>0||nt>0||cn>0))return null;let Ye=Me+nt+cn;if(Ye===0)return null;let Dt=Ce*(Me*Z+nt*$+cn*re);return(Ye>0?Dt<0:Dt>0)?null:this.at(Dt/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xs=class extends qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ms,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bm=new Bt,Gs=new Ko,Ec=new io,zm=new V,Rc=new V,Cc=new V,Ic=new V,Vm=new V,Gm=new V,Hm=new V,Pc=new yt,Lc=new yt,Dc=new yt,Kf=new Kt,Nc=new Kt,Wm=new V,Uc=new V,at=class extends mr{constructor(e=new Ui,t=new Xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){Nc.setScalar(0);for(let c=0,f=a.length;c<f;c++){let u=l[c];u!==0&&(Kf.fromBufferAttribute(a[c],t),o?Nc.addScaledVector(Kf,u):Nc.addScaledVector(Kf.sub(i),u))}i.add(Nc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ec.copy(i.boundingSphere),Ec.applyMatrix4(s),Gs.copy(e.ray).recast(e.near),!(Ec.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Ec,zm)===null||Gs.origin.distanceToSquared(zm)>(e.far-e.near)**2))&&(Bm.copy(s).invert(),Gs.copy(e.ray).applyMatrix4(Bm),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,h=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,w=h.length;g<w;g++){let v=h[g],m=a[v.materialIndex],S=Math.max(v.start,p.start),I=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let C=S,P=I;C<P;C+=3){let M=o.getX(C),x=o.getX(C+1),A=o.getX(C+2);r=Fc(this,m,e,i,c,f,u,M,x,A),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let v=g,m=w;v<m;v+=3){let S=o.getX(v),I=o.getX(v+1),C=o.getX(v+2);r=Fc(this,a,e,i,c,f,u,S,I,C),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,w=h.length;g<w;g++){let v=h[g],m=a[v.materialIndex],S=Math.max(v.start,p.start),I=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let C=S,P=I;C<P;C+=3){let M=C,x=C+1,A=C+2;r=Fc(this,m,e,i,c,f,u,M,x,A),r&&(r.faceIndex=Math.floor(C/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let v=g,m=w;v<m;v+=3){let S=v,I=v+1,C=v+2;r=Fc(this,a,e,i,c,f,u,S,I,C),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function N1(n,e,t,i,r,s,a,o){let l;if(e.side===ti?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===bs,o),l===null)return null;Uc.copy(o),Uc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Uc);return c<t.near||c>t.far?null:{distance:c,point:Uc.clone(),object:n}}function Fc(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Rc),n.getVertexAttribute("position",l,Cc),n.getVertexAttribute("position",c,Ic);let f=N1(n,e,t,i,Rc,Cc,Ic,Wm);if(f){let u=new V;Zo.getBarycoord(Wm,Rc,Cc,Ic,u),r&&(n.getVertexAttribute("uv",o,Pc),n.getVertexAttribute("uv",l,Lc),n.getVertexAttribute("uv",c,Dc),f.uv=new yt().addScaledVector(Pc,u.x).addScaledVector(Lc,u.y).addScaledVector(Dc,u.z)),s&&(n.getVertexAttribute("uv1",o,Pc),n.getVertexAttribute("uv1",l,Lc),n.getVertexAttribute("uv1",c,Dc),f.uv1=new yt().addScaledVector(Pc,u.x).addScaledVector(Lc,u.y).addScaledVector(Dc,u.z)),a&&(n.getVertexAttribute("normal",o,Vm),n.getVertexAttribute("normal",l,Gm),n.getVertexAttribute("normal",c,Hm),f.normal=new V().addScaledVector(Vm,u.x).addScaledVector(Gm,u.y).addScaledVector(Hm,u.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new V,materialIndex:0};Zo.getNormal(Rc,Cc,Ic,h.normal),f.face=h,f.barycoord=u}return f}var ro=class extends Bn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=an,f=an,u,h){super(null,a,o,l,c,f,r,s,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hs=new io,U1=new yt(.5,.5),Oc=new V,Ys=class{constructor(e=new Qi,t=new Qi,i=new Qi,r=new Qi,s=new Qi,a=new Qi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Di,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],u=s[5],h=s[6],p=s[7],g=s[8],w=s[9],v=s[10],m=s[11],S=s[12],I=s[13],C=s[14],P=s[15];if(r[0].setComponents(c-a,p-f,m-g,P-S).normalize(),r[1].setComponents(c+a,p+f,m+g,P+S).normalize(),r[2].setComponents(c+o,p+u,m+w,P+I).normalize(),r[3].setComponents(c-o,p-u,m-w,P-I).normalize(),i)r[4].setComponents(l,h,v,C).normalize(),r[5].setComponents(c-l,p-h,m-v,P-C).normalize();else if(r[4].setComponents(c-l,p-h,m-v,P-C).normalize(),t===Di)r[5].setComponents(c+l,p+h,m+v,P+C).normalize();else if(t===Wo)r[5].setComponents(l,h,v,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=U1.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Oc.x=r.normal.x>0?e.max.x:e.min.x,Oc.y=r.normal.y>0?e.max.y:e.min.y,Oc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qm=new Bt,ih=class n{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];qm.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ys),i[r].setFromProjectionMatrix(qm,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ys),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var jo=class extends Bn{constructor(e=[],t=Vr,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xs=class extends Bn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Br=class extends Bn{constructor(e,t,i=er,r,s,a,o=an,l=an,c,f=dr,u=1){if(f!==dr&&f!==_r)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qo=class extends Br{constructor(e,t=er,i=Vr,r,s,a=an,o=an,l,c=dr){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},el=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},so=class n extends Ui{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],u=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ni(c,3)),this.setAttribute("normal",new Ni(f,3)),this.setAttribute("uv",new Ni(u,2));function g(w,v,m,S,I,C,P,M,x,A,B){let D=C/x,k=P/A,Z=C/2,z=P/2,q=M/2,$=x+1,ne=A+1,X=0,re=0,J=new V;for(let se=0;se<ne;se++){let Ce=se*k-z;for(let De=0;De<$;De++){let st=De*D-Z;J[w]=st*S,J[v]=Ce*I,J[m]=q,c.push(J.x,J.y,J.z),J[w]=0,J[v]=0,J[m]=M>0?1:-1,f.push(J.x,J.y,J.z),u.push(De/x),u.push(1-se/A),X+=1}}for(let se=0;se<A;se++)for(let Ce=0;Ce<x;Ce++){let De=h+Ce+$*se,st=h+Ce+$*(se+1),te=h+(Ce+1)+$*(se+1),we=h+(Ce+1)+$*se;l.push(De,st,we),l.push(st,te,we),re+=6}o.addGroup(p,re,B),p+=re,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var tl=class n extends Ui{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,u=e/o,h=t/l,p=[],g=[],w=[],v=[];for(let m=0;m<f;m++){let S=m*h-a;for(let I=0;I<c;I++){let C=I*u-s;g.push(C,-S,0),w.push(0,0,1),v.push(I/o),v.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let I=S+c*m,C=S+c*(m+1),P=S+1+c*(m+1),M=S+1+c*m;p.push(I,C,M),p.push(C,P,M)}this.setIndex(p),this.setAttribute("position",new Ni(g,3)),this.setAttribute("normal",new Ni(w,3)),this.setAttribute("uv",new Ni(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function js(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Xm(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Xm(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Jn(n){let e={};for(let t=0;t<n.length;t++){let i=js(n[t]);for(let r in i)e[r]=i[r]}return e}function Xm(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function F1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var O0={clone:js,merge:Jn},O1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gr=class extends qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O1,this.fragmentShader=k1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=F1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new It().setHex(r.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},zr=class extends gr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var rh=class extends qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=S0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var vs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ah=class extends vs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qf,endingEnd:Qf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ed:s=e,o=2*t-i;break;case td:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ed:a=e,l=2*i-t;break;case td:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),w=g*g,v=w*g,m=-h*v+2*h*w-h*g,S=(1+h)*v+(-1.5-2*h)*w+(-.5+h)*g+1,I=(-1-p)*v+(1.5+p)*w+.5*g,C=p*v-p*w;for(let P=0;P!==o;++P)s[P]=m*a[f+P]+S*a[c+P]+I*a[l+P]+C*a[u+P];return s}},oh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),u=1-f;for(let h=0;h!==o;++h)s[h]=a[c+h]*u+a[l+h]*f;return s}},lh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ch=class extends vs{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,u=this.outTangents;if(!f||!u){let g=(i-t)/(r-t),w=1-g;for(let v=0;v!==o;++v)s[v]=a[c+v]*w+a[l+v]*g;return s}let h=o*2,p=e-1;for(let g=0;g!==o;++g){let w=a[c+g],v=a[l+g],m=p*h+g*2,S=u[m],I=u[m+1],C=e*h+g*2,P=f[C],M=f[C+1],x=z1(i,t,S,P,r);s[g]=k0(x,w,I,M,v)}return s}};function k0(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function B1(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function z1(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=k0(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=B1(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var yi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),kc(e.settings)&&(i.settings={inTangents:Ya(e.settings.inTangents,Array),outTangents:Ya(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ch(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Go:t=this.InterpolantFactoryMethodDiscrete;break;case jc:t=this.InterpolantFactoryMethodLinear;break;case Gc:t=this.InterpolantFactoryMethodSmooth;break;case jf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Go;case this.InterpolantFactoryMethodLinear:return jc;case this.InterpolantFactoryMethodSmooth:return Gc;case this.InterpolantFactoryMethodBezier:return jf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;kc(this.settings)&&(Ym(this.settings.inTangents,e),Ym(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;kc(this.settings)&&(Zm(this.settings.inTangents,e),Zm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Je("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Je("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&d1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){Je("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*i,h=u-i,p=u+i;for(let g=0;g!==i;++g){let w=t[u+g];if(w!==t[h+g]||w!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*i,h=a*i;for(let p=0;p!==i;++p)t[h+p]=t[u+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,kc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ym(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Zm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}yi.prototype.ValueTypeName="";yi.prototype.TimeBufferType=Float32Array;yi.prototype.ValueBufferType=Float32Array;yi.prototype.DefaultInterpolation=jc;var _s=class extends yi{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Go;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var hh=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}};hh.prototype.ValueTypeName="color";var uh=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}};uh.prototype.ValueTypeName="number";var fh=class extends vs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)$t.slerpFlat(s,0,a,c-o,a,c,l);return s}},nl=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new fh(this.times,this.values,this.getValueSize(),e)}};nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends yi{constructor(e,t,i){super(e,t,i)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Go;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var dh=class extends yi{constructor(e,t,i,r){super(e,t,i,r)}};dh.prototype.ValueTypeName="vector";var ph=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=c.length;u<h;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},B0=new ph,mh=class{constructor(e){this.manager=e!==void 0?e:B0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bc=new V,zc=new $t,hr=new V,il=class extends mr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bc,zc,hr),hr.x===1&&hr.y===1&&hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,hr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Bc,zc,hr),hr.x===1&&hr.y===1&&hr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bc,zc,hr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ps=new V,Jm=new yt,$m=new yt,ei=class extends il{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qc*2*Math.atan(Math.tan(Cf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,Jm,$m),t.subVectors($m,Jm)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gh=class extends il{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Za=-90,Ja=1,ao=class extends mr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ei(Za,Ja,e,t);r.layers=this.layers,this.add(r);let s=new ei(Za,Ja,e,t);s.layers=this.layers,this.add(s);let a=new ei(Za,Ja,e,t);a.layers=this.layers,this.add(a);let o=new ei(Za,Ja,e,t);o.layers=this.layers,this.add(o);let l=new ei(Za,Ja,e,t);l.layers=this.layers,this.add(l);let c=new ei(Za,Ja,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},xh=class extends ei{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nd="\\[\\]\\.:\\/",V1=new RegExp("["+Nd+"]","g"),Ud="[^"+Nd+"]",G1="[^"+Nd.replace("\\.","")+"]",H1=/((?:WC+[\/:])*)/.source.replace("WC",Ud),W1=/(WCOD+)?/.source.replace("WCOD",G1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ud),X1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ud),Y1=new RegExp("^"+H1+W1+q1+X1+"$"),Z1=["material","materials","bones","map"],Vc=["__proto__","constructor","prototype"],nd=class{constructor(e,t,i){let r=i||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(V1,"")}static parseTrackName(e){let t=Y1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Z1.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vc.includes(i)||Vc.includes(t.objectIndex)||Vc.includes(r)||Vc.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=nd;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bT=new Float32Array(1);var Km=new Bt,rl=class{constructor(e,t,i=0,r=1/0){this.ray=new Ko(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Km.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Km),this}intersectObject(e,t=!0,i=[]){return id(e,this,i,t),i.sort(jm),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)id(e[r],this,i,t);return i.sort(jm),i}};function jm(n,e){return n.distance-e.distance}function id(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)id(s[a],e,t,!0)}}var Vd=class Vd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Vd.prototype.isMatrix2=!0;var rd=Vd;function Fd(n,e,t,i){let r=J1(i);switch(t){case Md:return n*e;case Ad:return n*e/r.components*r.byteLength;case Sh:return n*e/r.components*r.byteLength;case Ss:return n*e*2/r.components*r.byteLength;case Mh:return n*e*2/r.components*r.byteLength;case Td:return n*e*3/r.components*r.byteLength;case wi:return n*e*4/r.components*r.byteLength;case Th:return n*e*4/r.components*r.byteLength;case ll:case cl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:case Ch:return Math.max(n,16)*Math.max(e,8)/4;case Ah:case Rh:return Math.max(n,8)*Math.max(e,8)/2;case Ih:case Ph:case Dh:case Nh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Lh:case fl:case Uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case kh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case zh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Wh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Zh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Jh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case $h:case Kh:case jh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qh:case eu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case dl:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J1(n){switch(n){case bi:case yd:return{byteLength:1,components:1};case co:case bd:case tr:return{byteLength:2,components:1};case bh:case wh:return{byteLength:2,components:4};case er:case yh:case Fi:return{byteLength:4,components:1};case wd:case Sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function og(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function K1(n){let e=new WeakMap;function t(l,c){let f=l.array,u=l.usage,h=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,u),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,f){let u=c.array,h=c.updateRanges;if(n.bindBuffer(f,l),h.length===0)n.bufferSubData(f,0,u);else{h.sort(r);let p=0;for(let g=1;g<h.length;g++){let w=h[p],v=h[g];v.start<=w.start+w.count+1?w.count=Math.max(w.count,v.start+v.count-w.start):(++p,h[p]=v)}h.length=p+1;for(let g=0,w=h.length;g<w;g++){let v=h[g];n.bufferSubData(f,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var j1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q1=`#ifdef USE_ALPHAHASH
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
#endif`,e_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,t_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,r_=`#ifdef USE_AOMAP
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
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a_=`#ifdef USE_BATCHING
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
#endif`,o_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,__=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,y_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,b_=`#define PI 3.141592653589793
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
} // validated`,w_=`vec3 transformedNormal = objectNormal;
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
#endif`,S_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E_="gl_FragColor = linearToOutputTexel( gl_FragColor );",R_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k_=`#ifdef USE_GRADIENTMAP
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
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,H_=`#ifdef USE_ANISOTROPY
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
#endif`,W_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z_=`PhysicalMaterial material;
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
#endif`,J_=`uniform sampler2D dfgLUT;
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
}`,$_=`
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
#endif`,K_=`#if defined( RE_IndirectDiffuse )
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
#endif`,j_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Q_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ey=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ny=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oy=`#if defined( USE_POINTS_UV )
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
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,uy=`#if defined( USE_MORPHCOLORS )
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
#endif`,fy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dy=`#ifdef USE_MORPHTARGETS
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
#endif`,py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,my=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yy=`#ifdef USE_NORMALMAP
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
#endif`,by=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,My=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ry=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Py=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ly=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fy=`float getShadowMask() {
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
}`,Oy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ky=`#ifdef USE_SKINNING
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
#endif`,By=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zy=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qy=`#ifdef USE_TRANSMISSION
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
#endif`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jy=`uniform sampler2D t2D;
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
}`,Qy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform float backgroundBlurriness;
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
}`,tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ib=`#include <common>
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
}`,rb=`#if DEPTH_PACKING == 3200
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
}`,sb=`#define DISTANCE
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
}`,ab=`#define DISTANCE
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
}`,ob=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`uniform float scale;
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
}`,hb=`uniform vec3 diffuse;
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
}`,ub=`#include <common>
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
}`,fb=`uniform vec3 diffuse;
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
}`,db=`#define LAMBERT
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
}`,pb=`#define LAMBERT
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
}`,mb=`#define MATCAP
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
}`,gb=`#define MATCAP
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
}`,xb=`#define NORMAL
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
}`,vb=`#define NORMAL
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
}`,_b=`#define PHONG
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
}`,yb=`#define PHONG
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
}`,bb=`#define STANDARD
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
}`,wb=`#define STANDARD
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
}`,Sb=`#define TOON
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
}`,Mb=`#define TOON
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
}`,Tb=`uniform float size;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Rb=`uniform vec3 color;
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
}`,Cb=`uniform float rotation;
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
}`,Ib=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:j1,alphahash_pars_fragment:Q1,alphamap_fragment:e_,alphamap_pars_fragment:t_,alphatest_fragment:n_,alphatest_pars_fragment:i_,aomap_fragment:r_,aomap_pars_fragment:s_,batching_pars_vertex:a_,batching_vertex:o_,begin_vertex:l_,beginnormal_vertex:c_,bsdfs:h_,iridescence_fragment:u_,bumpmap_pars_fragment:f_,clipping_planes_fragment:d_,clipping_planes_pars_fragment:p_,clipping_planes_pars_vertex:m_,clipping_planes_vertex:g_,color_fragment:x_,color_pars_fragment:v_,color_pars_vertex:__,color_vertex:y_,common:b_,defaultnormal_vertex:w_,displacementmap_pars_vertex:S_,displacementmap_vertex:M_,emissivemap_fragment:T_,emissivemap_pars_fragment:A_,colorspace_fragment:E_,colorspace_pars_fragment:R_,envmap_fragment:C_,envmap_common_pars_fragment:I_,envmap_pars_fragment:P_,envmap_pars_vertex:L_,envmap_physical_pars_fragment:H_,envmap_vertex:D_,fog_vertex:N_,fog_pars_vertex:U_,fog_fragment:F_,fog_pars_fragment:O_,gradientmap_pars_fragment:k_,lightmap_pars_fragment:B_,lights_lambert_fragment:z_,lights_lambert_pars_fragment:V_,lights_pars_begin:G_,lights_toon_fragment:W_,lights_toon_pars_fragment:q_,lights_phong_fragment:X_,lights_phong_pars_fragment:Y_,lights_physical_fragment:Z_,lights_physical_pars_fragment:J_,lights_fragment_begin:$_,lights_fragment_maps:K_,lights_fragment_end:j_,lightprobes_pars_fragment:Q_,logdepthbuf_fragment:ey,logdepthbuf_pars_fragment:ty,logdepthbuf_pars_vertex:ny,logdepthbuf_vertex:iy,map_fragment:ry,map_pars_fragment:sy,map_particle_fragment:ay,map_particle_pars_fragment:oy,metalnessmap_fragment:ly,metalnessmap_pars_fragment:cy,morphinstance_vertex:hy,morphcolor_vertex:uy,morphnormal_vertex:fy,morphtarget_pars_vertex:dy,morphtarget_vertex:py,normal_fragment_begin:my,normal_fragment_maps:gy,normal_pars_fragment:xy,normal_pars_vertex:vy,normal_vertex:_y,normalmap_pars_fragment:yy,clearcoat_normal_fragment_begin:by,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Sy,iridescence_pars_fragment:My,opaque_fragment:Ty,packing:Ay,premultiplied_alpha_fragment:Ey,project_vertex:Ry,dithering_fragment:Cy,dithering_pars_fragment:Iy,roughnessmap_fragment:Py,roughnessmap_pars_fragment:Ly,shadowmap_pars_fragment:Dy,shadowmap_pars_vertex:Ny,shadowmap_vertex:Uy,shadowmask_pars_fragment:Fy,skinbase_vertex:Oy,skinning_pars_vertex:ky,skinning_vertex:By,skinnormal_vertex:zy,specularmap_fragment:Vy,specularmap_pars_fragment:Gy,tonemapping_fragment:Hy,tonemapping_pars_fragment:Wy,transmission_fragment:qy,transmission_pars_fragment:Xy,uv_pars_fragment:Yy,uv_pars_vertex:Zy,uv_vertex:Jy,worldpos_vertex:$y,background_vert:Ky,background_frag:jy,backgroundCube_vert:Qy,backgroundCube_frag:eb,cube_vert:tb,cube_frag:nb,depth_vert:ib,depth_frag:rb,distance_vert:sb,distance_frag:ab,equirect_vert:ob,equirect_frag:lb,linedashed_vert:cb,linedashed_frag:hb,meshbasic_vert:ub,meshbasic_frag:fb,meshlambert_vert:db,meshlambert_frag:pb,meshmatcap_vert:mb,meshmatcap_frag:gb,meshnormal_vert:xb,meshnormal_frag:vb,meshphong_vert:_b,meshphong_frag:yb,meshphysical_vert:bb,meshphysical_frag:wb,meshtoon_vert:Sb,meshtoon_frag:Mb,points_vert:Tb,points_frag:Ab,shadow_vert:Eb,shadow_frag:Rb,sprite_vert:Cb,sprite_frag:Ib},xl=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new jo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new so(5,5,5),s=new gr({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Zs});s.uniforms.tEquirect.value=t;let a=new at(r,s),o=t.minFilter;return t.minFilter===vr&&(t.minFilter=kn),new ao(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},su=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ao(1,10,null),this._boxMesh=new at(new so(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Vr||e.mapping===ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=z0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=z0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function au(n,e,t){return new xl(n,{minFilter:vr,generateMipmaps:e,type:tr,colorSpace:Ws,depthBuffer:t})}function uo(n,e,t){return new gr({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:ti,blending:Zs,depthTest:!1,depthWrite:!1})}function z0(n){return uo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V0(n){return uo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Pb=256,G0=256,Lb=512,Wd=class{constructor(e){this._cubeMapGenerator=new su(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(nu(6/s),16),Pb),o=Math.min(2*a,G0),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=au(a,!1,!1),i.texture.minFilter=kn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Db());let h=this._blurMaterial.uniforms;return h.envMap.value=u.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(u.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Vr||e.mapping===ws?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(nu(r),G0),Lb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=au(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Db(){return uo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},br={basic:{uniforms:Jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Jn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Jn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new It(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Jn([Ee.points,Ee.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Jn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Jn([Ee.common,Ee.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Jn([Ee.sprite,Ee.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Jn([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Jn([Ee.lights,Ee.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};br.physical={uniforms:Jn([br.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var iu={r:0,b:0,g:0},Nb=new Bt,lg=new tt;lg.set(-1,0,0,0,1,0,0,0,1);function Ub(n,e,t,i,r,s){let a=new It(0),o=r===!0?0:1,l,c,f=null,u=0,h=null,p=new WeakMap,g=null;function w(P){let M=P.isScene===!0?P.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Vr||x===ws||x===al||x===ol)&&P.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=v(P):M=e.get(M)}return M}function v(P){let M=P.background,x=p.get(P);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(P,x));let A=P.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==A){let B=M.image;if(!(B&&(M.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new Wd(n)),x.renderTarget=g.fromTexture(M,A,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function m(P){let M=!1,x=w(P);x===null?I(a,o):x&&x.isColor&&(I(x,1),M=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(P,M){let x=w(M);x&&x.isCubeTexture?(c===void 0&&(c=new at(new so(1,1,1),new gr({name:"BackgroundCubeMaterial",uniforms:js(br.backgroundCube.uniforms),vertexShader:br.backgroundCube.vertexShader,fragmentShader:br.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Nb.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(lg),c.material.toneMapped=vt.getTransfer(x.colorSpace)!==Vt,(f!==x||u!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,h=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new at(new tl(2,2),new gr({name:"BackgroundMaterial",uniforms:js(br.background.uniforms),vertexShader:br.background.vertexShader,fragmentShader:br.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=vt.getTransfer(x.colorSpace)!==Vt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,h=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function I(P,M){P.getRGB(iu,Dd(n)),t.buffers.color.setClear(iu.r,iu.g,iu.b,M,s)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,M=1){a.set(P),o=M,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,I(a,o)},render:m,addToRenderList:S,dispose:C}}function Fb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,a=!1;function o(k,Z,z,q,$){let ne=!1,X=u(k,q,z,Z);s!==X&&(s=X,c(s.object)),ne=p(k,q,z,$),ne&&g(k,q,z,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,C(k,Z,z,q),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function f(k){return n.deleteVertexArray(k)}function u(k,Z,z,q){let $=q.wireframe===!0,ne=i[Z.id];ne===void 0&&(ne={},i[Z.id]=ne);let X=k.isInstancedMesh===!0?k.id:0,re=ne[X];re===void 0&&(re={},ne[X]=re);let J=re[z.id];J===void 0&&(J={},re[z.id]=J);let se=J[$];return se===void 0&&(se=h(l()),J[$]=se),se}function h(k){let Z=[],z=[],q=[];for(let $=0;$<t;$++)Z[$]=0,z[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:z,attributeDivisors:q,object:k,attributes:{},index:null}}function p(k,Z,z,q){let $=s.attributes,ne=Z.attributes,X=0,re=z.getAttributes();for(let J in re)if(re[J].location>=0){let Ce=$[J],De=ne[J];if(De===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(De=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(De=k.instanceColor)),Ce===void 0||Ce.attribute!==De||De&&Ce.data!==De.data)return!0;X++}return s.attributesNum!==X||s.index!==q}function g(k,Z,z,q){let $={},ne=Z.attributes,X=0,re=z.getAttributes();for(let J in re)if(re[J].location>=0){let Ce=ne[J];Ce===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(Ce=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(Ce=k.instanceColor));let De={};De.attribute=Ce,Ce&&Ce.data&&(De.data=Ce.data),$[J]=De,X++}s.attributes=$,s.attributesNum=X,s.index=q}function w(){let k=s.newAttributes;for(let Z=0,z=k.length;Z<z;Z++)k[Z]=0}function v(k){m(k,0)}function m(k,Z){let z=s.newAttributes,q=s.enabledAttributes,$=s.attributeDivisors;z[k]=1,q[k]===0&&(n.enableVertexAttribArray(k),q[k]=1),$[k]!==Z&&(n.vertexAttribDivisor(k,Z),$[k]=Z)}function S(){let k=s.newAttributes,Z=s.enabledAttributes;for(let z=0,q=Z.length;z<q;z++)Z[z]!==k[z]&&(n.disableVertexAttribArray(z),Z[z]=0)}function I(k,Z,z,q,$,ne,X){X===!0?n.vertexAttribIPointer(k,Z,z,$,ne):n.vertexAttribPointer(k,Z,z,q,$,ne)}function C(k,Z,z,q){w();let $=q.attributes,ne=z.getAttributes(),X=Z.defaultAttributeValues;for(let re in ne){let J=ne[re];if(J.location>=0){let se=$[re];if(se===void 0&&(re==="instanceMatrix"&&k.instanceMatrix&&(se=k.instanceMatrix),re==="instanceColor"&&k.instanceColor&&(se=k.instanceColor)),se!==void 0){let Ce=se.normalized,De=se.itemSize,st=e.get(se);if(st===void 0)continue;let te=st.buffer,we=st.type,Ne=st.bytesPerElement,We=we===n.INT||we===n.UNSIGNED_INT||se.gpuType===yh;if(se.isInterleavedBufferAttribute){let Me=se.data,nt=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,cn=se.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ye=0;Ye<J.locationSize;Ye++)m(J.location+Ye,Me.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ye=0;Ye<J.locationSize;Ye++)v(J.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ye=0;Ye<J.locationSize;Ye++)I(J.location+Ye,De/J.locationSize,we,Ce,nt*Ne,(cn+De/J.locationSize*Ye)*Ne,We)}else{if(se.isInstancedBufferAttribute){for(let Me=0;Me<J.locationSize;Me++)m(J.location+Me,se.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Me=0;Me<J.locationSize;Me++)v(J.location+Me);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Me=0;Me<J.locationSize;Me++)I(J.location+Me,De/J.locationSize,we,Ce,De*Ne,De/J.locationSize*Me*Ne,We)}}else if(X!==void 0){let Ce=X[re];if(Ce!==void 0)switch(Ce.length){case 2:n.vertexAttrib2fv(J.location,Ce);break;case 3:n.vertexAttrib3fv(J.location,Ce);break;case 4:n.vertexAttrib4fv(J.location,Ce);break;default:n.vertexAttrib1fv(J.location,Ce)}}}}S()}function P(){B();for(let k in i){let Z=i[k];for(let z in Z){let q=Z[z];for(let $ in q){let ne=q[$];for(let X in ne)f(ne[X].object),delete ne[X];delete q[$]}}delete i[k]}}function M(k){if(i[k.id]===void 0)return;let Z=i[k.id];for(let z in Z){let q=Z[z];for(let $ in q){let ne=q[$];for(let X in ne)f(ne[X].object),delete ne[X];delete q[$]}}delete i[k.id]}function x(k){for(let Z in i){let z=i[Z];for(let q in z){let $=z[q];if($[k.id]===void 0)continue;let ne=$[k.id];for(let X in ne)f(ne[X].object),delete ne[X];delete $[k.id]}}}function A(k){for(let Z in i){let z=i[Z],q=k.isInstancedMesh===!0?k.id:0,$=z[q];if($!==void 0){for(let ne in $){let X=$[ne];for(let re in X)f(X[re].object),delete X[re];delete $[ne]}delete z[q],Object.keys(z).length===0&&delete i[Z]}}}function B(){D(),a=!0,s!==r&&(s=r,c(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:M,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:w,enableAttribute:v,disableUnusedAttributes:S}}function Ob(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let h=0;for(let p=0;p<f;p++)h+=c[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function kb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==wi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==bi&&x!==Fi&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(et("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:C,maxSamples:P,samples:M}}function Bb(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Qi,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let p=u.length!==0||h||i!==0||r;return r=h,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,p){let g=u.clippingPlanes,w=u.clipIntersection,v=u.clipShadows,m=n.get(u);if(!r||g===null||g.length===0||s&&!v)s?f(null):c();else{let S=s?0:i,I=S*4,C=m.clippingState||null;l.value=C,C=f(g,h,I,p);for(let P=0;P!==I;++P)C[P]=t[P];m.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,p,g){let w=u!==null?u.length:0,v=null;if(w!==0){if(v=l.value,g!==!0||v===null){let m=p+w*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let I=0,C=p;I!==w;++I,C+=4)a.copy(u[I]).applyMatrix4(S,o),a.normal.toArray(v,C),v[C+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,v}}var H0=256,zb=3,Vb=20,cg=256,hg=16,Gb=3,Hb=new V,Wb=new It,ou=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new su(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=Hb}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(Wb));let v=new ao(i,r,f);return v.position.copy(o),v.update(l,e),l.autoClear=u,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,e.background=w,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(H0,nu(e))}_fromTexture(e,t){e.mapping===Vr||e.mapping===ws?this._setSize(e.image.length===0?H0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=au(e,!1,!1),i=Math.log2(e)-zb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=au(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=qb(),this._integrationMaterial=Xb());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/hg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Gb)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(cg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Yb());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function qb(){return uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cg}u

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
	`)}function Xb(){return uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hg}},`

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
	`)}function Yb(){return uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vb}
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
	`)}function Zb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?a(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===al||p===ol)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let w=new xl(g.height);return w.fromEquirectangularTexture(n,h),e.set(h,w),h.addEventListener("dispose",c),o(w.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===al||p===ol,w=p===Vr||p===ws;if(g||w){let v=t.get(h),m=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new ou(n)),v=g?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let S=h.image;return g&&S&&S.height>0||w&&S&&l(S)?(i===null&&(i=new ou(n)),v=g?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",f),v.texture):null}}}return h}function o(h,p){return p===al?h.mapping=Vr:p===ol&&(h.mapping=ws),h}function l(h){let p=0,g=6;for(let w=0;w<g;w++)h[w]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(h){let p=h.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function Jb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&fr("WebGLRenderer: "+i+" extension not supported."),r}}}function $b(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let w=s.get(g);w&&(e.remove(w),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function f(g){let w=g.attributes;for(let v in w)e.update(w[v],n.ARRAY_BUFFER)}function u(g){let w=g.index,v=g.attributes.position,m=0;if(v===void 0)return;let S=w!==null?w.count:v.count-1,I=v.count>=65535?$o:Jo,C=new I(Math.ceil(S/3)*6,1),P=C.array;if(w!==null){let x=w.array;m=w.version;for(let A=0,B=0;A<S;A+=3){let D=x[A+0],k=x[A+1],Z=x[A+2];P[B++]=D,P[B++]=k,P[B++]=k,P[B++]=Z,P[B++]=Z,P[B++]=D}}else{m=v.version;for(let x=0,A=0;x<S;x+=3){let B=x+0,D=x+1,k=x+2;P[A++]=B,P[A++]=D,P[A++]=D,P[A++]=k,P[A++]=k,P[A++]=B}}C.version=m;let M=s.get(g);M&&e.remove(M),s.set(g,C)}function h(g){let w=s.get(g);if(w){let v=g.index;v!==null&&w.version<v.version&&u(g)}else u(g);return s.get(g)}function p(){for(let g in r){let w=r[g].deref();w!==void 0&&l(w)}}return{get:c,update:f,getWireframeAttribute:h,dispose:p}}function Kb(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,h){n.drawElements(i,h,s,u*a),t.update(h,i,1)}function c(u,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,u*a,p),t.update(h,i,p))}function f(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,u,0,p);let w=0;for(let v=0;v<p;v++)w+=h[v];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function jb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Qb(n,e,t){let i=new WeakMap,r=new Kt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(o);if(h===void 0||h.count!==u){let B=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),w===!0&&(I=3);let C=o.attributes.position.count*I,P=1;C>e.maxTextureSize&&(P=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let M=new Float32Array(C*P*4*u),x=new Xo(M,C,P,u);x.type=Fi,x.needsUpdate=!0;let A=I*4;for(let D=0;D<u;D++){let k=v[D],Z=m[D],z=S[D],q=C*P*4*D;for(let $=0;$<k.count;$++){let ne=$*A;p===!0&&(r.fromBufferAttribute(k,$),M[q+ne+0]=r.x,M[q+ne+1]=r.y,M[q+ne+2]=r.z,M[q+ne+3]=0),g===!0&&(r.fromBufferAttribute(Z,$),M[q+ne+4]=r.x,M[q+ne+5]=r.y,M[q+ne+6]=r.z,M[q+ne+7]=0),w===!0&&(r.fromBufferAttribute(z,$),M[q+ne+8]=r.x,M[q+ne+9]=r.y,M[q+ne+10]=r.z,M[q+ne+11]=z.itemSize===4?r.w:1)}}h={count:u,texture:x,size:new yt(C,P)},i.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function ew(n,e,t,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==f&&(e.update(h),s.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return h}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var tw={[ud]:"LINEAR_TONE_MAPPING",[fd]:"REINHARD_TONE_MAPPING",[dd]:"CINEON_TONE_MAPPING",[pd]:"ACES_FILMIC_TONE_MAPPING",[gd]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[md]:"CUSTOM_TONE_MAPPING"};function nw(n,e,t,i,r,s){let a=new _i(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ui;f.setAttribute("position",new Ni([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ni([0,2,0,0,2,0],2));let u=new zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new at(f,u),p=new gh(-1,1,1,-1,0,1),g=null,w=null,v=!1,m,S=null,I=[],C=!1,P=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let A=0;A<I.length;A++){let B=I[A];B.setSize&&B.setSize(M,x)}},this.setEffects=function(M){I=M,C=I.length>0&&I[0].isRenderPass===!0;let x=a.width,A=a.height;I.length>0&&o===null&&(o=new _i(x,A,{type:tr,depthBuffer:!1,stencilBuffer:!1}),l=new _i(x,A,{type:tr,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&I.some(D=>D.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new Br(x,A),s===!0&&(c.format=_r,c.type=Ks)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let D=0;D<I.length;D++){let k=I[D];k.setSize&&k.setSize(x,A),B&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(M,x){if(v||M.toneMapping===xr&&I.length===0)return!1;if(S=x,x!==null){let A=x.width,B=x.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return C===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=xr,!0},this.hasRenderPass=function(){return C},this.end=function(M){M.toneMapping=m,v=!0;let x=performance.now(),A=(x-P)/1e3;P=x;let B=a,D=o;for(let k=0;k<I.length;k++){let Z=I[k];Z.enabled!==!1&&(Z.render(M,D,B,A),Z.needsSwap!==!1&&(B=D,D=D===o?l:o))}if(g!==M.outputColorSpace||w!==M.toneMapping){g=M.outputColorSpace,w=M.toneMapping,u.defines={},vt.getTransfer(g)===Vt&&(u.defines.SRGB_TRANSFER="");let k=tw[w];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=B.texture,M.setRenderTarget(S),M.render(h,p),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),u.dispose()}}var ug=new Bn,fg=new Br(1,1),dg=new Qo(1),pg=new Xo,mg=new nh,gg=new jo,W0=[],q0=[],X0=new Float32Array(16),Y0=new Float32Array(9),Z0=new Float32Array(4);function fo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=W0[r];if(s===void 0&&(s=new Float32Array(r),W0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function An(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function cu(n,e){let t=q0[e];t===void 0&&(t=new Int32Array(e),q0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function iw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2fv(this.addr,e),An(t,e)}}function sw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;n.uniform3fv(this.addr,e),An(t,e)}}function aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4fv(this.addr,e),An(t,e)}}function ow(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;Z0.set(i),n.uniformMatrix2fv(this.addr,!1,Z0),An(t,i)}}function lw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;Y0.set(i),n.uniformMatrix3fv(this.addr,!1,Y0),An(t,i)}}function cw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),An(t,e)}else{if(Tn(t,i))return;X0.set(i),n.uniformMatrix4fv(this.addr,!1,X0),An(t,i)}}function hw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function uw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2iv(this.addr,e),An(t,e)}}function fw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3iv(this.addr,e),An(t,e)}}function dw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4iv(this.addr,e),An(t,e)}}function pw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2uiv(this.addr,e),An(t,e)}}function gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3uiv(this.addr,e),An(t,e)}}function xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4uiv(this.addr,e),An(t,e)}}function hu(n){return n.version===0&&(n.compareFunction=Id,n.needsUpdate=!0),n}function vw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=hu(fg):s=ug,t.setTexture2D(e||s,r)}function _w(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||mg,r)}function yw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=hu(dg):s=gg,t.setTextureCube(e||s,r)}function bw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||pg,r)}function ww(n){switch(n){case 5126:return iw;case 35664:return rw;case 35665:return sw;case 35666:return aw;case 35674:return ow;case 35675:return lw;case 35676:return cw;case 5124:case 35670:return hw;case 35667:case 35671:return uw;case 35668:case 35672:return fw;case 35669:case 35673:return dw;case 5125:return pw;case 36294:return mw;case 36295:return gw;case 36296:return xw;case 35678:case 36198:case 36298:case 36306:case 35682:return vw;case 35679:case 36299:case 36307:return _w;case 35680:case 36300:case 36308:case 36293:return yw;case 36289:case 36303:case 36311:case 36292:return bw}}function Sw(n,e){n.uniform1fv(this.addr,e)}function Mw(n,e){let t=fo(e,this.size,2);n.uniform2fv(this.addr,t)}function Tw(n,e){let t=fo(e,this.size,3);n.uniform3fv(this.addr,t)}function Aw(n,e){let t=fo(e,this.size,4);n.uniform4fv(this.addr,t)}function Ew(n,e){let t=fo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rw(n,e){let t=fo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cw(n,e){let t=fo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Iw(n,e){n.uniform1iv(this.addr,e)}function Pw(n,e){n.uniform2iv(this.addr,e)}function Lw(n,e){n.uniform3iv(this.addr,e)}function Dw(n,e){n.uniform4iv(this.addr,e)}function Nw(n,e){n.uniform1uiv(this.addr,e)}function Uw(n,e){n.uniform2uiv(this.addr,e)}function Fw(n,e){n.uniform3uiv(this.addr,e)}function Ow(n,e){n.uniform4uiv(this.addr,e)}function kw(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=hu(fg):a=ug;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Bw(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||mg,s[a])}function zw(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hu(dg):a=gg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Vw(n,e,t){let i=this.cache,r=e.length,s=cu(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),An(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||pg,s[a])}function Gw(n){switch(n){case 5126:return Sw;case 35664:return Mw;case 35665:return Tw;case 35666:return Aw;case 35674:return Ew;case 35675:return Rw;case 35676:return Cw;case 5124:case 35670:return Iw;case 35667:case 35671:return Pw;case 35668:case 35672:return Lw;case 35669:case 35673:return Dw;case 5125:return Nw;case 36294:return Uw;case 36295:return Fw;case 36296:return Ow;case 35678:case 36198:case 36298:case 36306:case 35682:return kw;case 35679:case 36299:case 36307:return Bw;case 35680:case 36300:case 36308:case 36293:return zw;case 36289:case 36303:case 36311:case 36292:return Vw}}var qd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ww(t.type)}},Xd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gw(t.type)}},Yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Gd=/(\w+)(\])?(\[|\.)?/g;function J0(n,e){n.seq.push(e),n.map[e.id]=e}function Hw(n,e,t){let i=n.name,r=i.length;for(Gd.lastIndex=0;;){let s=Gd.exec(i),a=Gd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){J0(t,c===void 0?new qd(o,n,e):new Xd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Yd(o),J0(t,u)),t=u}}}var ho=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Hw(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function $0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ww=37297,qw=0;function Xw(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var K0=new tt;function Yw(n){vt._getMatrix(K0,vt.workingColorSpace,n);let e=`mat3( ${K0.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Ho:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function j0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+Xw(n.getShaderSource(e),o)}else return s}function Zw(n,e){let t=Yw(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jw={[ud]:"Linear",[fd]:"Reinhard",[dd]:"Cineon",[pd]:"ACESFilmic",[gd]:"AgX",[xd]:"Neutral",[md]:"Custom"};function $w(n,e){let t=Jw[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new V;function Kw(){vt.getLuminanceCoefficients(ru);let n=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function Qw(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function gl(n){return n!==""}function Q0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tS=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zd(n){return n.replace(tS,nS)}function nS(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zd(t)}var iS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tg(n){return n.replace(iS,rS)}function rS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ng(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var sS={[sl]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function aS(n){return sS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var oS={[ws]:"ENVMAP_MODE_REFRACTION"};function lS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":oS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cS={[hd]:"ENVMAP_BLENDING_MULTIPLY",[y0]:"ENVMAP_BLENDING_MIX",[b0]:"ENVMAP_BLENDING_ADD"};function hS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cS[n.combine]||"ENVMAP_BLENDING_NONE"}function uS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=aS(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=lS(t),u=hS(t),h=jw(t),p=Qw(s),g=r.createProgram(),w,v,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(gl).join(`
`),w.length>0&&(w+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(gl).join(`
`),v.length>0&&(v+=`
`)):(w=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),v=[ng(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xr?"#define TONE_MAPPING":"",t.toneMapping!==xr?dt.tonemapping_pars_fragment:"",t.toneMapping!==xr?$w("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,Zw("linearToOutputTexel",t.outputColorSpace),Kw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gl).join(`
`)),a=Zd(a),a=Q0(a,t),a=eg(a,t),o=Zd(o),o=Q0(o,t),o=eg(o,t),a=tg(a),o=tg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,v=["#define varying in",t.glslVersion===Ms?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ms?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=m+w+a,I=m+v+o,C=$0(r,r.VERTEX_SHADER,S),P=$0(r,r.FRAGMENT_SHADER,I);r.attachShader(g,C),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function M(D){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(g)||"",Z=r.getShaderInfoLog(C)||"",z=r.getShaderInfoLog(P)||"",q=k.trim(),$=Z.trim(),ne=z.trim(),X=!0,re=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,C,P);else{let J=j0(r,C,"vertex"),se=j0(r,P,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+q+`
`+J+`
`+se)}else q!==""?et("WebGLProgram: Program Info Log:",q):($===""||ne==="")&&(re=!1);re&&(D.diagnostics={runnable:X,programLog:q,vertexShader:{log:$,prefix:w},fragmentShader:{log:ne,prefix:v}})}r.deleteShader(C),r.deleteShader(P),x=new ho(r,g),A=eS(r,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,Ww)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=P,this}var fS=0,Jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $d(e),t.set(e,i)),i}},$d=class{constructor(e){this.id=fS++,this.code=e,this.usedTimes=0}};function dS(n){return n===Ss||n===fl||n===dl}function pS(n,e,t,i,r,s){let a=new to,o=new Jd,l=new Set,c=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,A,B,D,k,Z){let z=D.fog,q=k.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,ne=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||$,ne),re=h[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&et("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ce=se!==void 0?se.length:0,De=0;q.morphAttributes.position!==void 0&&(De=1),q.morphAttributes.normal!==void 0&&(De=2),q.morphAttributes.color!==void 0&&(De=3);let st,te,we,Ne;if(re){let Ae=br[re];st=Ae.vertexShader,te=Ae.fragmentShader}else{st=x.vertexShader,te=x.fragmentShader;let Ae=o.getVertexShaderStage(x),ft=o.getFragmentShaderStage(x);o.update(x,Ae,ft),we=Ae.id,Ne=ft.id}let We=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),nt=k.isInstancedMesh===!0,cn=k.isBatchedMesh===!0,Ye=!!x.map,Dt=!!x.matcap,Wt=!!X,St=Wt&&X.isPMREMTexture===!0,Fn=!!x.aoMap,hn=!!x.lightMap,Ri=!!x.bumpMap&&x.wireframe===!1,Qt=!!x.normalMap,Xi=!!x.displacementMap,On=!!x.emissiveMap,mi=!!x.metalnessMap,Ci=!!x.roughnessMap,Ii=x.anisotropy>0,O=x.clearcoat>0,Pi=x.diffuseRoughness>0,en=x.dispersion>0,tn=x.retroreflectivity>0,ve=x.iridescence>0,Sn=x.sheen>0,Ke=x.transmission>0,it=Ii&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,y=O&&!!x.clearcoatNormalMap,G=O&&!!x.clearcoatRoughnessMap,oe=Pi&&!!x.diffuseRoughnessMap,ie=ve&&!!x.iridescenceMap,ge=ve&&!!x.iridescenceThicknessMap,_e=Sn&&!!x.sheenColorMap,Q=Sn&&!!x.sheenRoughnessMap,ee=!!x.specularMap,xe=!!x.specularColorMap,Fe=!!x.specularIntensityMap,L=Ke&&!!x.transmissionMap,K=Ke&&!!x.thicknessMap,le=!!x.gradientMap,pe=!!x.alphaMap,Se=x.alphaTest>0,Te=!!x.alphaHash,je=!!x.extensions,ce=xr;x.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(ce=n.toneMapping);let ct=St?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ge={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:te,defines:x.defines,customVertexShaderID:we,customFragmentShaderID:Ne,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:cn,batchingColor:cn&&k._colorsTexture!==null,instancing:nt,instancingColor:nt&&k.instanceColor!==null,instancingMorph:nt&&k.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ye,matcap:Dt,envMap:Wt,envMapMode:Wt&&X.mapping,envMapPMREM:St,envMapMaxLod:St?ct.length-1:null,envMapSize:St?ct[0].width:null,aoMap:Fn,lightMap:hn,bumpMap:Ri,normalMap:Qt,displacementMap:Xi,emissiveMap:On,normalMapObjectSpace:Qt&&x.normalMapType===M0,normalMapTangentSpace:Qt&&x.normalMapType===Ed,packedNormalMap:Qt&&x.normalMapType===Ed&&dS(x.normalMap.format),metalnessMap:mi,roughnessMap:Ci,anisotropy:Ii,anisotropyMap:it,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Pi,diffuseRoughnessMap:oe,dispersion:en,retroreflection:tn,iridescence:ve,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:Sn,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:xe,specularIntensityMap:Fe,transmission:Ke,transmissionMap:L,thicknessMap:K,gradientMap:le,opaque:x.transparent===!1&&x.blending===lo&&x.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:Te,combine:x.combine,mapUv:Ye&&p(x.map.channel),aoMapUv:Fn&&p(x.aoMap.channel),lightMapUv:hn&&p(x.lightMap.channel),bumpMapUv:Ri&&p(x.bumpMap.channel),normalMapUv:Qt&&p(x.normalMap.channel),displacementMapUv:Xi&&p(x.displacementMap.channel),emissiveMapUv:On&&p(x.emissiveMap.channel),metalnessMapUv:mi&&p(x.metalnessMap.channel),roughnessMapUv:Ci&&p(x.roughnessMap.channel),anisotropyMapUv:it&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(x.sheenRoughnessMap.channel),specularMapUv:ee&&p(x.specularMap.channel),specularColorMapUv:xe&&p(x.specularColorMap.channel),specularIntensityMapUv:Fe&&p(x.specularIntensityMap.channel),transmissionMapUv:L&&p(x.transmissionMap.channel),thicknessMapUv:K&&p(x.thicknessMap.channel),alphaMapUv:pe&&p(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Qt||Ii),vertexNormals:!!q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ye||pe),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||q.attributes.normal===void 0&&Qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:De,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Ye&&x.map.isVideoTexture===!0&&vt.getTransfer(x.map.colorSpace)===Vt,decodeVideoTextureEmissive:On&&x.emissiveMap.isVideoTexture===!0&&vt.getTransfer(x.emissiveMap.colorSpace)===Vt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ni,flipSided:x.side===ti,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:je&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&x.extensions.multiDraw===!0||cn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function w(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)A.push(B),A.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(v(A,x),m(A,x)),A.push(x.customProgramCacheKey),A.join()}function v(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function m(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let A=h[x.type],B;if(A){let D=br[A];B=O0.clone(D.uniforms)}else B=x.uniforms;return B}function I(x,A){let B=f.get(A);return B!==void 0?++B.usedTimes:(B=new uS(n,A,x,r),c.push(B),f.set(A,B)),B}function C(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),f.delete(x.cacheKey),x.destroy()}}function P(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:S,acquireProgram:I,releaseProgram:C,releaseShaderCache:P,programs:c,dispose:M}}function mS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ig(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,g,w,v,m){let S=n[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:g,materialVariant:a(h),groupOrder:w,renderOrder:h.renderOrder,z:v,group:m},n[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=g,S.materialVariant=a(h),S.groupOrder=w,S.renderOrder=h.renderOrder,S.z=v,S.group=m),e++,S}function l(h,p,g,w,v,m,S){S.reversedDepth===!0&&(v=-v);let I=o(h,p,g,w,v,m);g.transmission>0?i.push(I):g.transparent===!0?r.push(I):t.push(I)}function c(h,p,g,w,v,m){let S=o(h,p,g,w,v,m);g.transmission>0?i.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function f(h,p){t.length>1&&t.sort(h||gS),i.length>1&&i.sort(p||ig),r.length>1&&r.sort(p||ig)}function u(){for(let h=e,p=n.length;h<p;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:f}}function xS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new rg,n.set(i,[a])):r>=s.length?(a=new rg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function vS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new It};break;case"SpotLight":t={position:new V,direction:new V,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new It,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new It,groundColor:new It};break;case"RectAreaLight":t={color:new It,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function _S(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yS=0;function bS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wS(n){let e=new vS,t=_S(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Bt,a=new Bt;function o(c){let f=0,u=0,h=0,p=0,g=0,w=0,v=0,m=0,S=0,I=0,C=0,P=0,M=0,x=0,A=0,B=0;c.sort(bS);for(let k=0,Z=c.length;k<Z;k++){let z=c[k],q=z.color,$=z.intensity,ne=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ss?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*$,u+=q.g*$,h+=q.b*$;else if(z.isSunLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=se,i.sunShadowMap[g]=X;let Ce=J.getViewportCount();for(let De=0;De<Ce;De++)i.sunShadowMatrix[w+De]=J.getMatrix(De),i.sunShadowCascade[w+De]=J._cascadeData[De];w+=Ce,g++}i.sun[p]=re,p++}else if(z.isDirectionalLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.directionalShadow[v]=se,i.directionalShadowMap[v]=X,i.directionalShadowMatrix[v]=z.shadow.matrix,P++}i.directional[v]=re,v++}else if(z.isSpotLight){let re=e.get(z);re.position.setFromMatrixPosition(z.matrixWorld),re.color.copy(q).multiplyScalar($),re.distance=ne,re.coneCos=Math.cos(z.angle),re.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),re.decay=z.decay,i.spot[S]=re;let J=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,J.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[S]=J.matrix,z.castShadow){let se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.spotShadow[S]=se,i.spotShadowMap[S]=X,x++}S++}else if(z.isRectAreaLight){let re=e.get(z);re.color.copy(q).multiplyScalar($),re.halfWidth.set(z.width*.5,0,0),re.halfHeight.set(0,z.height*.5,0),i.rectArea[I]=re,I++}else if(z.isPointLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),re.distance=z.distance,re.decay=z.decay,z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=z.shadow.matrix,M++}i.point[m]=re,m++}else if(z.isHemisphereLight){let re=e.get(z);re.skyColor.copy(z.color).multiplyScalar($),re.groundColor.copy(z.groundColor).multiplyScalar($),i.hemi[C]=re,C++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let D=i.hash;(D.sunLength!==p||D.directionalLength!==v||D.pointLength!==m||D.spotLength!==S||D.rectAreaLength!==I||D.hemiLength!==C||D.numSunShadows!==g||D.numDirectionalShadows!==P||D.numPointShadows!==M||D.numSpotShadows!==x||D.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=v,i.spot.length=S,i.rectArea.length=I,i.point.length=m,i.hemi.length=C,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,D.sunLength=p,D.directionalLength=v,D.pointLength=m,D.spotLength=S,D.rectAreaLength=I,D.hemiLength=C,D.numSunShadows=g,D.numDirectionalShadows=P,D.numPointShadows=M,D.numSpotShadows=x,D.numSpotMaps=A,i.version=yS++)}function l(c,f){let u=0,h=0,p=0,g=0,w=0,v=0,m=f.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let C=c[S];if(C.isSunLight){let P=i.sun[u];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(m),u++}else if(C.isDirectionalLight){let P=i.directional[h];P.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),h++}else if(C.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),g++}else if(C.isRectAreaLight){let P=i.rectArea[w];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(C.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),w++}else if(C.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(C.matrixWorld),P.position.applyMatrix4(m),p++}else if(C.isHemisphereLight){let P=i.hemi[v];P.direction.setFromMatrixPosition(C.matrixWorld),P.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function sg(n){let e=new wS(n),t=[],i=[],r=[];function s(u){f.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function SS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new sg(n),e.set(r,[o])):s>=a.length?(o=new sg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var MS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TS=`uniform sampler2D shadow_pass;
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
}`,AS=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],ES=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ag=new Bt,ml=new V,Hd=new V;function RS(n,e,t){let i=new Ys,r=new yt,s=new yt,a=new Kt,o=new rh,l=new sh,c={},f=t.maxTextureSize,u={[bs]:ti,[ti]:bs,[ni]:ni},h=new gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:MS,fragmentShader:TS}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ui;g.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new at(g,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sl;let m=this.type;this.render=function(M,x,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||M.length===0)return;this.type===t0&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sl);let B=n.getRenderTarget(),D=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Zs),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=m!==this.type;z&&x.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach($=>$.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,$=M.length;q<$;q++){let ne=M[q],X=ne.shadow;if(X===void 0){et("WebGLShadowMap:",ne,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let re=X.getFrameExtents();r.multiply(re),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,X.mapSize.y=s.y));let J=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===oo){if(ne.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new _i(r.x,r.y,{format:Ss,type:tr,minFilter:kn,magFilter:kn,generateMipmaps:!1}),X.map.texture.name=ne.name+".shadowMap",X.map.depthTexture=new Br(r.x,r.y,Fi),X.map.depthTexture.name=ne.name+".shadowMapDepth",X.map.depthTexture.format=dr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an}else ne.isPointLight?(X.map=new xl(r.x),X.map.depthTexture=new Qo(r.x,er)):(X.map=new _i(r.x,r.y),X.map.depthTexture=new Br(r.x,r.y,er)),X.map.depthTexture.name=ne.name+".shadowMap",X.map.depthTexture.format=dr,this.type===sl?(X.map.depthTexture.compareFunction=J?Cd:Rd,X.map.depthTexture.minFilter=kn,X.map.depthTexture.magFilter=kn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=an,X.map.depthTexture.magFilter=an);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let se=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ne.isPointLight!==!0&&X.updateMatrices(ne,A);let Ce=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:A.layers;for(let De=0;De<se;De++){let st=X.getCamera(De);if(ne.isPointLight){let te=X.camera,we=X.matrix,Ne=ne.distance||te.far;Ne!==te.far&&(te.far=Ne,te.updateProjectionMatrix()),ml.setFromMatrixPosition(ne.matrixWorld),te.position.copy(ml),Hd.copy(te.position),Hd.add(AS[De]),te.up.copy(ES[De]),te.lookAt(Hd),te.updateMatrixWorld(),we.makeTranslation(-ml.x,-ml.y,-ml.z),ag.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ag,te.coordinateSystem,te.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,De),n.clear();else{De===0&&(n.setRenderTarget(X.map),n.clear());let te=X.getViewport(De);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),Z.viewport(a)}i=X.getFrustum(De),C(x,A,st,ne,Ce,this.type)}X.isPointLightShadow!==!0&&this.type===oo&&S(X,A),X.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(B,D,k)};function S(M,x){let A=e.update(w);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new _i(r.x,r.y,{format:Ss,type:tr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,A,h,w,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,A,p,w,null)}function I(M,x,A,B){let D=null,k=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(k!==void 0)D=k;else if(D=A.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Z=D.uuid,z=x.uuid,q=c[Z];q===void 0&&(q={},c[Z]=q);let $=q[z];$===void 0&&($=D.clone(),q[z]=$,x.addEventListener("dispose",P)),D=$}if(D.visible=x.visible,D.wireframe=x.wireframe,B===oo?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:u[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,A.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Z=n.properties.get(D);Z.light=A}return D}function C(M,x,A,B,D,k){if(M.visible===!1)return;if(M.layers.test(D)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&k===oo)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let q=e.update(M),$=M.material;if(Array.isArray($)){let ne=q.groups;for(let X=0,re=ne.length;X<re;X++){let J=ne[X],se=$[J.materialIndex];if(se&&se.visible){let Ce=I(M,se,B,k);M.onBeforeShadow(n,M,x,A,q,Ce,J),n.renderBufferDirect(A,null,q,Ce,M,J),M.onAfterShadow(n,M,x,A,q,Ce,J)}}}else if($.visible){let ne=I(M,$,B,k);M.onBeforeShadow(n,M,x,A,q,ne,null),n.renderBufferDirect(A,null,q,ne,M,null),M.onAfterShadow(n,M,x,A,q,ne,null)}}let z=M.children;for(let q=0,$=z.length;q<$;q++)C(z[q],x,A,B,D,k)}function P(M){M.target.removeEventListener("dispose",P);for(let A in c){let B=c[A],D=M.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function CS(n,e){function t(){let L=!1,K=new Kt,le=null,pe=new Kt(0,0,0,0);return{setMask:function(Se){le!==Se&&!L&&(n.colorMask(Se,Se,Se,Se),le=Se)},setLocked:function(Se){L=Se},setClear:function(Se,Te,je,ce,ct){ct===!0&&(Se*=ce,Te*=ce,je*=ce),K.set(Se,Te,je,ce),pe.equals(K)===!1&&(n.clearColor(Se,Te,je,ce),pe.copy(K))},reset:function(){L=!1,le=null,pe.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,le=null,pe=null,Se=null;return{setReversed:function(Te){if(K!==Te){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),K=Te;let ce=Se;Se=null,this.setClear(ce)}},getReversed:function(){return K},setTest:function(Te){Te?Me(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(Te){le!==Te&&!L&&(n.depthMask(Te),le=Te)},setFunc:function(Te){if(K&&(Te=U0[Te]),pe!==Te){switch(Te){case Wc:n.depthFunc(n.NEVER);break;case qc:n.depthFunc(n.ALWAYS);break;case Xc:n.depthFunc(n.LESS);break;case Ka:n.depthFunc(n.LEQUAL);break;case Yc:n.depthFunc(n.EQUAL);break;case Zc:n.depthFunc(n.GEQUAL);break;case Jc:n.depthFunc(n.GREATER);break;case $c:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Te}},setLocked:function(Te){L=Te},setClear:function(Te){Se!==Te&&(Se=Te,K&&(Te=1-Te),n.clearDepth(Te))},reset:function(){L=!1,le=null,pe=null,Se=null,K=!1}}}function r(){let L=!1,K=null,le=null,pe=null,Se=null,Te=null,je=null,ce=null,ct=null;return{setTest:function(Ge){L||(Ge?Me(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(Ge){K!==Ge&&!L&&(n.stencilMask(Ge),K=Ge)},setFunc:function(Ge,Ae,ft){(le!==Ge||pe!==Ae||Se!==ft)&&(n.stencilFunc(Ge,Ae,ft),le=Ge,pe=Ae,Se=ft)},setOp:function(Ge,Ae,ft){(Te!==Ge||je!==Ae||ce!==ft)&&(n.stencilOp(Ge,Ae,ft),Te=Ge,je=Ae,ce=ft)},setLocked:function(Ge){L=Ge},setClear:function(Ge){ct!==Ge&&(n.clearStencil(Ge),ct=Ge)},reset:function(){L=!1,K=null,le=null,pe=null,Se=null,Te=null,je=null,ce=null,ct=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,f={},u={},h={},p=new WeakMap,g=[],w=null,v=!1,m=null,S=null,I=null,C=null,P=null,M=null,x=null,A=new It(0,0,0),B=0,D=!1,k=null,Z=null,z=null,q=null,$=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=re>=1):J.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=re>=2);let se=null,Ce={},De=n.getParameter(n.SCISSOR_BOX),st=n.getParameter(n.VIEWPORT),te=new Kt().fromArray(De),we=new Kt().fromArray(st);function Ne(L,K,le,pe){let Se=new Uint8Array(4),Te=n.createTexture();n.bindTexture(L,Te),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<le;je++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(K,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(K+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Te}let We={};We[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(Ka),Qt(!1),Xi(sd),Me(n.CULL_FACE),hn(Zs);function Me(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function nt(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function cn(L,K){return L===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===K&&h[n.READ_FRAMEBUFFER]===K?!1:(n.bindFramebuffer(n.FRAMEBUFFER,K),h[n.DRAW_FRAMEBUFFER]=K,h[n.READ_FRAMEBUFFER]=K,!0):h[L]===K?!1:(n.bindFramebuffer(L,K),h[L]=K,!0)}function Ye(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),h[L]||null}function Dt(L,K){let le=g,pe=!1;if(L){le=p.get(K),le===void 0&&(le=[],p.set(K,le));let Se=L.textures;if(le.length!==Se.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,je=Se.length;Te<je;Te++)le[Te]=n.COLOR_ATTACHMENT0+Te;le.length=Se.length,pe=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,pe=!0);pe&&n.drawBuffers(le)}function Wt(L){return w!==L?(n.useProgram(L),w=L,!0):!1}let St={[$s]:n.FUNC_ADD,[i0]:n.FUNC_SUBTRACT,[r0]:n.FUNC_REVERSE_SUBTRACT};St[s0]=n.MIN,St[a0]=n.MAX;let Fn={[o0]:n.ZERO,[l0]:n.ONE,[c0]:n.SRC_COLOR,[ld]:n.SRC_ALPHA,[m0]:n.SRC_ALPHA_SATURATE,[d0]:n.DST_COLOR,[u0]:n.DST_ALPHA,[h0]:n.ONE_MINUS_SRC_COLOR,[cd]:n.ONE_MINUS_SRC_ALPHA,[p0]:n.ONE_MINUS_DST_COLOR,[f0]:n.ONE_MINUS_DST_ALPHA,[g0]:n.CONSTANT_COLOR,[x0]:n.ONE_MINUS_CONSTANT_COLOR,[v0]:n.CONSTANT_ALPHA,[_0]:n.ONE_MINUS_CONSTANT_ALPHA};function hn(L,K,le,pe,Se,Te,je,ce,ct,Ge){if(L===Zs){v===!0&&(nt(n.BLEND),v=!1);return}if(v===!1&&(Me(n.BLEND),v=!0),L!==n0){if(L!==m||Ge!==D){if((S!==$s||P!==$s)&&(n.blendEquation(n.FUNC_ADD),S=$s,P=$s),Ge)switch(L){case lo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFunc(n.ONE,n.ONE);break;case ad:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case od:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",L);break}else switch(L){case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ad:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case od:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",L);break}I=null,C=null,M=null,x=null,A.set(0,0,0),B=0,m=L,D=Ge}return}Se=Se||K,Te=Te||le,je=je||pe,(K!==S||Se!==P)&&(n.blendEquationSeparate(St[K],St[Se]),S=K,P=Se),(le!==I||pe!==C||Te!==M||je!==x)&&(n.blendFuncSeparate(Fn[le],Fn[pe],Fn[Te],Fn[je]),I=le,C=pe,M=Te,x=je),(ce.equals(A)===!1||ct!==B)&&(n.blendColor(ce.r,ce.g,ce.b,ct),A.copy(ce),B=ct),m=L,D=!1}function Ri(L,K){L.side===ni?nt(n.CULL_FACE):Me(n.CULL_FACE);let le=L.side===ti;K&&(le=!le),Qt(le),L.blending===lo&&L.transparent===!1?hn(Zs):hn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),mi(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(L){k!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),k=L)}function Xi(L){L!==Qm?(Me(n.CULL_FACE),L!==Z&&(L===sd?n.cullFace(n.BACK):L===e0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),Z=L}function On(L){L!==z&&(X&&n.lineWidth(L),z=L)}function mi(L,K,le){L?(Me(n.POLYGON_OFFSET_FILL),(q!==K||$!==le)&&(q=K,$=le,a.getReversed()&&(K=-K,le=-le),n.polygonOffset(K,le))):nt(n.POLYGON_OFFSET_FILL)}function Ci(L){L?Me(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function Ii(L){L===void 0&&(L=n.TEXTURE0+ne-1),se!==L&&(n.activeTexture(L),se=L)}function O(L,K,le){le===void 0&&(se===null?le=n.TEXTURE0+ne-1:le=se);let pe=Ce[le];pe===void 0&&(pe={type:void 0,texture:void 0},Ce[le]=pe),(pe.type!==L||pe.texture!==K)&&(se!==le&&(n.activeTexture(le),se=le),n.bindTexture(L,K||We[L]),pe.type=L,pe.texture=K)}function Pi(){let L=Ce[se];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function en(){try{n.compressedTexImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function tn(){try{n.compressedTexImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ve(){try{n.texSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function Sn(){try{n.texSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function it(){try{n.compressedTexSubImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function R(){try{n.texStorage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function G(){try{n.texImage2D(...arguments)}catch(L){Je("WebGLState:",L)}}function oe(){try{n.texImage3D(...arguments)}catch(L){Je("WebGLState:",L)}}function ie(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function ge(L,K){u[L]!==K&&(n.pixelStorei(L,K),u[L]=K)}function _e(L){te.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function Q(L){we.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),we.copy(L))}function ee(L,K){let le=c.get(K);le===void 0&&(le=new WeakMap,c.set(K,le));let pe=le.get(L);pe===void 0&&(pe=n.getUniformBlockIndex(K,L.name),n.uniformBlockBinding(K,pe,pe),le.set(L,pe))}function xe(L,K,le){let Se=c.get(K).get(L);l[Se]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,le),l[Se]=le)}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},se=null,Ce={},h={},l={},p=new WeakMap,g=[],w=null,v=!1,m=null,S=null,I=null,C=null,P=null,M=null,x=null,A=new It(0,0,0),B=0,D=!1,k=null,Z=null,z=null,q=null,$=null,te.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Me,disable:nt,bindFramebuffer:cn,getBoundFramebuffer:Ye,drawBuffers:Dt,useProgram:Wt,setBlending:hn,setMaterial:Ri,setFlipSided:Qt,setCullFace:Xi,setLineWidth:On,setPolygonOffset:mi,setScissorTest:Ci,activeTexture:Ii,bindTexture:O,unbindTexture:Pi,compressedTexImage2D:en,compressedTexImage3D:tn,texImage2D:G,texImage3D:oe,pixelStorei:ge,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:R,texStorage3D:y,texSubImage2D:ve,texSubImage3D:Sn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:it,scissor:_e,viewport:Q,reset:Fe}}function IS(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,f=new WeakMap,u=new Set,h,p=new WeakMap,g=new Set,w=new FinalizationRegistry(R=>g.delete(R)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return v?new OffscreenCanvas(R,y):qo("canvas")}function S(R,y,G){let oe=1,ie=it(R);if((ie.width>G||ie.height>G)&&(oe=G/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ge=Math.floor(oe*ie.width),_e=Math.floor(oe*ie.height);h===void 0&&(h=m(ge,_e));let Q=y?m(ge,_e):h;return Q.width=ge,Q.height=_e,Q.getContext("2d").drawImage(R,0,0,ge,_e),et("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+_e+")."),Q}else return"data"in R&&et("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),R;return R}function I(R){return R.type===Fi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function C(R){n.generateMipmap(R)}function P(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,y,G,oe,ie,ge=!1){if(R!==null){if(n[R]!==void 0)return n[R];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),G===n.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),y===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),G===n.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),G===n.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){let ee=ge?Ho:vt.getTransfer(ie);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=ee===Vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),G===n.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,y){let G;return R?y===null||y===er||y===Ks?G=n.DEPTH24_STENCIL8:y===Fi?G=n.DEPTH32F_STENCIL8:y===co&&(G=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===er||y===Ks?G=n.DEPTH_COMPONENT24:y===Fi?G=n.DEPTH_COMPONENT32F:y===co&&(G=n.DEPTH_COMPONENT16),G}function A(R,y){return I(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==kn?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function B(R){let y=new WeakRef(R);i.get(R).__ref=y,g.add(y),w.register(R,y,y)}function D(R){let y=i.get(R).__ref;y!==void 0&&(g.delete(y),w.unregister(y))}function k(R){z(R.target)}function Z(R){q(R.target)}function z(R){R.removeEventListener("dispose",k),D(R),ne(R),R.isVideoTexture&&f.delete(R),R.isHTMLTexture&&u.delete(R)}function q(R){R.removeEventListener("dispose",Z),D(R),re(R)}function $(){for(let R of g){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?q(y):z(y))}g.clear(),u.clear()}function ne(R){let y=i.get(R);if(y.__webglInit===void 0)return;let G=R.source,oe=p.get(G);if(oe){let ie=oe[y.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(R),Object.keys(oe).length===0&&p.delete(G)}i.remove(R)}function X(R){let y=i.get(R);n.deleteTexture(y.__webglTexture);let G=R.source,oe=p.get(G);delete oe[y.__cacheKey],a.memory.textures--}function re(R){let y=i.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=R.depthTexture;if(G&&G.renderTarget===R&&z(G),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(y.__webglFramebuffer[ie]))for(let ge=0;ge<y.__webglFramebuffer[ie].length;ge++)n.deleteFramebuffer(y.__webglFramebuffer[ie][ge]);else n.deleteFramebuffer(y.__webglFramebuffer[ie]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ie])}else{if(Array.isArray(y.__webglFramebuffer))for(let ie=0;ie<y.__webglFramebuffer.length;ie++)n.deleteFramebuffer(y.__webglFramebuffer[ie]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ie=0;ie<y.__webglColorRenderbuffer.length;ie++)y.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ie]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let oe=R.textures;for(let ie=0,ge=oe.length;ie<ge;ie++){let _e=i.get(oe[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(oe[ie])}i.remove(R)}let J=0;function se(){J=0}function Ce(){return J}function De(R){J=R}function st(){let R=J;return R>=r.maxTextures&&et("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,R}function te(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function we(R,y){let G=i.get(R);if(R.isVideoTexture&&Sn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let oe=R.image;if(oe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{hn(G,R,y);return}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function Ne(R,y){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){hn(G,R,y);return}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function We(R,y){let G=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){hn(G,R,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function Me(R,y){let G=i.get(R);if(R.version>0&&G.__version!==R.version){Ri(G,R,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let nt={[ja]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Kc]:n.MIRRORED_REPEAT},cn={[an]:n.NEAREST,[_h]:n.NEAREST_MIPMAP_NEAREST,[_d]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[w0]:n.LINEAR_MIPMAP_NEAREST,[vr]:n.LINEAR_MIPMAP_LINEAR},Ye={[A0]:n.NEVER,[Id]:n.ALWAYS,[E0]:n.LESS,[Rd]:n.LEQUAL,[R0]:n.EQUAL,[Cd]:n.GEQUAL,[C0]:n.GREATER,[I0]:n.NOTEQUAL};function Dt(R,y){let G=y.magFilter,oe=y.minFilter;if(y.type===Fi&&y.format!==dr&&y.format!==_r&&e.has("OES_texture_float_linear")===!1&&((G!==an||oe!==an&&oe!==_h)&&fr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=an,oe=oe!==an&&oe!==kn&&y.mipmaps.length>0?_h:an),n.texParameteri(R,n.TEXTURE_WRAP_S,nt[y.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,nt[y.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,nt[y.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,cn[G]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,cn[oe]),y.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===an||y.minFilter!==_d&&y.minFilter!==vr||y.type===Fi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(R,y){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",k),B(y));let oe=y.source,ie=p.get(oe);ie===void 0&&(ie={},p.set(oe,ie));let ge=te(y);if(ge!==R.__cacheKey){ie[ge]===void 0&&(ie[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[ge].usedTimes++;let _e=ie[R.__cacheKey];_e!==void 0&&(ie[R.__cacheKey].usedTimes--,_e.usedTimes===0&&X(y)),R.__cacheKey=ge,R.__webglTexture=ie[ge].texture}return G}function St(R,y,G){return Math.floor(Math.floor(R/G)/y)}function Fn(R,y,G,oe){let ge=R.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,oe,y.data);else{ge.sort((Fe,L)=>Fe.start-L.start);let _e=0;for(let Fe=1;Fe<ge.length;Fe++){let L=ge[_e],K=ge[Fe],le=L.start+L.count,pe=St(K.start,y.width,4),Se=St(L.start,y.width,4);K.start<=le+1&&pe===Se&&St(K.start+K.count-1,y.width,4)===pe?L.count=Math.max(L.count,K.start+K.count-L.start):(++_e,ge[_e]=K)}ge.length=_e+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Fe=0,L=ge.length;Fe<L;Fe++){let K=ge[Fe],le=Math.floor(K.start/4),pe=Math.ceil(K.count/4),Se=le%y.width,Te=Math.floor(le/y.width),je=pe,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Se,Te,je,ce,G,oe,y.data)}R.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function hn(R,y,G){let oe=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(oe=n.TEXTURE_3D);let ie=Wt(R,y),ge=y.source;t.bindTexture(oe,R.__webglTexture,n.TEXTURE0+G);let _e=i.get(ge);if(ge.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ce=vt.getPrimaries(vt.workingColorSpace),ct=y.colorSpace===Oi?null:vt.getPrimaries(y.colorSpace),Ge=y.colorSpace===Oi||ce===ct?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=S(y.image,!1,r.maxTextureSize);ee=Ke(y,ee);let xe=s.convert(y.format,y.colorSpace),Fe=s.convert(y.type),L=M(y.internalFormat,xe,Fe,y.normalized,y.colorSpace,y.isVideoTexture);Dt(oe,y);let K,le=y.mipmaps,pe=y.isVideoTexture!==!0,Se=_e.__version===void 0||ie===!0,Te=ge.dataReady,je=A(y,ee);if(y.isDepthTexture)L=x(y.format===_r,y.type),Se&&(pe?t.texStorage2D(n.TEXTURE_2D,1,L,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,L,ee.width,ee.height,0,xe,Fe,null));else if(y.isDataTexture)if(le.length>0){pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,L,le[0].width,le[0].height);for(let ce=0,ct=le.length;ce<ct;ce++)K=le[ce],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,xe,Fe,K.data):t.texImage2D(n.TEXTURE_2D,ce,L,K.width,K.height,0,xe,Fe,K.data);y.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(n.TEXTURE_2D,je,L,ee.width,ee.height),Te&&Fn(y,ee,xe,Fe)):t.texImage2D(n.TEXTURE_2D,0,L,ee.width,ee.height,0,xe,Fe,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,L,le[0].width,le[0].height,ee.depth);for(let ce=0,ct=le.length;ce<ct;ce++)if(K=le[ce],y.format!==wi)if(xe!==null)if(pe){if(Te)if(y.layerUpdates.size>0){let Ge=Fd(K.width,K.height,y.format,y.type);for(let Ae of y.layerUpdates){let ft=K.data.subarray(Ae*Ge/K.data.BYTES_PER_ELEMENT,(Ae+1)*Ge/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,Ae,K.width,K.height,1,xe,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,ee.depth,xe,K.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,L,K.width,K.height,ee.depth,0,K.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,K.width,K.height,ee.depth,xe,Fe,K.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,L,K.width,K.height,ee.depth,0,xe,Fe,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,L,le[0].width,le[0].height);for(let ce=0,ct=le.length;ce<ct;ce++)K=le[ce],y.format!==wi?xe!==null?pe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,xe,K.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,L,K.width,K.height,0,K.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,K.width,K.height,xe,Fe,K.data):t.texImage2D(n.TEXTURE_2D,ce,L,K.width,K.height,0,xe,Fe,K.data)}else if(y.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,L,ee.width,ee.height,ee.depth),Te)if(y.layerUpdates.size>0){let ce=Fd(ee.width,ee.height,y.format,y.type);for(let ct of y.layerUpdates){let Ge=ee.data.subarray(ct*ce/ee.data.BYTES_PER_ELEMENT,(ct+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ct,ee.width,ee.height,1,xe,Fe,Ge)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Fe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,ee.width,ee.height,ee.depth,0,xe,Fe,ee.data);else if(y.isData3DTexture)pe?(Se&&t.texStorage3D(n.TEXTURE_3D,je,L,ee.width,ee.height,ee.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Fe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,L,ee.width,ee.height,ee.depth,0,xe,Fe,ee.data);else if(y.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(n.TEXTURE_2D,je,L,ee.width,ee.height);else{let ce=ee.width,ct=ee.height;for(let Ge=0;Ge<je;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,L,ce,ct,0,xe,Fe,null),ce>>=1,ct>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ce=n.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ce){ce.appendChild(ee),u.add(y),ce.onpaint=ft=>{let xn=ft.changedElements;for(let Yi of u)xn.includes(Yi.image)&&(Yi.needsUpdate=!0)},ce.requestPaint();return}let ct;try{ct=ce.getElementImageDefaultSize(ee)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ce.requestPaint();return}let Ge=Math.ceil(ct.width),Ae=Math.ceil(ct.height);if(Ge===0||Ae===0)return;(Se||R.__width!==Ge||R.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ge,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ge,R.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:Ge,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(pe&&Se){let ce=it(le[0]);t.texStorage2D(n.TEXTURE_2D,je,L,ce.width,ce.height)}for(let ce=0,ct=le.length;ce<ct;ce++)K=le[ce],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,xe,Fe,K):t.texImage2D(n.TEXTURE_2D,ce,L,xe,Fe,K);y.generateMipmaps=!1}else if(pe){if(Se){let ce=it(ee);t.texStorage2D(n.TEXTURE_2D,je,L,ce.width,ce.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Fe,ee)}else t.texImage2D(n.TEXTURE_2D,0,L,xe,Fe,ee);I(y)&&y.mipmapsAutoUpdate===!0&&C(oe),_e.__version=ge.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Ri(R,y,G){if(y.image.length!==6)return;let oe=Wt(R,y),ie=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+G);let ge=i.get(ie);if(ie.version!==ge.__version||oe===!0){t.activeTexture(n.TEXTURE0+G);let _e=vt.getPrimaries(vt.workingColorSpace),Q=y.colorSpace===Oi?null:vt.getPrimaries(y.colorSpace),ee=y.colorSpace===Oi||_e===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=y.isCompressedTexture||y.image[0].isCompressedTexture,Fe=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Ae=0;Ae<6;Ae++)!xe&&!Fe?L[Ae]=S(y.image[Ae],!0,r.maxCubemapSize):L[Ae]=Fe?y.image[Ae].image:y.image[Ae],L[Ae]=Ke(y,L[Ae]);let K=L[0],le=s.convert(y.format,y.colorSpace),pe=s.convert(y.type),Se=M(y.internalFormat,le,pe,y.normalized,y.colorSpace),Te=y.isVideoTexture!==!0,je=ge.__version===void 0||oe===!0,ce=ie.dataReady,ct=A(y,K);Dt(n.TEXTURE_CUBE_MAP,y);let Ge;if(y.isDepthTexture){if(Se=x(y.format===_r,y.type),je)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,K.width,K.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,K.width,K.height,0,le,pe,null)}else if(xe){Te&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Se,K.width,K.height);for(let Ae=0;Ae<6;Ae++){Ge=L[Ae].mipmaps;for(let ft=0;ft<Ge.length;ft++){let xn=Ge[ft];y.format!==wi?le!==null?Te?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,xn.width,xn.height,le,xn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Se,xn.width,xn.height,0,xn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,0,0,xn.width,xn.height,le,pe,xn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft,Se,xn.width,xn.height,0,le,pe,xn.data)}}}else{if(Ge=y.mipmaps,Te&&je){Ge.length>0&&ct++;let Ae=it(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ct,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Fe){Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,L[Ae].width,L[Ae].height,le,pe,L[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,L[Ae].width,L[Ae].height,0,le,pe,L[Ae].data);for(let ft=0;ft<Ge.length;ft++){let Yi=Ge[ft].image[Ae].image;Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,Yi.width,Yi.height,le,pe,Yi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Se,Yi.width,Yi.height,0,le,pe,Yi.data)}}else{Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,le,pe,L[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,le,pe,L[Ae]);for(let ft=0;ft<Ge.length;ft++){let xn=Ge[ft];Te?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,0,0,le,pe,xn.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ft+1,Se,le,pe,xn.image[Ae])}}}I(y)&&y.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),ge.__version=ie.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Qt(R,y,G,oe,ie,ge){let _e=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),ee=M(G.internalFormat,_e,Q,G.normalized,G.colorSpace),xe=i.get(y),Fe=i.get(G);if(Fe.__renderTarget=y,!xe.__hasExternalTextures){let L=Math.max(1,y.width>>ge),K=Math.max(1,y.height>>ge);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ge,ee,L,K,y.depth,0,_e,Q,null):t.texImage2D(ie,ge,ee,L,K,0,_e,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ie,Fe.__webglTexture,0,tn(y)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ie,Fe.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xi(R,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,R),y.depthBuffer){let oe=y.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ge=x(y.stencilBuffer,ie),_e=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(y),ge,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(y),ge,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ge,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,R)}else{let oe=y.textures;for(let ie=0;ie<oe.length;ie++){let ge=oe[ie],_e=s.convert(ge.format,ge.colorSpace),Q=s.convert(ge.type),ee=M(ge.internalFormat,_e,Q,ge.normalized,ge.colorSpace);ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(y),ee,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(y),ee,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ee,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function On(R,y,G){let oe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(y.depthTexture);ie.__renderTarget=y;let ge=oe?y.depthTexture.image[0]:y.depthTexture.image;(!ie.__webglTexture||ge.width!==y.width||ge.height!==y.height)&&(ge.width=y.width,ge.height=y.height,y.depthTexture.needsUpdate=!0),oe?Me(y.depthTexture,0):we(y.depthTexture,0);let _e=ie.__webglTexture,Q=tn(y),ee=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,xe=y.depthTexture.format===_r?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===dr)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,_e,0);else if(y.depthTexture.format===_r)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mi(R){let y=i.get(R),G=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),oe){let ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=oe}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let oe=0;oe<6;oe++)On(y.__webglFramebuffer[oe],R,oe);else R.texture.mipmaps.length>0?On(y.__webglFramebuffer[0],R,0):On(y.__webglFramebuffer,R,0);else if(G){y.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[oe]),y.__webglDepthbuffer[oe]===void 0)y.__webglDepthbuffer[oe]=n.createRenderbuffer(),Xi(y.__webglDepthbuffer[oe],R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Xi(y.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ci(R,y,G){let oe=i.get(R);y!==void 0&&Qt(oe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&mi(R)}function Ii(R){let y=R.texture,G=i.get(R),oe=i.get(y);R.addEventListener("dispose",Z),B(R);let ie=R.textures,ge=R.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=y.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ee=0;ee<y.mipmaps.length;ee++)G.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Q=0,ee=ie.length;Q<ee;Q++){let xe=i.get(ie[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let xe=s.convert(ee.format,ee.colorSpace),Fe=s.convert(ee.type),L=M(ee.internalFormat,xe,Fe,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),K=tn(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,K,L,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Xi(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),Dt(n.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Qt(G.__webglFramebuffer[Q][ee],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else Qt(G.__webglFramebuffer[Q],R,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);I(y)?C(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,ee=ie.length;Q<ee;Q++){let xe=ie[Q],Fe=i.get(xe),L=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(L=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Fe.__webglTexture),Dt(L,xe),Qt(G.__webglFramebuffer,R,xe,n.COLOR_ATTACHMENT0+Q,L,0),I(xe)&&C(L)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),Dt(Q,y),y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Qt(G.__webglFramebuffer[ee],R,y,n.COLOR_ATTACHMENT0,Q,ee);else Qt(G.__webglFramebuffer,R,y,n.COLOR_ATTACHMENT0,Q,0);I(y)?C(Q):y.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&mi(R)}function O(R){let y=R.textures;for(let G=0,oe=y.length;G<oe;G++){let ie=y[G];if(I(ie)&&ie.mipmapsAutoUpdate===!0){let ge=P(R),_e=i.get(ie).__webglTexture;t.bindTexture(ge,_e),C(ge),t.unbindTexture()}}}let Pi=[];function en(R){if(R.samples>0){if(ve(R)===!1){let y=R.textures,G=R.width,oe=R.height,ie=n.COLOR_BUFFER_BIT,ge=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(R),Q=y.length>1;if(Q)for(let xe=0;xe<y.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let xe=0;xe<y.length;xe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Fe=i.get(y[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,G,oe,0,0,G,oe,ie,n.NEAREST),l===!0&&(Pi.length=0,Pi.push(n.COLOR_ATTACHMENT0+xe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Pi.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<y.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Fe=i.get(y[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function tn(R){return Math.min(r.maxSamples,R.samples)}function ve(R){let y=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Sn(R){let y=a.render.frame;f.get(R)!==y&&(f.set(R,y),R.update())}function Ke(R,y){let G=R.colorSpace,oe=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==Ws&&G!==Oi&&(vt.getTransfer(G)===Vt?(oe!==wi||ie!==bi)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",G)),y}function it(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=se,this.getTextureUnits=Ce,this.setTextureUnits=De,this.setTexture2D=we,this.setTexture2DArray=Ne,this.setTexture3D=We,this.setTextureCube=Me,this.rebindTextures=Ci,this.setupRenderTarget=Ii,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=mi,this.setupFrameBufferTexture=Qt,this.useMultisampledRTT=ve,this.dispose=$}function PS(n,e){function t(i,r=Oi){let s,a=vt.getTransfer(r);if(i===bi)return n.UNSIGNED_BYTE;if(i===bh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===wd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yd)return n.BYTE;if(i===bd)return n.SHORT;if(i===co)return n.UNSIGNED_SHORT;if(i===yh)return n.INT;if(i===er)return n.UNSIGNED_INT;if(i===Fi)return n.FLOAT;if(i===tr)return n.HALF_FLOAT;if(i===Md)return n.ALPHA;if(i===Td)return n.RGB;if(i===wi)return n.RGBA;if(i===dr)return n.DEPTH_COMPONENT;if(i===_r)return n.DEPTH_STENCIL;if(i===Ad)return n.RED;if(i===Sh)return n.RED_INTEGER;if(i===Ss)return n.RG;if(i===Mh)return n.RG_INTEGER;if(i===Th)return n.RGBA_INTEGER;if(i===ll||i===cl||i===hl||i===ul)if(a===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ll)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ll)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===cl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===hl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ah||i===Eh||i===Rh||i===Ch)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ah)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Rh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ch)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ih||i===Ph||i===Lh||i===Dh||i===Nh||i===fl||i===Uh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ih||i===Ph)return a===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Lh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dh)return s.COMPRESSED_R11_EAC;if(i===Nh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===fl)return s.COMPRESSED_RG11_EAC;if(i===Uh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fh||i===Oh||i===kh||i===Bh||i===zh||i===Vh||i===Gh||i===Hh||i===Wh||i===qh||i===Xh||i===Yh||i===Zh||i===Jh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Vh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Gh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$h||i===Kh||i===jh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===$h)return a===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Kh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qh||i===eu||i===dl||i===tu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Qh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===eu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===dl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===tu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var LS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DS=`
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

}`,Kd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new el(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new gr({vertexShader:LS,fragmentShader:DS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new tl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jd=class extends pr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,u=null,h=null,p=null,g=null,w=typeof XRWebGLBinding<"u",v=new Kd,m={},S=t.getContextAttributes(),I=null,C=null,P=[],M=[],x=new yt,A=null,B=null,D=new ei;D.viewport=new Kt;let k=new ei;k.viewport=new Kt;let Z=[D,k],z=new xh,q=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=P[te];return we===void 0&&(we=new no,P[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=P[te];return we===void 0&&(we=new no,P[te]=we),we.getGripSpace()},this.getHand=function(te){let we=P[te];return we===void 0&&(we=new no,P[te]=we),we.getHandSpace()};function ne(te){let we=M.indexOf(te.inputSource);if(we===-1)return;let Ne=P[we];Ne!==void 0&&(Ne.update(te.inputSource,te.frame,c||a),Ne.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",re);for(let te=0;te<P.length;te++){let we=M[te];we!==null&&(M[te]=null,P[te].disconnect(we))}q=null,$=null,v.reset();for(let te in m)delete m[te];if(e.setRenderTarget(I),p=null,h=null,u=null,r=null,C=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),B!==null){let te=B.camera;te.fov=B.fov,te.zoom=B.zoom,te.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",X),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,We=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?_r:dr,We=S.stencil?Ks:er);let nt={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};u=this.getBinding(),h=u.createProjectionLayer(nt),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),C=new _i(h.textureWidth,h.textureHeight,{format:wi,type:bi,depthTexture:new Br(h.textureWidth,h.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new _i(p.framebufferWidth,p.framebufferHeight,{format:wi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),st.setContext(r),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function re(te){for(let we=0;we<te.removed.length;we++){let Ne=te.removed[we],We=M.indexOf(Ne);We>=0&&(M[We]=null,P[We].disconnect(Ne))}for(let we=0;we<te.added.length;we++){let Ne=te.added[we],We=M.indexOf(Ne);if(We===-1){for(let nt=0;nt<P.length;nt++)if(nt>=M.length){M.push(Ne),We=nt;break}else if(M[nt]===null){M[nt]=Ne,We=nt;break}if(We===-1)break}let Me=P[We];Me&&Me.connect(Ne)}}function J(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let we=te.near,Ne=te.far;v.texture!==null&&(v.depthNear>0&&(we=v.depthNear),v.depthFar>0&&(Ne=v.depthFar)),z.near=k.near=D.near=we,z.far=k.far=D.far=Ne,(q!==z.near||$!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,$=z.far),z.layers.mask=te.layers.mask|6,D.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let We=te.parent,Me=z.cameras;J(z,We);for(let nt=0;nt<Me.length;nt++)J(Me[nt],We);z.projectionMatrix.copy(D.projectionMatrix),z.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&te.isPerspectiveCamera&&(B={camera:te,fov:te.fov,zoom:te.zoom}),se(te,z,We)};function se(te,we,Ne){Ne===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Ne.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Qc*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(te){l=te,h!==null&&(h.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(te){return m[te]};let Ce=null;function De(te,we){if(f=we.getViewerPose(c||a),g=we,f!==null){let Ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let We=!1;Ne.length!==z.cameras.length&&(z.cameras.length=0,We=!0);for(let Ye=0;Ye<Ne.length;Ye++){let Dt=Ne[Ye],Wt=null;if(p!==null)Wt=p.getViewport(Dt);else{let Fn=u.getViewSubImage(h,Dt);Wt=Fn.viewport,Ye===0&&(e.setRenderTargetTextures(C,Fn.colorTexture,Fn.depthStencilTexture),e.setRenderTarget(C))}let St=Z[Ye];St===void 0&&(St=new ei,St.layers.enable(Ye),St.viewport=new Kt,Z[Ye]=St),St.matrix.fromArray(Dt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Dt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Ye===0&&(z.matrix.copy(St.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),We===!0&&z.cameras.push(St)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){u=i.getBinding();let Ye=u.getDepthInformation(Ne[0]);Ye&&Ye.isValid&&Ye.texture&&v.init(Ye,r.renderState)}if(Me&&Me.includes("camera-access")&&w){e.state.unbindTexture(),u=i.getBinding();for(let Ye=0;Ye<Ne.length;Ye++){let Dt=Ne[Ye].camera;if(Dt){let Wt=m[Dt];Wt||(Wt=new el,m[Dt]=Wt);let St=u.getCameraImage(Dt);Wt.sourceTexture=St}}}}for(let Ne=0;Ne<P.length;Ne++){let We=M[Ne],Me=P[Ne];We!==null&&Me!==void 0&&Me.update(We,we,c||a)}Ce&&Ce(te,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let st=new og;st.setAnimationLoop(De),this.setAnimationLoop=function(te){Ce=te},this.dispose=function(){}}},NS=new Bt,xg=new tt;xg.set(-1,0,0,0,1,0,0,0,1);function US(n,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,Dd(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,S,I,C){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(v,m):m.isMeshLambertMaterial?(s(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(v,m),u(v,m)):m.isMeshPhongMaterial?(s(v,m),f(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(v,m),h(v,m),m.isMeshPhysicalMaterial&&p(v,m,C)):m.isMeshMatcapMaterial?(s(v,m),g(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),w(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(a(v,m),m.isLineDashedMaterial&&o(v,m)):m.isPointsMaterial?l(v,m,S,I):m.isSpriteMaterial?c(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===ti&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===ti&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let S=e.get(m),I=S.envMap,C=S.envMapRotation;I&&(v.envMap.value=I,v.envMapRotation.value.setFromMatrix4(NS.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(xg),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function a(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function o(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function l(v,m,S,I){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=I*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function c(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function f(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function h(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,S){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function w(v,m){let S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function FS(n,e,t,i){let r={},s={};function a(S,I){let C=I.program;i.uniformBlockBinding(S,C,r[S.id])}function o(S,I){let C=r[S.id];C===void 0&&(g(S),C=l(S),r[S.id]=C,S.addEventListener("dispose",v));let P=I.program;i.updateUBOMapping(S,P);let M=e.render.frame;s[S.id]!==M&&(c(S),s[S.id]=M)}function l(S){let I=n.createBuffer(),C=S.__size,P=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,C,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(S){let I=r[S.id],C=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let M=0,x=C.length;M<x;M++){let A=C[M];if(Array.isArray(A))for(let B=0,D=A.length;B<D;B++)f(A[B],M,B,P);else f(A,M,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,I,C,P){if(h(S,I,C,P)===!0){let M=S.__offset,x=S.value;if(Array.isArray(x)){let A=0;for(let B=0;B<x.length;B++){let D=x[B],k=w(D,!0);u(D,S.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,S.__data)}}function u(S,I,C){typeof S=="number"||typeof S=="boolean"?I[C]=S:S.isMatrix3?(I[C]=S.elements[0],I[C+1]=S.elements[1],I[C+2]=S.elements[2],I[C+3]=0,I[C+4]=S.elements[3],I[C+5]=S.elements[4],I[C+6]=S.elements[5],I[C+7]=0,I[C+8]=S.elements[6],I[C+9]=S.elements[7],I[C+10]=S.elements[8],I[C+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-C),C):S.toArray(I,C)}function h(S,I,C,P){let M=S.value,x=I+"_"+C;if(Array.isArray(M)){P[x]===void 0&&(P[x]=[]);let A=P[x],B=!1;for(let D=0;D<M.length;D++)p(M[D],A,D)===!0&&(B=!0);return B}return p(M,P,x)}function p(S,I,C){if(I[C]===void 0)return typeof S=="number"||typeof S=="boolean"?I[C]=S:ArrayBuffer.isView(S)?I[C]=S.slice():I[C]=S.clone(),!0;{let P=I[C];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return I[C]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function g(S){let I=S.uniforms,C=0,P=16;for(let x=0,A=I.length;x<A;x++){let B=Array.isArray(I[x])?I[x]:[I[x]];for(let D=0,k=B.length;D<k;D++){let Z=B[D],z=Array.isArray(Z.value)?Z.value:[Z.value],q=Array.isArray(I[x])||Array.isArray(Z.value),$=C;for(let X=0,re=z.length;X<re;X++){let J=z[X],se=w(J,q),Ce=C%P,De=Ce%se.boundary,st=Ce+De;C+=De,st!==0&&P-st<se.storage&&(C+=P-st),X===0&&($=C),C+=se.storage}let ne=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ne((C-$)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=$}}let M=C%P;return M>0&&(C+=P-M),S.__size=C,S.__cache={},this}function w(S,I){let C={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(C.boundary=4,C.storage=4):S.isVector2?(C.boundary=8,C.storage=8):S.isVector3||S.isColor?(C.boundary=16,C.storage=12):S.isVector4?(C.boundary=16,C.storage=16):S.isMatrix3?(C.boundary=16,C.storage=48):S.isMatrix4?(C.boundary=16,C.storage=64):S.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(C.boundary=16,C.storage=S.byteLength):et("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function v(S){let I=S.target;I.removeEventListener("dispose",v),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:m}}var OS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yr=null;function kS(){return yr===null&&(yr=new ro(OS,16,16,Ss,tr),yr.name="DFG_LUT",yr.minFilter=kn,yr.magFilter=kn,yr.wrapS=ur,yr.wrapT=ur,yr.generateMipmaps=!1,yr.needsUpdate=!0),yr}var lu=class{constructor(e={}){let{canvas:t=L0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=bi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let w=p,v=new Set([Th,Mh,Sh]),m=new Set([bi,er,co,Ks,bh,wh]),S=new Uint32Array(4),I=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,M=null,x=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,Z=null,z=null,q=null,$=null;this._outputColorSpace=vi;let ne=0,X=0,re=null,J=-1,se=null,Ce=new Kt,De=new Kt,st=null,te=new It(0),we=0,Ne=t.width,We=t.height,Me=1,nt=null,cn=null,Ye=new Kt(0,0,Ne,We),Dt=new Kt(0,0,Ne,We),Wt=!1,St=new Ys,Fn=new ih,hn=!1,Ri=!1,Qt=new Bt,Xi=new V,On=new Kt,mi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ci=!1;function Ii(){return re===null?Me:1}let O=i;function Pi(b,F){return t.getContext(b,F)}let en,tn,ve,Sn,Ke,it,R,y,G,oe,ie,ge,_e,Q,ee,xe,Fe,L,K,le,pe,Se,Te;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let F="webgl2";if(O=Pi(F,b),O===null)throw Pi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Je("WebGLRenderer: "+b.message),b}function je(){en=new Jb(O),en.init(),pe=new PS(O,en),tn=new kb(O,en,e,pe),ve=new CS(O,en),tn.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),z=O.createFramebuffer(),q=O.createFramebuffer(),$=O.createFramebuffer(),Sn=new jb(O),Ke=new mS,it=new IS(O,en,ve,Ke,tn,pe,Sn),R=new Zb(D),y=new K1(O),Se=new Fb(O,y),G=new $b(O,y,Sn,Se),oe=new ew(O,G,y,Se,Sn),L=new Qb(O,tn,it),ee=new Bb(Ke),ie=new pS(D,R,en,tn,Se,ee),ge=new US(D,Ke),_e=new xS,Q=new SS(en),Fe=new Ub(D,R,ve,oe,g,l),xe=new RS(D,oe,tn),Te=new FS(O,Sn,tn,ve),K=new Ob(O,en,Sn),le=new Kb(O,en,Sn),Sn.programs=ie.programs,D.capabilities=tn,D.extensions=en,D.properties=Ke,D.renderLists=_e,D.shadowMap=xe,D.state=ve,D.info=Sn}w!==bi&&(B=new nw(w,t.width,t.height,o,r,s));let ce=new jd(D,O);this.xr=ce,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=en.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=en.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b===void 0||b===Me||(Me=b,this.setSize(Ne,We,!1))},this.getSize=function(b){return b.set(Ne,We)},this.setSize=function(b,F,Y=!0){if(ce.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,We=F,t.width=Math.floor(b*Me),t.height=Math.floor(F*Me),Y===!0&&(t.style.width=b+"px",t.style.height=F+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Ne*Me,We*Me).floor()},this.setDrawingBufferSize=function(b,F,Y){Ne=b,We=F,Me=Y,t.width=Math.floor(b*Y),t.height=Math.floor(F*Y),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(w===bi){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ce)},this.getViewport=function(b){return b.copy(Ye)},this.setViewport=function(b,F,Y,H){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,F,Y,H),ve.viewport(Ce.copy(Ye).multiplyScalar(Ii()).round())},this.getScissor=function(b){return b.copy(Dt)},this.setScissor=function(b,F,Y,H){b.isVector4?Dt.set(b.x,b.y,b.z,b.w):Dt.set(b,F,Y,H),ve.scissor(De.copy(Dt).multiplyScalar(Ii()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(b){ve.setScissorTest(Wt=b)},this.setOpaqueSort=function(b){nt=b},this.setTransparentSort=function(b){cn=b},this.getClearColor=function(b){return b.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let H=0;if(b){let W=!1;if(re!==null){let ye=re.texture.format;W=v.has(ye)}if(W){let ye=re.texture.type,ke=m.has(ye),be=Fe.getClearColor(),Ie=Fe.getClearAlpha(),qe=be.r,Qe=be.g,Mt=be.b;ke?(S[0]=qe,S[1]=Qe,S[2]=Mt,S[3]=Ie,O.clearBufferuiv(O.COLOR,0,S)):(I[0]=qe,I[1]=Qe,I[2]=Mt,I[3]=Ie,O.clearBufferiv(O.COLOR,0,I))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),B!==null&&B.dispose(),Fe.dispose(),_e.dispose(),Q.dispose(),it.dispose(),Ke.dispose(),R.dispose(),oe.dispose(),G.dispose(),Se.dispose(),Te.dispose(),ie.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",xm),ce.removeEventListener("sessionend",vm),Fs.stop()};function ct(b){b.preventDefault(),Pd("WebGLRenderer: Context Lost."),k=!0}function Ge(){Pd("WebGLRenderer: Context Restored."),k=!1;let b=Sn.autoReset,F=xe.enabled,Y=xe.autoUpdate,H=xe.needsUpdate,W=xe.type;je(),Sn.autoReset=b,xe.enabled=F,xe.autoUpdate=Y,xe.needsUpdate=H,xe.type=W}function Ae(b){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){let F=b.target;F.removeEventListener("dispose",ft),xn(F)}function xn(b){Yi(b),Ke.remove(b)}function Yi(b){let F=Ke.get(b).programs;F!==void 0&&(F.forEach(function(Y){ie.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,H,W,ye){F===null&&(F=mi);let ke=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=o1(b,F,Y,H,W);ve.setMaterial(H,ke);let Ie=Y.index,qe=1;if(H.wireframe===!0){if(Ie=G.getWireframeAttribute(Y),Ie===void 0)return;qe=2}let Qe=Y.drawRange,Mt=Y.attributes.position,Ve=Qe.start*qe,xt=(Qe.start+Qe.count)*qe;ye!==null&&(Ve=Math.max(Ve,ye.start*qe),xt=Math.min(xt,(ye.start+ye.count)*qe)),Ie!==null?(Ve=Math.max(Ve,0),xt=Math.min(xt,Ie.count)):Mt!=null&&(Ve=Math.max(Ve,0),xt=Math.min(xt,Mt.count));let un=xt-Ve;if(un<0||un===1/0)return;Se.setup(W,H,be,Y,Ie);let Yt,qt=K;if(Ie!==null&&(Yt=y.get(Ie),qt=le,qt.setIndex(Yt)),W.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*Ii()),qt.setMode(O.LINES)):qt.setMode(O.TRIANGLES);else if(W.isLine){let qn=H.linewidth;qn===void 0&&(qn=1),ve.setLineWidth(qn*Ii()),W.isLineSegments?qt.setMode(O.LINES):W.isLineLoop?qt.setMode(O.LINE_LOOP):qt.setMode(O.LINE_STRIP)}else W.isPoints?qt.setMode(O.POINTS):W.isSprite&&qt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(en.get("WEBGL_multi_draw"))qt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qn=W._multiDrawStarts,Be=W._multiDrawCounts,Qn=W._multiDrawCount,kt=Ie?y.get(Ie).bytesPerElement:1,Os=Ke.get(H).currentProgram.getUniforms();for(let Xn=0;Xn<Qn;Xn++)Os.setValue(O,"_gl_DrawID",Xn),qt.render(qn[Xn]/kt,Be[Xn])}else if(W.isInstancedMesh)qt.renderInstances(Ve,un,W.count);else if(Y.isInstancedBufferGeometry){let qn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Be=Math.min(Y.instanceCount,qn);qt.renderInstances(Ve,un,Be)}else qt.render(Ve,un)};function gm(b,F,Y,H){Z!==null&&b.isNodeMaterial&&Z.setObject(H,b),hn===!0&&ee.setState(b,Y,!1),b.transparent===!0&&b.side===ni&&b.forceSinglePass===!1?(b.side=ti,b.needsUpdate=!0,Oo(b,F,H),b.side=bs,b.needsUpdate=!0,Oo(b,F,H),b.side=ni):Oo(b,F,H)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),Z!==null&&Z.renderStart(b,F,Y),M=Q.get(Y),M.init(F),A.push(M),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(M.pushLight(W),W.castShadow&&M.pushShadow(W))}),M.setupLights(),Z!==null&&Z.updateLights(M.state.lightsArray),Ri=this.localClippingEnabled,hn=ee.init(this.clippingPlanes,Ri),hn===!0&&ee.setGlobalState(this.clippingPlanes,F),Z!==null&&xe.render(M.state.shadowsArray,Y,F);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let ke=0;ke<ye.length;ke++){let be=ye[ke];gm(be,Y,F,W),H.add(be)}else gm(ye,Y,F,W),H.add(ye)}),M=A.pop(),Z!==null&&Z.renderEnd(),H},this.compileAsync=function(b,F,Y=null){let H=this.compile(b,F,Y);return new Promise(W=>{function ye(){if(H.forEach(function(ke){let Ie=Ke.get(ke).currentProgram;(Ie===void 0||Ie.isReady())&&H.delete(ke)}),H.size===0){W(b);return}setTimeout(ye,10)}en.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Af=null;function s1(b){Af&&Af(b)}function xm(){Fs.stop()}function vm(){Fs.start()}let Fs=new og;Fs.setAnimationLoop(s1),typeof self<"u"&&Fs.setContext(self),this.setAnimationLoop=function(b){Af=b,ce.setAnimationLoop(b),b===null?Fs.stop():Fs.start()},ce.addEventListener("sessionstart",xm),ce.addEventListener("sessionend",vm),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Z!==null&&Z.renderStart(b,F);let Y=ce.enabled===!0&&ce.isPresenting===!0,H=B!==null&&(re===null||Y)&&B.begin(D,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(F),F=ce.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,F,re),M=Q.get(b,A.length),M.init(F),M.state.textureUnits=it.getTextureUnits(),A.push(M),Qt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Fn.setFromArrayCamera(F):St.setFromProjectionMatrix(Qt,Di,F.reversedDepth),Ri=this.localClippingEnabled,hn=ee.init(this.clippingPlanes,Ri),P=_e.get(b,x.length),P.init(),x.push(P),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let ke=D.xr.getDepthSensingMesh();ke!==null&&Ef(ke,F,-1/0,D.sortObjects)}Ef(b,F,0,D.sortObjects),P.finish(),Z!==null&&Z.updateLights(M.state.lightsArray),D.sortObjects===!0&&P.sort(nt,cn),Ci=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ci&&Fe.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),hn===!0&&ee.beginShadows();let W=M.state.shadowsArray;if(xe.render(W,b,F),hn===!0&&ee.endShadows(),(H&&B.hasRenderPass())===!1){let ke=P.opaque,be=P.transmissive;if(M.setupLights(),F.isArrayCamera){let Ie=F.cameras;if(be.length>0)for(let qe=0,Qe=Ie.length;qe<Qe;qe++){let Mt=Ie[qe];ym(ke,be,b,Mt)}Ci&&Fe.render(b);for(let qe=0,Qe=Ie.length;qe<Qe;qe++){let Mt=Ie[qe];_m(P,b,Mt,Mt.viewport)}}else be.length>0&&ym(ke,be,b,F),Ci&&Fe.render(b),_m(P,b,F)}re!==null&&X===0&&(it.updateMultisampleRenderTarget(re),it.updateRenderTargetMipmap(re)),H&&B.end(D),b.isScene===!0&&b.onAfterRender(D,b,F),Se.resetDefaultState(),J=-1,se=null,A.pop(),A.length>0?(M=A[A.length-1],it.setTextureUnits(M.state.textureUnits),hn===!0&&ee.setGlobalState(D.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?P=x[x.length-1]:P=null,Z!==null&&Z.renderEnd()};function Ef(b,F,Y,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let ke=F.isArrayCamera?Fn:St;if(!b.frustumCulled||b.intersectsFrustum(ke)){H&&On.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Qt);let be=oe.update(b),Ie=b.material;Ie.visible&&P.push(b,be,Ie,Y,On.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let ke=F.isArrayCamera?Fn:St;if(!b.frustumCulled||b.intersectsFrustum(ke)){let be=oe.update(b),Ie=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),On.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),On.copy(be.boundingSphere.center)),On.applyMatrix4(b.matrixWorld).applyMatrix4(Qt)),Array.isArray(Ie)){let qe=be.groups;for(let Qe=0,Mt=qe.length;Qe<Mt;Qe++){let Ve=qe[Qe],xt=Ie[Ve.materialIndex];xt&&xt.visible&&P.push(b,be,xt,Y,On.z,Ve,F)}}else Ie.visible&&P.push(b,be,Ie,Y,On.z,null,F)}}}let ye=b.children;for(let ke=0,be=ye.length;ke<be;ke++)Ef(ye[ke],F,Y,H)}function _m(b,F,Y,H){let{opaque:W,transmissive:ye,transparent:ke}=b;M.setupLightsView(Y),hn===!0&&ee.setGlobalState(D.clippingPlanes,Y),H&&ve.viewport(Ce.copy(H)),W.length>0&&mc(W,F,Y),ye.length>0&&mc(ye,F,Y),ke.length>0&&mc(ke,F,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ym(b,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){let Ve=en.has("EXT_color_buffer_half_float")||en.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new _i(1,1,{generateMipmaps:!0,type:Ve?tr:bi,minFilter:vr,samples:Math.max(4,tn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let ye=M.state.transmissionRenderTarget[H.id],ke=H.viewport||Ce;ye.setSize(ke.z*D.transmissionResolutionScale,ke.w*D.transmissionResolutionScale);let be=D.getRenderTarget(),Ie=D.getActiveCubeFace(),qe=D.getActiveMipmapLevel();D.setRenderTarget(ye),D.getClearColor(te),we=D.getClearAlpha(),we<1&&D.setClearColor(16777215,.5),D.clear(),Ci&&Fe.render(Y);let Qe=D.toneMapping;D.toneMapping=xr;let Mt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),hn===!0&&ee.setGlobalState(D.clippingPlanes,H),mc(b,Y,H),it.updateMultisampleRenderTarget(ye),it.updateRenderTargetMipmap(ye),en.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let xt=0,un=F.length;xt<un;xt++){let Yt=F[xt],{object:qt,geometry:qn,material:Be,group:Qn}=Yt;if(Be.side===ni&&qt.layers.test(H.layers)){let kt=Be.side;Be.side=ti,Be.needsUpdate=!0,bm(qt,Y,H,qn,Be,Qn),Be.side=kt,Be.needsUpdate=!0,Ve=!0}}Ve===!0&&(it.updateMultisampleRenderTarget(ye),it.updateRenderTargetMipmap(ye))}D.setRenderTarget(be,Ie,qe),D.setClearColor(te,we),Mt!==void 0&&(H.viewport=Mt),D.toneMapping=Qe}function mc(b,F,Y){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ye=b.length;W<ye;W++){let ke=b[W],{object:be,geometry:Ie,group:qe}=ke,Qe=ke.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),be.layers.test(Y.layers)&&bm(be,F,Y,Ie,Qe,qe)}}function bm(b,F,Y,H,W,ye){Z!==null&&W.isNodeMaterial&&Z.setObject(b,W),b.onBeforeRender(D,F,Y,H,W,ye),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(D,F,Y,H,b,ye),W.transparent===!0&&W.side===ni&&W.forceSinglePass===!1?(W.side=ti,W.needsUpdate=!0,D.renderBufferDirect(Y,F,H,W,b,ye),W.side=bs,W.needsUpdate=!0,D.renderBufferDirect(Y,F,H,W,b,ye),W.side=ni):D.renderBufferDirect(Y,F,H,W,b,ye),b.onAfterRender(D,F,Y,H,W,ye)}function wm(b){let F=0;for(let Y of b)Y.texture!==null&&F++;return F}function Oo(b,F,Y){F.isScene!==!0&&(F=mi);let H=Ke.get(b),W=M.state.lights,ye=M.state.shadowsArray,ke=W.state.version,be=ie.getParameters(b,W.state,ye,F,Y,M.state.lightProbeGridArray),Ie=ie.getProgramCacheKey(be),qe=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=R.get(b.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",ft),qe=new Map,H.programs=qe,H.programVariants=new Map);let Mt=qe.get(Ie);if(Mt!==void 0){if(H.currentProgram===Mt&&H.lightsStateVersion===ke)return Mm(b,be),Mt}else be.uniforms=ie.getUniforms(b),Z!==null&&b.isNodeMaterial&&Z.build(b,Y,be),b.onBeforeCompile(be,D),Mt=ie.acquireProgram(be,Ie),qe.set(Ie,Mt),H.uniforms=be.uniforms;let Ve=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),Mm(b,be),H.needsLights=c1(b),H.lightsStateVersion=ke,H.needsLights&&(Ve.ambientLightColor.value=W.state.ambient,Ve.sunLights.value=W.state.sun,Ve.sunLightShadows.value=W.state.sunShadow,Ve.directionalLights.value=W.state.directional,Ve.directionalLightShadows.value=W.state.directionalShadow,Ve.spotLights.value=W.state.spot,Ve.spotLightShadows.value=W.state.spotShadow,Ve.rectAreaLights.value=W.state.rectArea,Ve.ltc_1.value=W.state.rectAreaLTC1,Ve.ltc_2.value=W.state.rectAreaLTC2,Ve.pointLights.value=W.state.point,Ve.pointLightShadows.value=W.state.pointShadow,Ve.hemisphereLights.value=W.state.hemi,Ve.sunShadowMatrix.value=W.state.sunShadowMatrix,Ve.sunShadowCascade.value=W.state.sunShadowCascade,Ve.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ve.spotLightMatrix.value=W.state.spotLightMatrix,Ve.spotLightMap.value=W.state.spotLightMap,Ve.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=wm(M.state.lightProbeGridArray),H.currentProgram=Mt,H.uniformsList=null,Mt}function a1(b,F,Y,H,W){let ye=Ke.get(b),ke=ye.currentProgram.id+","+H+","+W,be=ye.programVariants.get(ke);return be===void 0?(be=Oo(b,F,Y),ye.programVariants.set(ke,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=W),be}function Sm(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=ho.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Mm(b,F){let Y=Ke.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function o1(b,F,Y,H,W){F.isScene!==!0&&(F=mi),it.resetTextureUnits();let ye=F.fog,ke=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,be=re===null?D.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:vt.workingColorSpace,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,qe=R.get(H.envMap||ke,Ie),Qe=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Mt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ve=!!Y.morphAttributes.position,xt=!!Y.morphAttributes.normal,un=!!Y.morphAttributes.color,Yt=xr;H.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Yt=D.toneMapping);let qt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qn=qt!==void 0?qt.length:0,Be=Ke.get(H),Qn=M.state.lights;if(hn===!0&&(Ri===!0||b!==se)){let Zt=b===se&&H.id===J;ee.setState(H,b,Zt)}let kt=!1,Os=!1;H.version===Be.__version?Be.needsLights&&Be.lightsStateVersion!==Qn.state.version||W.isBatchedMesh&&Be.batching===!1||!W.isBatchedMesh&&Be.batching===!0||W.isBatchedMesh&&Be.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Be.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Be.instancing===!1||!W.isInstancedMesh&&Be.instancing===!0||W.isSkinnedMesh&&Be.skinning===!1||!W.isSkinnedMesh&&Be.skinning===!0||W.isInstancedMesh&&Be.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Be.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Be.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Be.instancingMorph===!1&&W.morphTexture!==null||Be.envMap!==qe||H.fog===!0&&Be.fog!==ye||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ee.numPlanes||Be.numIntersection!==ee.numIntersection)||Be.vertexAlphas!==Qe||Be.vertexTangents!==Mt||Be.morphTargets!==Ve||Be.morphNormals!==xt||Be.morphColors!==un||Be.morphTargetsCount!==qn||Be.numLightProbeGrids!==wm(M.state.lightProbeGridArray)?kt=!0:(Be.outputColorSpace!==be||Be.toneMapping!==Yt)&&(Os=!0):(kt=!0,Be.__version=H.version);let Xn=Be.currentProgram;(kt===!0||Os===!0)&&(Xn=Os===!0?a1(H,F,W,be,Yt):Oo(H,F,W),Z&&H.isNodeMaterial&&Z.onUpdateProgram(H,Xn,Be));let gc=!1,hs=!1,ks=!1,Ct=Xn.getUniforms(),Ln=Be.uniforms;if(ve.useProgram(Xn.program)&&(gc=!0,hs=!0,ks=!0),H.id!==J&&(J=H.id,hs=!0),gc||se!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ct.setValue(O,"projectionMatrix",b.projectionMatrix),Ct.setValue(O,"viewMatrix",b.matrixWorldInverse);let Mn=Ct.map.cameraPosition;Mn!==void 0&&Mn.setValue(O,Xi.setFromMatrixPosition(b.matrixWorld)),tn.logarithmicDepthBuffer&&Ct.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Ct.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),se!==b&&(se=b,hs=!0,ks=!0)}if(Be.needsLights&&(Qn.state.sunShadowMap.length>0&&Ct.setValue(O,"sunShadowMap",Qn.state.sunShadowMap,it),Qn.state.directionalShadowMap.length>0&&Ct.setValue(O,"directionalShadowMap",Qn.state.directionalShadowMap,it),Qn.state.spotShadowMap.length>0&&Ct.setValue(O,"spotShadowMap",Qn.state.spotShadowMap,it),Qn.state.pointShadowMap.length>0&&Ct.setValue(O,"pointShadowMap",Qn.state.pointShadowMap,it)),W.isSkinnedMesh){Ct.setOptional(O,W,"bindMatrix"),Ct.setOptional(O,W,"bindMatrixInverse");let Zt=W.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Ct.setValue(O,"boneTexture",Zt.boneTexture,it))}W.isBatchedMesh&&(Ct.setOptional(O,W,"batchingTexture"),Ct.setValue(O,"batchingTexture",W._matricesTexture,it),Ct.setOptional(O,W,"batchingIdTexture"),Ct.setValue(O,"batchingIdTexture",W._indirectTexture,it),Ct.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Ct.setValue(O,"batchingColorTexture",W._colorsTexture,it));let Zi=Y.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&L.update(W,Y,Xn),(hs||Be.receiveShadow!==W.receiveShadow)&&(Be.receiveShadow=W.receiveShadow,Ct.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=kS()),hs){if(Ct.setValue(O,"toneMappingExposure",D.toneMappingExposure),Be.needsLights&&l1(Ln,ks),ye&&H.fog===!0&&ge.refreshFogUniforms(Ln,ye),ge.refreshMaterialUniforms(Ln,H,Me,We,M.state.transmissionRenderTarget[b.id]),Be.needsLights&&Be.numLightProbeGrids>0){let Zt=C,Mn=0;for(let lr of M.state.lightProbeGridArray)lr.texture!==null&&(Zt.textures[Mn]=lr.texture,Zt.min[Mn]=lr.boundingBox.min,Zt.max[Mn]=lr.boundingBox.max,Zt.resolution[Mn]=lr.resolution,Zt.intensity[Mn]=lr.intensity,Mn++);for(let lr in Zt)Zt[lr].length=Mn;Ln.probesSH.value=Zt.textures,Ln.probesMin.value=Zt.min,Ln.probesMax.value=Zt.max,Ln.probesResolution.value=Zt.resolution,Ln.probesIntensity.value=Zt.intensity}ho.upload(O,Sm(Be),Ln,it)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ho.upload(O,Sm(Be),Ln,it),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Ct.setValue(O,"center",W.center),Ct.setValue(O,"modelViewMatrix",W.modelViewMatrix),Ct.setValue(O,"normalMatrix",W.normalMatrix),Ct.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Zt=H.uniformsGroups;for(let Mn=0,lr=Zt.length;Mn<lr;Mn++){let Am=Zt[Mn];Te.update(Am,Xn),Te.bind(Am,Xn)}}return Xn}function l1(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function c1(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,F,Y){let H=Ke.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ke.get(b.texture).__webglTexture=F,Ke.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let Y=Ke.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Y=0){re=b,ne=F,X=Y;let H=null,W=!1,ye=!1;if(b){let be=Ke.get(b);if(be.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,be.__webglFramebuffer),Ce.copy(b.viewport),De.copy(b.scissor),st=b.scissorTest,ve.viewport(Ce),ve.scissor(De),ve.setScissorTest(st),J=-1;return}else if(be.__webglFramebuffer===void 0)it.setupRenderTarget(b);else if(be.__hasExternalTextures)it.rebindTextures(b,Ke.get(b.texture).__webglTexture,Ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Ke.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(b)}}let Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(ye=!0);let qe=Ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?H=qe[F][Y]:H=qe[F],W=!0):b.samples>0&&it.useMultisampledRTT(b)===!1?H=Ke.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[Y]:H=qe,Ce.copy(b.viewport),De.copy(b.scissor),st=b.scissorTest}else Ce.copy(Ye).multiplyScalar(Me).round(),De.copy(Dt).multiplyScalar(Me).round(),st=Wt;if(Y!==0&&(H=z),ve.bindFramebuffer(O.FRAMEBUFFER,H)&&ve.drawBuffers(b,H),ve.viewport(Ce),ve.scissor(De),ve.setScissorTest(st),W){let be=Ke.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Y)}else if(ye){let be=F;for(let Ie=0;Ie<b.textures.length;Ie++){let qe=Ke.get(b.textures[Ie]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ie,qe.__webglTexture,Y,be)}}else if(b!==null&&Y!==0){let be=Ke.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,be.__webglTexture,Y)}J=-1};function Tm(b){let F=Ke.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=tn.textureFormatReadable(b.format),F.__typeReadable=tn.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,Y,H,W,ye,ke,be=0){if(!(b&&b.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie){let qe=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Ie);try{let Qe=b.textures[be],Mt=Qe.format,Ve=Qe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let xt=Tm(Qe);if(xt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-W&&O.readPixels(F,Y,H,W,pe.convert(Mt),pe.convert(Ve),ye)}finally{ve.bindFramebuffer(O.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,H,W,ye,ke,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ke!==void 0&&(Ie=Ie[ke]),Array.isArray(Ie)&&(Ie=Ie[0]),Ie)if(F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-W){let qe=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Ie);let Qe=b.textures[be],Mt=Qe.format,Ve=Qe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let xt=Tm(Qe);if(xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,un),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(F,Y,H,W,pe.convert(Mt),pe.convert(Ve),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(O.READ_FRAMEBUFFER,qe);let Yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await N0(O,Yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,un),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(un),O.deleteSync(Yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(b.image.width*H),ye=Math.floor(b.image.height*H),ke=F!==null?F.x:0,be=F!==null?F.y:0;it.setTexture2D(b,0),ve.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,ke,be,W,ye),ve.unbindTexture()},this.copyTextureToTexture=function(b,F,Y=null,H=null,W=0,ye=0){let ke,be,Ie,qe,Qe,Mt,Ve,xt,un,Yt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Y!==null)ke=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Ie=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,Qe=Y.min.y,Mt=Y.isBox3?Y.min.z:0;else{let Ct=Math.pow(2,-W);ke=Math.floor(b.width*Ct),be=Math.floor(b.height*Ct),b.isDataArrayTexture?Ie=Yt.depth:b.isData3DTexture?Ie=Math.floor(Yt.depth*Ct):Ie=1,qe=0,Qe=0,Mt=0}H!==null?(Ve=H.x,xt=H.y,un=H.z):(Ve=0,xt=0,un=0);let qt=pe.convert(F.format),qn=pe.convert(F.type),Be;F.isData3DTexture?(it.setTexture3D(F,0),Be=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(it.setTexture2DArray(F,0),Be=O.TEXTURE_2D_ARRAY):(it.setTexture2D(F,0),Be=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Qn=ve.getParameter(O.UNPACK_ROW_LENGTH),kt=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),Os=ve.getParameter(O.UNPACK_SKIP_PIXELS),Xn=ve.getParameter(O.UNPACK_SKIP_ROWS),gc=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Yt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Yt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,Mt);let hs=b.isDataArrayTexture||b.isData3DTexture,ks=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let Ct=Ke.get(b),Ln=Ke.get(F),Zi=Ke.get(Ct.__renderTarget),Zt=Ke.get(Ln.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Zi.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Mn=0;Mn<Ie;Mn++)hs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(b).__webglTexture,W,Mt+Mn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(F).__webglTexture,ye,un+Mn)),O.blitFramebuffer(qe,Qe,qe+ke,Qe+be,Ve,xt,Ve+ke,xt+be,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ke.has(b)){let Ct=Ke.get(b),Ln=Ke.get(F);ve.bindFramebuffer(O.READ_FRAMEBUFFER,q),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,$);for(let Zi=0;Zi<Ie;Zi++)hs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ct.__webglTexture,W,Mt+Zi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,W),ks?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ln.__webglTexture,ye,un+Zi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ln.__webglTexture,ye),W!==0?O.blitFramebuffer(qe,Qe,qe+ke,Qe+be,Ve,xt,Ve+ke,xt+be,O.COLOR_BUFFER_BIT,O.NEAREST):ks?O.copyTexSubImage3D(Be,ye,Ve,xt,un+Zi,qe,Qe,ke,be):O.copyTexSubImage2D(Be,ye,Ve,xt,qe,Qe,ke,be);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ks?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Be,ye,Ve,xt,un,ke,be,Ie,qt,qn,Yt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Be,ye,Ve,xt,un,Yt.width,Yt.height,Ie,qt,Yt.data):O.texSubImage3D(Be,ye,Ve,xt,un,ke,be,Ie,qt,qn,Yt):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Ve,xt,ke,be,qt,qn,Yt.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Ve,xt,Yt.width,Yt.height,qt,Yt.data):O.texSubImage2D(O.TEXTURE_2D,ye,Ve,xt,ke,be,qt,qn,Yt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Qn),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kt),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,Os),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Xn),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,gc),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Be),ve.unbindTexture()},this.initRenderTarget=function(b){Ke.get(b).__webglFramebuffer===void 0&&it.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?it.setTextureCube(b,0):b.isData3DTexture?it.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?it.setTexture2DArray(b,0):it.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){ne=0,X=0,re=null,ve.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Si=Uint8Array,po=Uint16Array,BS=Int32Array,vg=new Si([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),_g=new Si([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),zS=new Si([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),yg=function(n,e){for(var t=new po(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new BS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},bg=yg(vg,2),wg=bg.b,VS=bg.r;wg[28]=258,VS[258]=28;var Sg=yg(_g,0),GS=Sg.b,hR=Sg.r,tp=new po(32768);for(zt=0;zt<32768;++zt)Gr=(zt&43690)>>1|(zt&21845)<<1,Gr=(Gr&52428)>>2|(Gr&13107)<<2,Gr=(Gr&61680)>>4|(Gr&3855)<<4,tp[zt]=((Gr&65280)>>8|(Gr&255)<<8)>>1;var Gr,zt,vl=(function(n,e,t){for(var i=n.length,r=0,s=new po(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new po(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new po(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],f=e-n[r],u=a[n[r]-1]++<<f,h=u|(1<<f)-1;u<=h;++u)o[tp[u]>>l]=c}else for(o=new po(i),r=0;r<i;++r)n[r]&&(o[r]=tp[a[n[r]-1]++]>>15-n[r]);return o}),_l=new Si(288);for(zt=0;zt<144;++zt)_l[zt]=8;var zt;for(zt=144;zt<256;++zt)_l[zt]=9;var zt;for(zt=256;zt<280;++zt)_l[zt]=7;var zt;for(zt=280;zt<288;++zt)_l[zt]=8;var zt,Mg=new Si(32);for(zt=0;zt<32;++zt)Mg[zt]=5;var zt;var HS=vl(_l,9,1);var WS=vl(Mg,5,1),Qd=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},nr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ep=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},qS=function(n){return(n+7)/8|0},XS=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Si(n.subarray(e,t))};var YS=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ir=function(n,e,t){var i=new Error(e||YS[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,ir),!t)throw i;return i},ZS=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Si(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Si(r*3));var c=function(Ye){var Dt=t.length;if(Ye>Dt){var Wt=new Si(Math.max(Dt*2,Ye));Wt.set(t),t=Wt}},f=e.f||0,u=e.p||0,h=e.b||0,p=e.l,g=e.d,w=e.m,v=e.n,m=r*8;do{if(!p){f=nr(n,u,1);var S=nr(n,u+1,3);if(u+=3,S)if(S==1)p=HS,g=WS,w=9,v=5;else if(S==2){var M=nr(n,u,31)+257,x=nr(n,u+10,15)+4,A=M+nr(n,u+5,31)+1;u+=14;for(var B=new Si(A),D=new Si(19),k=0;k<x;++k)D[zS[k]]=nr(n,u+k*3,7);u+=x*3;for(var Z=Qd(D),z=(1<<Z)-1,q=vl(D,Z,1),k=0;k<A;){var $=q[nr(n,u,z)];u+=$&15;var I=$>>4;if(I<16)B[k++]=I;else{var ne=0,X=0;for(I==16?(X=3+nr(n,u,3),u+=2,ne=B[k-1]):I==17?(X=3+nr(n,u,7),u+=3):I==18&&(X=11+nr(n,u,127),u+=7);X--;)B[k++]=ne}}var re=B.subarray(0,M),J=B.subarray(M);w=Qd(re),v=Qd(J),p=vl(re,w,1),g=vl(J,v,1)}else ir(1);else{var I=qS(u)+4,C=n[I-4]|n[I-3]<<8,P=I+C;if(P>r){l&&ir(0);break}o&&c(h+C),t.set(n.subarray(I,P),h),e.b=h+=C,e.p=u=P*8,e.f=f;continue}if(u>m){l&&ir(0);break}}o&&c(h+131072);for(var se=(1<<w)-1,Ce=(1<<v)-1,De=u;;De=u){var ne=p[ep(n,u)&se],st=ne>>4;if(u+=ne&15,u>m){l&&ir(0);break}if(ne||ir(2),st<256)t[h++]=st;else if(st==256){De=u,p=null;break}else{var te=st-254;if(st>264){var k=st-257,we=vg[k];te=nr(n,u,(1<<we)-1)+wg[k],u+=we}var Ne=g[ep(n,u)&Ce],We=Ne>>4;Ne||ir(3),u+=Ne&15;var J=GS[We];if(We>3){var we=_g[We];J+=ep(n,u)&(1<<we)-1,u+=we}if(u>m){l&&ir(0);break}o&&c(h+131072);var Me=h+te;if(h<J){var nt=s-J,cn=Math.min(J,Me);for(nt+h<0&&ir(3);h<cn;++h)t[h]=i[nt+h]}for(;h<Me;++h)t[h]=t[h-J]}}e.l=p,e.p=De,e.b=h,e.f=f,p&&(f=1,e.m=w,e.d=g,e.n=v)}while(!f);return h!=t.length&&a?XS(t,0,h):t.subarray(0,h)};var JS=new Si(0);var $S=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&ir(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},KS=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function uu(n,e){var t=$S(n);return t+8>n.length&&ir(6,"invalid gzip data"),ZS(n.subarray(t,-8),{i:2},e&&e.out||new Si(KS(n)),e&&e.dictionary)}var jS=typeof TextDecoder<"u"&&new TextDecoder,QS=0;try{jS.decode(JS,{stream:!0}),QS=1}catch{}async function rr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:f}=await l.read();if(c)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function fu(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}vt.enabled=!1;var Wr=document.querySelector("canvas"),zn=(()=>{try{return new lu({canvas:Wr,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw fu("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();zn.outputColorSpace=Ws;var ht=new Yo,me=new ei(66,.5,.012,60);me.rotation.order="YXZ";ht.add(me);var Mi=(n=0,e=0,t=0)=>new V(n,e,t),Re={lamp:{value:Mi()},corr:{value:Mi()},moon:{value:Mi()},tube:{value:Mi()},spill:{value:Mi()},amb:{value:Mi()},lampAt:{value:Mi(1.162,1.07,.292)},torchAt:{value:Mi()},torchTo:{value:Mi(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:Mi()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:Mi(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:Mi(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},pu=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,mu=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,gu=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,eM=pu+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+mu+`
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
#ifdef RAVI_SIT
  // Warm spill from the cigarette side, cool edge from the open range.
  float sideLight=smoothstep(-.36,.92,dot(bn,normalize(vec3(-.64,.23,.73))));
  float collar=smoothstep(-.18,-.117,features.y)*(1.-smoothstep(-.11,-.073,features.y));
  float falloff=smoothstep(.34,.99,P.y);
  col*=mix(vec3(.24,.31,.40),vec3(1.04,.84,.64),sideLight)*mix(.33,.95,falloff);
  col*=1.-.58*collar*(1.-smoothstep(.05,.115,abs(features.x)));
  col+=vec3(.013,.019,.026)*pow(1.-clamp(dot(n,V),0.,1.),3.)*falloff;
#endif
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
  o=vec4(grade(col*gain),1.);}`,tM=pu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+mu+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,nM=pu+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+mu+`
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
  o=vec4(grade(c),1.);}`,xu=n=>{let e={};for(let t in Re)e[t]=Re[t];return Object.assign(e,n)};function En({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:f=1,probe:u=[.1,.1,.3]}){let h={};i&&(h.FLOOR=1),r&&(h.FIG=1),s&&(h.VCOL=1),a&&(h.PIC=1),o&&(h.MORPH=1),l&&(h.OUT=1),c&&(h.HUT=1),n==="Q"&&(h.HFIG=1);let p=n?du[n]:{};return new zr({glslVersion:Ms,vertexShader:gu,fragmentShader:eM,defines:h,side:ni,uniforms:xu({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:Mi(...u)}})})}var iM=()=>new zr({glslVersion:Ms,vertexShader:gu,fragmentShader:tM,side:ni,uniforms:xu({})}),yl=n=>new zr({glslVersion:Ms,vertexShader:gu,fragmentShader:nM,side:ni,uniforms:xu({side:{value:n}})}),Hr=(n,e={},t={})=>new zr({glslVersion:Ms,vertexShader:gu,fragmentShader:pu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+mu+n,side:ni,uniforms:xu(e),...t}),du={};function Ag(n,e){return rr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Bn(t);return i.flipY=!1,i.colorSpace=Oi,i.anisotropy=4,i.needsUpdate=!0,i})}function Eg(n){let e=new xs(n);return e.colorSpace=Oi,e.anisotropy=8,e.minFilter=vr,e}function rM(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let u=Float32Array.from({length:f*f},t);return(h,p,g=f)=>{h*=f,p*=g;let w=Math.floor(h),v=Math.floor(p),m=h-w,S=p-v;m=m*m*(3-2*m),S=S*S*(3-2*S);let I=(C,P)=>u[(C%f+f)%f+(P%g+g)%g*f];return(I(w,v)*(1-m)+I(w+1,v)*m)*(1-S)+(I(w,v+1)*(1-m)+I(w+1,v+1)*m)*S}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let f=0,u=0;f<512;f++)for(let h=0;h<512;h++,u+=4){let p=h/512,g=f/512,w=s(p,g)*.16+a(p,g)*.4+o(p,g)*.44;e[u]=255*Math.min(1,Math.max(0,.5+(w-.5)*1.5+(r(p,g)-.5)*.1));let v=Math.sin(h*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[u+1]=255*Math.min(1,Math.max(0,.5+v+(a(p,g)-.5)*.5+(s(p,g)-.5)*.3)),e[u+2]=255*Math.min(1,Math.max(0,.5+(o(p,g)-.5)*.5+(l(p,g,16)-.5)*.4+(a(p,g)>.84?.3:0))),e[u+3]=255*Math.min(1,Math.max(0,.5+(l(p,g,8)-.5)*.9+(o(p,g,13)-.5)*.5))}let c=new ro(e,512,512,wi);return c.wrapS=c.wrapT=ja,c.minFilter=vr,c.magFilter=kn,c.generateMipmaps=!0,c.needsUpdate=!0,c}var ae={},qr={};function Ti(n,e,t,i,r){let s=new Ui;return s.setAttribute("position",new _n(n,3)),s.setAttribute("normal",e instanceof Int8Array?new _n(e,4,!0):new _n(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new _n(t,2,!0):new _n(t,2)),i&&s.setAttribute("prop",new _n(i,4,!0)),s.setIndex(new _n(r,1)),s}var np=n=>n[0]===31&&n[1]===139?uu(n):n;function ip(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let u=0;u<a.nv;u++)for(let h=0;h<3;h++)l[u*3+h]=a.min[h]+o[u*4+h]/65535*a.ext[h];let c=Ti(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new at(c,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,ht.add(f),ae[a.name]=f}return r}async function Rg(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([rr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>Ag(n+r,e))]);return du.D={col:i[0],l1:i[1],l2:i[2]},du.Q={col:i[3]},ip(np(new Uint8Array(t)),r=>En({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function Cg(){let n=np(new Uint8Array(await(await rr("assets/men.bin.gz")).arrayBuffer())),e={};return ip(n,()=>{let t=En({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=ae[t],ht.remove(ae[t]),delete ae[t]}),e}var Tg={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function Ig(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Re.tDet.value=rM();let s=rr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),np(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,f])=>{let u=await Ag(r+f,i);(du[l]||={})[c]=u}));let o=ip(await s,l=>l.name in Tg?Hr(`void main(){o=vec4(grade(${Tg[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Hr("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):iM():En({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)qr[l]=o.pics[l]}function pn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let f=0,u=0;f<=i;f++)for(let h=0;h<=t;h++,u++)s.set([(h/t-.5)*n,(.5-f/i)*e,0],u*3),a.set([0,0,1],u*3),o.set([h/t,1-f/i],u*2),f<i&&h<t&&c.push(u,u+t+1,u+1,u+1,u+t+1,u+t+2);return Ti(s,a,o,l,new Uint16Array(c))}function Pg(n,e){let t=e.rot,i=new Bt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var ot={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function mo(){let n=innerWidth,e=innerHeight;zn.setPixelRatio(ot.scale),zn.setSize(n,e,!1),me.aspect=n/e,me.userData.wide=n>e,Re.res.value.set(zn.domElement.width,zn.domElement.height,1),me.updateProjectionMatrix()}function Lg(n){if(n>.2||ot.lock)return;ot.ms+=(n*1e3-ot.ms)*.06,ot.fps=1e3/ot.ms;let e=ot.half?36:21.5,t=Math.abs(ot.ms-33.3)<1.6;if(ot.ms>e){if(ot.good=0,++ot.bad<46)return;if(ot.bad=0,t&&ot.step?.at30){ot.scale=ot.step.scale,ot.half=!0,ot.step=null,mo();return}ot.scale>.95?(ot.step={scale:ot.scale,at30:t},ot.scale=Math.max(.9,ot.scale*.84),mo()):ot.half||(ot.half=!0,ot.ms=33)}else ot.bad=0,!ot.half&&ot.ms<17.4&&ot.scale<ot.max&&++ot.good>600&&(ot.good=0,ot.scale=Math.min(ot.max,ot.scale*1.1),mo())}function Dg(){Object.assign(ot,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:wr,cos:yR,PI:Mr,abs:rp,min:Ng,max:bl,exp:Ts,hypot:sp,atan2:Ug,asin:Fg,sqrt:bR}=Math,mt=(n,e=0,t=1)=>bl(e,Ng(t,n)),ut=n=>(n=mt(n),n*n*(3-2*n)),Sr=(n,e,t)=>n+(e-n)*t,pt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.8,.5,.8],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},bedside:{p:[.98,1.26,2.74],at:[1.52,.8,2.6],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},ap=n=>Ug(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),op=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Fg(e[1]/sp(...e))},T={at:"cover",p:new V(...pt.cover.p),yaw:ap(pt.cover),pitch:op(pt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},Og=(n,e)=>{let t=(n-e)%(2*Mr);return e+(t>Mr?t-2*Mr:t<-Mr?t+2*Mr:t)};function bt(n,e){if(T.at===n&&T.t>=1)return T.ox*=.999,Promise.resolve(!0);T.glance=null;let t=pt[n],i=T.p.clone(),r=new V(...t.p),s=sp(i.x-r.x,i.z-r.z),a=T.yaw+T.ox,o=Og(ap(t),a);if(T.from={a:i,b:r,yaw:a,pitch:T.pitch+T.oy,y1:o,p1:op(t),mid:null,d:s,fov:T.fov,f1:t.fov||0},t.hut)t.mid&&(T.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)T.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=Sr(l.x,.1,bl(i.z,r.z)>1.9?.9:.25),l.y=bl(i.y,r.y,1.5),T.from.mid=l}return T.dur=e||mt(.55+s*.62,.6,t.out?3.6:3),T.t=0,T.at=n,T.ox=T.oy=T.vx=T.vy=0,T.stepped=0,T.onArrive?.(!1),new Promise(l=>T.onArrive=l)}function lp(n,e){let t=1.55/innerHeight*1.25;T.vx=n*t,T.vy=e*t,T.ox+=T.vx,T.oy+=T.vy}function Pt(n,e,t,i=1){let[r,s,a]=pt[T.at].look,o=r<5,l=Og(Ug(-(n-T.p.x),-(t-T.p.z)),T.yaw+T.ox)-T.yaw,c=Fg(mt((e-T.p.y)/sp(n-T.p.x,e-T.p.y,t-T.p.z),-1,1))-T.pitch;o&&(l=mt(l,-r*.8,r*.8),c=mt(c,-a*.8,s*.8)),T.glance={yaw:l,pitch:c,k:i,t:o?1.2:3}}function kg(n){let e=pt[T.at];if(T.phase+=n,T.t<1){let I=T.from;T.t=Ng(1,T.t+n/T.dur);let C=ut(T.t);if(I.mid){let M=1-C;T.p.set(0,0,0).addScaledVector(I.a,M*M).addScaledVector(I.mid,2*M*C).addScaledVector(I.b,C*C)}else T.p.lerpVectors(I.a,I.b,C);let P=ut(T.t*(I.mid?1.05:1.25));if(T.yaw=Sr(I.yaw,I.y1,P),T.pitch=Sr(I.pitch,I.p1,ut(T.t*1.1-.1))-(I.d>1?.1*wr(Mr*T.t):0),T.fov=Sr(I.fov,I.f1,C),I.d>.8){let M=bl(1,Math.round(I.d/.68)),x=T.t*M;T.bob=wr(Mr*(x%1))*.026*wr(Mr*mt(T.t*1.15)),Math.floor(x)>T.stepped&&(T.stepped=Math.floor(x),T.onStep?.())}if(T.t===1){let M=T.onArrive;T.onArrive=null,T.bob=0,M?.(!0)}}if(T.glance&&(T.glance.t-=n)<0&&(T.glance=null),T.glance&&!T.grab){let I=T.glance,C=1-Ts(-n*2.6*I.k);T.ox+=(I.yaw-T.ox)*C,T.oy+=(I.pitch-T.oy)*C,rp(I.yaw-T.ox)<.03&&(T.glance=null)}if(T.grab)T.glance=null;else{T.ox+=T.vx*n*60*.9,T.oy+=T.vy*n*60*.9;let I=Ts(-n*5.2);T.vx*=I,T.vy*=I}let[t,i,r]=e.look,s=1-Ts(-n*9),a=T.t<1?T.from.p1:T.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&rp(T.ox)>t&&(T.ox=Sr(T.ox,Math.sign(T.ox)*t,s)),T.oy>l&&(T.oy=Sr(T.oy,l,s)),T.oy<o&&(T.oy=Sr(T.oy,o,s)),t<5){let I=Ts(-n*(T.grab?0:.9));T.ox*=I,T.oy*=I}let c=T.breath,f=T.phase,u=wr(f*1.45)*c,h=wr(f*.61+1)*.6+wr(f*.37)*.4;T.shake*=Ts(-n*4.2),T.jolt*=Ts(-n*7),T.roll+=(T.rollTo-T.roll)*(1-Ts(-n*3));let p=T.shake,g=T.yaw+T.ox+.0065*h+p*.02*wr(f*47),w=T.pitch+T.oy+.0042*u+p*.024*wr(f*53)-T.jolt*.03;me.position.copy(T.p).add(T.extra),me.position.y+=.0042*u-T.bob+p*.006*wr(f*61),me.position.x+=.004*h+wr(Mr*T.stepped)*T.bob,me.rotation.set(w,g,T.roll+.004*h-T.vx*.22,"YXZ");let v=me.aspect>1,m=T.fov||(v?48:mt(66+(.46-me.aspect)*60,60,74));v&&T.fov&&(m=T.fov*.8),T.scanZoom=(T.scanZoom||0)+((T.at==="field"?1:0)-(T.scanZoom||0))*(1-Ts(-n*5));let S=360/Mr*Math.atan(.405/me.aspect);m+=bl(0,S-m)*T.scanZoom,rp(me.fov-m)>.01&&(me.fov=m,me.updateProjectionMatrix()),me.updateMatrixWorld(),Re.eye.value.copy(me.position)}function ii(n){let e=pt[n];T.at=n,T.t=1,T.p.set(...e.p),T.yaw=ap(e),T.pitch=op(e),T.ox=T.oy=T.vx=T.vy=T.bob=0,T.fov=e.fov||0,T.roll=T.rollTo=0,T.glance=null,T.onArrive=null,T.extra.set(0,0,0)}var wt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new $t,tips:{},tap:0},ki,Xr,As;async function Hg(){let n=new Uint8Array(await(await rr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=uu(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);As=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=As.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(As.poses.length*i*6/4)*4+i*4,As.tri*3),ki={},Xr={},As.poses.forEach((l,c)=>{let f=new Int16Array(e,s+c*i*6,i*3),u=new Float32Array(i*3),h=new Float32Array(i*3);for(let p=0;p<i*3;p++)u[p]=f[p]/32767*As.scale;for(let p=0;p<r.length;p+=3){let g=r[p]*3,w=r[p+1]*3,v=r[p+2]*3,m=u[w]-u[g],S=u[w+1]-u[g+1],I=u[w+2]-u[g+2],C=u[v]-u[g],P=u[v+1]-u[g+1],M=u[v+2]-u[g+2],x=S*M-I*P,A=I*C-m*M,B=m*P-S*C;for(let D of[g,w,v])h[D]+=x,h[D+1]+=A,h[D+2]+=B}for(let p=0;p<i*3;p+=3){let g=Math.hypot(h[p],h[p+1],h[p+2])||1;h[p]/=g,h[p+1]/=g,h[p+2]/=g}ki[l]=u,Xr[l]=h});let a=new Uint8Array(e,s+Math.ceil(As.poses.length*i*6/4)*4,i*4);[a,r]=sM(a,r),i=a.length/4;let o=Ti(ki.relax.slice(),Xr.relax.slice(),new Float32Array(i*2),a,r);wt.mesh=new at(o,En({vcol:!0,live:1,probe:[.12,.08,.3]})),wt.mesh.frustumCulled=!1,wt.mesh.visible=!1,wt.tips=As.tips,ht.add(wt.mesh)}function sM(n,e){let t=n.length/4,i=ki.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let m=0;m<t;m++){let S=[0,1,2].map(I=>Math.round(i[m*3+I]*2e4)).join();r.has(S)||r.set(S,m),s[m]=r.get(S)}for(let m=0;m<e.length;m+=3)for(let S=0;S<3;S++){let I=e[m+S],C=e[m+(S+1)%3],P=s[I]<s[C]?s[I]+"_"+s[C]:s[C]+"_"+s[I];a.has(P)?a.set(P,null):a.set(P,[I,C])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([m])=>i[m*3+2]));l=l.filter(([m,S])=>i[m*3+2]>c-.05&&i[S*3+2]>c-.05);let f=[...new Set(l.flat())],u=new Map(f.map((m,S)=>[m,S])),h=wt.ring=f.length,p=[[.1,1.12],[.62,1.7]],g=t+h*p.length,w=[...e];l.forEach(([m,S])=>{let I=[m,S],C=P=>P;p.forEach((P,M)=>{let x=D=>t+M*h+u.get(D),A=M?t+(M-1)*h+u.get(m):m,B=M?t+(M-1)*h+u.get(S):S;w.push(B,A,x(m),B,x(m),x(S))})});for(let m in ki){let S=new Float32Array(g*3),I=new Float32Array(g*3),C=[0,0,0];S.set(ki[m]),I.set(Xr[m]);for(let P of f)for(let M=0;M<3;M++)C[M]+=ki[m][P*3+M]/h;p.forEach(([P,M],x)=>f.forEach((A,B)=>{let D=(t+x*h+B)*3;for(let k=0;k<3;k++)S[D+k]=C[k]+(ki[m][A*3+k]-C[k])*(k<2?M:0)+(k===2?P:0),I[D+k]=Xr[m][A*3+k]})),ki[m]=S,Xr[m]=I}let v=new Uint8Array(g*4);return v.set(n),p.forEach((m,S)=>f.forEach((I,C)=>v.set(n.subarray(I*4,I*4+4),(t+S*h+C)*4))),[v,new Uint16Array(w)]}var Bg=new V,wl=new V,Es=new V,zg=new Bt,Qs=new V,Vg=new V,vu=new $t,Gg=new V;function mn(n,e,t="i"){wt.mesh&&(wt.pose!==e&&(aM(),wt.pose=e,wt.blend=0),wt.target=n,wt.tip=t,!wt.on&&wt.k<.02&&(wt.k=0,wt.fresh=!0),wt.on=!0)}wt.gripPose=()=>({p:ki.grip,n:Xr.grip});wt.poses=()=>({P:ki,N:Xr});var Bi=()=>{wt.on=!1},_u,cp;function aM(){let n=wt.mesh.geometry;_u=n.attributes.position.array.slice(),cp=n.attributes.normal.array.slice()}function Wg(n){let e=wt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&_u){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=ki[e.pose],f=Xr[e.pose],u=e.blend*e.blend*(3-2*e.blend);for(let h=0;h<o.length;h++)o[h]=_u[h]+(c[h]-_u[h])*u,l[h]=cp[h]+(f[h]-cp[h])*u;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Qs.copy(t.at),Gg.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(me.matrixWorld),t.arm?Es.copy(t.arm):Es.copy(Gg).sub(Qs),Es.normalize(),wl.copy(t.up||me.up),wl.addScaledVector(Es,-wl.dot(Es)).normalize(),Bg.crossVectors(wl,Es),zg.makeBasis(Bg,wl,Es),vu.setFromRotationMatrix(zg);let i=e.tips[e.pose][e.tip];Vg.set(i[0],i[1],i[2]).applyQuaternion(vu),Qs.sub(Vg);let r=1-e.k;Qs.addScaledVector(Es,r*.34+e.tap*.035),Qs.y-=r*.16,e.fresh&&(e.pos.copy(Qs),e.q.copy(vu),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Qs,s),e.q.slerp(vu,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var oM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},Xg=[],Yg=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{Xg[e]=await createImageBitmap(await rr(`assets/${n}.jpg`))})),Zg=()=>Promise.all(Object.entries(oM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),qg=11,jt=()=>(qg=Math.imul(qg,1664525)+1013904223>>>0)/4294967296,Mu="#1b2450";var wu="#8c2420";function go(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=jt()*n,c=jt()*e,f=(.05+jt()*.3)*n,u=s.createRadialGradient(l,c,0,l,c,f);u.addColorStop(0,`rgba(${jt()<.5?"96,70,36":"225,215,185"},${.05*i})`),u.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=u,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${jt()*.22})`,s.beginPath(),s.arc(jt()*n,jt()*e,jt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function Ze(n,e,t,i,r,s="lee",a=Mu,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(jt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+jt()*.18,n.fillText(c,l,(jt()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var zi=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Su(n,e,t,i,r=Mu,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(jt()+.3)+(a/9%s-s/2)*2);n.stroke()}function ea(n,e,t,i=1,r=Mu,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var Vn=768,Sl=1040,up=[Vn,Sl],lM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Yr=n=>330+n*62;function Ml(n,e,t=!0){let[i,r]=go(Vn,Sl);if(t)for(let s of[Vn*.3,Vn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return Ze(r,n,56,122,40,"form","#22262c"),Ze(r,e,56,164,25,"form","#3b3f45"),zi(r,50,182,Vn-50,182,4),[i,r]}function Jg(n=[],e=!1){let[t,i]=Ml("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return Ze(i,"DATE",56,232,24,"form","#3b3f45"),Ze(i,e?"29 Aug 96":"28 Aug 96",134,232,36),Ze(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),Ze(i,e?"0600 h":"2230 h",582,232,36),Ze(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),Ze(i,"PRESENT",596,282,23,"form","#3b3f45"),lM.forEach((r,s)=>{zi(i,50,Yr(s)+18,Vn-50,Yr(s)+18,1.5,"rgba(40,50,60,.35)"),Ze(i,s+1+"",66,Yr(s),29,"form","#22262c"),Ze(i,"REC "+r,126,Yr(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Yr(s)-32,40,40)}),zi(i,50,840,Vn-50,840,4),Ze(i,"STRENGTH",56,898,28,"form","#22262c"),Ze(i,"PRESENT",300,898,28,"form","#22262c"),Ze(i,"ABSENT",540,898,28,"form","#22262c"),Ze(i,"8",212,902,50),Ze(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),zi(i,250,984,Vn-60,984,1.5),Ze(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&ea(i,650,Yr(s)-12)),t}var fp=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[l,...c]=Array.isArray(o)?o:[o];if(Ze(n,l,60,t,r,i,a),c[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(l).width;Su(n,56,t-r*.28,f,a),Su(n,60,t-r*.18,f-10,a,3)}}t+=s});function $g(){let[n,e]=Ml("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let t=0;t<12;t++)zi(e,50,250+t*62,Vn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return fp(e,["2230  Last parade. 8 present.","2240  Lights out.",["2315  Phone rang. Ravi.","x"],["          I put it down.","x"],"2315  Wrong number.","0000  All asleep.","0100  All asleep."],244,"lee",37,62,Mu),n}function Kg(){let[n,e]=Ml("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)zi(e,50,250+t*62,Vn-50,250+t*62,1.2,"rgba(60,80,110,.3)");fp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)Ze(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return Ze(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",wu,-.05),n}function jg(){let[n,e]=Ml("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)zi(e,50,250+t*62,Vn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return fp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function ta(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Ml(n,e);for(let r=0;r<12;r++)zi(i,50,250+r*62,Vn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function Qg(){let[n,e]=go(Vn,Sl,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(jt()*Vn,jt()*Sl,1+jt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),Ze(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),Ze(e,"A COY",160,700,27,"form","#3b3f45"),Ze(e,"P. TEKONG",430,700,27,"form","#3b3f45"),Ze(e,"From  Jan 87",160,768,40),Ze(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Vn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Vn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${jt()*.7})`,e.beginPath(),e.ellipse(jt()*Vn,jt()*Sl*.5,jt()*9,jt()*3,jt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var sr=(n,e,t,i,r=1)=>{let[s,a]=go(n,e,t,r);return i(a,n,e),s},Gn={p_orders:n=>sr(512,708,"#d2ccb8",(e,t)=>{Ze(e,"STANDING ORDERS",60,70,43,"form","#20242a"),Ze(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),zi(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])Ze(e,r,36,i,31,"form","#262a30"),i+=53;zi(e,86,i-40,470,i-40,4,wu)}),p_card:()=>sr(512,711,"#d8d2bd",(n,e)=>{Ze(n,"TELEPHONE",120,84,50,"form",wu),zi(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{Ze(n,t,40,220+r*118,47,"form","#22262c"),Ze(n,i+"",418,226+r*118,72,"form","#22262c"),zi(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>sr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=wu,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>bu("REC RAVI"),p_nameLee:()=>bu("REC LEE W M"),p_bunk1:()=>bu("LEE"),p_bunk2:()=>bu("RAVI"),p_torch:()=>sr(384,82,"#b9ae8c",n=>Ze(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>sr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>yu(44),p_out42:()=>yu(42),p_out43:()=>yu(43),p_out44:()=>yu(44),p_str42:()=>hp(42,"7","1"),p_str43:()=>hp(43,"8","-"),p_str44:()=>hp(44,"8","-"),p_note:()=>sr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>Ze(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),Ze(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>sr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),Ze(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),Ze(e,"Amma",128,396,64,"ravi","#5b1f2c"),Ze(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?Ze(e,"Lee",236,488,46,"lee","#1b2450"):Ze(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>sr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},yu=n=>sr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),hp=(n,e,t)=>sr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),Ze(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&Ze(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(jt()*r,100+jt()*340),i.rotate(-.4+jt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),bu=n=>sr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function ex(){let[n,e]=go(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function tx(){let[n,e]=go(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Rs(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Rs=n=>(62+n*29.5)*Math.PI/180;function nx(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Rs(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Rs(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Tr=n=>Eg(n);function ix(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function rx(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+jt()*.3})`,e.fillRect(0,t,64,1);return n}function Tu(n){let[e,t]=go(360,522,"#e4dfd0",.4),i=Xg[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),Ze(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var _p={};Rf(_p,{V:()=>ue,W:()=>_,book:()=>He,build:()=>mp,closeBook:()=>fM,dialAt:()=>Pl,dialPoint:()=>vp,fig:()=>Lt,flip:()=>Kr,hitBox:()=>ar,holdPencil:()=>la,onPlane:()=>ca,pagePoint:()=>_o,pages:()=>$r,pic:()=>on,rayAt:()=>ui,screen:()=>xp,track:()=>Nu,update:()=>gp});var{sin:nn,cos:ci,PI:hi,abs:Il,min:xo,max:Jr,exp:$n,atan2:cM,hypot:lx}=Math,ue=(n,e,t)=>new V(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},on={},Al={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},He={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Hn(n,e,t,i=1,r=!1){let s=qr[n],a=new at(pn(s.w,s.h),En({tex:Tr(e),pic:!0,live:i,probe:t,out:r}));return Pg(a,s),n==="p_dial"&&a.translateZ(.0032),ht.add(a),on[n]=a,a}var Du=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Tr(e),this.mesh=new at(pn(He.w*(i?1.04:1),He.h*(i?1.03:1),1,r),En({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(He.x,He.y+.013-t*.0012,He.z-He.h/2),this.mesh.frustumCulled=!1,ht.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=He.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=He.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let f=c/s,u=this.stiff?this.f*hi*.985:hi*.985*ut(mt(this.f*1.7-.7*(1-f)))+l*f*f*3;for(let h=0;h<2;h++)e.position.setXYZ(c*2+h,h?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+h,0,ci(u),-nn(u));i+=nn(u)*a,r+=ci(u)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&He.top===this.i?1:0;t!==(this.l||0)&&(this.l=Il(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-$n(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-$n(-e*30)):Il(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-$n(-e*7.5)),this.bend())}},_o=(n,e,t=.002)=>ue(He.x+(n-.5)*He.w,He.y+.013+t,He.z-He.h/2+e*He.h),Lu,oa,cx,hx,ra,Cs,Au,pp,sa;function hM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Nu(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],f)=>{let u=s===3?.2:.125,h=ci(l),p=nn(l);for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let v=g*u,m=w*c;e.push(a-v*h+m*p,.003+f*2e-5,o+v*p+m*h),t.push(0,1,0),i.push((s+.5+g*.98)/4,.5+w)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),sa.geometry.dispose(),sa.geometry=Ti(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),sa.visible=n.length>0}function uM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new at(pn(.78,1.05),new Xs({map:new xs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-hi/2,i.visible=!1,ht.add(i),i}function mp(){let n=new at(pn(34,14),yl(1));n.position.set(0,3,13),n.rotation.y=hi,ht.add(n);let e=new at(pn(150,40),yl(-1));e.position.set(0,3,-7),ht.add(e),Hn("p_orders",Gn.p_orders(),[.35,.08,.4]),Hn("p_card",Gn.p_card(),[.25,.05,.4]),Hn("p_calendar",Gn.p_calendar(),[.3,.1,.4]),Hn("p_44",Gn.p_44(),[.05,.15,.4]),Hn("p_nameRavi",Gn.p_nameRavi(),[.12,.2,.4]),Hn("p_nameLee",Gn.p_nameLee(),[.12,.2,.4]),Hn("p_bunk1",Gn.p_bunk1(),[.05,.25,.4]),Hn("p_bunk2",Gn.p_bunk2(),[.05,.25,.4]),Hn("p_torch",Gn.p_torch(),[.2,.05,.4]),Hn("p_cig",Gn.p_cig(),[.02,.1,.2]),Hn("p_clock",ex(),[.6,.2,.5]),Hn("p_note",Gn.p_note(),[.1,.1,.2]),Hn("p_birthday",Gn.p_birthday(),[.02,.08,.15]),Hn("p_photo",Tu(),[.1,.1,.2]),qr.p_bag&&(Hn("p_bag",Gn.p_bag(),[.05,.15,.5]),ae.kitbag.attach(on.p_bag),on.p_bag.rotateZ(hi),_.bagY=ae.kitbag.position.y);let t=(h,p,g)=>{let w=pn(h,p);w.translate(0,p*.42,0);let v=new at(w,Hr("void main(){o=vec4(grade(vec3(.004)),1.);}"));return v.position.set(.2,2.79,.0445+g),ht.add(v),v};cx=t(.01,.058,0),hx=t(.007,.086,6e-4);let i=(h,p,g,w)=>{ae[p].attach(h),h.position.set(g,w,-.0112),h.rotation.set(0,hi,0)};i(on.p_note,"lockRavi",-.155,.47),i(on.p_photo,"lockRavi",-.125,.28),ae.lockRavi.attach(on.p_nameRavi),ae.lockLee.attach(on.p_nameLee),on.p_nameRavi.position.set(-.138,.63,.0092),on.p_nameLee.position.set(-.138,.63,.0092),ae.door.attach(ae.bolt),ae.door.attach(ae.handle),ae.door.attach(on.p_44),ae.torch.attach(on.p_torch),_.boltX=ae.bolt.position.x;let r=Hn("p_dial",tx(),[.2,.04,.4]);Lu=new at(pn(.114,.114),En({tex:Tr(nx()),pic:!0,live:1,probe:[.2,.04,.4]})),Lu.position.z=.0022,r.add(Lu),Au=new at(pn(.03,.006),En({tex:Tr(ix()),pic:!0,live:1})),Au.position.set(ci(-.24)*.048,nn(-.24)*.048,.0034),Au.rotation.z=-.24,r.add(Au),oa=new at(mM(),Hr("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),oa.frustumCulled=!1,ht.add(oa);let s=new at(dM(He.w*1.04,.012,He.h*1.03),En({tex:Tr(rx()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(He.x,He.y+2e-4,He.z),ht.add(s),He.board=s,ra=new Or;let a=new at(pM(),En({vcol:!0,live:1}));ra.add(a),ra.visible=!1,ht.add(ra);let o=wt.mesh.geometry.clone(),l=wt.gripPose(),c=o.attributes.position.array,f=o.attributes.normal.array;for(let h=0;h<c.length;h+=3)c[h]=-l.p[h],c[h+1]=l.p[h+1],c[h+2]=l.p[h+2],f[h]=-l.n[h],f[h+1]=l.n[h+1],f[h+2]=l.n[h+2];let u=o.index.array;for(let h=0;h<u.length;h+=3){let p=u[h];u[h]=u[h+1],u[h+1]=p}Cs=new at(o,En({vcol:!0,live:1,probe:[.11,.07,.24]})),Cs.frustumCulled=!1,Cs.visible=!1,ht.add(Cs);for(let h of[42,43,44])for(let p of["p_out","p_str"]){let g=Hn(p+h,Gn[p+h](),h===44?[.3,.01,0]:h===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+h==="p_out44"&&ae.door.attach(g)}sa=new at(pn(.01,.01),new Xs({map:new xs(hM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),sa.frustumCulled=!1,sa.visible=!1,ht.add(sa),ae.strayboot.visible=!1,_.home={recv:{p:ae.receiver.position.clone(),q:ae.receiver.quaternion.clone()},torch:{p:ae.torch.position.clone(),q:ae.torch.quaternion.clone()}};for(let h of["ravishape","ravioff","fig_it","fig_ravi"])ae[h].visible=!1;pp=uM()}function $r(n){for(let e of He.sheets)ht.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();He.top=0,He.sheets=[new Du(Qg(),0,!0),...n.map((e,t)=>new Du(e,t+1))],He.top=0}function Kr(n){let e=He,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function fM(){for(let n of He.sheets)n.to=0;He.top=0}function dM(n,e,t){let i=pn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,f,u,h],p)=>{for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+f[0]*g+u[0]*w,c[1]+f[1]*g+u[1]*w,c[2]+f[2]*g+u[2]*w),s.push(...h),a.push(g+.5,w+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Ti(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function pM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let f=0;f<s;f++){let u=f/s*2*hi;if(e.push(a*ci(u),o,a*nn(u)),t.push(ci(u),0,nn(u)),i.push(...l.map(h=>(h/255)**2*255),255),c){let h=(c-1)*s+f,p=(c-1)*s+(f+1)%s;r.push(h,h+s,p,p,h+s,p+s)}}}),Ti(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var ia=300,ri=5;function mM(){let n=[];for(let e=0;e<ia-1;e++)for(let t=0;t<ri;t++){let i=e*ri+t,r=e*ri+(t+1)%ri;n.push(i,i+ri,r,r,i+ri,r+ri)}return Ti(new Float32Array(ia*ri*3),new Float32Array(ia*ri*3),new Float32Array(ia*ri*2),new Uint8Array(ia*ri*4),new Uint16Array(n))}var Eu=ue(),Ru=ue(),El=ue(),Cu=ue(),sx=ue(),Rl=ue(),Iu=ue(),Pu=ue(),dp=ue(),na=ue();function gM(){Eu.set(1.625+.235*ut(_.recv),.778,.19+.05*_.recv),Ru.set(-.098,-.03,0).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position);let n=Eu.distanceTo(Ru);El.addVectors(Eu,Ru).multiplyScalar(.5),El.y-=Jr(.02,.42-n*.5),El.z-=.02,El.x-=.16-.26*_.recv;let e=oa.geometry.attributes.position,t=oa.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Eu,(1-a)*(1-a)).addScaledVector(El,2*a*(1-a)).addScaledVector(Ru,a*a),r=.0068,s=40;for(let a=0;a<ia;a++){let o=a/(ia-1);i(o,Cu),i(xo(1,o+.01),sx),Iu.subVectors(sx,i(Jr(0,o-.01),Rl)).normalize(),Pu.set(0,0,1).cross(Iu).normalize(),dp.crossVectors(Iu,Pu);let l=o*s*2*hi,c=r*ut(o*14)*ut((1-o)*14);Cu.y=Jr(Cu.y,.7725),Rl.copy(Cu).addScaledVector(Pu,ci(l)*c).addScaledVector(dp,nn(l)*c);for(let f=0;f<ri;f++){let u=f/ri*2*hi;na.set(0,0,0).addScaledVector(Pu,ci(l)*ci(u)).addScaledVector(dp,nn(l)*ci(u)).addScaledVector(Iu,nn(u)),e.setXYZ(a*ri+f,Rl.x+na.x*.0021,Rl.y+na.y*.0021,Rl.z+na.z*.0021),t.setXYZ(a*ri+f,na.x,na.y,na.z)}}e.needsUpdate=t.needsUpdate=!0}var Cl=new $t,Zr=ue(),ux=new Bt,Ar=ue(),aa=ue(),vo=ue(),xM=(n,e,t,i)=>(Ar.copy(e).normalize(),aa.copy(t).addScaledVector(Ar,-t.dot(Ar)).normalize(),vo.crossVectors(Ar,aa),n.setFromRotationMatrix(ux.makeBasis(Ar,aa,vo))),Lt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},li=0;function gp(n,e){li+=n,Re.time.value=li;for(let x in _.L)_.L[x]+=(_.T[x]-_.L[x])*(1-$n(-n*(x==="spill"?9:5)));let t=_.L,i=1-.05*(nn(li*31)>.93?1:0)-.02*nn(li*7.3),r=_.flicker>0?nn(li*43)+nn(li*71)>.1?1:.12:1;_.flicker=Jr(0,_.flicker-n),Re.lamp.value.set(...Al.lamp).multiplyScalar(t.lamp*(1+.012*nn(li*13))*r),Re.corr.value.set(...Al.corr).lerp(Zr.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=Jr(0,(_.dip||0)-n);let s=Re.flash.value;Re.moon.value.set(...Al.moon).lerp(Zr.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Re.tube.value.set(...Al.tube).multiplyScalar(t.tube*(_.tubeF??1)),Re.spill.value.set(...Al.spill).multiplyScalar(t.spill*i),Re.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Re.moon.value,.012),Re.dawn.value=_.dawn,Re.away.value.set(Jr(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),Jr(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),ut(Il(_.door)/1.2)),Re.gap.value=t.corr*.95*i*(1-ut(_.door*3)),Re.flash.value*=$n(-n*7);let a=-nn(me.rotation.y)*ci(me.rotation.x),o=-ci(me.rotation.y)*ci(me.rotation.x),l=1.35-me.position.x,c=.25-me.position.z,f=lx(l,c),u=ut(((a*l+o*c)/f-.35)/.5)*ut((3.2-f)/2)*xo(1,t.lamp);u=Jr(u,ut(-me.rotation.x*1.4-.5)*(f<1?1:0),xo(1,t.tube),xo(1,t.spill*1.4)*(T.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),me.position.z<-.1&&(u=.3+.55*xo(1,me.position.x>-3.6?_.corrF??1:me.position.x>-9?_.midF??1:_.farF??1));let h=_.hut?_.hut*_.expo:_.expo*Sr(4.1,1,u)*(!_.torch&&["lockRavi","lockLee","low"].includes(T.at)?1.7:1);Re.expo.value+=(h-Re.expo.value)*(1-$n(-n*(h<Re.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-$n(-n*3.4)),_.rattle*=$n(-n*7),ae.door.material?.uniforms&&(ae.door.material.uniforms.gain.value=Sr(1,.26,ut(Il(_.door)/1.2))),ae.door.rotation.y=_.door+_.rattle*.012*nn(li*58),ae.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*nn(li*77),ae.bolt.rotation.x=-_.boltTurn||0,ae.handle.rotation.z=-_.handle*.62-_.rattle*.03*nn(li*49);for(let x of["lockRavi","lockLee"])_[x]+=(_[x+"To"]-_[x])*(1-$n(-n*5)),ae[x].rotation.y=_[x];_.fanV+=(_.fan-_.fanV)*(1-$n(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,ae.fan0.rotation.y=_.fanA,ae.fan1.rotation.y=-_.fanA*.93+1;let p=_.home.recv,g=ae.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-$n(-n*7));let w=ut(_.recv),v=me.aspect>1,m=T.at==="dial"?.022:0;Zr.set((v?.125:.07)+m,-.047-m,-.128).applyMatrix4(me.matrixWorld),xM(Cl,Ar.set(-.2,-.62,-.74).transformDirection(me.matrixWorld).clone(),aa.set(.85,-.42,.1).transformDirection(me.matrixWorld).clone()),g.position.lerpVectors(p.p,Zr,w),g.position.y+=nn(w*hi)*.05,g.quaternion.slerpQuaternions(p.q,Cl,w),_.ring&&!_.held&&(g.position.y+=Il(nn(li*95))*.0016*_.ring,g.rotation.z+=nn(li*88)*.006*_.ring),g.material.uniforms.live.value=w,g.material.uniforms.probe.value.set(.15,.08,.3),(w>.002||_.ring||!oa.done)&&(gM(),oa.done=w<=.002&&!_.ring),on.p_dial.material.uniforms.live.value=1,Lu.rotation.z=-_.dial;for(let x of He.sheets)x.step(n);hx.rotation.z=-_.minutes/60*2*hi,cx.rotation.z=-_.minutes/720*2*hi;let S=ae.torch,I=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-$n(-n*6));let C=ut(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(T.at)||_.stow?1:0)-(_.low||0))*(1-$n(-n*5)),Zr.set((v?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*nn(li*1.4),-.335).applyMatrix4(me.matrixWorld);let P=aa.set(.02,.1,-1).transformDirection(me.matrixWorld).clone();if(_.aim||=P.clone(),_.aim.lerp(P,1-$n(-n*9)).normalize(),vo.copy(_.aim),Ar.set(0,1,0).cross(vo).normalize(),aa.crossVectors(vo,Ar),Cl.setFromRotationMatrix(ux.makeBasis(Ar,aa,vo)),C>.001){let x=_.torchFix||=_M();Cl.multiply(x),S.position.lerpVectors(I.p,Zr,C),S.quaternion.slerpQuaternions(I.q,Cl,C)}S.material.uniforms.live.value=C,S.material.uniforms.probe.value.set(.04,.03,.12),Re.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Re.torch.value)*(1-$n(-n*22)),_.torchSelf&&!_.torch?(Re.torch.value+=(.9*(_.torchF??1)-Re.torch.value)*(1-$n(-n*30)),Re.torchAt.value.set(1.93,.83,.6),Re.torchTo.value.set(-.02,-.015,1).normalize()):(Re.torchTo.value.copy(_.aim),Re.torchAt.value.copy(Zr.set(-.1,-.09,-.34).applyMatrix4(me.matrixWorld))),Cs.visible=C>.5,Cs.visible&&(Cs.position.set((v?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*nn(li*1.4),-.215).applyMatrix4(me.matrixWorld),Cs.quaternion.copy(me.quaternion).multiply(vM));let M=Lt.it.on?Lt.it:Lt.ravi.on?Lt.ravi:null;pp.visible=!!M&&M.z>-2,M&&pp.position.set(M.x,.006,M.z+.27);for(let x in Lt){let A=Lt[x],B=ae["fig_"+x];B.visible=A.on,A.on&&(B.position.set(A.x,A.y||0,A.z),B.rotation.set(A.rx||0,A.yaw,A.rz||0),B.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),B.material.uniforms.gain.value=x==="it"?.07:.5)}}var vM=new $t().setFromAxisAngle(ue(1,0,0),.38).multiply(new $t().setFromAxisAngle(ue(0,0,1),.95)).multiply(new $t().setFromAxisAngle(ue(0,1,0),-.22));function _M(){return new $t().setFromAxisAngle(ue(0,1,0),34*hi/180).multiply(new $t().setFromAxisAngle(ue(1,0,0),hi/2)).invert()}function la(n,e,t=!0){ra.visible=t,n&&(ra.position.copy(n),ra.quaternion.setFromUnitVectors(Zr.set(0,1,0),Ar.copy(e).normalize()))}var ax=new rl,ox=new yt,kR=ue();function ui(n,e){return ox.set(n/innerWidth*2-1,1-e/innerHeight*2),ax.setFromCamera(ox,me),ax.ray}function ca(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,ue()):null}function ar(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,f,u,h]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),g=(u-h/2-c)*p,w=(u+h/2-c)*p;if(g>w&&([g,w]=[w,g]),o=Jr(o,g),l=xo(l,w),o>l)return null}return o}function xp(n){let e=n.clone().project(me);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function Pl(n,e,t=ui(n,e)){let i=on.p_dial,r=ue(0,0,1).applyQuaternion(i.quaternion),s=Zr.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,ue()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:cM(o.y,o.x),r:lx(o.x,o.y),p:a}}var vp=(n,e)=>{let t=Rs(n)-e;return ue(ci(t)*.0383,nn(t)*.0383,.004).applyQuaternion(on.p_dial.quaternion).add(on.p_dial.position)};var yo=[],he={now:0},E=n=>new Promise(e=>yo.push({at:he.now+n,ok:e})),Ue=(n,e=1/0)=>new Promise(t=>yo.push({test:n,at:he.now+e,ok:t}));function fx(n){he.now+=n;let e=yo;yo=[];for(let t of e)t.test?.()?t.ok(!0):he.now>=t.at?t.ok(!1):yo.push(t)}var dx=()=>{yo=[]};var Uu=["present","wrong","nobody","two","seven"],xx=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",px=2,yM=()=>{try{return JSON.parse(localStorage.getItem(xx))||{}}catch{return{}}},mx=()=>({nights:0,found:[],resume:null,met:!1}),gx=yM(),$e=Object.assign({captions:2,bright:1,sound:1,sway:1},mx(),gx,gx.edition===px?null:mx(),{edition:px}),Er=()=>{try{localStorage.setItem(xx,JSON.stringify($e))}catch{}},d={};function yp(n){for(let e in d)delete d[e];Object.assign(d,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}yp("range");var vx={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var Oe,jr,Nl,Dl,Mp,Is,da,bo,bp,pa={},Ou={},Fu=new Set,Dn={ready:!1,vol:1,muffle:0,inside:0},wp={},_x=["voice","fx","rain","air","night","fan","dread","zinc"],bM={rain(){ha("rain",.19,{at:[0,2,9]}),ha("rain",.11,{via:Mp,at:[0,1.5,-2.4],rate:.93})},night(){ha("night",.1,{at:[0,1.5,10]})},zinc(){ha("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){ha("air",.1,{})},fan(){ha("fan",.07,{at:[0,2.7,2.6]})},dread(){ha("dread",0,{},"dread")}},yx=n=>Promise.all(_x.map(e=>rr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{wp[e]=t,n?.(),bx(e)}).catch(()=>{Dn.missing=!0})));async function bx(n){let e=wp[n];!Oe||!e||(wp[n]=null,await new Promise(t=>{Oe.decodeAudioData(e,r=>{pa[n]=r,t()},t)?.catch?.(t)}),pa[n]&&bM[n]?.())}async function ku(){if(Oe){Oe.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Oe=new(window.AudioContext||window.webkitAudioContext),Dn.ctx=Oe,Oe.resume();let n=Oe.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,jr=Oe.createGain(),jr.gain.value=0,jr.gain.linearRampToValueAtTime(1,Oe.currentTime+1.2),jr.connect(n);let e=Oe.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Oe.destination),Dn.out=n,Nl=Oe.createGain(),Nl.connect(jr),Dl=Oe.createConvolver(),Dl.buffer=wM(1.25,3.1,3600);let t=Oe.createGain();t.gain.value=.55,Dl.connect(t),t.connect(jr),Is=Oe.createBiquadFilter(),Is.type="lowpass",Is.frequency.value=900,Is.Q.value=.3,da=Oe.createGain(),da.gain.value=.8,Mp=Is,Is.connect(da),da.connect(Nl);let i=Oe.createGain();i.gain.value=.5,da.connect(i),i.connect(Dl),bo=Oe.createBiquadFilter(),bo.type="highpass",bo.frequency.value=420;let r=Oe.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=Oe.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=Oe.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,c)=>Math.tanh((c/512-1)*2.6)*.7),bp=Oe.createGain();let o=Oe.createStereoPanner?Oe.createStereoPanner():Oe.createGain();o.pan&&(o.pan.value=.72),bo.connect(r),r.connect(s),s.connect(a),a.connect(bp),bp.connect(o),o.connect(jr),_x.forEach(bx),Dn.ready=!0}function wM(n,e,t){let i=Oe.sampleRate*n|0,r=Oe.createBuffer(2,i,Oe.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,f=Math.exp(-2*Math.PI*(t*(1-.75*c))/Oe.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Oe.sampleRate|0]+=.22}return r}function wx(n,e=1.1,t=1.15){let i=Oe.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Sx(i,n),i}var Sx=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function U(n,e={}){let t=vx[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!Oe||!t||!pa[t[0]?"fx":"voice"])return r;let s=Oe.createBufferSource(),a=Oe.createGain(),o=a,l,c=Oe.currentTime+(e.delay||0)+.003;if(s.buffer=pa[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let u=Oe.createBiquadFilter();u.type="lowpass",u.frequency.value=e.lp,a.connect(u),o=u}if(e.at&&(l=wx(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(bo);else if(e.via==="out")o.connect(Mp);else{o.connect(Nl);let u=e.wet??(e.via==="head"?0:.5);if(u){let h=Oe.createGain();h.gain.value=u,(e.at?l:o).connect(h),h.connect(Dl)}}s.start(c,t[1],t[2]+.03);let f={len:i,stop(u=.08){try{a.gain.setTargetAtTime(0,Oe.currentTime,u/3),s.stop(Oe.currentTime+u)}catch{}},move(u){l&&Sx(l,u)},gain(u,h=.1){a.gain.setTargetAtTime(u,Oe.currentTime,h)}};if(e.face&&s.buffer.copyFromChannel){let u=new Float32Array(960),h=s.buffer;f.energy=()=>{let p=Oe.currentTime-c;if(p<0||p>=i||!Fu.has(f))return 0;let g=Math.floor((t[1]+p)*h.sampleRate);if(g+u.length>h.length)return 0;h.copyFromChannel(u,0,g);let w=0;for(let v=0;v<u.length;v+=4)w+=u[v]**2;return Math.min(1,Math.sqrt(w/(u.length/4))*7)}}return Fu.add(f),s.onended=()=>{Fu.delete(f),s.disconnect(),a.disconnect(),l?.disconnect()},f}function ha(n,e,t,i){if(!pa[n])return;let r=Oe.createBufferSource(),s=Oe.createGain(),a=s;if(r.buffer=pa[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=wx(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||Nl),r.start(0,Math.random()*pa[n].duration);let o=i||n+(t.via?"Out":"");Sp[o]!=null&&(s.gain.value=e*Sp[o]),Ou[o]={v:s,g:e,s:r}}var Sp={zinc:0},lt=(n,e,t=.8)=>{Sp[n]=e;let i=Ou[n];i&&i.v.gain.setTargetAtTime(e*i.g,Oe.currentTime,t)},Nt=(n,e=1.6)=>{let t=Ou.dread;t&&t.v.gain.setTargetAtTime(n,Oe.currentTime,e)};function Ht(n=0,e=.25,t=0){if(!Oe)return;let i=Oe.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Ou[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Ll;function Et(n){if(!Oe)return;if(Ll){let c=Ll;Ll=null,c.g.gain.setTargetAtTime(0,Oe.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Oe.createGain(),t=Oe.createOscillator();t.frequency.value=425;let i=Oe.currentTime,r=Oe.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(bo),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[f,u]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+f),r.gain.setValueAtTime(0,i+.5+c*3+u)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),Ll={g:e,o:t};let s=Oe.createBufferSource(),a=Oe.sampleRate*2,o=Oe.createBuffer(1,a,Oe.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Ll.n=s}var ua=new V,fa=new V;function Mx(n){if(!Oe)return;let e=Oe.listener,t=me.position;ua.set(0,0,-1).applyQuaternion(me.quaternion),fa.set(0,1,0).applyQuaternion(me.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=ua.x,e.forwardY.value=ua.y,e.forwardZ.value=ua.z,e.upX.value=fa.x,e.upY.value=fa.y,e.upZ.value=fa.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(ua.x,ua.y,ua.z,fa.x,fa.y,fa.z));let i=850+1700*Dn.muffle+9e3*Dn.inside,r=1-Math.exp(-n*8);Is.frequency.value+=(i-Is.frequency.value)*r,da.gain.value+=(.8+.55*Dn.muffle+.3*Dn.inside-da.gain.value)*r}var Bu=n=>{Oe&&(n?Oe.suspend():Oe.resume())},Tx=()=>{for(let n of Fu)n.stop(.05);Et(null)},zu=n=>{Dn.vol=n,jr&&jr.gain.setTargetAtTime(n,Oe.currentTime,.1)};var wo=n=>document.querySelector(n),Ps=wo("#cap"),Vu=wo("#hint"),Ul=wo("#card"),ma=wo("#mark"),ga=wo("#form"),Ex=0,Ap=0;function fe(n,e="",t=2.6,i=1){if($e.captions<i)return;if(Ps.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Ps.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ps.append(r),Ps.className="on",Ex=he.now+t}async function Xt(n,e=4){fe(n,"",e-.25,0),await E(e)}function gt(n,e=6){Vu.textContent=n,Vu.className="on",Ap=he.now+e}var Ut=()=>{Ap=0};async function Qr(n,e,t=4.2){Ul.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Ul.append(s)}Ul.className="on",await E(t),Ul.className="",await E(1.1)}var fi=null;function Rt(n,e=1.2){return fi={a:Re.shut.value,b:n,t:0,d:e},E(e)}function Gu(n){let e=innerHeight<510&&innerWidth>innerHeight&&(T.at==="book"||T.at==="orders");if(e!==Gu.reading&&(Gu.reading=e,Ps.style.top=e?"env(safe-area-inset-top, 0px)":"",Ps.style.bottom=e?"auto":""),he.now>Ex&&(Ps.className=""),he.now>Ap&&(Vu.className=""),fi){fi.t=Math.min(1,fi.t+n/fi.d);let t=fi.t*fi.t*(3-2*fi.t);Re.shut.value=fi.a+(fi.b-fi.a)*t,fi.t===1&&(fi=null)}}var Rx=()=>{Ps.className=Vu.className=Ul.className="",fi=null},Ax=0,Cx=n=>{clearTimeout(Ax),ma.classList.remove("rest"),Ax=setTimeout(()=>ma.classList.add("rest"),n)},es=n=>{ma.hidden=!n,n&&Cx(9e3)};addEventListener("pointerdown",n=>{!ma.hidden&&n.clientY<innerHeight*.16&&Cx(4e3)},!0);var xa={on:!1},Ep={again(){}},SM=[["Captions",()=>["off","voices","voices and sounds"][$e.captions],()=>{$e.captions=($e.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round(($e.bright-.75)/.25)]||"normal",()=>{$e.bright=$e.bright>=1.5?.75:$e.bright+.25}],["Sound",()=>["off","half","full"][Math.round($e.sound*2)],()=>{$e.sound=$e.sound>=1?0:$e.sound+.5,zu($e.sound)}],["Head movement",()=>$e.sway?"natural":"steady",()=>{$e.sway=$e.sway?0:1}]];function Ix(){let n=ga.querySelector("ul");n.innerHTML="";for(let[e,t,i]of SM){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Er(),Ix()},r.append(s),n.append(r)}ga.querySelector("#found").textContent=`Nights on record: ${$e.found.length} of ${Uu.length}`}function So(n){xa.on!==n&&(xa.on=n,ga.hidden=!n,Bu(n),n&&Ix())}ma.onclick=()=>So(!0);ga.querySelector("#back").onclick=()=>So(!1);ga.querySelector("#again").onclick=()=>{So(!1),Ep.again()};ga.addEventListener("click",n=>{n.target===ga&&So(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!ma.hidden?So(!0):document.hidden?Bu(!0):xa.on||Bu(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!ma.hidden&&So(!xa.on)});var Tp=/[?&]fps/.test(location.search)?wo("#fps"):null;Tp&&(Tp.hidden=!1,setInterval(()=>{Tp.textContent=`${Math.round(ot.fps)} fps  ${ot.ms.toFixed(1)} ms  x${ot.scale.toFixed(2)}${ot.half?"  steady 30":""}`},400));var qp={};Rf(qp,{FOOT:()=>Op,SLEEPERS:()=>is,addTargets:()=>zp,bookPoint:()=>Wl,boxAt:()=>ns,buzz:()=>ze,cancel:()=>tf,coverAt:()=>ts,down:()=>Vp,drawRoll:()=>Sa,hangUp:()=>Nn,holeMax:()=>Gl,inspect:()=>zl,lift:()=>ya,move:()=>Gp,newRoll:()=>Ro,on:()=>Pe,pen:()=>Le,penHold:()=>Ma,penRest:()=>Gi,pencilAt:()=>Wx,pick:()=>$x,putBack:()=>Ta,resetTouch:()=>Xl,rollPage:()=>oi,stepTouch:()=>Wp,touch:()=>Rn,up:()=>Hp,walk:()=>si,writeTick:()=>ql});var{PI:MM,cos:Lp,sin:Dp,exp:TM}=Math,Ls=(n,e,t)=>new V(n,e,t);function Px([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,f]of[[n[1],0],[e[1],l]])for(let u=0;u<l;u++){let h=u/l*2*MM;if(r.push(Lp(h)*t,c,Dp(h)*t),s.push(Lp(h),0,Dp(h)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(u+1)%l;o.push(u,u+l,p,p,u+l,p+l)}}return new at(Ti(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),En({vcol:!0,live:1}))}var Xu=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Wu(){let n=Px([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Px([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Rp=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Xe={on:!1,at:Ls(0,0,0),arm:Ls(0,0,-1),up:Ls(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},Kn,va,Np,Hu,Ux,Fl=[],Ol=[];function Fx(){let{P:n,N:e}=wt.poses(),t=wt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Cp[0],i[o+1]*=Cp[1],i[o+2]*=Cp[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,f=0,u=0;if(l)for(let h=0;h<o.length;h+=3)Math.abs(o[h+2]-Ip+.006)<.006&&(c-=o[h],f+=o[h+1],u++);for(let h=0;h<o.length;h+=3)if(o[h]=-o[h],l&&o[h+2]>Ip){let p=o[h]-c/u,g=o[h+1]-f/u,w=Math.min(1,.02/Math.hypot(p,g));o[h+2]=Ip,o[h]=c/u+p*w,o[h+1]=f/u+g*w}return o},a=o=>{o=s(o);let l=wt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};va=[s(n.fist,!0),s(e.fist),a(n.fist)],Np=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(va[0]),t.attributes.normal.array.set(va[1]),Ux=En({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Hu=En({vcol:!0,live:1}),Xu(Hu),Kn=Rp(new at(t,Hu)),Kn.visible=!1,ht.add(Kn);for(let o=0;o<2;o++){let l=Rp(Wu());Rp(l.head),l.visible=!1,ht.add(l),Fl.push(l)}for(let o=0;o<2;o++){let l=Wu();l.visible=!1,l.frustumCulled=!1,ht.add(l),Ol.push(l)}}var Lx=-1,Cp=[.4,.47,.58],Ip=.045,Dx=Ls(),Pp=Ls(),Mo=Ls(),Nx=new Bt,_a=Ls(),qu=Ls(0,1,0),AM=[[.04,-.026,-.047],[.04,-.012,-.05]],EM=[.018,-.033,-.062];function Ox(n){Kn.visible=Xe.on||Xe.k>.02,Xe.k+=((Xe.on?1:0)-Xe.k)*(1-TM(-n*5));for(let e of Fl)e.visible=!1;if(Kn.visible){Kn.material=Re.bare.value?Hu:Ux;for(let e of Fl)e.material=e.head.material=Kn.material;if(Xe.hold?.(),Xe.open+(Xe.bare?2:0)!==Lx){Lx=Xe.open+(Xe.bare?2:0);let e=Xe.bare?2:0,t=Kn.geometry.attributes.position,i=Kn.geometry.attributes.normal,r=Xe.open*Xe.open*(3-2*Xe.open);for(let s=0;s<t.array.length;s++)t.array[s]=va[e][s]+(Np[e][s]-va[e][s])*r,i.array[s]=va[1][s]+(Np[1][s]-va[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Mo.copy(Xe.arm).normalize(),Pp.copy(Xe.up).addScaledVector(Mo,-Xe.up.dot(Mo)).normalize(),Dx.crossVectors(Pp,Mo),Nx.makeBasis(Dx,Pp,Mo),Kn.quaternion.setFromRotationMatrix(Nx),Kn.position.copy(Xe.at).addScaledVector(Mo,Xe.hold?0:(1-Xe.k)*.3),Kn.updateMatrixWorld(),Fl.forEach((e,t)=>{if(!Xe.show[t])return;if(e.visible=!0,Xe.open>.5){e.position.copy(_a.set(...EM)).applyMatrix4(Kn.matrixWorld),e.quaternion.setFromUnitVectors(qu,_a.set(-.9,0,-.42).normalize().transformDirection(Kn.matrixWorld));return}let i=_a.set(1,.1*(t?1:-1),-.12).normalize().transformDirection(Kn.matrixWorld).clone();e.quaternion.setFromUnitVectors(qu,i),e.position.copy(_a.set(...AM[t])).applyMatrix4(Kn.matrixWorld).addScaledVector(i,-.03+.016+.034*Xe.pull[t])})}}var Yu=n=>Fl[n].head.localToWorld(_a.set(0,.042,0)).clone(),To=[1.585,.7735,.545],kx=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(qu,_a.set(Dp(r),0,Lp(r)))};function Vi(n){for(let e of Ol)e.visible=!1;n==="desk"&&kx(Ol[0],...To,2.2)}function Bx(n,e){let t=Ol[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(qu,_a.copy(e).normalize())}function Ds(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Ol[s];a.visible=s<n,s<n&&kx(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Gt,min:ba,max:wa,exp:Ao,hypot:Eo,PI:ju,floor:pC}=Math,Pe={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){}},ze=n=>{try{navigator.vibrate?.(n)}catch{}},kp=ue(0,1,0),Bp={sx:.2,sy:-.42,sz:-.3},ai=0;function Rn(n,e,t,i=.55,r=kp){mn(()=>({at:n,up:r}),e,t),ai=he.now+i}var pi=(n=.12)=>{ai=he.now+n};async function si(n){let e=pt[T.at].out,t=pt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(T.at)&&!await si("d44")||n!=="open"&&!await si("open"))||t&&!e&&!["door","open"].includes(T.at)&&!await si("open"))return!1;_.held&&!["desk","dial"].includes(n)&&Nn(),d.lifted&&Ta(),T.at!==n&&((pt[n].stand||pt[T.at].stand)&&U("cloth",{g:.25}),Bi(),Pe.look(n));let i=await bt(n);return i&&n==="book"&&T.at==="book"&&d.phase==="night"&&Pe.page(He.top),i}var RM=n=>!n.at||n.at.includes(T.at)&&T.t>.8;function ya(){_.held||(_.held=!0,_.ring=0,U("pick",{at:[1.72,.9,.25],g:.8}),ze(12),mn(()=>({at:ue(.012,.012,.022).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position),up:ue(1,.3,.55).transformDirection(me.matrixWorld)}),"grip","m"),ai=1/0,Pe.lift())}function Nn(){_.held&&(_.held=!1,Et(null),U("clack",{at:[1.72,.85,.25],g:.7}),pi(.4),Pe.hang())}var Cr=null,Gl=n=>Rs(n)+.24;function CM(n,e){return Cr={i:n,turn:0,full:!1,back:!1,last:0},ai=1/0,mn(()=>({at:vp(n,_.dial),up:ue(0,1,.3),...Bp}),"point","i"),{move(t,i){let{a:r,r:s}=Pl(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));Hx(mt(Cr.turn+a,0,Gl(n)))}e=r},up(t){if(t.cancelled)Cr.full=!1;else if(!t.moved){Cr.auto=!0;return}Cr.back=!0,pi(.2)}}}function Hx(n){let e=Cr;e.turn=n,_.dial=n,Gt(n-e.last)>.13&&(e.last=n,U("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Gl(e.i)-.07&&(e.full=!0,U("tap",{at:[1.71,.85,.33],g:.9}),ze(10))}function IM(n){let e=Cr;if(e&&(e.auto&&(Hx(ba(Gl(e.i),e.turn+n*7)),e.full&&e.turn>=Gl(e.i)-.001&&(e.auto=!1,e.back=!0,pi(.1))),e.back&&(e.turn=wa(0,e.turn-n*5.6),_.dial=e.turn,Gt(e.turn-e.last)>.24&&(e.last=e.turn,U("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Cr=null,e.full&&Pe.digit(t)}}var Qu=up[0],Hl=up[1],ns=n=>({x:650,y:Yr(n)-12}),Wl=n=>{let e=ca(n,1,He.y+.015);return e&&{u:(e.x-He.x)/He.w+.5,v:(e.z-He.z)/He.h+.5,p:e}},oi={base:null,page:null,ticks:[],smudge:0,seven:0},PM=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Ro(n,e=!1){let t=oi;return t.base=Jg([],e),t.total=n.every(i=>i),t.page=PM(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,Sa(),t.page}function Sa(n=-1,e=1){let t=oi,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),t.ticks.forEach((s,a)=>{if(s||a===n){let o=ns(a);ea(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=ns(5);ea(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&ea(i,s.x,s.y)}t.total&&(Ze(i,"8",440,904,54,"lee","#1b2450"),t.seven||Ze(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(Su(i,432,886,44,"#3a3836",5),Ze(i,"7",486,904,54,"lee","#3a3836"),Ze(i,"1",658,904,50,"lee","#3a3836"));let r=He.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var $u=ue(.8,.46,.6).normalize();function Wx(n,e,t=.002,i=!1){let r=_o(n,e,t);return i?la(r.clone().addScaledVector($u,.1695),$u.clone().negate()):la(r,$u),r}var Le={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Ma(n=!0){Le.on=n,n?(Le.lay=!1,mn(()=>({at:Le.p.clone().addScaledVector($u,Le.rub?.07:.06),up:ue(-.45,1,.25),...Bp}),"pinch","i"),ai=1/0):pi(0)}function Gi(){Le.on=!1,Le.lay=!0,pi(0)}var Vl=null;function LM(){let n=d.phase==="night"&&!d.busy&&!d.corrected&&T.at==="book"&&T.t>=1&&He.top===1&&He.sheets[1]?.f<.05&&(d.reveal||d.read.has("faizal"))&&!di?.h&&!Wn;if(n&&!Le.on){let e=ns(5);Le.offer=Le.rub=!0,Le.tu=e.x/Qu+.02,Le.tv=e.y/Hl+.03,Le.tup=.012,Ma()}else!n&&Le.offer&&(Le.offer=!1,di?.h?d.rubbing||(Le.on=Le.rub=!1,Le.lay=!0):(Le.rub=!1,Gi()))}function ql(n){Vl={i:n,k:0},U("tick",{at:[1.46,.78,.45],g:.8})}function DM(n){Wn?.alone&&(T.at==="book"&&He.top===1?Xx(n):ef()),LM();let e=1-Ao(-n*13);if(Le.u+=(Le.tu-Le.u)*e,Le.v+=(Le.tv-Le.v)*e,Le.up+=(Le.tup-Le.up)*e,Vl){let t=Vl;t.k=ba(1,t.k+n*2.6);let i=ns(t.i),r=ba(1,t.k*2.6),s=wa(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Le.u=Le.tu=a/Qu,Le.v=Le.tv=o/Hl,Le.up=6e-4,Le.tup=6e-4,Sa(t.i,t.k),t.k===1&&(oi.ticks[t.i]=1,Sa(),Vl=null,Le.tup=.018)}if(Le.on)Le.p=Wx(Le.u,Le.v,Le.up,Le.rub);else if(Le.lay){let t=He.sheets[He.top];t&&t.canvas===oi.page&&t.f<.05?la(_o(.93,.86,.005),ue(-.04,.012,-1)):la(_o(1.1,.86,-.012),ue(.06,.01,-1))}else la(null,kp,!1)}var Wn=null;function NM(n){let e=n.x0,t=n.y0,i=he.now,r=0,s=null,a=ns(5),o={u:a.x/Qu,v:a.y/Hl};return Le.offer=!1,Wn={at:{...o},home:o,begun:!1,sound:0,alone:!1},d.rubbing=Le.rub=!0,Ma(),Le.tup=.001,Le.tu=o.u,Le.tv=o.v,{step(l){!s&&(Wn?.begun||he.now-i>.4)&&Xx(l)},move(l,c){if(s)return s.move(l,c);if(!Wn)return;let f=Wl(ui(l,c)),u=Eo(l-e,c-t);if(e=l,t=c,r+=u,!f)return;let h=Gt(f.u-o.u)>.15||Gt(f.v-o.v)>.075;if(h&&!Wn.begun)return Wn=null,d.rubbing=Le.rub=!1,Gi(),s=Yx(n),s.move(l,c);Wn.at.u=mt(f.u,o.u-.05,o.u+.05),Wn.at.v=mt(f.v,o.v-.03,o.v+.03),!h&&(Wn.begun||r+(d.scrubs||0)>(Gt(l-n.x0)>Gt(c-n.y0)?12:42))&&qx(ba(u,40)/700)},up(l){if(s)return s.up(l);Wn&&(Wn.begun||(d.scrubs=(d.scrubs||0)+r,U("tap",{at:[1.46,.78,.47],g:.3}),Pe.dab()),d.rub>.5&&!d.corrected&&!l?.cancelled?Wn.alone=!0:ef())}}}function ef(){Wn=null,d.rubbing=Le.rub=!1,d.corrected||Gi()}function qx(n){if(d.corrected||d.busy||d.phase!=="night")return;let e=Wn;e.begun||(e.begun=!0,Pe.pull("rub")),d.rub=ba(d.rubMax??1,d.rub+n),oi.ticks[5]=0,oi.smudge=wa(.1,d.rub),Sa(),he.now>e.sound&&(e.sound=he.now+.17,U("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),d.rub>=1&&(d.corrected=!0,ef(),Pe.rubbed())}function Xx(n){let e=Wn;if(!e)return;if(d.busy||d.phase!=="night"){ef();return}let t=he.now*15;Le.tu=e.at.u+.03*Math.sin(t),Le.tv=e.at.v+.012*Math.sin(t+.5),qx(n*(e.alone?.36:.27))}function Yx(n){let e=He,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Gt(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,U("page",{at:[1.4,.78,.45],g:.55,rate:.95}),mn(()=>({at:_o(.8,mt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(ju*mt(r.f))),up:ue(-.2,1,.2),...Bp}),"pinch","i"),ai=1/0}r&&(r.to=i>0?mt(o):mt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(Kr(i),Pe.page(e.top)):r.to=i>0?0:1,pi(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Wl(ui(s.x,s.y));a&&a.v>.55&&e.top<t?(Kr(1),U("page",{at:[1.4,.78,.45],g:.55}),Pe.page(e.top)):a&&a.v<.2&&e.top>1&&(Kr(-1),U("page",{at:[1.4,.78,.45],g:.55}),Pe.page(e.top))}}}}var rt=null,Fp=new V,zx=new $t;function zl(n){let e=on[n];if(rt)return;rt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},ht.attach(e),rt.p1=e.position.clone(),rt.q1=e.quaternion.clone(),d.lifted=n,U("page",{g:.35,rate:1.25});let t=qr[n].w,i=qr[n].h,r=Math.tan(me.fov*ju/360);rt.d=wa(t/(2*r*me.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),mn(()=>({at:ue(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:ue(.5,.45,.7).transformDirection(me.matrixWorld)}),"pinch","t"),ai=1/0,Pe.find(n)}function Ta(){!rt||!rt.to||(rt.to=0,pi(.05),U("page",{g:.25,rate:1.1}))}function UM(n){if(!rt)return;rt.k+=(rt.to-rt.k)*(1-Ao(-n*8));let e=ut(rt.k),t=rt.m;Fp.set(0,.012+.002*Math.sin(he.now*1.3),-rt.d).applyMatrix4(me.matrixWorld),zx.copy(me.quaternion),rt.to||(rt.parent.updateWorldMatrix(!0,!1),rt.p1.copy(rt.p0).applyMatrix4(rt.parent.matrixWorld),rt.parent.getWorldQuaternion(rt.q1),rt.q1.multiply(rt.q0)),t.position.lerpVectors(rt.p1,Fp,e),t.quaternion.slerpQuaternions(rt.q1,zx,e),!rt.to&&rt.k<.02&&(rt.parent.add(t),t.position.copy(rt.p0),t.quaternion.copy(rt.q0),t.material.uniforms.probe.value.copy(rt.pr),rt=null,d.lifted=null)}var FM=(n,e)=>{let t=ca(ui(n,e),2,.006);return t?ue(mt(t.x,-.4,.42),mt(t.y,.5,1.95),.004):ue(0,1.3,.004)};function OM(n){let e=FM(n.x0,n.y0),t=he.now,i=!1,r=!1;return mn(()=>({at:e,up:kp,sx:.22,sy:-.34}),"fist","k"),ai=1/0,{step(){if(!i&&!r&&he.now-t>.34){i=!0,d.pressing=!0,pt.press.p[0]=mt(e.x+.14,-.26,.3),pt.press.at[0]=mt(e.x-.12,-.45,.3);let s=ue(mt(e.x,-.36,.3),mt(e.y,1.12,1.42),.004);mn(()=>({at:s,up:ue(0,.25,1),arm:ue(.42,-.75,.55)}),"palm","p"),U("cloth",{g:.3}),bt("press",.7),Pe.press(!0)}},move(s,a,o,l){if(i)lp(o*.5,l*.5);else if(Eo(s-n.x0,a-n.y0)>22&&he.now-t<.3)return r=!0,Bi(),"look"},up(s){r=!0,i?(d.pressing=!1,Pe.press(!1),pi(.05),T.at==="press"&&bt("door",.6)):T.at==="door"&&!s.cancelled&&(wt.tap=1,U("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=wa(_.rattle,.12),ze(14),pi(.5),Pe.knock(he.now))}}}var kM=()=>ue(-.385+_.bolt*.083,1.15,.058),kl={at:[-.38,1.15,.05]};function BM(n){let e=ca(ui(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=he.now;d.bolting=!0,mn(()=>({at:kM(),up:ue(.1,1,.25)}),"pinch","i"),ai=1/0,U("bolt_move",{...kl,g:.35,rate:1.2});let l=f=>{let u=_.bolt;_.bolt=f,Gt(f-r)>.16&&(r=f,U("bolt_move",{...kl,g:.7,rate:.92+Math.random()*.16}),ze(8)),(f===0&&u>0||f===1&&u<1)&&(U("bolt_clack",{...kl,g:1}),ze(22))},c=!1;return{step(f){if(c||!d.siege||!_.bolt||i>.97||he.now-o<.15)return;let u=wa(0,_.bolt-.42*f);t-=_.bolt-u,l(u),a=u},move(f){Gt(f-n.x0)>6&&(c=!0);let u=ca(ui(f,n.y0),2,.05);if(!u||!c)return;let h=t+(u.x-e)/.083*.82;!d.allowBolt&&h>.3&&(h=.3+(h-.3)*.16),h=mt(h,0,d.allowBolt?1:wa(.46,i)),s*(h-a)>0?a=h:Gt(h-a)>.07&&(s=Math.sign(h-a),a=h),l(h)},up(f){d.bolting=!1,pi(.15),!d.allowBolt&&c&&_.bolt>i&&!f?.cancelled&&(U("rattle",{...kl,g:.6}),Pe.locked("bolt"));let u=_.bolt,h=!d.allowBolt||f?.cancelled?u>.95&&d.allowBolt?1:0:u>.97?1:u<.1||s<=0?0:u>.4?1:0;h!==u&&(U("bolt_clack",{...kl,g:.9}),ze(18)),_.bolt=h,h||(_.creep=0),h===1&&i<.97&&Pe.unbolt()}}}function zM(n){let e=0,t=!1,i=()=>{t||(t=!0,pi(.25),ze(10),Pe.push())},r=()=>{Ds(1,.3,.16,e)};return r(),mn(()=>({at:ue(-.022,.012,.335-.14*e),up:ue(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),ai=1/0,U("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=mt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function VM(){let n=he.now,e=_.bolt>.9&&d.allowBolt,t=!1,i=0;mn(()=>({at:ue(-.33,.995-.03*_.handle,.05),up:ue(0,.5,1)}),"grip","m"),ai=1/0;let r=()=>{t||(t=!0,Pe.open())};return{step(){t||(_.handle=ba(1,_.handle+.2),e?he.now-n>.3&&r():he.now>i&&(i=he.now+1.1,_.rattle=.7,U("rattle",{at:[-.35,1,.04],g:.7}),ze([10,40,10]),Pe.locked()))},move(){},up(s){pi(.3),e&&!s.cancelled&&r()}}}var Rr=null,Op=.98;function ts(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=Op+(t-Op)*n.scale.x,n.scale.y=1+.1*Math.sin(e*ju),n===ae.ravicover&&GM(n.visible,e)}function GM(n,e){let t=ae.kitbag;t.position.y=_.bagY-(n?.1*(1-ut(mt(e*1.3))):0),n&&(t.visible=e>.08)}function HM(n){Rr=null;let e=ae.ravishape.visible?ae.ravishape:ae.ravicover,t=0,i=!1;mn(()=>({at:ue(2.38-1.2*t,.9-.12*t,2.42),up:ue(0,1,0)}),"grip","m"),ai=1/0;let r=0;return{move(s,a){i||(t=mt(Eo(s-n.x0,a-n.y0)/(innerHeight*.24)),Gt(t-r)>.3&&(r=t,U("blanket",{at:[1.7,.8,2.5],g:.6})),ts(e,ut(t)*.9),t>=1&&(i=!0,pi(.1),ts(e,0),Pe.pull(e===ae.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.45,Pe.tug?.(),U("blanket",{at:[1.7,.8,2.5],g:.55}),ts(e,ut(t)*.9),ze(9)),pi(.1),Rr={o:e,k:ut(t)*.9})}}}var rn=(...n)=>e=>ar(e,n),Up=new $t,Zu=new V,Ju=new V,Bl=(n,e=.012)=>t=>{let i=on[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Up).invert(),Zu.copy(t.origin).sub(Fp.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Up),Ju.copy(t.direction).applyQuaternion(Up);let r=-Zu.z/Ju.z;if(!(r>0))return null;let s=Zu.x+Ju.x*r,a=Zu.y+Ju.y*r;return Gt(s)>=qr[n].w/2+e||Gt(a)>=qr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},is=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),WM=()=>d.phase!=="hut"&&d.phase!=="title"&&d.phase!=="roll"&&d.phase!=="last"&&d.phase!=="end",_t=()=>WM()&&!d.busy,Zx=()=>_t()&&_.door<.15,Vx=()=>Zx()||d.morning===1&&_.door<.15,Jx=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function qM(n,e,t){let i=n>=4,r="padlock"+n;if(pt[r]||(pt[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await si(r)||!_t())return;Rn(ue(e,.99,t),"pinch","i",.54),U("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),ze(14),Pe.find("padlock"+n);let s=d.triedLocks||=new Set;if(s.add(n),s.size!==2||d.lockEcho||(d.lockEcho=!0,await E(1.3),!_t()||T.at!==r||d.ringing||d.siege))return;let[a,o]=Jx[[...s][0]];U("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),fe("(The first padlock rattles again.)","",2.5,2)}async function XM(){if(!(!await si("drawer")||!_t())&&(Rn(ue(1.72,.655,.69),"grip","m",.6),U("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),ze([15,65,18]),Pe.find("drawer"),T.shake=.12,fe("(The drawer sticks.)","",1.6,2),await E(.82),!(!_t()||T.at!=="drawer"||d.ringing||d.siege)&&!d.drawerEcho)){d.drawerEcho=!0;for(let n=0;n<2;n++)U("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await E(.4);fe("(Two knocks from inside the drawer.)","",2.8,2)}}var Ku=[{id:"drawer",when:_t,hit:rn(1.72,.65,.675,.43,.13,.055),tap:XM},...Jx.map(([n,e],t)=>({id:"padlock"+t,when:_t,hit:rn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>qM(t,n,e)})),{id:"watchPhone",when:()=>d.watch==="lift"||d.watch==="drop",hit:rn(1.72,.87,.26,.36,.28,.34),tap:()=>{d.watch==="lift"?ya():Nn()}},{id:"tapping",when:()=>d.tapping&&_.held,hit:n=>ar(n,[1.72,.85,.26,.26,.16,.22])?null:.001,tap:()=>{wt.tap=.8,U("tap",{via:"phone",g:1.6,rate:.8}),ze(12),Pe.tapped(he.now)}},{id:"match",when:()=>_t()&&d.phase==="night"&&d.match==="desk",at:["desk","book","dial"],hit:n=>ar(n,[To[0],To[1],To[2]+.01,.085,.04,.075])&&.01,tap:()=>{Rn(ue(...To),"pinch","i",.5,ue(.3,1,.2)),Pe.take()}},{id:"push",when:()=>_t()&&d.match==="pocket",at:["gap"],hit:()=>.001,grab:zM},{id:"title",when:()=>d.phase==="title",hit:()=>0,tap:()=>Pe.title()},{id:"putback",when:()=>rt&&rt.to,hit:()=>0,tap:Ta},{id:"endpage",when:()=>d.phase==="end",hit:rn(1.4,.78,.475,.3,.04,.42),grab:n=>({move(){},up(){Pe.page("end")}})},{id:"tick",when:()=>d.phase==="roll"||d.phase==="last"&&T.at==="book",at:["book"],hit:n=>{let e=Wl(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Hl+12-Yr(0))/62);return t<0||t>7||e.v<.26?null:(Ku.row=t,.01)},tap:()=>Pe.tick(Ku.row)},{id:"rub",when:()=>d.phase==="night"&&_t()&&!d.corrected&&He.sheets[He.top]?.canvas===oi.page&&He.sheets[He.top].f<.05,at:["book"],hit:n=>{let e=Wl(n),t=ns(5);return e&&Gt(e.u-t.x/Qu)<.12&&Gt(e.v-t.y/Hl)<.052?.01:null},grab:NM},{id:"page",when:()=>_t()&&d.phase!=="last",at:["book"],hit:rn(1.4,.78,.475,.26,.04,.36),grab:Yx},{id:"book",when:()=>_t()&&T.at!=="book",hit:rn(1.4,.78,.475,.26,.05,.36),go:"book"},{id:"dial",when:()=>(_t()||d.watch==="dial")&&!Cr&&!(d.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=Pl(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Pl(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Gt(e.a-Rs(r));s=ba(s,Gt(s-2*ju)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||ya(),CM(t,e.a))}},{id:"phone",when:_t,hit:rn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){Nn();return}if(T.at==="dial"||d.ringing&&T.at==="desk")ya();else{let n=d.ringing;await si(n?"desk":"dial")&&(n||d.ringing)&&ya()}}},{id:"torch",when:()=>_t()&&!_.torch,hit:rn(1.94,.77,.48,.17,.12,.22),tap:async()=>{T.at!=="desk"&&T.at!=="dial"&&!await si("desk")||(_.torch=!0,_.torchOn=!0,U("torch",{g:.7}),U("cloth",{g:.3}),ze(12),Pe.find("torch"))}},{id:"leaf",when:()=>_t()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:rn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Rn(ue(.4,1,.8),"palm","p",.5),Pe.shut()}},{id:"out",when:()=>_t()&&_.door>.7,at:["open","door"],hit:rn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>_t()&&_.door>.7&&pt[T.at].out,hit:rn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:_t,at:["d"+n],hit:Bl("p_str"+n,.02),tap:()=>{let e=on["p_str"+n].position;Rn(ue(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),U("tap",{at:[e.x,e.y,e.z],g:.4}),Pe.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>_t()&&pt[T.at].out,hit:rn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(T.at!=="d"+n){si("d"+n);return}let e=pt[T.at].at[0]+.5;Rn(ue(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)U("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Pe.other(n)}})),{id:"bolt",when:Vx,at:["door"],hit:n=>{let e=ar(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:BM},{id:"handle",when:Vx,at:["door"],hit:n=>{let e=ar(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:VM},{id:"switch",when:_t,at:["door","lockRavi","orders"],hit:rn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Rn(ue(-.65,1.32,.035),"point","i",.5),U("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Pe.switch()}},{id:"gap",when:Zx,at:["door"],hit:rn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:_t,at:["door"],hit:n=>_.door<.1?ar(n,[0,1.15,0,.92,1.8,.03]):null,grab:OM},{id:"knockout",when:()=>d.shutOut,hit:n=>ar(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=ue(mt(ui(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Rn(e,"fist","k",.5),U("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,ze(14),Pe.knock(he.now)}},{id:"door",when:()=>_t()&&T.at!=="door"&&!pt[T.at].out&&_.door<.7,hit:rn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>_t()&&!["door","open"].includes(T.at)&&!pt[T.at].out&&_.door>.7,hit:rn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>_t()&&!_.held,at:["desk","dial"],hit:Bl("p_card",.012),tap:()=>zl("p_card")},{id:"lever",when:_t,at:["desk","dial"],hit:rn(1.575,1.66,.02,.12,.26,.08),tap:()=>{U("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),ze(8),Pe.lever()}},{id:"orders",when:_t,hit:rn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>_t()&&Gt(_.lockRavi)>1,at:["lockRavi"],hit:Bl(n,.026),tap:()=>zl(n)})),{id:"p_birthday",when:()=>_t()&&Gt(_.lockRavi)>1,at:["lockRavi"],hit:Bl("p_birthday",.03),tap:()=>zl("p_birthday")},{id:"p_cig",when:()=>_t()&&Gt(_.lockLee)>1,at:["lockLee"],hit:Bl("p_cig",.03),tap:()=>zl("p_cig")},{id:"boots",when:()=>_t()&&Gt(_.lockLee)>1,at:["lockLee","low"],hit:rn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{T.at!=="low"&&!await si("low")||(Rn(ue(-1.52,.2,.46),"point","i",.9),U("drip",{at:[-1.5,.2,.4],g:.8}),Pe.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:_t,hit:rn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(T.at!==n){let t=!["lockRavi","lockLee","low"].includes(T.at);if(!await si(n))return;if(Gt(_[n+"To"])>1||t&&d.found.size<1){n==="lockRavi"&&Gt(_.lockRaviTo)>1&&Pt(-.76,1.27,.5,.9);return}}Gt(_[n+"To"])<1?YM(n,e):n==="lockRavi"&&(U("page",{g:.25}),Pt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>_t()&&!d.bare,at:["bed"],hit:rn(1.95,.68,2.55,1.95,.6,1),grab:HM},{id:"bedRavi",when:_t,hit:rn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...is.map(n=>({id:"sleep",when:_t,hit:rn(...n.box),tap:async()=>{Eo(me.position.x-n.at[0],me.position.z-n.at[2])>2.9?await si(n.at[2]>4?"aisle":"bed")&&Pt(...n.at):Pe.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:_t,hit:rn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],zp=n=>Ku.unshift(...n);function YM(n,e){let t=Gt(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,Rn(ue(e+.22,1.15,.56),"pinch","i",.5),U(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),ze(12),t&&(Pe.find(n),n==="lockRavi"&&Pt(-.76,1.27,.5,.9))}var ZM=["door","lockRavi","lockLee","bed","aisle","window","desk"];function JM(n,e){let t=ca(ui(n,e),1,0);if(t&&pt[T.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Gt(t.x)>2.9)return null;let i=null,r=9;for(let s of ZM){let a=Eo(pt[s].p[0]-t.x,pt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var $M=new Set(["in","count42","count43","count44","d42","d43","knockout","putback"]);function $x(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=ui(n+r,e+s);for(let l of Ku){if(d.phase==="night"&&pt[T.at].out&&!$M.has(l.id)||l.when&&!l.when()||l.at&&!RM(l))continue;let c=l.hit(o);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Gx(n){_.held&&Nn(),si(n)}var di=null;function Vp(n,e,t,i){if(Pe.any(),di){if(!i)return;tf(di.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:he.now,moved:!1,h:null,target:null};if(di=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(T.at)){r.target={tap(){_.torchOn=!_.torchOn,U("torch",{g:.6,rate:_.torchOn?1:.92}),ze(8)}};return}r.target=$x(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function Gp(n,e,t){let i=di;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Eo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&d.phase!=="title"&&(T.grab=!0,lp(r,s))}function Hp(n){let e=di;if(!e||e.id!==n)return;if(di=null,T.grab=!1,e.h){e.h.up(e);return}if(e.moved){let i=pt[T.at].up;i&&T.t>=1&&_t()&&Gt(e.x-e.x0)>innerWidth*.3&&Gt(e.x-e.x0)>Gt(e.y-e.y0)*1.3&&Gx(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==T.at&&si(t.go);else if(_t()){let i=JM(e.x,e.y),r=pt[T.at].up;r?Gx(r):_.held?Nn():i&&i!==T.at&&si(i)}}}var tf=n=>{if(di&&(n==null||n===di.id)){let e=di;di=null,T.grab=!1,e.cancelled=!0,e.h?.up(e)}};function Wp(n){di?.h?.step?.(n),IM(n),DM(n),UM(n),_.handle>.01&&(_.handle*=Ao(-n*5)),Rr&&(Rr.k*=Ao(-n*7),ts(Rr.o,Rr.k),Rr.k<.01&&(ts(Rr.o,0),Rr=null)),_.boltTurn=(_.boltTurn||0)+((d.bolting?.5:0)-(_.boltTurn||0))*(1-Ao(-n*12)),Dn.muffle+=((d.pressing?1:T.at==="gap"?.7:T.at==="door"?.25:0)-Dn.muffle)*(1-Ao(-n*6)),Dn.inside=ut(Gt(_.door)/1.2),he.now>ai&&(Bi(),ai=1/0)}function Xl(){di=null,Cr=null,Vl=null,Rr=null,ai=0,Vi(""),Le.on=Le.lay=Le.rub=Le.offer=!1,Wn=null,_.dial=0,rt&&(rt.m.material.uniforms.probe.value.copy(rt.pr),rt.parent.add(rt.m),rt.m.position.copy(rt.p0),rt.m.quaternion.copy(rt.q0),rt=null),d.lifted=null,Bi(),_.held=!1}var{abs:Aa,sign:Kx,max:KM,min:jM,exp:jx,random:QM,sin:e2}=Math,de={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},Co=()=>de.kind==="ravi",Qx={it:.7,ravi:.46};function Yl(n,e){Object.assign(de,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),de.speed=n==="it"?1.12:.52}var Ir=()=>{de.on=!1,Lt.it.on=Lt.ravi.on=!1,Re.sil.value.y=0,Re.feet.value.z=0},Xp=async(n,e)=>{de.tx=n,e&&(de.speed=e),await Ue(()=>Aa(de.x-de.tx)<.02)};function t2(){let n=[de.x,.1,-1],e=de.quiet?.35:.9;Co()?de.foot++%2?U("drag",{at:n,via:"out",g:e*.8,rate:.95+QM()*.1}):U("boot"+de.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):U("boot"+de.foot++%3,{at:n,via:"out",g:e,rate:1})}function ev(n){let e=de,t=Re.sil.value,i=Re.feet.value;if(e.on){let r=e.tx-e.x;if(Aa(r)>.02){let u=jM(Aa(r),e.speed*n);e.x+=Kx(r)*u,e.stride+=u,e.stride>Qx[e.kind]&&(e.stride=0,t2())}else e.x=e.tx;let s=Aa(r)>.02,a=Co()?e2(e.stride/Qx.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*ut((9-Aa(e.x))/4),.16);let o=s?.06:0,l=e.down?.26:.11;i.set(e.x-l+o,e.x+l-o,Aa(e.x)<1.3?1:0);let c=Lt[e.kind],f=Lt[e.kind==="it"?"ravi":"it"];if(f.on=!1,c.lit=e.kind==="it"&&pt[T.at].out?.4:void 0,c.on=Aa(e.x)<(pt[T.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&T.at!=="gap"),pt[T.at].out&&!Co()&&s){let u=Math.floor(e.x/.8)*.8;u!==e.q&&(e.q=u,_.dip=.13)}else e.q=e.x;c.x=e.q+.02,c.z=e.z??(pt[T.at].out?-1.15:-.78)-(e.back||0)-(Co()&&T.at==="gap"?.16:0),c.yaw=s?Kx(r)*1.57:e.face??(e.away?3.14:0),c.y=Co()?-.03:0,c.rz=Co()?T.at==="gap"?.28:.12:0}else t.y*=jx(-n*6),i.z*=jx(-n*8)}async function rs(n=[.55,.55],e={}){let t=n.length+1;e.silent||fe(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)U(e.sound||"knock"+i%3,{at:[de.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=KM(_.rattle,.22*(e.g??1)),ze(T.at==="press"||T.at==="door"?18:0),i<t-1&&await E(n[i])}function nf(n=1){U("thump",{at:[de.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,T.shake=T.at==="press"?.8*n:T.at==="door"?.4*n:.12,ze([30,30,40])}var{sin:Un,cos:n2,exp:Ea,random:rf,max:FC,min:OC,PI:sf,abs:kC}=Math,yn=(n,e,t)=>new V(n,e,t),tv=["lean","sit","fallen","slump"],N={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:yn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:yn(4.42,-1.22,-1.46),beamAim:yn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},Zl={lean:yn(),sit:yn()},fn={},of=[],Po=()=>N.ready||=Rg().then(n=>(of=n,i2(),N.ok=!0,!0)).catch(n=>(console.warn("hut",n),N.ready=null,!1));function ss(n,e){return n.layers.set(1),n.frustumCulled=!1,ht.add(n),fn[e]=n,n}var Io=(n,e)=>Hr(n,e,{transparent:!0,depthWrite:!1,blending:Js});function i2(){for(let a of of)ae[a].layers.set(1),ae[a].visible=!0;wt.mesh.layers.enable(1);for(let[a,o,l]of[[0,-26,0],[24,0,-sf/2],[-24,0,sf/2]]){let c=new at(pn(90,40),yl(-1));c.position.set(a,6,o),c.rotation.y=l,ss(c,"sky"+l)}let n="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[a,o,l]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let c=new at(pn(l,7),Io(a<-3?n.replace("i<3","i<2"):n,{dense:{value:o}}));c.position.set(0,2.6,a),ss(c,"rain"+a)}let e=new at(pn(9,7),Io(n.replace("i<3","i<2"),{dense:{value:.72}}));e.rotation.y=sf/2,e.position.set(7.5,2.4,-2),ss(e,"rainside");let t=Wu();Xu(t.material),Xu(t.head.material),ss(t,"stick"),t.head.layers.set(1),ss(new at(pn(.13,.17),Io("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),ss(new at(pn(.05,.05),Io("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let i=new at(o2(.053,.015,.036),En({tex:Tr(a2()),pic:!0,live:1,probe:[.1,.1,.3]}));i.material.defines.HUT=1,ss(i,"box");let r=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[a,o,l,c]of r){let f=new at(pn(2.6*c,2.6*c),Io("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(a,o,l),ss(f,"camp"+a).face=!0}let s=new at(pn(.07,.07),Io("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));s.position.set(-.35,.578,.52),s.rotation.x=-sf/2,ss(s,"lens");for(let a of["lean","sit"]){let o=ae["ravi_"+a];o.userData.q=o.quaternion.clone(),o.userData.y=o.position.y}ae.extra.userData.far=ae.extra.position.clone(),ae.extra.material.defines.RANGE_VISITOR=1;for(let[a,[o,l,c,f]]of Object.entries(Yp)){let u=ae["ravi_"+a].material;u.defines.RAVI=u.defines["RAVI_"+a.toUpperCase()]=1;let h=yn(...c).normalize(),p=yn(...f).cross(h).normalize(),g=h.clone().cross(p),w=new tt().set(h.x,p.x,g.x,h.y,p.y,g.y,h.z,p.z,g.z);Object.assign(u.uniforms,{eyeMid:{value:yn(...o)},neck:{value:yn(...l)},faceAxes:{value:w},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}r2(ae.ravi_sit.geometry,nv(ae.ravi_sit.geometry,[.432,.15,.44])),nv(ae.ravi_slump.geometry,[-.346,-.048,-.21]),Zl.lean.set(...rv.lean),Zl.sit.set(...rv.sit)}var Yp={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.2779,.56445,.3251],[.192,.505,.203],[.728,-.067,-.683],[.46,-.75,.48]],fallen:[[.036,.812,.0078],[.017,.677,.005],[-.047,.1,-.994],[.88,.47,0]]};function nv(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let p=0;p<r;p++){let g=[0,1,2].map(w=>Math.round(t[p*3+w]*2e3)).join();a.has(g)||(a.set(g,o.length),o.push(o.length)),s[p]=a.get(g)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let g=l(s[i[p]]);o[l(s[i[p+1]])]=g,o[l(s[i[p+2]])]=g}let c=1,f=0;for(let p=0;p<r;p++){let g=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);g<c&&(c=g,f=l(s[p]))}let u=[],h=[];for(let p=0;p<i.length;p+=3)(l(s[i[p]])===f?h:u).push(i[p],i[p+1],i[p+2]);return i.set([...u,...h]),n.index.needsUpdate=!0,n.parts=[i.length,u.length],{p:t,n:r,id:s,par:o,rest:u}}function r2(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let g=0;g<t;g++)a[i[g]]=yn(e[g*3],e[g*3+1],e[g*3+2]);let c=new Map;for(let g=0;g<s.length;g+=3)for(let w=0;w<3;w++){let v=i[s[g+w]],m=i[s[g+(w+1)%3]],S=Math.min(v,m)*65536+Math.max(v,m);c.set(S,(c.get(S)||0)+1),o.has(v)||o.set(v,[]),o.has(m)||o.set(m,[]),o.get(v).push(m),o.get(m).push(v)}let f=[],u=yn(.43,.24,.305);for(let[g,w]of c)if(w===1)for(let v of[g%65536,g/65536|0])a[v].distanceTo(u)<.075&&l[v]&&(l[v]=0,f.push(v));for(;f.length;){let g=f.shift();for(let w of o.get(g)){let v=l[g]+a[g].distanceTo(a[w]);v<l[w]-1e-6&&v<.34&&(l[w]=v,f.push(w))}}let h=n.attributes.prop,p=h.array;for(let g=0;g<t;g++)p[g*4+3]=255*ut((.3-l[i[g]])/.14);h.needsUpdate=!0,n.cuffs=l.filter(g=>!g).length}var s2=yn(.35,.32,.07),Zp=yn(.314,-.275,.909),av=yn(.32,.585,.74).normalize(),af=Zp.clone().cross(av).normalize(),iv=Math.acos(Zp.clone().normalize().dot(av)),lf=(n,e)=>{let t=ae["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function cf(n,e){let t=ae.ravi_sit,i=t.material.uniforms.offer.value;i[0]=af.x,i[1]=af.y,i[2]=af.z,i[3]=iv*n,lf("sit",e);let r=Zp.clone().normalize().applyAxisAngle(af,iv*n);return t.updateMatrixWorld(),{at:s2.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var rv={lean:[.31,.895,.23],sit:[.3,.99,.31]};function a2(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function o2(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,f,u,h,p,g,w,v],m)=>{let S=yn(u,h,p).cross(yn(g,w,v)).normalize(),I=m===2||m===3;for(let[C,P]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+u*C+g*P,c+h*C+w*P,f+p*C+v*P),s.push(S.x,S.y,S.z),a.push(I?C+.5:.5+C*.02,I?P+.5:.06);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),Ti(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Ra(n){N.on=n,_.hut=n?N.expo:0,me.layers.set(n?1:0),me.far=60,Re.bare.value=n?1:0,Re.lampAt.value.set(1.162,1.07,.292),wt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Lt.it.on=Lt.ravi.on=!1,Re.gap.value=0)}function or(n){if(N.pose=n,N.voice=null,N.glance=N.nod=N.tilt=N.brow=N.smile=N.clasp=0,N.arm=-.12,N.blinkAt=sn+1.35,N.shiftAt=sn+.6,N.eyeX=N.eyeY=0,Yp[n]){let e=ae["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&cf(0)}}function l2(n){let e=ae["ravi_"+N.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=N.pose==="fallen",o=N.pose==="sit",l=sn-N.blinkAt;i[0]=ut(l/.065)*(1-ut((l-.075)/.115)),l>.19&&(N.blinkAt=sn+(a?1.2:2.4)+rf()*2.6),sn>=N.shiftAt&&(N.shiftAt=sn+.55+rf()*1.8,N.eyeX=(rf()-.5)*.003,N.eyeY=(rf()-.7)*.002);let c=1-Ea(-n*4.6),f=1-Ea(-n*21),u=N.voice?.energy?.()||0;if(i[1]+=(u-i[1])*(1-Ea(-n*(u>i[1]?32:16))),i[2]+=(N.brow+.32*u-i[2])*c,i[3]+=(N.smile-i[3])*c,s[0]+=(N.eyeX+mt(N.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(N.eyeY-.008*N.nod-s[1])*f,t[0]+=(N.glance+.02*Un(sn*1.6)-t[0])*c,t[1]+=(N.nod+.017*Un(sn*2.3)+.044*i[1]-t[1])*c,r[0]+=(N.arm+.035*Un(sn*1.9)-r[0])*(1-Ea(-n*3.2)),r[1]+=((N.clasp?.05:.52+.27*Un(sn*4.3))-r[1])*c,r[2]+=(N.tilt+(a?.013:.009)*Un(sn*1.23)-r[2])*c,o){let h=n2(r[0]),p=Un(r[0]);Zl.sit.set(.04+h*.297-p*.261,.36+p*.297+h*.261,.432),Zl.sit.applyQuaternion(ae.ravi_sit.quaternion).add(ae.ravi_sit.position)}}var c2=yn(0,1,0),ov=yn(),sv=yn(),h2=new $t,sn=0,Ca=(n,e,t)=>ov.set(n,e,t).applyMatrix4(me.matrixWorld).clone();function lv(n){if(!N.on)return;sn+=n;for(let i of tv){let r=ae["ravi_"+i];if(r.visible=N.pose===i,r.visible&&r.userData.q){let s=.006*Un(sn*1.3)+.003*Un(sn*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*Un(sn*1.3)}if(i==="fallen"&&r.visible){let s=.01*Un(sn*2.1)+.006*Un(sn*5.3);r.rotation.set(s,.5*s,s)}}Yp[N.pose]&&l2(n),N.near?ae.extra.position.set(-.18,-.12,-5.4):ae.extra.position.copy(ae.extra.userData.far),ae.extra.visible=N.extra,ae.hutphone.visible=N.handset,ae.morningphone.visible=!N.handset,ae.huttorch.visible=N.torch,fn.lens.visible=N.torch;for(let i in fn)i.startsWith("rain")&&(fn[i].visible=N.rain>.02);for(let i in fn)fn[i].face&&(fn[i].quaternion.copy(me.quaternion),fn[i].visible=!N.morning);N.flame+=(N.flameTo-N.flame)*(1-Ea(-n*(N.flameTo>N.flame?16:9)));let e=N.flame*(.9+.07*Un(sn*19)+.05*Un(sn*31+1)+.03*Un(sn*47));_.L.lamp=_.T.lamp=0,Re.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Re.lampAt.value.copy(N.at).add(ov.set(.002*Un(sn*23),.022,.002*Un(sn*17))),fn.stick.visible=N.stick>0,fn.stick.visible&&(fn.stick.position.copy(N.base||=yn(1,1,.5)),fn.stick.quaternion.setFromUnitVectors(c2,sv.copy(N.at).sub(N.base).normalize())),fn.flame.visible=N.flame>.02,fn.flame.position.copy(N.at).y+=.021,fn.flame.quaternion.copy(me.quaternion),fn.box.visible=N.box,N.box&&(fn.box.position.copy(Ca(-.068,-.145-.2*(1-ut(N.boxK??1)),-.44)),fn.box.quaternion.copy(me.quaternion).multiply(h2.setFromAxisAngle(sv.set(1,.25,.1).normalize(),.75)));let t=Zl[N.pose];N.ember+=(N.emberTo-N.ember)*(1-Ea(-n*2.4)),fn.ember.visible=!!t&&N.ember>.02,t&&(fn.ember.position.copy(t),fn.ember.quaternion.copy(me.quaternion),fn.ember.material.uniforms.k.value=N.ember*(.8+.2*Un(sn*9))),N.beam+=(N.beamTo-N.beam)*(1-Ea(-n*6)),Re.torch.value=(N.pose==="fallen"?.52:1)*N.beam*(.94+.06*Un(sn*27)),Re.torchAt.value.copy(N.beamAt),Re.torchTo.value.copy(N.beamAim).sub(N.beamAt).normalize();for(let i of tv)ae["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Re.amb.value.multiplyScalar(1.4),_.hut=N.expo,Re.gap.value=0}var hf=()=>{let n=me.layers.mask,e={};me.layers.set(1);for(let t of of)e[t]=ae[t].visible,ae[t].visible=!0;zn.compile(ht,me),zn.render(ht,me);for(let t of of)ae[t].visible=e[t];me.layers.mask=n};var{random:Qp,hypot:QC,min:$p,max:Jl,PI:u2,sin:f2}=Math,cv=ue(0,1,0),Lo=[.2,1,.15],uf=[.8,.45,-.06],Kp=[11,1.5,-6],j={},mf;j.hold=()=>fv();var uv=n=>{mf=n};async function gn(n,e=.5,t={}){let i=await mf(n,"Ravi",{at:j.voice||Lo,g:2.1,wet:.15,ref:1.2,face:!!N.pose,...t},e);return N.voice=i,await E(i.len+e),N.voice=null,!0}var Do=async(n,e=.4)=>{let t=await mf(n,"You",{via:"head",g:1},e);await E(t.len+e)},jp=(n,e=!0)=>{Re.flash.value=n,E(.1).then(()=>{Re.flash.value=n*.75}),E(.22).then(()=>{Re.flash.value=Jl(Re.flash.value,n*.9)}),e&&U("thunder"+(Qp()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},d2=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},Jp=()=>Ca(-.068+.03*j.k,-.132+.007*j.k,-.43);function fv(){let n=()=>(j.lit?ue(-.42,.9,-.05):ue(-.92,.34,-.12)).normalize().transformDirection(me.matrixWorld);N.stick=1,mn(()=>{let e=N.at.clone().addScaledVector(n(),-.046);return N.base=e,{at:e,up:j.lit?ue(.75,.55,.35).transformDirection(me.matrixWorld):ue(-.3,1,.2),sx:j.lit?.44:.3,sy:j.lit?-.56:-.46,sz:j.lit?-.12:-.02}},"pinch","i")}var p2=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!j.strike||(i=Jl(i,Math.hypot(s-n.x0,a-n.y0)/e),j.k=.8-1.65*mt(i),!r&&i>.18&&(r=!0,U("strike",{at:[.95,.95,.45],g:1,rate:.95+Qp()*.1}),ze(10)),i>=1&&(t=!0,j.struck=!0))},up(s){t||!j.strike||(j.k=.8,!(s?.cancelled||!r)&&(j.tries++,N.flame=.95,ze(12),gt("Swipe across the box",3)))}}};function hv(n,e){if(!j.scan)return;let t=ui(n,e);N.beamAt.copy(t.origin),t.at(12,N.beamAim),j.aimed||(j.aimed=!0,Ut(),ze(9))}function df(n){j.scan=n,n?(j.aimed=!1,N.beamAt.copy(T.p),N.beamAim.set(-5,1,-9),N.beamTo=3.5,U("torch",{via:"head",g:.44}),bt("field",.88)):(Ut(),bt("talk",.86),N.beam=N.beamTo=0,N.beamAt.set(4.42,-1.22,-1.46),N.beamAim.set(4.02,-.6,-1.78))}zp([{id:"hutLine",when:()=>N.on&&j.prank&&!j.checked,hit:n=>{let e=ae.hutphone.position;return ar(n,[e.x,e.y,e.z,.44,.56,.35])},tap:()=>{j.checked=!0;let n=ae.hutphone.position.clone();Rn(n,"grip","m",.58),ze(12),U("pick",{at:n.toArray(),g:.6}),U("ring",{via:"phone",delay:.22,g:.3}),U("clack",{at:n.toArray(),delay:.74,g:.5})}},{id:"sweep",when:()=>N.on&&j.scan,hit:()=>.001,grab:n=>(hv(n.x0,n.y0),{move:hv,up(){}})},{id:"strike",when:()=>N.on&&j.strike,hit:()=>.001,grab:p2},{id:"crate",when:()=>N.on&&j.knock,hit:()=>.001,tap:n=>{j.taps.push(he.now);let e=ui(n.x0,n.y0),t=(uf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,ue()):ue(...uf);Rn(ue(mt(i.x,.62,.98),uf[1],mt(i.z,-.16,.08)),"fist","k",.5),U("knock1",{at:uf,g:1.2,rate:1.15}),ze(14)}},{id:"draw",when:()=>N.on&&j.draw,hit:()=>.001,grab:n=>{let e=a=>{let o=Yu(a),l=xp(o);return Math.hypot(l.x-n.x0,l.y-n.y0)};j.pick=e(0)<e(1)?0:1;let t=j.pick;dv(t),ze(8);let i=0,r=!1,s=a=>{j.pulled=Jl(j.pulled,a),Xe.pull[t]=j.pulled};return j.pulled=0,Xe.pull[1-t]=0,{step(a){r&&s($p(1,j.pulled+a*1.6))},move(a,o){i=Jl(i,Math.hypot(a-n.x0,o-n.y0)),s(mt(i/(innerHeight*.13)))},up(){if(j.pulled<1&&j.draw){let a=()=>{j.pulled<1&&j.draw&&(s($p(1,j.pulled+.08)),E(.03).then(a))};a()}}}}},{id:"run",when:()=>N.on&&j.run,hit:()=>.001,tap:()=>{j.gone=!0}},{id:"hold",when:()=>N.on&&j.reach,hit:()=>.001,grab:()=>(j.holding=!0,U("grip",{at:[4.4,-.4,-1.8],g:1}),ze([18,30,18]),{move(){},up(){j.holding=!1}})},{id:"receiver",when:()=>N.on&&j.receiver,hit:()=>.001,tap:()=>{j.lifted=!0}}]);async function gf(){for(let o in j)delete j[o];Object.assign(j,{k:.8,tries:0,taps:[]}),d.phase="hut";let n=Po(),e=!1;if(await Qr("2150","Pulau Tekong, August 1996. The range, out of bounds.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ue(()=>e,14),e!=="yes")return;hf(),Ra(!0),Object.assign(N,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),or("lean"),d2({moon:.3,spill:.22}),Object.assign(_.L,_.T),ii("hut"),lt("fan",0,.1),lt("zinc",1,1.2),lt("rain",.7,1),lt("rainOut",0,.1),lt("night",.8,1),T.onStep=()=>N.on&&U("mud"+(j.step=((j.step||0)+1)%3),{at:[T.p.x,.05,T.p.z],g:.9}),await Rt(0,1.8),await E(.5),await gn("h_lee",.5),jp(.22),await E(.5),await gn("h_light",.3),N.box=!0;for(let o=0;o<=12;o++)N.boxK=o/12,await E(.03);N.at.copy(Jp()),j.lit=!1,fv(),j.strike=!0;let t=he.now,i=!1;for(;!j.struck&&he.now-t<24;)N.at.copy(Jp()),!i&&he.now-t>1.6&&!j.tries&&(i=!0,gt("Swipe across the box",9)),await Ue(()=>j.struck,.001);j.strike=!1,Ut(),U("flare",{at:[.9,1,.45],g:1.1}),ze([10,20,30]),N.flame=1.6,N.flameTo=1,j.lit=!0,N.expo=2;let r=Jp(),s=ue(.375,.925,.285);await E(.45);for(let o=1;o<=40;o++)N.at.lerpVectors(r,s,ut(o/40)).y+=.05*f2(o/40*u2),o===8&&(N.box=!1),await E(.028);await E(.35),N.emberTo=1,U("puff",{at:Lo,g:.5,rate:1.5}),await E(1.1),N.emberTo=.5;let a=ue(.6,1,.33);for(let o=1;o<=24;o++)N.at.lerpVectors(s,a,ut(o/24)),await E(.03);U("puff",{at:Lo,g:.8}),await gn("h_last",.9),N.flameTo=.55,await E(.7),N.flame=0,N.flameTo=0,U("fizz",{at:[.6,1,.3],g:.8}),N.stick=0,Bi(),await E(.35),or(""),await E(.75),or("sit"),N.expo=2.5,U("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await E(.07);U("tap",{at:[-.3,.6,.5],g:.9}),await E(.4),_.tubeF=1,await E(1),_2(),N.smile=.35,N.tilt=.035,N.arm=-.22,N.brow=.5,N.glance=-.3,df(!0),gt("Drag to aim the torch",3.5),await gn("h_paint",.35),N.glance=0,await Do("y_what",.25),df(!1),N.smile=1,N.brow=.95,N.arm=-.6,N.tilt=-.07,await gn("h_smile",.8),N.arm=-.12,N.emberTo=1,U("puff",{at:Lo,g:.5}),await E(1.1),N.emberTo=.45,N.arm=-.5,N.brow=0,N.glance=.38,N.smile=.8,T.grab||Pt(...ae.hutphone.position.toArray(),1.3),j.prank=!0,await gn("h_prank",.7),j.prank=!1,N.glance=0,pf(),await E(.3),N.smile=.55,N.tilt=-.05,N.arm=-.4,await gn("h_sunday",.5),N.arm=-.68,N.smile=.95,N.brow=.5,await gn("h_cook",.3),await Do("y_come",.5),await Xt("He\u2019d saved two dollars a day for her cake.",3),await m2(),await g2(),N.brow=.6,N.tilt=.045,N.smile=.2,await gn("h_ans",.5),await Do("h_can",.4),N.smile=.8,N.nod=.12,await gn("h_thank",1),N.nod=0,await Xt("I\u2019d have to let him in after lights out. \u201CHow do I know it\u2019s you?\u201D",4),N.tilt=-.08,N.brow=-.35,N.arm=-.36,await gn("h_knock",.3),Pt(.62,.55,0,.9),await E(.3),await gn("h_try",.1),N.nod=.2,N.arm=-.67,await y2(),N.nod=0,N.smile=.75,N.tilt=.055,pf(),await gn("h_see",1.1),await b2()}async function m2(){j.listening=!0,N.smile=0,N.arm=-.12,N.tilt=0,N.glance=.17,lt("zinc",.3,.5),lt("rain",.25,.5),lt("night",.2,.4),await E(1.7),N.brow=.8,await gn("h_who",.9),N.glance=0,await Do("y_nobody",.6),N.glance=-.42,N.brow=-.3,df(!0),await E(1.3),N.extra=!0,jp(1),await E(2.5),N.extra=!1,await E(.5),jp(.7,!1),await E(.8),df(!1),await E(.9),N.glance=0,N.brow=.2,pf(),lt("zinc",1,.8),lt("rain",.7,.8),lt("night",.8,.8),await gn("h_rain",.5),N.smile=.3,j.listening=!1,await E(.5)}async function g2(){j.listening=!0,N.smile=0,N.arm=-.7,N.brow=-.8,N.glance=.65,U("mud0",{at:[6,0,-4],g:1.4,ref:4}),fe("(Boots in the mud.)","",2,2),await E(.65),U("torch",{at:[-.3,.6,.5],g:.8}),_.tubeF=.025,N.emberTo=.03,T.grab||Pt(4,1.1,-5,1.3),_.T.spill=1,await Xt("Sergeant. Ten metres away. Neither of us said a word.",3.4),_.T.spill=.22,await x2();for(let n=0;n<5;n++)U("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await E(.5);pf(),N.glance=0,_.tubeF=.7,N.emberTo=.45,j.listening=!1,await E(.7)}async function x2(){let n=ue(.62,.84,.16),e=0;N.glance=0,N.brow=.2,_.tubeF=.42,bt("draw",1.5),Object.assign(Xe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Xe.hold=()=>{let s=cf(e,!0);Xe.at.copy(s.at).addScaledVector(s.arm,-.018),Xe.arm.copy(s.arm),Xe.up.copy(s.arm).cross(cv).normalize().lerp(cv,1-e)},U("cloth",{at:Lo,g:.5});for(let s=1;s<=24;s++)e=ut(s/24),await E(.03);if(await E(.4),j.draw=!0,j.pick=-1,j.pulled=0,Xt("Long one goes back first. Short one waits.",4),E(4.6).then(()=>{j.draw&&j.pick<0&&gt("Pull one out",8)}),await Ue(()=>j.pulled>=1,17),j.draw=!1,Ut(),j.pulled<1)for(j.pick=Jl(0,j.pick),dv(j.pick);j.pulled<1;)j.pulled=$p(1,j.pulled+.07),Xe.pull[j.pick]=j.pulled,await E(.03);let t=j.pick,i=Yu(t);Xe.show[t]=!1,ze(16),U("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Ca(.015,-.055,-.38);N.at.copy(i),N.base=null,v2();for(let s=1;s<=20;s++)N.at.lerpVectors(i,r,ut(s/20)),await E(.03);Xe.pull[1-t]=-.9,await E(.5),U("cloth",{at:Lo,g:.4});for(let s=23;s>=0;s--)e=ut(s/24),await E(.03);await Xt("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)N.at.lerpVectors(r,Ca(.12,-.42,-.3),ut(s/14)),await E(.03);N.stick=0,Bi(),U("cloth",{via:"head",g:.3}),Xe.show=[!1,!1],Xe.on=!1,Xe.k=0,Xe.hold=null,cf(0),await bt("hut",1.2)}var dv=n=>mn(()=>({at:Yu(n).add(ue(0,.001,0)),up:ue(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),v2=()=>{N.stick=1,mn(()=>{let n=ue(-.3,.95,.05).normalize().transformDirection(me.matrixWorld);return N.base=N.at.clone().addScaledVector(n,-.046),{at:N.base,up:ue(1,.25,.35).transformDirection(me.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},pf=()=>{T.grab||Pt(.19,.99,.2,1.25)};async function _2(){for(;N.on&&N.pose==="sit"&&_.T.tube&&(await E(5+Qp()*6),!!_.T.tube);)j.listening||(_.tubeF=.25,await E(.07),_.tubeF=1,await E(.09),_.tubeF=.5,await E(.05),_.tubeF=1)}async function y2(){let n=0;for(let e=0;e<4;e++){j.taps=[],j.knock=!0;let t=he.now;if(e||E(3.5).then(()=>{j.knock&&!j.taps.length&&gt("Knock on the crate",8)}),await Ue(()=>j.taps.length&&he.now-j.taps[j.taps.length-1]>.95,11),j.knock=!1,Ut(),j.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)U("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await E(.4);if(fe("(He knocks. One, two, three.)","",2.4,2),!j.taps.length&&n>1)break;await E(.7)}await E(.25);for(let e=0;e<2;e++)U("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await E(.36);fe("(Ravi knocks twice.)","",2,2),await E(.7)}async function b2(){U("whistle",{at:Kp,g:1.3,ref:4}),fe("(A whistle.)","",2,2),await E(.6);let n=mf("s_who","Sergeant",{at:Kp,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,T.grab||Pt(4,1.1,-5,1.6),await n,await E(.7),_.T.tube=0,_.tubeF=0,U("torch",{at:[-.3,.6,.5],g:.9}),N.emberTo=N.ember=0,N.torch=!1,or(""),j.run=!0,gn("h_run",.1,{at:[1.2,1.4,-1.4]}),gt("Run",6),await Ue(()=>j.gone,5),j.run=!1,Ut();for(let e=0;e<8;++e)U("mud"+e%3,{at:[-1+e*.58,.1,1-e*.34],delay:.2+e*.31,g:.45+e*.09,ref:2.1,rate:.82});Nt(.25,.5),T.breath=3,N.expo=3,await bt("hutout",.95),lt("zinc",.35,.6),lt("rain",1.6,.4),ze(10),await bt("plank",1.25),U("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),bt("across",.9),await E(.35),fe("(The plank. Something heavy, behind you.)","",2.6,2),T.shake=.5,ze([30,40,60]),await Ue(()=>T.t>=1,2),await E(.5),or("fallen"),N.brow=-.9,N.tilt=-.12,j.voice=[4.1,-.8,-1.8],await Do("y_ravi",.1),N.beamTo=1.5,_.T.spill=.5,await bt("edge",1.7),Nt(0,1),await E(.4),await gn("h_leg",.6),await w2()}async function w2(){let n=he.now,e=!1;j.reach=!0;let t=0,i=0,r=!1,s=he.now,a=[()=>gn("h_go",.5),()=>gn("h_come",.4),()=>Do("h_prom",.9)],o=!1,l=!1,c=()=>mn(()=>({at:ue(...ff),up:ue(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>mn(()=>({at:ue(ff[0]+.17,ff[1]+.17,ff[2]+.03),up:ue(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(E(.9).then(()=>{j.reach&&!j.holding&&f()});;){await E(.05);let u=he.now-n,h=!r&&!j.holding&&u>20;if(!r&&!j.holding&&t&&!o&&i<3&&u>2&&!e&&(e=!0,gt("Hold on until he finishes",6),ze([12,70,12])),!!j.holding!==r)if(r=!!j.holding,N.clasp=r,N.tilt=r?-.035:-.12,N.brow=r?.65:-.9,r)Ut(),t++,T.shake=.12,c();else{if(i>=3&&!o)break;n=he.now,e=!1,f(),o||(o=!0,gn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&he.now-s>2.6&&!l&&(l=!0,gt("Hold his hand",9)),(r||h)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(h||!r)break;if(!j.whistled)j.whistled=he.now,U("whistle",{at:Kp,g:.8,ref:4}),fe("(Last parade.)","",2.4,2);else if(he.now-j.whistled>3.4&&!j.tipped)j.tipped=!0,gt("Let go",9);else if(he.now-j.whistled>26)break}}j.reach=!1,Ut(),Bi(),ze(24),U("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await E(.5),U("torch",{at:[4.6,-.6,-1.7],g:.6}),N.beamTo=0,T.oy+=.1,await E(.7),bt("across",1.1),gn("h_dont",.2,{g:1.6}),await E(1),await Rt(1,.9);for(let u=0;u<6;u++)U("mud"+u%3,{via:"head",g:.7-u*.07}),await E(.27);xf(),await E(.5),await Qr("2230","I had the whole walk back to work out what to tell Sergeant.",4),await Xt("I\u2019d get him back myself. As soon as Sergeant left.",3.4)}var ff=[4.39,-.36,-1.67],pv=()=>{N.on&&xf()};function xf(){Xe.on=!1,Xe.k=0,Ra(!1),T.onStep=null,T.breath=1,Et(null),Bi(),N.stick=0,N.box=!1,N.beam=N.beamTo=0,_.tubeF=1,or(""),lt("zinc",0,.4),lt("rain",1,.6),lt("rainOut",1,.4),lt("night",1,.6),lt("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}var em={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var bn=[1.95,.75,2.55],Ia=[1.72,.88,.24],$l=0,Cn=()=>he.now>=$l,mv=()=>{$l=0};async function wn(n,e,t,i=.3){for(;!Cn();)await Ue(Cn);let r=U(n,t),s=r.len||1.5;return $l=he.now+s+i,fe(em[n],e,s+.7),r}var ln=async(n,e=.3)=>{let t=await wn(n,"",{via:"head",g:.95},e);await E(t.len+e)},jn=async(n,e=.3)=>{let t=await wn(n,"You",{via:"head",g:1,wet:.35},e);await E(t.len+e)},In=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await wn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await E(r.len+t)};async function dn(n,e=.5,t={}){if(!_.held)return!1;let i=await wn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await Ue(()=>!_.held,i.len+e);return r&&(i.stop(),$l=he.now),!r}var Pa=async(n,e=.4)=>_.held?(await jn(n,e),_.held):!1;async function La(n,e=.4,t={}){for(;!Cn();)await Ue(Cn);let i=U(n,_.held?{via:"phone",g:1.15}:{at:Ia,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;$l=he.now+r+e,fe(em[n],t.who||"Phone",r+.7),await E(r+e)}var as=async(n=.8,e=.6)=>{U("crackle",_.held?{via:"phone",g:e}:{at:Ia,g:e}),await E(n)},Da=()=>{_.held&&Et("tone")};async function Kl(n,e,t){for(await E(Math.random()*3);;)if(t()){let i=U("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});d.breaths.push(i),await E(i.len+.3+Math.random()*1.4)}else await E(.4)}var Ns=()=>{for(let n of d.breaths)n.stop(.25);d.breaths=[]},Ft=async(n,e)=>{await E(n),e()};var{PI:S2,random:M2}=Math,Na={42:-12.5,43:-6.4,44:0},Ai=()=>!!pt[T.at].out,Pr=()=>_.doorTo>.5,jl=S2/2;function T2(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),jl+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function A2(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),jl+.12]),t.push([3,i+.16,-.62-.04*(r%3),jl-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,jl-.5]);return[...t,[3,e,-.46,jl,.5],[0,e-.2,-.52,.5]]}var E2=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,o=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(o),a-(i++%2?.1:-.1)*Math.sin(o),o])}return n},Ql=[null,0,!1];function No(n,e,t=Ql[2]){Ql=[n,e,t];let i=n==="it"?T2:A2,r=[-15.4,Na[42],Na[43],Na[44]],s=t?E2():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));Nu(s),ae.strayboot.visible=n==="ravi"&&e>1}async function Ua(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await E(.05+M2()*.11);_[n]=e,Math.abs(T.p.z)>0&&U("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var gv=()=>No(Ql[0]||"it",Ql[1],!0);function xv(){Ql=[null,0,!1],_.farF=_.midF=1,_.dip=0,Nu([]),ae.strayboot.visible=!1}async function vv(n){await E(1),U("sleep"+(n===42?0:2),{at:[Na[n],1,.6],g:1.1,lp:900}),await E(.5),U("sleep1",{at:[Na[n]+1,1,1.2],g:.8,lp:800}),fe(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:R2,PI:tm,sin:C2}=Math,ec=null,Uo=!1;function I2(){let n=ae.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=c=>{let f=t[c*3],u=t[c*3+1],h=t[c*3+2],p=Math.abs(f),g=Math.abs(h-5.55)<.56,w=Math.abs(h-2.55)<.56&&f<0;return(g||w)&&p>1.085&&p<2.94&&(u>.522&&u<1.02||u>1.452&&u<2.05)};for(let c=0;c<i.length;c+=3)(a(i[c])&&a(i[c+1])&&a(i[c+2])?s:r).push(i[c],i[c+1],i[c+2]);let o=c=>{let f=new Ui;for(let u in e.attributes)f.setAttribute(u,e.attributes[u]);return f.setIndex(new _n(new i.constructor(c),1)),f},l=new at(o(s),n.material);l.position.copy(n.position),n.geometry=o(r),ht.add(l),ae.sleepers=l}var _v=()=>Cg().then(n=>{I2(),ec=is.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},ht.add(a),a})}).catch(n=>console.warn("men",n));function os(n){if(Uo=n&&!!ec,!!ec){ae.sleepers.visible=!Uo;for(let e of ec){if(e.visible=Uo,!Uo)continue;let{top:t,side:i}=e.userData,r=R2(me.position.x-e.position.x,me.position.z-e.position.z),s=-i*tm/2,a=r-s;a-=Math.round(a/(2*tm))*2*tm,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var yv=()=>Uo;function bv(n){if(Uo)for(let e of ec)e.rotation.z=.006*C2(n*.9+e.position.z)}var cm={};Rf(cm,{again:()=>lm,allPresent:()=>tc,nobodyLooked:()=>rm,setTitle:()=>om,strengthSeven:()=>am,twoOfUs:()=>sm,wrongRavi:()=>im});var{random:nm,max:P2,PI:L2}=Math;function Sv(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.corrF=1,_.minutes=360,_.creep=0,d.still=!1,d.siege=!1,d.ringing=!1,Re.hut.value=0,_.torch=!1,Pn.on=!1,os(!1),Ir(),Ht(.35,1),lt("night",.3),Nt(0)}async function Mv(n,e,t){if(!N.ok&&!await Promise.race([Po(),E(8)]))return!1;for(let r in j)typeof j[r]!="function"&&delete j[r];let i=d.phase;return d.phase="hut",D2(),hf(),Ra(!0),Object.assign(N,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),or(t),_.dawn=e?0:1,_.tubeF=1,Object.assign(_.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),ii(n),T.onStep=()=>N.on&&U("mud"+(j.step=((j.step||0)+1)%3),{at:[T.p.x,.05,T.p.z],g:.5}),()=>{xf(),d.phase=i}}var D2=()=>{lt("fan",0,.1),lt("rain",.08,.4),lt("rainOut",0,.1),lt("zinc",0,.1),lt("night",.5,.5)};async function Tv(n,e,t){let i=ue(...n),r=ue(...e).normalize(),s=ue(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=o=>{Xe.arm.copy(r),Xe.at.copy(i).addScaledVector(r,-.018),Xe.up.copy(s).applyAxisAngle(r,o)};Object.assign(Xe,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await E(1.4),U("cloth",{at:n,g:.5});for(let o=1;o<=26;o++)a(L2*.94*ut(o/26)),await E(.03);await E(.35),Xe.show=[!0,!1];for(let o=1;o<=30;o++)Xe.open=o/30,await E(.03);ze(12),await E(.8)}async function tc(n){if(n!=="caught"){if(d.opened)return;ic(),_.corrF=.5,bt("open",1.2),await E(n==="early"?1.4:.4),_.doorTo=1.5,U("door_open",{at:[0,1,0],g:.9}),Object.assign(Pn,{on:!0,x:.34,y:1.44,z:-.62}),_.T.spill=1.6,Ht(.2,.2),ze(24),await E(1.7),Lt.it.on=!0,Object.assign(Lt.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await jn("y_yes",.5);for(let t=0;t<=50;t++)Pn.x=.34-.72*ut(t/50),_.T.spill=1.6-.5*ut(t/50),await E(.03);fe("(The torch goes over you. It does not stop.)","",3,2),await E(2.4),await In("s_out",[.2,1.6,-.4],.4),Pn.on=!1,_.T.spill=.2,await E(.7),Rt(1,1.1),await E(.5),Lt.it.on=!1,await hm("(Boots. Past you, and on.)","(Your bed takes a weight.)"),U("door_open",{at:[0,1,0],g:.7,rate:1.2}),await E(1.2)}let e=await Mv("hutphone",!0,d.real==="range"?"slump":"");if(e){lt("zinc",.8,1),lt("rain",.6,1),await Rt(0,2.2),await E(.8),j.receiver=!0,j.lifted=!1,Ft(2.2,()=>{j.receiver&&gt("Ring the bunk",8)}),await Ue(()=>j.lifted,13),j.receiver=!1,Ut(),Rn(ue(.44,1.5,1.38),"grip","m",1.1,ue(0,1,.2)),U("pick",{at:[.42,1.5,1.42],g:1}),N.handset=!1,await E(1.2),Et("ring"),fe("(It rings.)","",2.2,2),await E(3.1),Et("open"),await E(.5);let t=async(i,r)=>{let s=await wn(i,r,{via:"phone",g:1.15},.4);await E(s.len+.5)};await t("y_hello","Phone, in your voice"),await jn("y_itsme",.9),Ht(.3,.3),await t("y_wrong","Phone, in your voice"),Et("tone"),await E(1.8),Et(null),d.real==="range"?(Pt(.4,.45,1,.9),await E(1.4),await Xt("Ravi moved over to make room.",3.6)):await Xt("Nobody came out to look.",3.4),await Rt(1,1.6),e()}nc("present")}async function im(){Re.shut.value<.9&&await Rt(1,1),await Av(!0),nc("wrong")}async function Av(n){let e=await Mv("back",!1,"slump");if(e){if(U("koel",{at:[6,5,-14],g:.5,ref:5}),await Rt(0,2.4),await E(1.2),await bt("found",3.2),await E(1),j.receiver=!0,j.lifted=!1,U("crackle",{at:[.45,.2,1],g:.5}),Ft(4,()=>{j.receiver&&!j.lifted&&gt("The receiver is still in his hand",7)}),await Ue(()=>j.lifted,12),j.receiver=!1,Ut(),Rn(ue(.47,.24,.98),"grip","m",3.2,ue(0,1,.3)),U("cloth",{g:.4}),await E(1),U("crackle",{via:"phone",g:.4}),await E(.8),U("present",{via:"phone",g:1.1}),fe("Present, Sergeant.","Phone, in your voice",2.8),await E(2.6),Et("tone"),await E(1.1),Et(null),n){lf("slump",!0);let t=Tv([.117,.112,1.107],[.62,.42,.62]);bt("otherhand",1.6),await Xt("His other hand was shut.",2.6),await t,await Xt("As long as mine.",3.4)}await Rt(1,1.8),Xe.on=!1,Xe.k=0,lf("slump",!1),e()}}async function rm(){if(!(d.opened||d.ended)){if(d.opened=d.busy=!0,d.ringing=!1,_.held&&Nn(),await Rt(1,2),await E(.8),await Av(!1),await Qr("1998","They sent me back to Tekong as a sergeant. My last night in camp.",4.4),_.dawn=0,_.T.lamp=1.5,Object.assign(_.T,{corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T),_.bolt=0,_.minutes=118,ls("p_calendar",1),Fa("bare"),ae.kitbag.visible=!1,Vi(""),Re.hut.value=1,Re.hutman.value=.6,$r([ta()[0]]),d.phase="epilogue",ii("desk"),Ht(.8,1),lt("fan",1,.5),lt("rain",0,.1),lt("rainOut",0,.1),await Rt(0,2),await E(1.6),d.ringing=!0,d.watch="lift",Ft(5,()=>{d.watch==="lift"&&gt("Lift the receiver",7)}),await Ue(()=>_.held,16),d.ringing=!1,d.watch="",Ut(),_.held){Et("open"),await E(1.1);let n=async(e,t)=>{let i=await wn(e,"Phone",{via:"phone",g:1.1},t);await E(i.len+t)};await n("p_lee",1.6),await n("p_said",.9)}else await E(1);await Rt(1,1.4),_.held&&Nn(),ls("p_calendar",0),nc("nobody")}}async function sm(){Re.shut.value<.9&&await Rt(1,1),await Ev(),await In("s_lee",wv),await jn("present",.6),await In("s_ravi",wv,.3);let n=(e,t)=>U("r_ravi",{at:e,g:t,wet:.5,ref:1.4});n(bn,1.5),fe("Present, Sergeant.","Ravi",2.2),await E(1.5),n([-.1,1.5,.5],1.7),fe("Present, Sergeant.","Ravi, behind you",2.4),ze([16,60,16]),Nt(.3,.3),await E(1.2),T.grab||Pt(.9,.9,1.6,.9),await E(1.4),d.expect=5,Ma(),sc(5),Ft(3,()=>{d.expect===5&&gt("Tick the box",6)}),await Ue(()=>d.done===5,12),Ut(),d.expect=-1,Gi(),await E(.8),await Xt("Sergeant looked up. He looked at his book. He wrote eight.",4),d.ringing=!0,await E(5.2),await Rt(1,1.8),d.ringing=!1,_.ring=0,nc("two")}var wv=[.3,1.65,3.6];async function Ev(){Sv(),d.phase="last",d.done=d.expect=-1,d.bare=!0,Fa("shape"),d.shape=!1,d.breath=!0,Kl(bn,1,()=>d.phase==="last"),$r([Ro([1,1,1,1,1,0,1,1],!0),ta()[0]]),rc(),Gi(),ii("book"),U("koel",{at:[2,4,14],g:.5,ref:5}),await E(1),await Rt(0,2.4),await E(1)}async function am(){if(d.opened)return;let n=d.real==="range";ic(),["door","open"].includes(T.at)?bt("open",.9):await bt("open",1.4),_.corrF=.8,_.doorTo=1.5,Object.assign(Pn,{on:!0,x:.16,y:1.46,z:-.66}),_.T.spill=1.7,Ht(.6,.3),await E(1.4);let e=[.2,1.6,-.4];n?(await In("s_seven",e,.5),await In("x_who",e,.6),await ln("truth",.4),await jn("y_name",.7),await In("x_go",e,.3)):(Lt.ravi.on=!0,Object.assign(Lt.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),Pt(-.24,.62,-.62,1.2),await E(1.2),await jn("y_ravi",.7),await In("s_seven",e,.5),await ln("truth",.5)),U("buzz",{at:[0,3,3.7],g:.6}),_.T.tube=.95;for(let i of[.3,1,.2])_.tubeF=i,await E(.09);_.tubeF=1,Pn.on=!1;for(let i=0;i<8;i++)U("boot"+i%3,{at:[-1+nm()*2,.1,2+nm()*3],g:.7,delay:.3+i*.17});await E(1.4),await Rt(1,1.5),Lt.ravi.on=!1,_.T.tube=0,_.doorTo=_.door=0,await Qr("0600",n?"They carried him in at twenty to four.":"They let him sleep in his own bed.",3.2),await Ev(),d.phase="epilogue",ii("bed"),T.pitch+=.04,await E(.6),bt("bedside",2.4),await Tv([1.6,.8,2.57],[.88,-.4,-.16],!0);let t=await wn("e_long","Ravi",{at:bn,g:1.7,wet:.35,ref:1.3},.3);await E(t.len+1.1),await Xt("I asked him why he\u2019d let me go first.",3.2),t=await wn("e_why","Ravi",{at:bn,g:1.7,wet:.35,ref:1.3},.3),await E(t.len+1.6),Ht(.05,.1),d.breath=!1,de.x=0,await rs([.62,.62],{g:1.1}),Pt(0,1.3,0,1),await E(1.6),await ln("beside",.8),await Rt(1,1.4),Xe.on=Xe.bare=!1,Xe.k=0,nc("seven")}var N2={present:["All present",["0252  Sergeant opened the door.","0600  Strength 8. Present 8.","I rang the bunk. I answered."]],wrong:["The wrong Ravi",["0251  He came in and lay down.","0600  Strength 8. Present 8.","0640  Found him at the range."]],nobody:["Nobody went looking",["0600  Door still bolted.","0640  Found him at the range.","I wrote \u201CAll asleep\u201D."]],two:["Two of us",["0251  Opened. It was Ravi.","0600  Called him. Two answered.","We don\u2019t pick up any more."]],seven:["Strength seven",["0252  Strength 7. One missing.","Confined two weeks. Both of us.","We count the beds first."]]},U2={present:()=>d.real==="range"?["On Sunday I went to tell his mum.","I was already there, in her kitchen, telling her."]:["On Sunday his mum laid out three plates.","Through the kitchen window I watched the two of them eat."],wrong:()=>["On Sunday his mum rang to thank me for sending him home.","She said he\u2019d hardly spoken. Only thank you."],nobody:()=>["I had taken the birthday card home to his mum.","She asked when he\u2019d last called. I knew the exact minute."],two:()=>["On Sunday we ate in her kitchen. The phone rang all through lunch.","When she got up, we both grabbed her wrist."],seven:()=>["We missed the birthday. His mum brought the cake to the camp gate.","He lit the candle with his match. I\u2019ve still got mine."]},Rv=()=>{},om=n=>{Rv=n};async function nc(n){if(d.ended)return;d.ended=d.busy=!0,d.phase="end",$e.resume=null,$e.nights++,$e.found.includes(n)||$e.found.push(n),Er(),es(!1),Re.shut.value<.9&&await Rt(1,1),Ns(),Sv(),d.breath=!1,Fa(n==="seven"||n==="two"?"shape":d.bare?"bare":"cover");let[e,t]=ta("OCCURRENCES","29 AUG 96    DUTY RECRUIT: LEE W. M.");$r([e]),rc();let i=He.sheets[1];i.bend(),Xl(),ii("book"),d.phase="end",Ft(3.2,()=>es(!0)),n!=="seven"&&U("koel",{at:[2,4,14],g:.4,ref:5,delay:1.5}),await E(.6),Rt(0,2.4),await E(1.4);let[r,s]=N2[n];for(let a=0;a<s.length;a++){let o=60;for(let l of s[a].split(new RegExp("(?<=\\S)\\s+(?=\\S)")))t.font="40px blee",Ze(t,l,o,306+a*62,40,"lee","#1b2450"),o+=t.measureText(l+(/^\d{4}$/.test(l)?"  ":" ")).width,i.tex.needsUpdate=!0,U("write",{at:[1.4,.78,.45],g:.35,rate:.9+nm()*.3}),await E(.2+l.length*.025);await E(.5)}for(let a of U2[n]())await Xt(a,P2(3.8,a.length/14));await E(.5),U("clack",{at:[1.4,.78,.5],g:.5}),ze(14),t.textAlign="center",Ze(t,r,384,660,r.length>18?48:60,"form","#7a2320"),t.textAlign="left",Ze(t,"NIGHTS ON RECORD",56,800,24,"form","#3b3f45"),Uu.forEach((a,o)=>{let l=84+o*82;t.strokeStyle="rgba(40,50,60,.7)",t.lineWidth=2.5,t.strokeRect(l-24,826,48,48),$e.found.includes(a)&&ea(t,l,850)}),i.tex.needsUpdate=!0,Ze(t,"P.T.O.",640,985,30,"form","#3b3f45"),i.tex.needsUpdate=!0,await E(1),d.turnable=!0,Ft(7,()=>{d.turnable&&gt("Turn the page",9999)})}async function lm(){U("page",{g:.7}),Ut(),await Rt(1,.8),Rv(),Re.shut.value=1,Rt(0,1.2)}async function cs(n){d.reveal||d.opened||d.ended||(d.reveal=!0,d.ringing=!1,d.call=d.recall=null,_.creep=0,d.tapping=!1,Ut(),d.siege||(d.siege=d.still=!0,Ns(),d.breath=!1,_.fan=0,lt("fan",0,1)),d.real==="range"&&de.on&&(Ht(.4,.6),Ir()),n==="dial"?(Et("ring"),fe("(It rings.)","",2.4,2),await Ue(()=>!_.held,3.2)):(await E(2.2),fe(d.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await E(1.4),d.ringing=!0,Ft(5,()=>{d.ringing&&!_.held&&gt("Lift the receiver",8)}),await Ue(()=>_.held,17),d.ringing=!1,Ut()),_.held&&Et("open"),d.busy=!0,await as(.6),_.held?(await La("g_1",.4,{who:"Guardroom"}),await jn("y_missing",.5)):(U("pick",{at:[1.72,.9,.25],g:.9}),fe("(The receiver lifts off by itself.)","",2.2,2),await E(1.6)),lt("rain",.2,.6),lt("night",0,.4),await La("x_lee",1.1,{who:"Sergeant"}),await jn("y_yes",1.2),await La("x_hell",.1,{who:"Sergeant"}),Ht(.04,.12),ze([20,50,20]),d.lifted&&Ta(),await E(1),await as(1.7,.45),await La("present",.5,{who:"On the line, in your voice"}),_.held&&Nn(),await F2(),d.busy=!1,await ln("t_answered",.3),!d.corrected&&T.at!=="book"&&fm(1),O2())}async function F2(){await E(.5),!pt[T.at].out&&bt("turn",1.7),await E(1.5),_.T.lamp=.25,Ht(0,.2),U("buzz",{at:[0,3,3.7],g:.8}),os(!0),_.T.tube=_.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])_.tubeF=e,await E(t);_.tubeF=1,Nt(.9,.08),ze([30,30,90]),T.shake=.25,await E(1.2),T.grab||Pt(-1.5,1.35,3.3,.8),await E(1.5),T.grab||Pt(.7,1.45,5.5,.8),await E(1.3);for(let e of[.2,1,.1])_.tubeF=e,await E(.05);_.tubeF=0,_.T.tube=_.L.tube=0,U("ping",{at:[0,3,3.7],g:.5}),os(!1),Nt(.1,.5),await E(1.1),_.T.lamp=1.5,Ht(.6,1),await E(.6)}async function O2(){d.allowBolt=!0,d.atDoor=!0,_.corrF=.7,fe("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;Ft(5,()=>{!d.corrected&&!d.confessing&&gt(T.at==="book"?"Rub out the tick":"The tick, in the strength book",9)});for(let t=0;t<n&&!d.corrected&&!d.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])U("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await Ue(()=>d.corrected||d.opened,.6)}if(!(d.corrected||d.opened)&&(d.arrived=!0,await ac(d.real==="range"?"x_open":"x_here"),!Us())){await um(),vf(15),d.waiting=!0,Ft(3,()=>{!Us()&&!d.confessing&&T.at!=="book"&&gt("Hold it shut, or put it right",7)});for(let t=0;t<7&&!Us();t++){if(await Ue(()=>Us()||d.heldOut>8,6.5),Us())return;if(d.heldOut>8){if(d.waiting=!1,d.real==="range"){k2();return}_.creep=0,U("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),oc(!0);return}if(!d.confessing){if(t%2?await ac("x_open"):await um(),Us())return;!_.creep&&!d.pressing&&vf(11)}}Us()||oc(!0)}}var Us=()=>d.corrected||d.opened||d.ended,ac=async n=>{for(;!Cn();)await Ue(Cn);if(Us()&&!d.corrected)return;let e=await wn(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await Ue(()=>d.opened,e.len+.3)};async function um(){for(let n=0;n<4;n++)U("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),_.rattle=1,ze(T.at==="press"?40:20),await E(.34)}var oc=async()=>{d.opened||d.corrected||d.ended||tc(d.arrived?"door":"early")};async function k2(){_.creep=0,await ac("s_out");for(let n=0;n<10;n++){for(let e of[0,1])U("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&fe("(The boots go away. Two pairs.)","",3,2),await E(.58)}d.corrected||d.opened||(await E(1.5),rm())}async function Cv(){if(d.confessing)return;d.confessing=!0;let n=he.now;Ue(()=>(d.rubMax=mt(.45+(he.now-n)/9,0,.96),d.rubMax>=.96)),await ln("scared",.25),await ln("present",.3),d.rubMax=1}Pe.rubbed=async()=>{if(d.corrected=!0,_.creep=0,d.waiting=!1,Ut(),Le.rub=!1,ls("p_orders",0),Ht(0,.05),Nt(0,.2),_.corrF=1,fe("(Everything stops.)","",2.4,2),await E(.3),U("write",{at:[1.44,.78,.52],g:.9}),Le.tu=502/768,Le.tv=890/1040,Le.tup=.001,await E(.45),oi.seven=1,Sa(),ze(18),await E(.6),Gi(),await E(1.3),Ht(1,1.4),_.fan=1,lt("fan",1,1),d.still=!1,d.breath=!0,!d.arrived){fe("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)U("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await E(.3)}await ac(d.real==="range"?"x_gone":"x_here"),d.allowBolt=!0,Ft(2.5,()=>{d.letIn||gt("Open the door",9)});let n=0;for(;!await Ue(()=>d.letIn,9)&&n++<2;)await um(),await ac("x_open");am()};var Pn={on:!1,x:.1,y:1.45,z:-.7,k:0},Hi;function Iv(n){Hi||(Hi=new at(pn(3.4,3.4),Hr("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:Js})),Hi.frustumCulled=!1,Hi.visible=!1,ht.add(Hi)),Pn.k+=((Pn.on?1:0)-Pn.k)*(1-Math.exp(-n*9)),Hi.visible=Pn.k>.01,Hi.visible&&(Hi.position.set(Pn.x,Pn.y,Pn.z),Hi.quaternion.copy(me.quaternion),Hi.material.uniforms.k.value=Pn.k*(.93+.07*Math.sin(he.now*23)))}var Pv=()=>{Pn.on=!1,Pn.k=0,Hi&&(Hi.visible=!1)};var{random:_f,abs:Fo,max:yf,min:lc,sin:bf}=Math,qi=Symbol("cut"),At=()=>d.phase!=="night"||d.opened||d.ended||d.reveal;async function Ot(n){if(await Ue(At,n)||At())throw qi}async function Wi(n,e=1,t=.3){if(At())throw qi;let i=await wn(n,"Door",{at:[de.x,de.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await Ue(At,i.len+t))throw i.stop(.05),qi}var B2=n=>(...e)=>n(...e).catch(t=>{if(t!==qi)throw t}),Fv=B2(async()=>{if(d.siege||d.reveal)return;d.siege=!0,d.allowBolt=!1;let n=d.real==="range";d.breath=!1,Ns(),_.fan=0,lt("fan",0,1.2),lt("night",.1,.8),lt("rain",.55,1),Nt(.18,3),d.still=!0,await Ot(d.hurry?.8:2.2);let e=Ai()||Pr();if(e){(!Ai()||!n)&&Ua("farF"),fe(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)U(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Ot(n?.62:.9);(!Ai()||!n)&&Ua("midF"),await Ot(.6),e=Ai()||Pr()}else _.farF=_.midF=0;if(Yl(n?"it":"ravi",e?n?-13.6:-7.6:n?d.hurry?-4.4:-7:-4.2),fe(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),No(n?"it":"ravi",2),await Xp(n&&!d.hurry&&!e?3.4:n?-.02:.03,n&&(d.hurry||e)?1.35:0),At())throw qi;if(No(n?"it":"ravi",3),Pr()&&(d.atDoor=!0,await Ot(.5),Pr())){n?wf():cc();return}if(n&&de.x>.5&&(d.hurry||await Ot(1.6),fe("(The boots come back.)","",2.4,2),await Xp(-.02,d.hurry?1.5:.95)),n&&_.bolt>.5&&(await Ot(1.4),_.handle=1,U("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),fe("(The handle. The bolt is open.)","",3,2),await Ot(d.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,wf();return}return z2(),T.at!=="orders"&&ls("p_orders",1),await Ot(d.hurry?.5:1.4),d.allowBolt=!0,d.atDoor=!0,n?G2():W2()});async function z2(){for(let n=0;n<7;n++)_.corrF=.25+_f()*.6,await E(.05+_f()*.09);_.corrF=.82}var V2=n=>{_.held?d.recall=()=>Ft(1.6,()=>{At()||d.busy||(d.ringing=!0,d.call=n)}):(d.ringing=!0,d.call=n)};async function Ov(n,e=26){let t=!1;V2(async()=>{await n(),t=!0}),$e.nights||Ft(9,()=>{d.ringing&&!_.held&&gt("Lift the receiver",7)});let i=he.now;if(await Ue(()=>At()||t||d.talking||!d.recall&&he.now-i>e,90),At())throw qi;if(!t&&!d.talking)return d.ringing=!1,d.call=null,!1;if(await Ue(()=>At()||t,90),At())throw qi;return!0}function vf(n,e=1){if(d.pressing){nf(.7);return}let t=yf(.3,1-_.bolt);_.creep=t/n,_.creepCap=yf(e,_.bolt),_.creepWarn=1-t*.4,fe("(The bolt is sliding open.)","",3.4,2)}async function G2(){if(await rs([.62,.62]),await Ot(1.8),await ln("ours"),await Ot(.6),await Wi("h_lee"),await Ot(2.4),d.hurry){await Wi("h_dont",1.1),await Ot(2.4),cs("ring");return}await Wi("h_come"),await Ot(4),await Ov(H2),await Ot(2.5),await Bv(),await Ot(d.result?4:1.5),await Wi("h_dont",1.05),await Ot(3),vf(12,$e.nights?1:.9),await Ot(d.result?13:10),nf(.9),await Ot(2.5),!d.result&&d.tested&&await zv(18),cs("ring")}async function H2(){Et("open"),await E(.6),!(!await dn("p_still",.4)||!await dn("p_follow",.5)||!await Pa("y_door",.4))&&(de.on&&!At()&&(await Wi("h_dont",1.1,.1).catch(()=>0),!await dn("p_notme",.6))||await kv()&&await dn("p_nine",.4)&&(await as(.7),Da()))}async function W2(){if(await rs([.9,1.15],{g:.7,low:!0}),await Ot(2),await ln("ours"),await Wi("d_lah",.95),await Ot(4),d.hurry){await Wi("d_cold",.85),await Ot(2.4),cs("ring");return}await rs([.95,1.2],{g:.6,low:!0}),await Ot(2.4),await Wi("d_cold",.85),de.down=1,U("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,fe("(Something slides down the door.)","",3,2),await Ot(4),await Ov(dm)&&!_.held&&await q2(),await Ot(1.5),await Wi("d_hear",.8),await Ot(2.5),await Bv(),await Ot(5),await rs([1,1.35],{g:.5,low:!0}),await Ot(5),await Wi("d_leave",.75),await Ot(d.result?16:11),!d.result&&d.tested&&await zv(18),cs("ring")}async function dm(){Et("open"),await E(.6),!(!await dn("p_lee",.35)||!await dn("p_hut",.5)||!await Pa("y_door",.9))&&await dn("y_door",.9,{who:"Phone, in your voice"})&&(Ht(.25,.1,4),await kv()&&await dn("h_dont",.3)&&(await as(.8,.8),Da()))}async function q2(){await Ot(1.6),U("crackle",{at:Ia,g:.6}),fe("(The phone is on its cradle.)","",2.4,2),await Ot(1.3),await La("h_come",.3,{who:"Phone, hung up"}),Nt(.35,.4),Ft(3,()=>At()||Nt(.15))}async function kv(){for(let n=0;n<2;n++){d.taps=[],d.tapping=!0;let e=he.now;if(n||E(1).then(()=>{d.tapping&&!d.taps.length&&gt("Tap the receiver, three times",8)}),await Ue(()=>!_.held||d.taps.length&&he.now-d.taps[d.taps.length-1]>.95||!d.taps.length&&he.now-e>9,14),d.tapping=!1,Ut(),!_.held)return!1;if(!d.taps.length){for(let t=0;t<3;t++)U("tap",{via:"phone",g:1.6,rate:.8}),ze(12),await E(.42);fe("(You tap it. One, two, three.)","",2.2,2),d.taps.length=3}if(await E(.8),!_.held)return!1;if(d.taps.length===3){for(let t=0;t<2;t++)U("knock2",{via:"phone",g:.9}),t||fe("(Two knocks, on the line.)","",2.4,2),await E(.4);return d.phoneKnows=!0,await E(1.1),_.held}if(U("knock2",{via:"phone",g:.7}),fe("(One knock. Then he waits.)","",2.4,2),await E(1.4),!_.held)return!1}return!0}var Lv=0;Pe.knock=async n=>{if(d.shutOut){d.outs=(d.outs||0)+1;return}d.knocks.push(n),d.touchedDoor=!0;let e=++Lv;if(await E(1),e!==Lv)return;let t=d.knocks;if(d.knocks=[],!de.on||!d.atDoor||At()||Fo(de.x)>.6)return;Cn()||await Ue(Cn);let i=d.real==="door";await E(i?.4:.15),t.length===3?(await rs([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),d.doorKnows=!0):await rs([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function Bv(){let n=$e.nights<2;if(!d.doorKnows&&(T.at==="desk"&&Pt(0,1.25,0,.9),await Ue(()=>At()||d.doorKnows,6),At()||!d.doorKnows&&(gt(["door","press"].includes(T.at)?"Knock three times":"Knock on the door, three times",9),await Ue(()=>At()||d.doorKnows,15),Ut(),At()))||(await Ot(.9),d.doorKnows&&await ln("t_loud",.8),At())||(await ln("t_never",.3),d.tested=!0,d.match==="desk"?(_.flicker=.5,T.at==="desk"&&Pt(1.585,.78,.55,1.2),Ft(n?15:17,()=>{!At()&&d.match==="desk"&&gt("The match, on the desk",8)})):d.match==="pocket"&&Ft(4,()=>{!At()&&d.match==="pocket"&&gt("Push it under the door",8)}),await Ue(()=>At()||d.result,d.match==="under"?8:n?34:26),At()))throw qi}async function zv(n){if(d.match==="pocket"||d.match==="under"){if(await Ue(()=>At()||d.result,n),At())throw qi;await Ot(8)}}Pe.push=async()=>{d.match="under",U("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)Ds(1,.16,-.34,t,.3),await E(.03);if(Vi(""),d.touchedDoor=!0,await E(2.2),!(de.on&&d.atDoor&&!At()&&Fo(de.x)<.6)){fe("(Nobody takes it.)","",2.4,2),await E(.8);for(let t=0;t<=1;t+=.12)Ds(1,-.2,.2,t),await E(.03);d.match="pocket",await E(.6),Vi("");return}let e=d.real==="door";U("cloth",{at:[de.x,.2,-.3],via:"out",g:1.2}),await E(1.5),U("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)Ds(e?2:1,-.32,.19,t,.5),await E(.035);ze(e?[12,80,12]:12),d.match="back",fe(e?"(Two matches.)":"(One match.)","",2.6,2),await E(1.5),d.result=e?"two":"one",!At()&&(e?(Wi("d_kept",.9).catch(()=>0),await E(2.4),At()||await Xt("I\u2019d only pushed one.",3)):(Nt(.4,.3),await Xt("Mine. It gave me back what I\u2019d given it.",3.8),At()||Nt(.18,2)))};Pe.press=n=>{d.touchedDoor=!0,n&&(d.ear=he.now,!de.on&&!d.reveal&&d.phase==="night"&&!(he.now<d.earSaid)&&Ft(.9,()=>{d.pressing&&!de.on&&Cn()&&(d.earSaid=he.now+9,fe(Dv[lc(d.ears=(d.ears||0)+1,Dv.length)-1],"",3,2))}),d.siege&&!At()&&X2())};var Dv=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function X2(){let n=++d.listened;if(await E(1.5),!d.pressing||At()||n!==d.listened||(d.atDoor||(await Ue(()=>!d.pressing||At()||d.atDoor),await E(2)),!d.pressing||At()||n!==d.listened))return;let e=d.real==="range",t=[de.x,de.down?.6:1.42,-.1],i;e?(i=U("sleep1",{at:t,via:"out",g:1.5,rate:.8}),fe("(Slow breathing, right against the wood.)","",3,2)):(i=U("gasp",{at:t,via:"out",g:1.2}),fe("(Short, shaking breaths.)","",3,2)),await Ue(()=>!d.pressing||At(),4.2),i.stop(.2),!(!d.pressing||At()||!e)&&(await E(1.4),d.pressing&&!At()&&Cn()&&Wi("h_lee",.8).catch(()=>0))}function Vv(){if(!d.opened){if(d.corrected){d.letIn=!0;return}if(d.reveal){d.busy||oc(!0);return}if(!d.siege||!d.atDoor){Y2();return}d.real==="range"?wf():cc()}}Pe.unbolt=async()=>{if(d.corrected||!d.atDoor||d.reveal){d.corrected&&(d.letIn=!0);return}ze(30),d.real==="door"&&(_.handle=1,U("drag",{at:[0,.5,-.2],via:"out",g:.9}),fe("(He pulls himself up by the handle.)","",2.6,2)),await E(d.real==="range"?1.3:2.6),_.bolt>.9&&!At()&&Vv()};Pe.open=()=>{if(d.morning){d.morning=2;return}Vv()};async function Y2(){Pr()||d.busy||(_.held&&Nn(),U("latch",{at:[-.3,1,0],g:.8}),U("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,bt("open",1),await E(1.7),Pr()&&!de.on&&fe("(Rain. Nobody.)","",2.4,2))}Pe.shut=async()=>{Pr()&&(_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,0],g:.6,rate:1.25}),await E(.75),U("latch",{at:[0,1,0],g:1}),ze(18),!Ai()&&!d.opened&&T.at==="open"&&bt("door",.7),await E(2.2),_.bolt>.5&&!Pr()&&!d.opened&&!d.boltTold&&(d.boltTold=!0,fe("(The bolt is still back.)","",2.6,2)))};Pe.locked=n=>{if(n==="bolt"){d.talking||fe(d.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}fe(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function ic(){d.opened=!0,es(!1),d.lifted&&Ta(),d.busy=!0,d.ringing=!1,_.creep=0,Ut(),_.held&&Nn(),Pr()||(U("latch",{at:[-.3,1,0],g:1}),U("door_open",{at:[0,1,0],g:1})),Ht(.25,.2)}var Z2=()=>{T.at==="low"?bt("lockLee",.6).then(()=>Pt(0,1.4,-.5,1.6)):["door","open"].includes(T.at)?Pt(0,1.4,-.5,1.6):bt("away",1.5)};async function wf(n){d.opened||d.busy||(ic(),d.slid=n,n?(_.corrF=.03,await E(.2),Z2()):["door","open"].includes(T.at)||bt("open",1.1),await E(.35),de.inside=!0,_.doorTo=1.5,_.T.spill=n?.06:.7,_.T.lamp=.35,_.corrF=n?.5:.7,Nt(.4,.8),await E(1.5),U("drip",{at:[0,.1,-.6],g:.8}),fe("(Nobody.)","",1.6,2),await E(1.7),await J2(),await E(.9),U("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),fe("Thank you, Lee.","Ravi",2.6),await E(1.7),await K2(),im())}async function J2(){U("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await E(.32),de.away=de.inside=!1,de.back=0,de.on=!0,de.kind="it",de.x=de.tx=-.02,_.T.spill=.5,Nt(.8,.1),ze([20,30,60]),$2()}async function $2(){let n=-1.02;de.z=n;for(let e=0;e<26&&d.phase!=="end";e++)e%6===5&&(_.corrF=.02,U("buzz",{at:[0,2.7,-1.7],g:.5}),await E(.13),de.z=n=lc(-.4,n+.16),await E(.09)),_.corrF=.5+_f()*.12,await E(.1+_f()*.12)}async function K2(){_.corrF=.2;for(let n=0;n<2;n++)U("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await E(.5);Rt(1,.75);for(let n=0,e=de.z??-.6;n<40;n++)de.z=e+n*.03,await E(.02);de.z=void 0,Ir(),_.corrF=1,_.torchF=1,await hm("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function hm(n,e){fe(n,"",2,2);for(let t=0;t<4;t++)U("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await E(.52);U("bed",{at:bn,g:1}),fe(e,"",1.9,2),await E(1.7),U("sleep1",{at:bn,g:.9}),await E(1.5)}async function cc(){if(d.opened||d.busy)return;ic();let n=Ai();!n&&!["door","open"].includes(T.at)&&bt("open",1.1),await E(.4),de.down=0,Lt.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(de.tx=de.x,de.face=1.4,Fo(T.p.x-de.x)>3&&(bt("d44",mt(Fo(T.p.x)*.28,1,3.4)),await Ue(()=>T.t>=1,4)),de.face=T.p.x>de.x?1.4:-1.4);let e=n&&Fo(T.p.x-de.x)<1.3,[t,i]=n?[de.x,-1.15]:[0,-.72];await E(.7),Pt(t-.12,.42,e?i+.2:i,1.7),await E(1.5),Pt(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await E(.8),await ln("wasravi",.1),(n||T.at!=="open")&&await bt("open",1.3),Yl("ravi",0),de.face=0;let r=ue(.08,1.04,0);_.T.spill=.32,_.corrF=.28,Pt(0,1.28,0,1.4),U("drag",{at:[0,.1,-.3],g:.8});for(let s=0;s<=48;s++){let a=s/48;de.z=-.72+1.47*(a*a*(3-2*a)),de.x=de.tx=.06*bf(a*6.28),r.set(de.x+.08,1.08+.04*bf(a*6.28),de.z+.14),s===25&&(U("blanket",{at:[0,1,.2],g:.8}),Rn(r,"grip","m",1.25),ze(20)),s===30&&(ln("pulled",.5),T.shake=.17),s===40&&Rt(1,.55),await E(.045)}await E(.22),de.z=void 0,U("door_open",{at:[0,1,0],g:.7,rate:1.2}),Ir(),_.doorTo=0,_.T.spill=0,await E(1.8),U("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await E(1),U("ring",{at:Ia,g:.6}),await ln("secondlater",.6),sm()}async function pm(){if(d.opened||d.busy)return;d.opened=d.busy=d.siege=!0,es(!1),Ut(),_.creep=0,d.ringing=!1,_.held&&Nn();let n=de.x;U("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,de.inside=!0,Ht(.3,.1),ze([20,30,60]),Nt(.7,.2),T.shake=.5,await E(.5),fe("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=lc(n,T.p.x-.6);i<5;i++)U("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await E(.5);_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await E(.55),U("latch",{at:[0,1,-.1],g:1.3}),T.shake=.4,Ir(),bt("shut",yf(1,lc(3.2,Fo(T.p.x)*.3))),await E(.7),U("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await E(.35),U("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),fe("(The bolt, from the inside.)","",2.8,2),_.bolt=0,ze(30),Nt(.15,1),await Ue(()=>T.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await E(.09);Ht(1,2),d.knocks=[],d.shutOut=!0;let e=async i=>{let r=d.outs||0;if(await Ue(()=>(d.outs||0)>r,i),(d.outs||0)===r){fe("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)U("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,ze(14),await E(.42)}await E(1.5)},t=async(i,r,s="Inside")=>{let a=await wn(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await E(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await E(.9);for(let i=0;i<4;i++)U("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await E(.5);U("bed",{at:bn,via:"out",g:2}),fe("(Somebody gets into your bed.)","",2.6,2),await E(2.2),_.corrF=.05,await E(.1),_.corrF=.4,await E(.12),d.shutOut=!1,await Rt(1,.5),_.corrF=1,tc("caught")}var Nv=0,Uv=!1;function Gv(n){if(_.creep&&!d.opened)if(d.bolting)_.bolt<.02&&(_.creep=0);else if(d.pressing)d.held=(d.held||0)+n,d.held>2.4&&(d.held=0,_.creep=0,nf(.9));else{let t=bf(he.now*5.1)+bf(he.now*8.3)>-.5?1.45:.1;["book","gap"].includes(T.at)&&(t*=.5),_.bolt=lc(1,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,fe("(The bolt is nearly out.)","",3,2),U("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),ze(20)),he.now>Nv&&(Nv=he.now+1.6,U("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),d.reveal?oc(!0):wf(!0))}d.siege&&d.pressing&&!d.bolting&&!d.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=yf(0,_.bolt-.15*n),_.bolt||(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),ze(22))),d.waiting&&(d.pressing||d.bolting)&&(d.heldOut=(d.heldOut||0)+n);let e=Ai()&&T.t>.5;e!==Uv&&(Uv=e,lt("rainOut",e?3:1,.5)),e&&de.on&&d.siege&&!d.opened&&!d.busy&&!d.reveal&&de.x>T.p.x-(d.real==="range"?1.1:1.6)&&de.x<T.p.x+1.2&&(d.real==="range"?pm():cc()),de.on&&d.siege&&d.real==="range"&&!d.busy&&!d.reveal&&(de.x>-10.4&&de.x<-6&&_.farF>.9&&Ua("farF"),de.x>-5&&de.x<0&&_.midF>.9&&Ua("midF")),d.phase==="night"&&(_.T.amb=["low","lockLee","lockRavi"].includes(T.at)?T.at==="low"?3.4:2.2:1),T.breath+=((d.pressing?.35:d.siege?1.9:1)*($e.sway?1:.15)-T.breath)*.02}var{random:Ei,abs:uc,max:U5,min:j2,sin:Q2,floor:F5,PI:eT}=Math;uv(wn);async function tT(){let n=0;for(;;){if(!d.ringing||_.held){n=0,_.ring=0,await E(.15);continue}let e=d.call===mm&&!d.siege;++n;let t=e&&n>=6&&n%3===0;U("ring",{at:Ia,g:.85,wet:.6}),t&&U("ring",{at:bn,g:.78,ref:2,lp:950,delay:.33}),fe(t?"(A second ring, from Ravi\u2019s bed.)":"(The duty phone.)","",2,2),_.ring=1;let i=()=>_.held||!d.ringing;await Ue(i,1.65),_.ring=0,e&&n===4&&!i()&&U("bed2",{at:bn,g:1}),await Ue(i,e&&n>=9?.55:1.2)}}async function nT(){for(;;)await E(7),d.phase!=="title"&&d.phase!=="roll"&&(_.minutes++,d.breaths.length>20&&d.breaths.splice(0,10))}async function iT(){for(;;)await E(24+Ei()*38),d.phase==="night"&&!d.still&&fc(Ei()<.5?.5:.9)}function fc(n=1){Re.flash.value=n,Ft(.11,()=>{Re.flash.value=n*.8}),U("thunder"+(Ei()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var Hv={},ls=(n,e)=>{Hv[n]||=[on[n].material.uniforms.tCol.value,Tr(n==="p_photo"?Tu(!0):Gn[n](!0))],on[n].material.uniforms.tCol.value=Hv[n][e]};function rT(){pv(),Tx(),dx(),Rx(),Xl(),Ir(),mv(),os(!1),Pv(),Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),xv(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(de,{z:void 0,back:0,quiet:!1,inside:!1}),Lt.ravi.warm=0,Fa("cover"),Re.sat.value=1,Re.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])ls(n,0);d.breaths=[],Nt(0),Ht(1,.5)}function Fa(n){ae.ravicover.visible=n==="cover",ae.ravioff.visible=n==="bare",ae.kitbag.visible=n!=="shape",ae.ravishape.visible=n==="shape",ts(ae.ravicover,0),ts(ae.ravishape,0)}function dc(){rT();let n=$e.resume;yp(n?.real||($e.nights===0?"range":$e.nights===1?"door":Ei()<.5?"range":"door")),d.breaths=[],d.phase="title",es(!1),$r([Jv(),ta()[0]]),ii("cover"),Le.on=Le.lay=!1,gt("Open the strength book",9999),(async()=>{for(;d.phase==="title";)await E(4+Ei()*5),d.phase==="title"&&(_.flicker=.12+Ei()*.3)})()}om(dc);var Jv=()=>Ro($e.nights?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),rc=()=>{let n=He.sheets[0];n.f=n.to=1,n.bend(),He.top=1},$v=async()=>{},Kv=n=>{$v=n};Pe.title=async()=>{if(!(d.phase!=="title"||d.opening)){if(d.opening=!0,Ut(),$v(),Ue(()=>Dn.missing,40).then(n=>n&&gt("Some sounds could not load. Captions are on.",6)),U("cover",{at:[1.4,.78,.5],g:.9}),ze(14),Kr(1),es(!0),tT(),nT(),iT(),$e.resume){await E(1),await Rt(1,.8),await Qr("0158","I will tell it again from here.",3),jv();return}$e.met||(d.eve=!0,await E(1.1),await Rt(1,.9),await gf(),d.phase="roll",$r([Jv(),ta()[0]]),rc(),ii("cover"),Rt(0,1.6)),sT()}};Ep.again=()=>{$e.resume=null,Er(),dc()};var Wv=["Each time I tell it, he is somewhere else.","I was awake. I heard everything.","Some nights I open the door.","Some nights I pick up the phone.","Eight beds. I still count."],sc=n=>{let e=ns(n);Le.tu=(e.x+4)/768,Le.tv=(e.y+2)/1040,Le.tup=.016};async function hc(n,e){d.expect=n,sc(n);let t=0;for(;!oi.ticks[n]&&t<e&&!await Ue(()=>d.done===n,1.7);)t+=1.7,Le.up=.001,U("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});d.expect=-1,d.done!==n&&(n===5&&fe("(Your hand does it anyway.)","",2.8,2),ql(n)),await Ue(()=>oi.ticks[n]),d.done=-1}Pe.tick=n=>{d.expect>=0&&uc(n-d.expect)<=1?(d.done=d.expect,d.expect=-1,ql(d.done),ze(10)):Le.on&&(Le.up=.001,U("tap",{at:[1.46,.78,.45],g:.25,rate:1.5}))};async function sT(){d.phase="roll",d.expect=d.done=-1,bt("book",1.7),U("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await E(.18),_.tubeF=1.1,await E(.09),_.tubeF=.2,await E(.16),_.tubeF=1;let n=!$e.nights;if(n||d.eve){for(let r=0;r<3;r++)U("drip",{at:[1.3,.1,.9],g:.7,delay:.4+r*.8});await E(.9),await In("s_wet",void 0,.35),await jn("y_toilet",.5),await In("s_mud",void 0,.9)}await E(n?.4:1),sc(2),Le.u=.95,Le.v=.7,Ma(),await E(.25);let e=r=>wn(r,"",{at:is.find(s=>s.n===r.slice(2)).at.map((s,a)=>a===1?1.5:a===0?s*.5:s),g:2,wet:.7},.05);n&&(In("s_hafiz"),await E(.75),await e("r_hafiz"),await E(.25),ql(2),await E(1),In("s_lee"),await E(.65),jn("present",.05),Ft(1.6,()=>{oi.ticks[3]||gt("Tick the box",5)}),await E(.5),await hc(3,14),Ut(),await E(.35),In("s_lim"),await E(.6),await e("r_lim"),await hc(4,9)),await E(.4);let t=In("s_ravi"),i=()=>d.done===5;if(await E(.6),sc(5),d.done=-1,d.expect=5,await t,lt("fan",.3,.6),!await Ue(i,2.6))for(let r=0;r<3&&!i();r++)U("boot"+r,{at:[.35,.1,4-r*.7],g:.8}),await Ue(i,.62);i()||await In("s_ravi2",[.4,1.65,2.2]),i()||await hc(5,7),d.expect=-1,await Ue(()=>oi.ticks[5]),d.done=-1,await E(.55),await jn("present",.5),lt("fan",1),fc(.25),await E(.8),n&&(In("s_tan"),await E(.55),await e("r_tan"),await hc(6,9),await E(.25),In("s_wee"),await E(.55),await e("r_wee"),await hc(7,9)),await E(.4),Gi(),await In("s_out"),U("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let r=n?0:2;r<4;r++)U("boot"+r%3,{at:[.2,.1,1.5-r*.8],g:.7-r*.12}),await E(.55);U("door_open",{at:[0,1,0],g:.5,rate:1.15}),await E(.5),await Rt(1,n?1.6:.9),U("latch",{at:[0,1,0],g:.6}),Ht(.25,.8),await E(.6),(n||d.eve)&&await aT(),await Qr("BUNK 44",$e.nights?Wv[j2($e.nights,Wv.length)-1]:"0158  \xB7  Pulau Tekong",n?3.4:2.6),jv()}async function aT(){_.minutes=1365,ii("desk"),Ht(.85,1),await Rt(0,1.5),await ln("promised",.4),d.watch="lift",Ft(3,()=>{d.watch==="lift"&&gt("Lift the receiver",7)}),await Ue(()=>_.held,13),Ut(),_.held||ya(),d.watch="dial",d.dialled=null,bt("dial",.9),await E(1.1),Ft(3.2,()=>{d.watch==="dial"&&d.dialled==null&&gt("Nine for the guardroom",7)}),await Ue(()=>d.dialled===9,17),Ut(),d.watch="",Et("ring"),fe("(It rings.)","",2,2),await E(2.6),Et("open"),await E(.4),await dn("g_1",.9),await Xt("If I told him now, he\u2019d know I had lied.",3.4),d.watch="drop",await dn("g_1",.3,{rate:.97}),Ft(1.4,()=>{_.held&&gt("Put it down",7)}),await Ue(()=>!_.held,9),Ut(),d.watch="",_.held&&(fe("(Your hand does it anyway.)","",2.4,2),Nn()),bt("desk",1),Ht(.12,.8),await E(3),await wn("h_thank","Ravi\u2019s empty bed",{at:bn,g:1.5,wet:.5,ref:1.6},.2),T.grab||Pt(...bn,1.5),ze([14,60,14]),await E(1.7),U("ping",{at:[1.16,1.07,.29],g:.5}),_.T.lamp=0,_.flicker=.25,Nt(.6,.15),await E(1.5),await Rt(1,.5),Nt(0,1.5),_.T.lamp=1.5,Ht(.25,.6),d.eve&&($e.met=!0,Er()),await E(.7)}async function jv(){d.phase="night",$e.resume={real:d.real},Er(),_.minutes=118,_.tubeF=1,Re.sat.value=.9,Re.hut.value=d.real==="range"?1:0,Re.hutman.value=d.real==="range"?.6:0,_.T.lamp=1.5,$r([Ro([1,1,1,1,1,1,1,1]),$g(),jg(),Kg()]),rc();for(let e of He.sheets)e.bend();Gi(),ii("desk"),T.oy=-.06,d.match="desk",Vi("desk"),Ht(1,1.6),is.forEach((e,t)=>{t!==1&&t!==4&&Kl(e.at,t%3,()=>d.breath)}),Kl(bn,1,()=>d.breath&&d.bedBreath),d.breath=d.bedBreath=!0;let n=!$e.nights;await E(n?.4:.3),await Rt(0,n?2:1.2),fT()}var Qv=async n=>{d.talking=!0,await n(),d.talking=d.out=!1;let e=d.wish;d.wish=null,e!=null&&_.held&&Pe.digit(e)};Pe.lift=()=>{if(Ut(),d.ringing){d.ringing=!1;let n=d.call;d.call=null,n&&Qv(n)}else d.reveal||Et("tone")};Pe.hang=()=>{if(d.recall){let n=d.recall;d.recall=null,n()}};async function mm(n=!1){d.rang=!0,Et("open"),await E(.6),(n||await Pa("y_hello",.4))&&await dn("p_lee",.35)&&await Pa("y_where",.3)&&await dn("p_hut",.5)&&await dn("p_said",.8)&&await Pa("y_count",.8)&&await dn("p_who",1)&&await dn("p_crawl",.3),_.held&&(await as(.9,.5),Da(),await Ue(()=>!_.held,3.5),_.held&&Nn()),await E(.8);let e=is.find(i=>i.n==="hafiz");U("blanket",{at:e.at,g:.5}),T.at==="desk"&&Pt(...e.at,.8);let t=await wn("m_who","Hafiz",{at:e.at,g:1.6,wet:.5,ref:1.6},.2);await E(t.len+.8),await jn("y_wrong",.8),U("blanket",{at:e.at,g:.3}),oT(),d.answered=!0}async function oT(){if(!(_.torch||_.torchSelf)){_.torchSelf=!0,U("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Ei()<.5?.15:1,await E(.05+Ei()*.12);for(_.torchF=.85;!_.torch&&(await E(4+Ei()*5),!_.torch);)_.torchF=.1,await E(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var lT={boots:async()=>{await E(.6),!d.remembered&&(d.remembered=!0,d.eve||(await ln("smoke"),await ln("couldnt",.5),await ln("promised",.4)),await ln("nobody",.5))},p_birthday:()=>{if(!d.siege)return Xt("He\u2019d borrowed my blue pen for that last line.",3.6)}};Pe.find=async n=>{let e=!d.found.has(n);if(d.found.add(n),d.foundAt=he.now,d.changed?.has(n)){d.changed.delete(n),await E(.7),d.lifted===n&&(Nt(.3,.4),await Xt(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Nt(0,2));return}e&&lT[n]?.()};Pe.pull=n=>{if(n==="rub"){cT();return}Ut(),d.bare=!0,d.shape=!1,d.bareAt=he.now,Fa("bare"),U("blanket",{at:[1.7,.7,2.5],g:.9}),d.found.add("bed"),d.bedBreath=!1,Ns(),n==="cover"&&(d.breath=!1,Ht(.35,.1,3),fe("(The breathing stops.)","",3,2),Nt(.35,.4),Ft(5,()=>{d.breath=!d.still,Nt(.1)})),n==="shape"&&(U("h_thank",{at:bn,g:1.1,lp:1700}),fe("Thank you, Lee.","Under the blanket",2.6),Ht(.2,.08,3),T.shake=.5,ze([20,30,60]),Nt(.8,.1),Ft(2.5,()=>Nt(.1)))};function cT(){if(d.reveal){Cv();return}d.smeared||(d.smeared=!0,d.rubMax=.3,Ft(1.4,()=>{!d.corrected&&!d.reveal&&fe("(It smears. It won\u2019t come out.)","",3,2)}),d.hurry=!0)}var hT=["m_bed","m_back"];async function e1(n){let e=hT.find(t=>!d["said_"+t]);return!e||d.siege?!1:(d["said_"+e]=!0,U("blanket",{at:n.at,g:.3}),await E(.4),await wn(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Pe.murmur=async n=>{(n.t||0)>he.now||(n.t=he.now+7,!(Cn()&&await e1(n))&&(U("blanket",{at:n.at,g:.3}),await E(.5),U("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),fe("Present, Sergeant\u2026","Asleep",2.2)))};Pe.switch=async()=>{_.T.tube=.35,_.tubeF=1,U("buzz",{at:[0,3,3.7],g:.5}),await E(.12),_.tubeF=.1,await E(.2),_.tubeF=1.2,await E(.1),_.tubeF=0,_.T.tube=0,U("ping",{at:[0,3,3.7],g:.3})};Pe.page=n=>{if(n==="end"){d.turnable&&(d.turnable=!1,lm());return}let e=["","roll","tonight","faizal","yeo"][n];e&&(d.read.add(e),e!=="roll"&&(d.found.add(e),d.foundAt=he.now))};Pe.any=()=>{d.lastTouch=he.now};Pe.other=n=>{d.found.add("d"+n),vv(n)};Pe.dust=n=>{fe({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),d.found.add("count"+n)};Pe.lever=()=>fe("(Rusted open.)","",2,2);Pe.tug=()=>gt("Pull it off",4);Pe.dab=()=>{d.confessing||gt("Rub it out",4)};Pe.look=n=>{pt[n].out&&d.found.add(n==="d44"?"hall":n),n==="gap"&&d.siege&&(d.looks++,de.on&&d.real==="range"&&(de.away=d.looks===2,de.back=d.looks===1?0:d.looks===2?.25:-.42),de.on&&d.looks===3&&U("heart",{via:"head",g:.5}))};Pe.take=async()=>{d.match="pocket",Vi(""),U("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),d.found.add("match"),d.siege?T.at!=="gap"&&(await E(.6),gt("Push it under the door",7)):(await E(.3),Cn()&&Xt("The match. I\u2019d kept it.",2.8))};var Sf=ue(),Mf=(n,e,t,i=1.2)=>(Sf.set(n,e,t).project(me),Sf.z<1&&uc(Sf.x)<i&&uc(Sf.y)<i),qv={bed:{when:()=>d.bare&&!d.shape&&T.at!=="bed"&&he.now-d.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>Mf(...n)),do(){Fa("shape"),d.shape=!0,d.bare=!1,d.bedBreath=!0,U("bed2",{at:bn,g:1}),fe("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>d.found.has("p_birthday")&&Xv("p_birthday"),do(){Yv("p_birthday")}},photo:{when:()=>d.found.has("p_photo")&&Xv("p_photo"),do(){Yv("p_photo")}},floor:{when:()=>he.now-d.t0>26&&!Ai()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!Mf(...n)),do(){gv(),d.wet=!0;for(let n=0;n<3;n++)U("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});fe("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>he.now-d.t0>38&&Cn()&&!d.ringing&&!_.held&&!d.lifted&&!Ai()&&T.t>=1,do(){let n=Ei()<.5?"goh":"lim";e1(is.find(e=>e.n===n))}}},Xv=n=>d.lifted!==n&&!["lockRavi","lockLee","low"].includes(T.at)&&he.now-(d.foundAt||0)>5&&!Mf(-.9,1.2,.5,1.1);function Yv(n){ls(n,1),(d.changed||=new Set).add(n),uc(_.lockRaviTo)<1&&(_.lockRaviTo=2.6),U("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),fe("(Ravi\u2019s locker door swings.)","",2.6,2)}async function uT(){let n=["card","photo","floor","mate"].sort(()=>Ei()-.5);$e.nights?n.length=3:n=["floor","mate",Ei()<.5?"card":"photo"],n=["bed",...n];let e=0;for(;!d.siege&&!d.reveal&&d.phase==="night";){if(await E(.35),d.wet&&!d.wetSeen&&!Ai()&&Mf(.3,0,1.4,.8)&&Cn()&&(d.wetSeen=!0,Nt(.3,.4),Xt("Wet boots. Coming in. None going out.",3.4).then(()=>Nt(0,2)),d.found.add("wet")),he.now-e<11||d.talking||d.ringing)continue;let t=n.find(i=>qv[i].when());t&&(e=he.now,n.splice(n.indexOf(t),1),qv[t].do())}}async function fT(){d.t0=d.lastTouch=he.now,d.allowBolt=!0;let n=!$e.nights,e=()=>he.now-d.t0,t=()=>_.held||d.busy||d.talking;dT(),uT(),d.real==="range"&&Ft(20+Ei()*10,pT),Ft(n?1.4:.8,()=>{fe("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),T.at==="desk"&&!T.grab&&Pt(...bn,.8)}),n&&Ft(6.5,()=>{T.at==="desk"&&he.now-d.lastTouch>4&&gt("Drag to look around. Touch what you want to reach.",9)}),await Ue(()=>d.rang||d.smeared||e()>(n?48:28)&&d.found.size>=(n?4:3)||e()>(n?82:52)),await Ue(()=>d.rang||!d.lifted&&Cn()&&!Ai(),14),d.rang||(d.ringing=!0,d.call=mm,n&&Ft(8,()=>{!_.held&&d.ringing&&gt("Lift the receiver",8)}),await Ue(()=>d.rang,60),d.rang||(d.ringing=!1,d.call=null,d.rang=d.answered=!0)),await Ue(()=>d.answered,90);let i=async s=>{let a=he.now,o=()=>d.siege||d.smeared||d.ear>a+4&&he.now-d.ear>1.6&&d.pressing;await Ue(o,n?s:s*.7),await Ue(()=>o()||he.now-(d.foundAt||0)>8&&!d.lifted,14)},r=()=>d.siege||d.smeared;await i(9),r()||(await Zv(42,["twoam","first"]),!r()&&!t()&&await Xt("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await Zv(43,["second"]),await E(1.5),!r()&&!t()&&(await Xt("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await Xt("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),await Ue(()=>!d.peek&&!d.talking,30),Fv()}async function dT(){let n=he.now,e=0,t=new Set,i=(r,s,a)=>{he.now-d.lastTouch>3&&!d.lifted&&T.at==="desk"&&Pt(r,s,a,.7)};for(;!d.siege&&!d.reveal&&d.phase==="night";)if(await E(1.5),d.found.size!==e&&(e=d.found.size,n=d.foundAt=he.now),!(he.now-n<11||!Cn()||_.held||d.ringing)){if(n=he.now,!d.found.has("bed")&&!t.has("bed"))t.add("bed"),U("bed2",{at:bn,g:.9}),fe("(Ravi\u2019s bed creaks.)","",2.6,2),i(...bn);else if(!d.found.has("lockRavi")&&!t.has("r"))t.add("r"),U("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),fe("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!d.found.has("faizal")&&!t.has("p"))t.add("p"),T.at!=="book"&&fm();else if(!d.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),fe("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)U("drip",{at:[-1.5,.3,.4],g:1.1}),await E(.9)}else if(!d.found.has("hall")&&!t.has("o")){t.add("o"),fe("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)U("drip",{at:[-.4,.1,-1],via:"out",g:2}),await E(.8)}}}async function Zv(n,e){let t=Na[n],i=n===42?"farF":"midF",r=()=>T.at==="d42"||n===43&&T.at==="d43",s=d.real==="range";if(r()){U("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,fe(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)U(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await Ue(()=>!r(),s?.62:.95);if(r()&&s){de.on=!0,de.x=de.tx=T.p.x-1,pm();return}if(r()){d.siege=!0,_[i]=.85,Yl("ravi",T.p.x-1),de.tx=de.x,cc();return}}await Ua(i),U("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),fe("(Far down the corridor, a door handle.)","",2.6,2),await E(1.4),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(.5),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(1.1),No(s?"it":"ravi",n-41);for(let a of e)await ln(a);_[i]=.3,await E(.12),_[i]=.02,await E(.2),_[i]=.5}async function pT(){d.phase!=="night"||de.on||d.siege||(Lt.it.on=!0,Object.assign(Lt.it,{x:-.95,z:8.6,y:-.12,yaw:eT,lit:0}),fc(1),await E(.42),de.on||(Lt.it.on=!1),Lt.it.y=0,delete Lt.it.lit)}function fm(n=3){if(T.at!=="book"){for(_.flicker=.7,U("page",{at:[1.4,.8,.45],g:.9}),fe("(A page turns on the desk.)","",2.6,2);He.top<n&&Kr(1););for(;He.top>n&&Kr(-1););T.at==="desk"&&Pt(1.4,.78,.45)}}Pe.tapped=n=>{d.taps?.push(n)};Pe.digit=async n=>{if(_.held){if(d.watch==="dial"){d.dialled=n,n!==9&&(Et("busy"),fe("(Engaged.)","",2,2));return}if(!d.reveal){if(d.talking){d.wish=n;return}Et(null),d.out=!0,Qv(async()=>{if(await E(.35),!!_.held){if(n===9)return gT();if(n===5)return mT();if(n===2||n===4){Et("ring"),fe("(It rings. Nobody picks up.)","",3,2);return}Et("busy"),fe("(Engaged.)","",2,2)}})}}};var t1=()=>!_.held||d.wish!=null;async function mT(){Et("ring"),fe("(It rings.)","",2.4,2);let n=!d.rang||d.real==="range"||d.siege;if(!await Ue(t1,n?4.6:11)){if(!n){U("crackle",{via:"phone",g:.5}),Et("tone"),fe("(Nobody picks up.)","",3,2);return}if(!d.rang)return d.ringing=!1,d.call=null,mm(!0);if(d.real!=="range")return dm();Et("open"),await E(.8),d.found.add("hut"),await dn("p_lee",.6)&&await dn(d.siege?"p_notme":"p_nine",.6)&&(await as(.7,.5),Da())}}async function gT(){if(d.siege)return cs("dial");Et("ring"),fe("(It rings.)","",2.4,2),!await Ue(t1,3.4)&&(Et("open"),await E(.4),await dn("g_1",.5)&&(d.told&&!await dn("g_again",.4)||(await jn("y_missing",.5),_.held&&(d.told=!0,await dn("g_book",.4),Da()))))}var n1=n=>{Gv(n),xT()};function xT(){let n=ae.ravishape.visible?ae.ravishape:ae.ravicover;d.phase!=="night"||!n.visible||uc(n.scale.x-1)>.001||(n.scale.y=1+(d.bedBreath&&!d.still?.055*(.5+.5*Q2(he.now*1.55)):0))}var i1=n=>document.querySelector(n);function pc(n){fx(n),n1(n),ev(n),Wp(n),_.expo=$e.bright,kg(n),gp(n),lv(n),bv(he.now),Ox(n),Iv(n),Wg(n),Gu(n),Mx(n)}var Tf=0;function r1(n){if(requestAnimationFrame(r1),window.HOLD){Tf=n;return}let e=(n-Tf)/1e3;ot.half&&e<.0265||(Tf=n,!xa.on&&(pc(Math.min(.05,e)),zn.render(ht,me),Lg(e)))}function vT(){Wr.addEventListener("pointerdown",n=>{n.preventDefault();try{Wr.setPointerCapture(n.pointerId)}catch{}ku(),Vp(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Wr.addEventListener("pointermove",n=>Gp(n.pointerId,n.clientX,n.clientY)),Wr.addEventListener("pointerup",n=>Hp(n.pointerId)),Wr.addEventListener("pointercancel",n=>tf(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Dn.ctx&&ku(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Dg());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Wr.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function _T(){let n=i1("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!zn.getContext())throw Error("webgl");yx(),await Promise.all([Ig(i=>t(i*.95)),Hg(),Zg(),Yg()]),mp(),Fx(),addEventListener("resize",()=>{mo(),xa.on&&zn.render(ht,me)}),mo(),Kv(async()=>{await ku(),zu($e.sound)}),dc(),pc(1/60),zn.compile(ht,me);for(let i in ae)ae[i].userData.v=ae[i].visible,ae[i].visible=!0;zn.render(ht,me);for(let i in ae)ae[i].visible=ae[i].userData.v;pc(1/60),zn.render(ht,me),t(1),vT(),Wr.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),i1("#load").classList.add("gone"),requestAnimationFrame(i=>{Tf=i,r1(i)}),Po(),_v()}catch(i){console.error(i),fu("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:N,E:j,wake:os,awake:yv,fist:Xe,match:{lay:Vi,slide:Ds,carry:Bx},hut:{show:Ra,pose:or,chest:Ca,evening:gf},endings:cm,reveal:cs,glare:Pn,reach:mn,drop:Bi,G:d,W:_,U:Re,V:de,rig:T,reset:ii,ST:pt,world:_p,obj:ae,hand:wt,cam:me,perf:ot,clock:he,touch:qp,saved:$e,save:Er,play:U,A:Dn,fig:Lt,lightning:fc,frame:pc,title:dc,gl:zn,scene:ht,async run(n,e=1/30){for(let t=0;t<n;t+=e)pc(e),await 0,await 0,await 0,await 0},draw:()=>zn.render(ht,me)});_T();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
