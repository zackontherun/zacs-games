(()=>{var Sv=Object.defineProperty;var Nf=(n,e)=>{for(var t in e)Sv(n,t,{get:e[t],enumerable:!0})};var h0=0,ud=1,u0=2;var ol=1,f0=2,ho=3,Ss=0,ni=1,ii=2,Ks=0,uo=1,js=2,fd=3,dd=4,d0=5;var Qs=100,p0=101,m0=102,g0=103,x0=104,v0=200,_0=201,y0=202,b0=203,pd=204,md=205,w0=206,S0=207,M0=208,T0=209,A0=210,E0=211,R0=212,C0=213,I0=214,Zc=0,Jc=1,$c=2,eo=3,Kc=4,jc=5,Qc=6,eh=7,gd=0,P0=1,L0=2,_r=0,xd=1,vd=2,_d=3,yd=4,bd=5,wd=6,Sd=7;var Md=300,qr=301,Ms=302,ll=303,cl=304,to=1e3,dr=1001,th=1002,on=1003,Sh=1004;var Td=1005;var kn=1006,D0=1007;var yr=1008;var Ti=1009,Ad=1010,Ed=1011,fo=1012,Mh=1013,nr=1014,ki=1015,ir=1016,Th=1017,Ah=1018,ea=1020,Rd=35902,Cd=35899,Id=1021,Pd=1022,Ai=1023,mr=1026,br=1027,Ld=1028,Eh=1029,Ts=1030,Rh=1031;var Ch=1033,hl=33776,ul=33777,fl=33778,dl=33779,Ih=35840,Ph=35841,Lh=35842,Dh=35843,Nh=36196,Uh=37492,Fh=37496,Oh=37488,kh=37489,pl=37490,Bh=37491,zh=37808,Vh=37809,Gh=37810,Hh=37811,Wh=37812,qh=37813,Xh=37814,Yh=37815,Zh=37816,Jh=37817,$h=37818,Kh=37819,jh=37820,Qh=37821,eu=36492,tu=36494,nu=36495,iu=36283,ru=36284,ml=36285,su=36286;var Wo=2300,nh=2301,Xc=2302,rd=2303,sd=2400,ad=2401,od=2402;var N0=3200;var Dd=0,U0=1,Bi="",wi="srgb",Ys="srgb-linear",qo="linear",Gt="srgb";var Yc=7680;var F0=519,O0=512,k0=513,B0=514,Nd=515,z0=516,V0=517,Ud=518,Fd=519,G0=35044;var As="300 es",Fi=2e3,Xo=2001;function Mv(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Tv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tv.Float16Array=Float16Array);function Av(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Yo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function H0(){let n=Yo("canvas");return n.style.display="block",n}var km={},no=null;function Od(...n){let e="THREE."+n.shift();no?no("log",e,...n):console.log(e,...n)}function W0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function et(...n){n=W0(n);let e="THREE."+n.shift();if(no)no("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=W0(n);let e="THREE."+n.shift();if(no)no("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function pr(...n){let e=n.join(" ");e in km||(km[e]=!0,et(...n))}function q0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var X0={[Zc]:Zc,[$c]:Qc,[Kc]:Kc,[eo]:jc,[Jc]:Jc,[Qc]:$c,[eh]:eh,[jc]:eo},gr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uf=Math.PI/180,ih=180/Math.PI;function gl(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]+"-"+Yn[e&255]+Yn[e>>8&255]+"-"+Yn[e>>16&15|64]+Yn[e>>24&255]+"-"+Yn[t&63|128]+Yn[t>>8&255]+"-"+Yn[t>>16&255]+Yn[t>>24&255]+Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]).toLowerCase()}function Et(n,e,t){return Math.max(e,Math.min(t,n))}function Ev(n,e){return(n%e+e)%e}function Ff(n,e,t){return(1-t)*n+t*e}function au(n){return Math.pow(2,Math.floor(Math.log2(n)))}function kd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=kd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cv(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=kd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Hd=class Hd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hd.prototype.isVector2=!0;var St=Hd,Kt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],f=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],g=s[a+2],w=s[a+3];if(d!==w||l!==u||c!==p||f!==g){let x=l*u+c*p+f*g+d*w;x<0&&(u=-u,p=-p,g=-g,w=-w,x=-x);let m=1-o;if(x<.9995){let S=Math.acos(x),I=Math.sin(S);m=Math.sin(m*S)/I,o=Math.sin(o*S)/I,l=l*m+u*o,c=c*m+p*o,f=f*m+g*o,d=d*m+w*o}else{l=l*m+u*o,c=c*m+p*o,f=f*m+g*o,d=d*m+w*o;let S=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=S,c*=S,f*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],f=i[r+3],d=s[a],u=s[a+1],p=s[a+2],g=s[a+3];return e[t]=o*g+f*d+l*p-c*u,e[t+1]=l*g+f*u+c*d-o*p,e[t+2]=c*g+f*p+o*u-l*d,e[t+3]=f*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(r/2),d=o(s/2),u=l(i/2),p=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"YZX":this._x=u*f*d+c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d-u*p*g;break;case"XZY":this._x=u*f*d-c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d+u*p*g;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+r*c-s*l,this._y=r*f+a*l+s*o-i*c,this._z=s*f+a*c+i*l-r*o,this._w=a*f-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wd=class Wd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),f=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-s*d,this.z=r+l*d+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Of.copy(this).projectOnVector(e),this.sub(Of)}reflect(e){return this.sub(Of.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wd.prototype.isVector3=!0;var V=Wd,Of=new V,Bm=new Kt,qd=class qd{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=r,f[2]=o,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],w=r[0],x=r[3],m=r[6],S=r[1],I=r[4],R=r[7],P=r[2],T=r[5],v=r[8];return s[0]=a*w+o*S+l*P,s[3]=a*x+o*I+l*T,s[6]=a*m+o*R+l*v,s[1]=c*w+f*S+d*P,s[4]=c*x+f*I+d*T,s[7]=c*m+f*R+d*v,s[2]=u*w+p*S+g*P,s[5]=u*x+p*I+g*T,s[8]=u*m+p*R+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*s*f+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*s,p=c*s-a*l,g=t*d+i*u+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/g;return e[0]=d*w,e[1]=(r*c-f*i)*w,e[2]=(o*i-r*a)*w,e[3]=u*w,e[4]=(f*t-r*l)*w,e[5]=(r*s-o*t)*w,e[6]=p*w,e[7]=(i*l-c*t)*w,e[8]=(a*t-i*s)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kf.makeScale(e,t)),this}rotate(e){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kf.makeRotation(-e)),this}translate(e,t){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qd.prototype.isMatrix3=!0;var tt=qd,kf=new tt,zm=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vm=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Iv(){let n={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Gt&&(r.r=Gr(r.r),r.g=Gr(r.g),r.b=Gr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Gt&&(r.r=Qa(r.r),r.g=Qa(r.g),r.b=Qa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?qo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ys]:{primaries:e,whitePoint:i,transfer:qo,toXYZ:zm,fromXYZ:Vm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:e,whitePoint:i,transfer:Gt,toXYZ:zm,fromXYZ:Vm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),n}var _t=Iv();function Gr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var za,rh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{za===void 0&&(za=Yo("canvas")),za.width=e.width,za.height=e.height;let r=za.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=za}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Gr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Gr(t[i]/255)*255):t[i]=Gr(t[i]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pv=0,io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=gl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Bf(r[a].image)):s.push(Bf(r[a]))}else s=Bf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Bf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Lv=0,zf=new V,Bn=class n extends gr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=dr,r=dr,s=kn,a=yr,o=Ai,l=Ti,c=n.DEFAULT_ANISOTROPY,f=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lv++}),this.uuid=gl(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zf).x}get height(){return this.source.getSize(zf).y}get depth(){return this.source.getSize(zf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case to:e.x=e.x-Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case th:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case to:e.y=e.y-Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case th:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Md;Bn.DEFAULT_ANISOTROPY=1;var Xd=class Xd{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],w=l[2],x=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-w)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+w)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,R=(p+1)/2,P=(m+1)/2,T=(f+u)/4,v=(d+w)/4,A=(g+x)/4;return I>R&&I>P?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=T/i,s=v/i):R>P?R<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(R),i=T/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=v/s,r=A/s),this.set(i,r,s,t),this}let S=Math.sqrt((x-g)*(x-g)+(d-w)*(d-w)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(d-w)/S,this.z=(u-f)/S,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xd.prototype.isVector4=!0;var jt=Xd,sh=class extends gr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Bn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new io(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends sh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Zo=class extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ah=class extends Bn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=on,this.minFilter=on,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wh=class wh{constructor(e,t,i,r,s,a,o,l,c,f,d,u,p,g,w,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,f,d,u,p,g,w,x)}set(e,t,i,r,s,a,o,l,c,f,d,u,p,g,w,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=u,m[3]=p,m[7]=g,m[11]=w,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wh().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Va.setFromMatrixColumn(e,0).length(),s=1/Va.setFromMatrixColumn(e,1).length(),a=1/Va.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,w=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-w*c,t[9]=-o*l,t[2]=w-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,g=c*f,w=c*d;t[0]=u+w*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=w+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,g=c*f,w=c*d;t[0]=u-w*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=w-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,w=o*d;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+w,t[1]=l*d,t[5]=w*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*f,t[4]=w-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+g,t[10]=u-w*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,w=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+w,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*f,t[10]=w*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dv,e,Nv)}lookAt(e,t,i){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),ds.crossVectors(i,yi),ds.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),ds.crossVectors(i,yi)),ds.normalize(),bc.crossVectors(yi,ds),r[0]=ds.x,r[4]=bc.x,r[8]=yi.x,r[1]=ds.y,r[5]=bc.y,r[9]=yi.y,r[2]=ds.z,r[6]=bc.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],w=i[6],x=i[10],m=i[14],S=i[3],I=i[7],R=i[11],P=i[15],T=r[0],v=r[4],A=r[8],B=r[12],N=r[1],k=r[5],Z=r[9],z=r[13],q=r[2],K=r[6],ne=r[10],X=r[14],re=r[3],J=r[7],se=r[11],Ie=r[15];return s[0]=a*T+o*N+l*q+c*re,s[4]=a*v+o*k+l*K+c*J,s[8]=a*A+o*Z+l*ne+c*se,s[12]=a*B+o*z+l*X+c*Ie,s[1]=f*T+d*N+u*q+p*re,s[5]=f*v+d*k+u*K+p*J,s[9]=f*A+d*Z+u*ne+p*se,s[13]=f*B+d*z+u*X+p*Ie,s[2]=g*T+w*N+x*q+m*re,s[6]=g*v+w*k+x*K+m*J,s[10]=g*A+w*Z+x*ne+m*se,s[14]=g*B+w*z+x*X+m*Ie,s[3]=S*T+I*N+R*q+P*re,s[7]=S*v+I*k+R*K+P*J,s[11]=S*A+I*Z+R*ne+P*se,s[15]=S*B+I*z+R*X+P*Ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],w=e[7],x=e[11],m=e[15],S=l*p-c*u,I=o*p-c*d,R=o*u-l*d,P=a*p-c*f,T=a*u-l*f,v=a*d-o*f;return t*(w*S-x*I+m*R)-i*(g*S-x*P+m*T)+r*(g*I-w*P+m*v)-s*(g*R-w*T+x*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(s*f-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],w=e[13],x=e[14],m=e[15],S=t*o-i*a,I=t*l-r*a,R=t*c-s*a,P=i*l-r*o,T=i*c-s*o,v=r*c-s*l,A=f*w-d*g,B=f*x-u*g,N=f*m-p*g,k=d*x-u*w,Z=d*m-p*w,z=u*m-p*x,q=S*z-I*Z+R*k+P*N-T*B+v*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return e[0]=(o*z-l*Z+c*k)*K,e[1]=(r*Z-i*z-s*k)*K,e[2]=(w*v-x*T+m*P)*K,e[3]=(u*T-d*v-p*P)*K,e[4]=(l*N-a*z-c*B)*K,e[5]=(t*z-r*N+s*B)*K,e[6]=(x*R-g*v-m*I)*K,e[7]=(f*v-u*R+p*I)*K,e[8]=(a*Z-o*N+c*A)*K,e[9]=(i*N-t*Z-s*A)*K,e[10]=(g*T-w*R+m*S)*K,e[11]=(d*R-f*T-p*S)*K,e[12]=(o*B-a*k-l*A)*K,e[13]=(t*k-i*B+r*A)*K,e[14]=(w*I-g*P-x*S)*K,e[15]=(f*P-d*I+u*S)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,f=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,f*o+i,f*l-r*a,0,c*l-r*o,f*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,f=a+a,d=o+o,u=s*c,p=s*f,g=s*d,w=a*f,x=a*d,m=o*d,S=l*c,I=l*f,R=l*d,P=i.x,T=i.y,v=i.z;return r[0]=(1-(w+m))*P,r[1]=(p+R)*P,r[2]=(g-I)*P,r[3]=0,r[4]=(p-R)*T,r[5]=(1-(u+m))*T,r[6]=(x+S)*T,r[7]=0,r[8]=(g+I)*v,r[9]=(x-S)*v,r[10]=(1-(u+w))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Va.set(r[0],r[1],r[2]).length(),o=Va.set(r[4],r[5],r[6]).length(),l=Va.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ki.copy(this);let c=1/a,f=1/o,d=1/l;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=f,Ki.elements[5]*=f,Ki.elements[6]*=f,Ki.elements[8]*=d,Ki.elements[9]*=d,Ki.elements[10]*=d,t.setFromRotationMatrix(Ki),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Fi,l=!1){let c=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),g,w;if(l)g=s/(a-s),w=a*s/(a-s);else if(o===Fi)g=-(a+s)/(a-s),w=-2*a*s/(a-s);else if(o===Xo)g=-a/(a-s),w=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Fi,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),g,w;if(l)g=1/(a-s),w=a/(a-s);else if(o===Fi)g=-2/(a-s),w=-(a+s)/(a-s);else if(o===Xo)g=-1/(a-s),w=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};wh.prototype.isMatrix4=!0;var Bt=wh,Va=new V,Ki=new Bt,Dv=new V(0,0,0),Nv=new V(1,1,1),ds=new V,bc=new V,yi=new V,Gm=new Bt,Hm=new Kt,xs=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],f=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gm,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hm.setFromEuler(this),this.setFromQuaternion(Hm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xs.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uv=0,Wm=new V,Ga=new Kt,Fr=new Bt,wc=new V,zo=new V,Fv=new V,Ov=new Kt,qm=new V(1,0,0),Xm=new V(0,1,0),Ym=new V(0,0,1),Zm={type:"added"},kv={type:"removed"},Ha={type:"childadded",child:null},Vf={type:"childremoved",child:null},Gf=!0,Hf=!0,xr=class n extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uv++}),this.uuid=gl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new xs,i=new Kt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Bt},normalMatrix:{value:new tt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Gf,this.matrixWorldAutoUpdate=Hf,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.multiply(Ga),this}rotateOnWorldAxis(e,t){return Ga.setFromAxisAngle(e,t),this.quaternion.premultiply(Ga),this}rotateX(e){return this.rotateOnAxis(qm,e)}rotateY(e){return this.rotateOnAxis(Xm,e)}rotateZ(e){return this.rotateOnAxis(Ym,e)}translateOnAxis(e,t){return Wm.copy(e).applyQuaternion(this.quaternion),this.position.add(Wm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qm,e)}translateY(e){return this.translateOnAxis(Xm,e)}translateZ(e){return this.translateOnAxis(Ym,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?wc.copy(e):wc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fr.lookAt(zo,wc,this.up):Fr.lookAt(wc,zo,this.up),this.quaternion.setFromRotationMatrix(Fr),r&&(Fr.extractRotation(r.matrixWorld),Ga.setFromRotationMatrix(Fr),this.quaternion.premultiply(Ga.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zm),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kv),Vf.child=e,this.dispatchEvent(Vf),Vf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zm),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,Fv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,Ov,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gf}static set DEFAULT_MATRIX_AUTO_UPDATE(e){pr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gf=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){pr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hf=e}};xr.DEFAULT_UP=new V(0,1,0);var Vr=class extends xr{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bv={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let w of e.hand.values()){let x=t.getJointPose(w,i),m=this._getHandJoint(c,w);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function Wf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Lt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=_t.workingColorSpace){if(e=Ev(e,1),t=Et(t,0,1),i=Et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Wf(a,s,e+1/3),this.g=Wf(a,s,e),this.b=Wf(a,s,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,t=wi){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wi){let i=Y0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}copyLinearToSRGB(e){return this.r=Qa(e.r),this.g=Qa(e.g),this.b=Qa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wi){return _t.workingToColorSpace(Zn.copy(this),e),Math.round(Et(Zn.r*255,0,255))*65536+Math.round(Et(Zn.g*255,0,255))*256+Math.round(Et(Zn.b*255,0,255))}getHexString(e=wi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(Zn.copy(this),t);let i=Zn.r,r=Zn.g,s=Zn.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=wi){_t.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,i=Zn.g,r=Zn.b;return e!==wi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Gs),ji.s===0&&(ji.h=Gs.h),Gs.s===0&&(Gs.h=ji.h);let i=Ff(ji.h,Gs.h,t),r=Ff(ji.s,Gs.s,t),s=Ff(ji.l,Gs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new Lt;Lt.NAMES=Y0;var Jo=class extends xr{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qi=new V,Or=new V,qf=new V,kr=new V,Wa=new V,qa=new V,Jm=new V,Xf=new V,Yf=new V,Zf=new V,Jf=new jt,$f=new jt,Kf=new jt,$o=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qi.subVectors(e,t),r.cross(Qi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qi.subVectors(r,t),Or.subVectors(i,t),qf.subVectors(e,t);let a=Qi.dot(Qi),o=Qi.dot(Or),l=Qi.dot(qf),c=Or.dot(Or),f=Or.dot(qf),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,kr)===null?!1:kr.x>=0&&kr.y>=0&&kr.x+kr.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,kr.x),l.addScaledVector(a,kr.y),l.addScaledVector(o,kr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Jf.setScalar(0),$f.setScalar(0),Kf.setScalar(0),Jf.fromBufferAttribute(e,t),$f.fromBufferAttribute(e,i),Kf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Jf,s.x),a.addScaledVector($f,s.y),a.addScaledVector(Kf,s.z),a}static isFrontFacing(e,t,i,r){return Qi.subVectors(i,t),Or.subVectors(e,t),Qi.cross(Or).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qi.subVectors(this.c,this.b),Or.subVectors(this.a,this.b),Qi.cross(Or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;Wa.subVectors(r,i),qa.subVectors(s,i),Xf.subVectors(e,i);let l=Wa.dot(Xf),c=qa.dot(Xf);if(l<=0&&c<=0)return t.copy(i);Yf.subVectors(e,r);let f=Wa.dot(Yf),d=qa.dot(Yf);if(f>=0&&d<=f)return t.copy(r);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Wa,a);Zf.subVectors(e,s);let p=Wa.dot(Zf),g=qa.dot(Zf);if(g>=0&&p<=g)return t.copy(s);let w=p*c-l*g;if(w<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(qa,o);let x=f*g-p*d;if(x<=0&&d-f>=0&&p-g>=0)return Jm.subVectors(s,r),o=(d-f)/(d-f+(p-g)),t.copy(r).addScaledVector(Jm,o);let m=1/(x+w+u);return a=w*m,o=u*m,t.copy(i).addScaledVector(Wa,a).addScaledVector(qa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},vs=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(er.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(er.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=er.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,er):er.fromBufferAttribute(s,a),er.applyMatrix4(e.matrixWorld),this.expandByPoint(er);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sc.copy(i.boundingBox)),Sc.applyMatrix4(e.matrixWorld),this.union(Sc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,er),er.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vo),Mc.subVectors(this.max,Vo),Xa.subVectors(e.a,Vo),Ya.subVectors(e.b,Vo),Za.subVectors(e.c,Vo),!jf(zv,Xa,Ya,Za,Mc)))return!1;ps.subVectors(Ya,Xa),ms.subVectors(Za,Ya),Hs.subVectors(Xa,Za);let t=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Hs.z,Hs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Hs.z,0,-Hs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Hs.y,Hs.x,0];return jf(t,Xa,Ya,Za,Mc)?(Tc.crossVectors(ps,ms),t=[Tc.x,Tc.y,Tc.z],jf(t,Xa,Ya,Za,Mc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,er).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(er).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Br=[new V,new V,new V,new V,new V,new V,new V,new V],er=new V,Sc=new vs,Xa=new V,Ya=new V,Za=new V,ps=new V,ms=new V,Hs=new V,Vo=new V,Mc=new V,Tc=new V,Ws=new V,zv=[1,0,0,0,1,0,0,0,1];function jf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ws.fromArray(n,s);let o=r.x*Math.abs(Ws.x)+r.y*Math.abs(Ws.y)+r.z*Math.abs(Ws.z),l=e.dot(Ws),c=t.dot(Ws),f=i.dot(Ws);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var wn=new V,Ac=new St,Vv=0,Zt=class extends gr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=G0,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?kd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ac.fromBufferAttribute(this,t),Ac.applyMatrix3(e),this.setXY(t,Ac.x,Ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rv(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cv(e,this.array)}};var Ko=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var jo=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Oi=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Gv=new vs,Go=new V,Qf=new V,ao=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Gv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Go.subVectors(e,this.center);let t=Go.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Go,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Go.copy(e.center).add(Qf)),this.expandByPoint(Go.copy(e.center).sub(Qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hv=0,Ui=new Bt,ed=new xr,Ja=new V,bi=new vs,Ho=new vs,ur=new V,Ec=new V,Rc=new V,ui=class n extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=gl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mv(e)?jo:Ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ui.makeRotationFromQuaternion(e),this.applyMatrix4(Ui),this}rotateX(e){return Ui.makeRotationX(e),this.applyMatrix4(Ui),this}rotateY(e){return Ui.makeRotationY(e),this.applyMatrix4(Ui),this}rotateZ(e){return Ui.makeRotationZ(e),this.applyMatrix4(Ui),this}translate(e,t,i){return Ui.makeTranslation(e,t,i),this.applyMatrix4(Ui),this}scale(e,t,i){return Ui.makeScale(e,t,i),this.applyMatrix4(Ui),this}lookAt(e){return ed.lookAt(e),ed.updateMatrix(),this.applyMatrix4(ed.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];bi.setFromBufferAttribute(s),this.morphTargetsRelative?(Ec.addVectors(this.boundingBox.min,bi.min),Rc.addVectors(this.boundingBox.max,bi.max),this.boundingBox.expandByPoint(Ec),this.boundingBox.expandByPoint(Rc)):(this.boundingBox.expandByPoint(bi.min),this.boundingBox.expandByPoint(bi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(bi.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];Ho.setFromBufferAttribute(o),this.morphTargetsRelative?(Ec.addVectors(bi.min,Ho.min),Rc.addVectors(bi.max,Ho.max),bi.expandByPoint(Ec),bi.expandByPoint(Rc)):(bi.expandByPoint(Ho.min),bi.expandByPoint(Ho.max))}bi.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ur.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ur));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ur.fromBufferAttribute(o,c),l&&(Ja.fromBufferAttribute(e,c),ur.add(Ja)),r=Math.max(r,i.distanceToSquared(ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new V,l[B]=new V;let f=new V,d=new V,u=new V,p=new St,g=new St,w=new St,x=new V,m=new V;function S(B,N,k){c[B]=c[N]=c[k]=1,f.fromBufferAttribute(i,B),d.fromBufferAttribute(i,N),u.fromBufferAttribute(i,k),p.fromBufferAttribute(s,B),g.fromBufferAttribute(s,N),w.fromBufferAttribute(s,k),d.sub(f),u.sub(f),g.sub(p),w.sub(p);let Z=1/(g.x*w.y-w.x*g.y);isFinite(Z)&&(x.copy(d).multiplyScalar(w.y).addScaledVector(u,-g.y).multiplyScalar(Z),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-w.x).multiplyScalar(Z),o[B].add(x),o[N].add(x),o[k].add(x),l[B].add(m),l[N].add(m),l[k].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let B=0,N=I.length;B<N;++B){let k=I[B],Z=k.start,z=k.count;for(let q=Z,K=Math.min(e.count,Z+z);q<K;q+=3)S(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let R=new V,P=new V,T=new V,v=new V;function A(B){T.fromBufferAttribute(r,B),v.copy(T);let N=o[B];R.copy(N),R.sub(T.multiplyScalar(T.dot(N))).normalize(),R.lengthSq()===0&&(Math.abs(v.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(v,R).normalize()),P.crossVectors(v,N);let Z=P.dot(l[B])<0?-1:1;a.setXYZW(B,R.x,R.y,R.z,Z)}for(let B=0,N=i.count;B<N;++B)c[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,f=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),w=e.getX(u+1),x=e.getX(u+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,w),a.fromBufferAttribute(t,x),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ur.fromBufferAttribute(e,t),ur.normalize(),e.setXYZ(t,ur.x,ur.y,ur.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let w=0,x=l.length;w<x;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*f;for(let m=0;m<f;m++)u[g++]=c[p++]}return new Zt(u,f,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(r[l]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let f=r[c];this.setAttribute(c,f.clone(t))}let s=e.morphAttributes;for(let c in s){let f=[],d=s[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var td=new V,Wv=new V,qv=new tt,tr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=td.subVectors(i,t).cross(Wv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(td),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||qv.getNormalMatrix(e),r=this.coplanarPoint(td).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Xv=0,Zs=class extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=gl(),this.name="",this.type="Material",this.blending=uo,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=F0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yc,this.stencilZFail=Yc,this.stencilZPass=Yc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Lt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new tr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var zr=new V,nd=new V,Cc=new V,Ic=new V,Qo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zr.copy(this.origin).addScaledVector(this.direction,t),zr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){nd.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Ic.copy(this.origin).sub(nd);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Cc),o=Ic.dot(this.direction),l=-Ic.dot(Cc),c=Ic.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*l-o,u=a*o-l,g=s*f,d>=0)if(u>=-g)if(u<=g){let w=1/f;d*=w,u*=w,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(nd).addScaledVector(Cc,u),p}intersectSphere(e,t){if(e.radius<0)return null;zr.subVectors(e.center,this.origin);let i=zr.dot(this.direction),r=zr.dot(zr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,w=t.y-a.y,x=t.z-a.z,m=i.x-a.x,S=i.y-a.y,I=i.z-a.z,R=Math.abs(l),P=Math.abs(c),T=Math.abs(f),v,A,B,N,k,Z,z,q,K,ne,X,re;if(R>=P&&R>=T?(B=l,Z=d,K=g,re=m,l>=0?(v=c,A=f,N=u,k=p,z=w,q=x,ne=S,X=I):(v=f,A=c,N=p,k=u,z=x,q=w,ne=I,X=S)):P>=T?(B=c,Z=u,K=w,re=S,c>=0?(v=f,A=l,N=p,k=d,z=x,q=g,ne=I,X=m):(v=l,A=f,N=d,k=p,z=g,q=x,ne=m,X=I)):(B=f,Z=p,K=x,re=I,f>=0?(v=l,A=c,N=d,k=u,z=g,q=w,ne=m,X=S):(v=c,A=l,N=u,k=d,z=w,q=g,ne=S,X=m)),B===0)return null;let J=v/B,se=A/B,Ie=1/B,De=N-J*Z,at=k-se*Z,te=z-J*K,we=q-se*K,Ne=ne-J*re,We=X-se*re,Me=Ne*we-We*te,it=De*We-at*Ne,cn=te*at-we*De;if(r){if(Me<0||it<0||cn<0)return null}else if((Me<0||it<0||cn<0)&&(Me>0||it>0||cn>0))return null;let Ze=Me+it+cn;if(Ze===0)return null;let Ft=Ie*(Me*Z+it*K+cn*re);return(Ze>0?Ft<0:Ft>0)?null:this.at(Ft/Ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Js=class extends Zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=gd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$m=new Bt,qs=new Qo,Pc=new ao,Km=new V,Lc=new V,Dc=new V,Nc=new V,jm=new V,Qm=new V,e0=new V,Uc=new St,Fc=new St,Oc=new St,id=new jt,kc=new jt,t0=new V,Bc=new V,nt=class extends xr{constructor(e=new ui,t=new Js){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){kc.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(id.fromBufferAttribute(a[c],t),o?kc.addScaledVector(id,d):kc.addScaledVector(id.sub(i),d))}i.add(kc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),qs.copy(e.ray).recast(e.near),!(Pc.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Pc,Km)===null||qs.origin.distanceToSquared(Km)>(e.far-e.near)**2))&&($m.copy(s).invert(),qs.copy(e.ray).applyMatrix4($m),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,qs)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,w=u.length;g<w;g++){let x=u[g],m=a[x.materialIndex],S=Math.max(x.start,p.start),I=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let R=S,P=I;R<P;R+=3){let T=o.getX(R),v=o.getX(R+1),A=o.getX(R+2);r=zc(this,m,e,i,c,f,d,T,v,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let x=g,m=w;x<m;x+=3){let S=o.getX(x),I=o.getX(x+1),R=o.getX(x+2);r=zc(this,a,e,i,c,f,d,S,I,R),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,w=u.length;g<w;g++){let x=u[g],m=a[x.materialIndex],S=Math.max(x.start,p.start),I=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let R=S,P=I;R<P;R+=3){let T=R,v=R+1,A=R+2;r=zc(this,m,e,i,c,f,d,T,v,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let x=g,m=w;x<m;x+=3){let S=x,I=x+1,R=x+2;r=zc(this,a,e,i,c,f,d,S,I,R),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function Yv(n,e,t,i,r,s,a,o){let l;if(e.side===ni?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ss,o),l===null)return null;Bc.copy(o),Bc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bc);return c<t.near||c>t.far?null:{distance:c,point:Bc.clone(),object:n}}function zc(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,Lc),n.getVertexAttribute("position",l,Dc),n.getVertexAttribute("position",c,Nc);let f=Yv(n,e,t,i,Lc,Dc,Nc,t0);if(f){let d=new V;$o.getBarycoord(t0,Lc,Dc,Nc,d),r&&(n.getVertexAttribute("uv",o,Uc),n.getVertexAttribute("uv",l,Fc),n.getVertexAttribute("uv",c,Oc),f.uv=new St().addScaledVector(Uc,d.x).addScaledVector(Fc,d.y).addScaledVector(Oc,d.z)),s&&(n.getVertexAttribute("uv1",o,Uc),n.getVertexAttribute("uv1",l,Fc),n.getVertexAttribute("uv1",c,Oc),f.uv1=new St().addScaledVector(Uc,d.x).addScaledVector(Fc,d.y).addScaledVector(Oc,d.z)),a&&(n.getVertexAttribute("normal",o,jm),n.getVertexAttribute("normal",l,Qm),n.getVertexAttribute("normal",c,e0),f.normal=new V().addScaledVector(jm,d.x).addScaledVector(Qm,d.y).addScaledVector(e0,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};$o.getNormal(Lc,Dc,Nc,u.normal),f.face=u,f.barycoord=d}return f}var oo=class extends Bn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=on,f=on,d,u){super(null,a,o,l,c,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xs=new ao,Zv=new St(.5,.5),Vc=new V,$s=class{constructor(e=new tr,t=new tr,i=new tr,r=new tr,s=new tr,a=new tr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fi,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],f=s[4],d=s[5],u=s[6],p=s[7],g=s[8],w=s[9],x=s[10],m=s[11],S=s[12],I=s[13],R=s[14],P=s[15];if(r[0].setComponents(c-a,p-f,m-g,P-S).normalize(),r[1].setComponents(c+a,p+f,m+g,P+S).normalize(),r[2].setComponents(c+o,p+d,m+w,P+I).normalize(),r[3].setComponents(c-o,p-d,m-w,P-I).normalize(),i)r[4].setComponents(l,u,x,R).normalize(),r[5].setComponents(c-l,p-u,m-x,P-R).normalize();else if(r[4].setComponents(c-l,p-u,m-x,P-R).normalize(),t===Fi)r[5].setComponents(c+l,p+u,m+x,P+R).normalize();else if(t===Xo)r[5].setComponents(l,u,x,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=Zv.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Vc.x=r.normal.x>0?e.max.x:e.min.x,Vc.y=r.normal.y>0?e.max.y:e.min.y,Vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},n0=new Bt,oh=class n{constructor(){this.coordinateSystem=Fi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];n0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new $s),i[r].setFromProjectionMatrix(n0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $s),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var el=class extends Bn{constructor(e=[],t=qr,i,r,s,a,o,l,c,f){super(e,t,i,r,s,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_s=class extends Bn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hr=class extends Bn{constructor(e,t,i=nr,r,s,a,o=on,l=on,c,f=mr,d=1){if(f!==mr&&f!==br)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tl=class extends Hr{constructor(e,t=nr,i=qr,r,s,a=on,o=on,l,c=mr){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nl=class extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},lo=class n extends ui{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Oi(c,3)),this.setAttribute("normal",new Oi(f,3)),this.setAttribute("uv",new Oi(d,2));function g(w,x,m,S,I,R,P,T,v,A,B){let N=R/v,k=P/A,Z=R/2,z=P/2,q=T/2,K=v+1,ne=A+1,X=0,re=0,J=new V;for(let se=0;se<ne;se++){let Ie=se*k-z;for(let De=0;De<K;De++){let at=De*N-Z;J[w]=at*S,J[x]=Ie*I,J[m]=q,c.push(J.x,J.y,J.z),J[w]=0,J[x]=0,J[m]=T>0?1:-1,f.push(J.x,J.y,J.z),d.push(De/v),d.push(1-se/A),X+=1}}for(let se=0;se<A;se++)for(let Ie=0;Ie<v;Ie++){let De=u+Ie+K*se,at=u+Ie+K*(se+1),te=u+(Ie+1)+K*(se+1),we=u+(Ie+1)+K*se;l.push(De,at,we),l.push(at,te,we),re+=6}o.addGroup(p,re,B),p+=re,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var il=class n extends ui{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,f=l+1,d=e/o,u=t/l,p=[],g=[],w=[],x=[];for(let m=0;m<f;m++){let S=m*u-a;for(let I=0;I<c;I++){let R=I*d-s;g.push(R,-S,0),w.push(0,0,1),x.push(I/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let I=S+c*m,R=S+c*(m+1),P=S+1+c*(m+1),T=S+1+c*m;p.push(I,R,T),p.push(R,P,T)}this.setIndex(p),this.setAttribute("position",new Oi(g,3)),this.setAttribute("normal",new Oi(w,3)),this.setAttribute("uv",new Oi(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function ta(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(i0(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(i0(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Jn(n){let e={};for(let t=0;t<n.length;t++){let i=ta(n[t]);for(let r in i)e[r]=i[r]}return e}function i0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Jv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}var Z0={clone:ta,merge:Jn},$v=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vr=class extends Zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$v,this.fragmentShader=Kv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ta(e.uniforms),this.uniformsGroups=Jv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Lt().setHex(r.value);break;case"v2":this.uniforms[i].value=new St().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wr=class extends vr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var lh=class extends Zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=N0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ch=class extends Zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hh=class extends ys{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sd,endingEnd:sd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ad:s=e,o=2*t-i;break;case od:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ad:a=e,l=2*i-t;break;case od:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),w=g*g,x=w*g,m=-u*x+2*u*w-u*g,S=(1+u)*x+(-1.5-2*u)*w+(-.5+u)*g+1,I=(-1-p)*x+(1.5+p)*w+.5*g,R=p*x-p*w;for(let P=0;P!==o;++P)s[P]=m*a[f+P]+S*a[c+P]+I*a[l+P]+R*a[d+P];return s}},uh=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(r-t),d=1-f;for(let u=0;u!==o;++u)s[u]=a[c+u]*d+a[l+u]*f;return s}},fh=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dh=class extends ys{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(r-t),w=1-g;for(let x=0;x!==o;++x)s[x]=a[c+x]*w+a[l+x]*g;return s}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let w=a[c+g],x=a[l+g],m=p*u+g*2,S=d[m],I=d[m+1],R=e*u+g*2,P=f[R],T=f[R+1],v=Qv(i,t,S,P,r);s[g]=J0(v,w,I,T,x)}return s}};function J0(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function jv(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Qv(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=J0(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=jv(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Gc(e.settings)&&(i.settings={inTangents:$a(e.settings.inTangents,Array),outTangents:$a(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case nh:t=this.InterpolantFactoryMethodLinear;break;case Xc:t=this.InterpolantFactoryMethodSmooth;break;case rd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return Xc;case this.InterpolantFactoryMethodBezier:return rd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Gc(this.settings)&&(r0(this.settings.inTangents,e),r0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Gc(this.settings)&&(s0(this.settings.inTangents,e),s0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){$e("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Av(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){$e("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Xc,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(r)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let w=t[d+g];if(w!==t[u+g]||w!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Gc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function r0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function s0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=nh;var bs=class extends Mi{constructor(e,t,i){super(e,t,i)}};bs.prototype.ValueTypeName="bool";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Wo;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};ph.prototype.ValueTypeName="color";var mh=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};mh.prototype.ValueTypeName="number";var gh=class extends ys{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let f=c+o;c!==f;c+=4)Kt.slerpFlat(s,0,a,c-o,a,c,l);return s}},rl=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}};rl.prototype.ValueTypeName="quaternion";rl.prototype.InterpolantFactoryMethodSmooth=void 0;var ws=class extends Mi{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="string";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=Wo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};xh.prototype.ValueTypeName="vector";var vh=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$0=new vh,_h=class{constructor(e){this.manager=e!==void 0?e:$0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_h.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hc=new V,Wc=new Kt,fr=new V,sl=class extends xr{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hc,Wc,fr),fr.x===1&&fr.y===1&&fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Wc,fr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Hc,Wc,fr),fr.x===1&&fr.y===1&&fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Wc,fr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},gs=new V,a0=new St,o0=new St,ti=class extends sl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ih*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ih*2*Math.atan(Math.tan(Uf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,a0,o0),t.subVectors(o0,a0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var yh=class extends sl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ka=-90,ja=1,co=class extends xr{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ti(Ka,ja,e,t);r.layers=this.layers,this.add(r);let s=new ti(Ka,ja,e,t);s.layers=this.layers,this.add(s);let a=new ti(Ka,ja,e,t);a.layers=this.layers,this.add(a);let o=new ti(Ka,ja,e,t);o.layers=this.layers,this.add(o);let l=new ti(Ka,ja,e,t);l.layers=this.layers,this.add(l);let c=new ti(Ka,ja,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bh=class extends ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var zd="\\[\\]\\.:\\/",e_=new RegExp("["+zd+"]","g"),Vd="[^"+zd+"]",t_="[^"+zd.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",Vd),i_=/(WCOD+)?/.source.replace("WCOD",t_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vd),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vd),a_=new RegExp("^"+n_+i_+r_+s_+"$"),o_=["material","materials","bones","map"],qc=["__proto__","constructor","prototype"],ld=class{constructor(e,t,i){let r=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e_,"")}static parseTrackName(e){let t=a_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);o_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(qc.includes(i)||qc.includes(t.objectIndex)||qc.includes(r)||qc.includes(s)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=ld;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zT=new Float32Array(1);var l0=new Bt,al=class{constructor(e,t,i=0,r=1/0){this.ray=new Qo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ro,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):$e("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return l0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(l0),this}intersectObject(e,t=!0,i=[]){return cd(e,this,i,t),i.sort(c0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)cd(e[r],this,i,t);return i.sort(c0),i}};function c0(n,e){return n.distance-e.distance}function cd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)cd(s[a],e,t,!0)}}var Yd=class Yd{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};Yd.prototype.isMatrix2=!0;var hd=Yd;function Gd(n,e,t,i){let r=l_(i);switch(t){case Id:return n*e;case Ld:return n*e/r.components*r.byteLength;case Eh:return n*e/r.components*r.byteLength;case Ts:return n*e*2/r.components*r.byteLength;case Rh:return n*e*2/r.components*r.byteLength;case Pd:return n*e*3/r.components*r.byteLength;case Ai:return n*e*4/r.components*r.byteLength;case Ch:return n*e*4/r.components*r.byteLength;case hl:case ul:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ph:case Dh:return Math.max(n,16)*Math.max(e,8)/4;case Ih:case Lh:return Math.max(n,8)*Math.max(e,8)/2;case Nh:case Uh:case Oh:case kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fh:case pl:case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $h:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case iu:case ru:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ml:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l_(n){switch(n){case Ti:case Ad:return{byteLength:1,components:1};case fo:case Ed:case ir:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case nr:case Mh:case ki:return{byteLength:4,components:1};case Rd:case Cd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vg(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function h_(n){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,d),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let d=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,d);else{u.sort(r);let p=0;for(let g=1;g<u.length;g++){let w=u[p],x=u[g];x.start<=w.start+w.count+1?w.count=Math.max(w.count,x.start+x.count-w.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,w=u.length;g<w;g++){let x=u[g];n.bufferSubData(f,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:s,remove:a,update:o}}var u_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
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
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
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
#endif`,v_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,__=`#ifdef USE_BATCHING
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
#endif`,y_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M_=`#ifdef USE_IRIDESCENCE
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
#endif`,T_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N_=`#define PI 3.141592653589793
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
} // validated`,U_=`vec3 transformedNormal = objectNormal;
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
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G_=`#ifdef USE_ENVMAP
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
#endif`,H_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K_=`#ifdef USE_GRADIENTMAP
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
}`,j_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ty=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ny=`#ifdef USE_ANISOTROPY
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
#endif`,iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ry=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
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
#endif`,ly=`uniform sampler2D dfgLUT;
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
}`,cy=`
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
#endif`,hy=`#if defined( RE_IndirectDiffuse )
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
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,py=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_y=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yy=`#if defined( USE_POINTS_UV )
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
#endif`,by=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,My=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ty=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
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
#endif`,Ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ly=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dy=`#ifdef USE_NORMALMAP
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
#endif`,Ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Oy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ky=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,By=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jy=`float getShadowMask() {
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
}`,$y=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ky=`#ifdef USE_SKINNING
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
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qy=`#ifdef USE_SKINNING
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
#endif`,eb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ib=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rb=`#ifdef USE_TRANSMISSION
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
#endif`,sb=`#ifdef USE_TRANSMISSION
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
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ub=`uniform sampler2D t2D;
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
}`,fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`uniform float backgroundBlurriness;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gb=`#include <common>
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
}`,xb=`#if DEPTH_PACKING == 3200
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
}`,vb=`#define DISTANCE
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
}`,_b=`#define DISTANCE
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
}`,yb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`uniform float scale;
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
}`,Sb=`uniform vec3 diffuse;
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
}`,Mb=`#include <common>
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#define LAMBERT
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
}`,Eb=`#define LAMBERT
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
}`,Rb=`#define MATCAP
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
}`,Cb=`#define MATCAP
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
}`,Ib=`#define NORMAL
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
}`,Pb=`#define NORMAL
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
}`,Lb=`#define PHONG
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
}`,Db=`#define PHONG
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
}`,Nb=`#define STANDARD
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
}`,Ub=`#define STANDARD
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
}`,Fb=`#define TOON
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
}`,Ob=`#define TOON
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
}`,kb=`uniform float size;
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
}`,Bb=`uniform vec3 diffuse;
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
}`,zb=`#include <common>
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
}`,Vb=`uniform vec3 color;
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
}`,Gb=`uniform float rotation;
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
}`,Hb=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:u_,alphahash_pars_fragment:f_,alphamap_fragment:d_,alphamap_pars_fragment:p_,alphatest_fragment:m_,alphatest_pars_fragment:g_,aomap_fragment:x_,aomap_pars_fragment:v_,batching_pars_vertex:__,batching_vertex:y_,begin_vertex:b_,beginnormal_vertex:w_,bsdfs:S_,iridescence_fragment:M_,bumpmap_pars_fragment:T_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:E_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:C_,color_fragment:I_,color_pars_fragment:P_,color_pars_vertex:L_,color_vertex:D_,common:N_,defaultnormal_vertex:U_,displacementmap_pars_vertex:F_,displacementmap_vertex:O_,emissivemap_fragment:k_,emissivemap_pars_fragment:B_,colorspace_fragment:z_,colorspace_pars_fragment:V_,envmap_fragment:G_,envmap_common_pars_fragment:H_,envmap_pars_fragment:W_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:ny,envmap_vertex:X_,fog_vertex:Y_,fog_pars_vertex:Z_,fog_fragment:J_,fog_pars_fragment:$_,gradientmap_pars_fragment:K_,lightmap_pars_fragment:j_,lights_lambert_fragment:Q_,lights_lambert_pars_fragment:ey,lights_pars_begin:ty,lights_toon_fragment:iy,lights_toon_pars_fragment:ry,lights_phong_fragment:sy,lights_phong_pars_fragment:ay,lights_physical_fragment:oy,lights_physical_pars_fragment:ly,lights_fragment_begin:cy,lights_fragment_maps:hy,lights_fragment_end:uy,lightprobes_pars_fragment:fy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:py,logdepthbuf_pars_vertex:my,logdepthbuf_vertex:gy,map_fragment:xy,map_pars_fragment:vy,map_particle_fragment:_y,map_particle_pars_fragment:yy,metalnessmap_fragment:by,metalnessmap_pars_fragment:wy,morphinstance_vertex:Sy,morphcolor_vertex:My,morphnormal_vertex:Ty,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ey,normal_fragment_begin:Ry,normal_fragment_maps:Cy,normal_pars_fragment:Iy,normal_pars_vertex:Py,normal_vertex:Ly,normalmap_pars_fragment:Dy,clearcoat_normal_fragment_begin:Ny,clearcoat_normal_fragment_maps:Uy,clearcoat_pars_fragment:Fy,iridescence_pars_fragment:Oy,opaque_fragment:ky,packing:By,premultiplied_alpha_fragment:zy,project_vertex:Vy,dithering_fragment:Gy,dithering_pars_fragment:Hy,roughnessmap_fragment:Wy,roughnessmap_pars_fragment:qy,shadowmap_pars_fragment:Xy,shadowmap_pars_vertex:Yy,shadowmap_vertex:Zy,shadowmask_pars_fragment:Jy,skinbase_vertex:$y,skinning_pars_vertex:Ky,skinning_vertex:jy,skinnormal_vertex:Qy,specularmap_fragment:eb,specularmap_pars_fragment:tb,tonemapping_fragment:nb,tonemapping_pars_fragment:ib,transmission_fragment:rb,transmission_pars_fragment:sb,uv_pars_fragment:ab,uv_pars_vertex:ob,uv_vertex:lb,worldpos_vertex:cb,background_vert:hb,background_frag:ub,backgroundCube_vert:fb,backgroundCube_frag:db,cube_vert:pb,cube_frag:mb,depth_vert:gb,depth_frag:xb,distance_vert:vb,distance_frag:_b,equirect_vert:yb,equirect_frag:bb,linedashed_vert:wb,linedashed_frag:Sb,meshbasic_vert:Mb,meshbasic_frag:Tb,meshlambert_vert:Ab,meshlambert_frag:Eb,meshmatcap_vert:Rb,meshmatcap_frag:Cb,meshnormal_vert:Ib,meshnormal_frag:Pb,meshphong_vert:Lb,meshphong_frag:Db,meshphysical_vert:Nb,meshphysical_frag:Ub,meshtoon_vert:Fb,meshtoon_frag:Ob,points_vert:kb,points_frag:Bb,shadow_vert:zb,shadow_frag:Vb,sprite_vert:Gb,sprite_frag:Hb},_l=class extends Si{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new el(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new lo(5,5,5),s=new vr({name:"CubemapFromEquirect",uniforms:ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:Ks});s.uniforms.tEquirect.value=t;let a=new nt(r,s),o=t.minFilter;return t.minFilter===yr&&(t.minFilter=kn),new co(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},cu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new co(1,10,null),this._boxMesh=new nt(new lo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===qr||e.mapping===Ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hu(n,e,t){return new _l(n,{minFilter:yr,generateMipmaps:e,type:ir,colorSpace:Ys,depthBuffer:t})}function mo(n,e,t){return new vr({name:n,uniforms:e,vertexShader:mt.cube_vert,fragmentShader:t,side:ni,blending:Ks,depthTest:!1,depthWrite:!1})}function K0(n){return mo(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j0(n){return mo(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wb=256,Q0=256,qb=512,$d=class{constructor(e){this._cubeMapGenerator=new cu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(au(6/s),16),Wb),o=Math.min(2*a,Q0),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=hu(a,!1,!1),i.texture.minFilter=kn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Xb());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===qr||e.mapping===Ms?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(au(r),Q0),qb);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Xb(){return mo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ee={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Sr={basic:{uniforms:Jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:Jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:Jn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:Jn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:Jn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Lt(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:Jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:Jn([Ee.points,Ee.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:Jn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:Jn([Ee.common,Ee.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:Jn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:Jn([Ee.sprite,Ee.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distance:{uniforms:Jn([Ee.common,Ee.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distance_vert,fragmentShader:mt.distance_frag},shadow:{uniforms:Jn([Ee.lights,Ee.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};Sr.physical={uniforms:Jn([Sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var ou={r:0,b:0,g:0},Yb=new Bt,_g=new tt;_g.set(-1,0,0,0,1,0,0,0,1);function Zb(n,e,t,i,r,s){let a=new Lt(0),o=r===!0?0:1,l,c,f=null,d=0,u=null,p=new WeakMap,g=null;function w(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let v=T.mapping;(v===qr||v===Ms||v===ll||v===cl)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=x(P):T=e.get(T)}return T}function x(P){let T=P.background,v=p.get(P);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(P,v));let A=P.backgroundBlurriness;if(v.texture!==T||v.version!==T.pmremVersion||v.blurriness!==A){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;g===null&&(g=new $d(n)),v.renderTarget=g.fromTexture(T,A,v.renderTarget),v.texture!==T&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),T.addEventListener("dispose",v.onTextureDispose),v.texture=T),v.version=T.pmremVersion,v.blurriness=A}return v.renderTarget.texture}function m(P){let T=!1,v=w(P);v===null?I(a,o):v&&v.isColor&&(I(v,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(P,T){let v=w(T);v&&v.isCubeTexture?(c===void 0&&(c=new nt(new lo(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:ta(Sr.backgroundCube.uniforms),vertexShader:Sr.backgroundCube.vertexShader,fragmentShader:Sr.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,B,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yb.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_g),c.material.toneMapped=_t.getTransfer(v.colorSpace)!==Gt,(f!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new nt(new il(2,2),new vr({name:"BackgroundMaterial",uniforms:ta(Sr.background.uniforms),vertexShader:Sr.background.vertexShader,fragmentShader:Sr.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=_t.getTransfer(v.colorSpace)!==Gt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,u=n.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null))}function I(P,T){P.getRGB(ou,Bd(n)),t.buffers.color.setClear(ou.r,ou.g,ou.b,T,s)}function R(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),o=T,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(P){o=P,I(a,o)},render:m,addToRenderList:S,dispose:R}}function Jb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(k,Z,z,q,K){let ne=!1,X=d(k,q,z,Z);s!==X&&(s=X,c(s.object)),ne=p(k,q,z,K),ne&&g(k,q,z,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,R(k,Z,z,q),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return n.createVertexArray()}function c(k){return n.bindVertexArray(k)}function f(k){return n.deleteVertexArray(k)}function d(k,Z,z,q){let K=q.wireframe===!0,ne=i[Z.id];ne===void 0&&(ne={},i[Z.id]=ne);let X=k.isInstancedMesh===!0?k.id:0,re=ne[X];re===void 0&&(re={},ne[X]=re);let J=re[z.id];J===void 0&&(J={},re[z.id]=J);let se=J[K];return se===void 0&&(se=u(l()),J[K]=se),se}function u(k){let Z=[],z=[],q=[];for(let K=0;K<t;K++)Z[K]=0,z[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:z,attributeDivisors:q,object:k,attributes:{},index:null}}function p(k,Z,z,q){let K=s.attributes,ne=Z.attributes,X=0,re=z.getAttributes();for(let J in re)if(re[J].location>=0){let Ie=K[J],De=ne[J];if(De===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(De=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(De=k.instanceColor)),Ie===void 0||Ie.attribute!==De||De&&Ie.data!==De.data)return!0;X++}return s.attributesNum!==X||s.index!==q}function g(k,Z,z,q){let K={},ne=Z.attributes,X=0,re=z.getAttributes();for(let J in re)if(re[J].location>=0){let Ie=ne[J];Ie===void 0&&(J==="instanceMatrix"&&k.instanceMatrix&&(Ie=k.instanceMatrix),J==="instanceColor"&&k.instanceColor&&(Ie=k.instanceColor));let De={};De.attribute=Ie,Ie&&Ie.data&&(De.data=Ie.data),K[J]=De,X++}s.attributes=K,s.attributesNum=X,s.index=q}function w(){let k=s.newAttributes;for(let Z=0,z=k.length;Z<z;Z++)k[Z]=0}function x(k){m(k,0)}function m(k,Z){let z=s.newAttributes,q=s.enabledAttributes,K=s.attributeDivisors;z[k]=1,q[k]===0&&(n.enableVertexAttribArray(k),q[k]=1),K[k]!==Z&&(n.vertexAttribDivisor(k,Z),K[k]=Z)}function S(){let k=s.newAttributes,Z=s.enabledAttributes;for(let z=0,q=Z.length;z<q;z++)Z[z]!==k[z]&&(n.disableVertexAttribArray(z),Z[z]=0)}function I(k,Z,z,q,K,ne,X){X===!0?n.vertexAttribIPointer(k,Z,z,K,ne):n.vertexAttribPointer(k,Z,z,q,K,ne)}function R(k,Z,z,q){w();let K=q.attributes,ne=z.getAttributes(),X=Z.defaultAttributeValues;for(let re in ne){let J=ne[re];if(J.location>=0){let se=K[re];if(se===void 0&&(re==="instanceMatrix"&&k.instanceMatrix&&(se=k.instanceMatrix),re==="instanceColor"&&k.instanceColor&&(se=k.instanceColor)),se!==void 0){let Ie=se.normalized,De=se.itemSize,at=e.get(se);if(at===void 0)continue;let te=at.buffer,we=at.type,Ne=at.bytesPerElement,We=we===n.INT||we===n.UNSIGNED_INT||se.gpuType===Mh;if(se.isInterleavedBufferAttribute){let Me=se.data,it=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,cn=se.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Ze=0;Ze<J.locationSize;Ze++)m(J.location+Ze,Me.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Ze=0;Ze<J.locationSize;Ze++)x(J.location+Ze);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Ze=0;Ze<J.locationSize;Ze++)I(J.location+Ze,De/J.locationSize,we,Ie,it*Ne,(cn+De/J.locationSize*Ze)*Ne,We)}else{if(se.isInstancedBufferAttribute){for(let Me=0;Me<J.locationSize;Me++)m(J.location+Me,se.meshPerAttribute);k.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Me=0;Me<J.locationSize;Me++)x(J.location+Me);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Me=0;Me<J.locationSize;Me++)I(J.location+Me,De/J.locationSize,we,Ie,De*Ne,De/J.locationSize*Me*Ne,We)}}else if(X!==void 0){let Ie=X[re];if(Ie!==void 0)switch(Ie.length){case 2:n.vertexAttrib2fv(J.location,Ie);break;case 3:n.vertexAttrib3fv(J.location,Ie);break;case 4:n.vertexAttrib4fv(J.location,Ie);break;default:n.vertexAttrib1fv(J.location,Ie)}}}}S()}function P(){B();for(let k in i){let Z=i[k];for(let z in Z){let q=Z[z];for(let K in q){let ne=q[K];for(let X in ne)f(ne[X].object),delete ne[X];delete q[K]}}delete i[k]}}function T(k){if(i[k.id]===void 0)return;let Z=i[k.id];for(let z in Z){let q=Z[z];for(let K in q){let ne=q[K];for(let X in ne)f(ne[X].object),delete ne[X];delete q[K]}}delete i[k.id]}function v(k){for(let Z in i){let z=i[Z];for(let q in z){let K=z[q];if(K[k.id]===void 0)continue;let ne=K[k.id];for(let X in ne)f(ne[X].object),delete ne[X];delete K[k.id]}}}function A(k){for(let Z in i){let z=i[Z],q=k.isInstancedMesh===!0?k.id:0,K=z[q];if(K!==void 0){for(let ne in K){let X=K[ne];for(let re in X)f(X[re].object),delete X[re];delete K[ne]}delete z[q],Object.keys(z).length===0&&delete i[Z]}}}function B(){N(),a=!0,s!==r&&(s=r,c(s.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:B,resetDefaultState:N,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:v,initAttributes:w,enableAttribute:x,disableUnusedAttributes:S}}function $b(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function Kb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Ai&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let A=v===ir&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Ti&&v!==ki&&!A&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(et("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:S,maxVaryings:I,maxFragmentUniforms:R,maxSamples:P,samples:T}}function jb(n){let e=this,t=null,i=0,r=!1,s=!1,a=new tr,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,w=d.clipIntersection,x=d.clipShadows,m=n.get(d);if(!r||g===null||g.length===0||s&&!x)s?f(null):c();else{let S=s?0:i,I=S*4,R=m.clippingState||null;l.value=R,R=f(g,u,I,p);for(let P=0;P!==I;++P)R[P]=t[P];m.clippingState=R,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let w=d!==null?d.length:0,x=null;if(w!==0){if(x=l.value,g!==!0||x===null){let m=p+w*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<m)&&(x=new Float32Array(m));for(let I=0,R=p;I!==w;++I,R+=4)a.copy(d[I]).applyMatrix4(S,o),a.normal.toArray(x,R),x[R+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}var eg=256,Qb=3,ew=20,yg=256,bg=16,tw=3,nw=new V,iw=new Lt,uu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=nw}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(iw));let x=new co(i,r,f);return x.position.copy(o),x.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=w,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eg,au(e))}_fromTexture(e,t){e.mapping===qr||e.mapping===Ms?this._setSize(e.image.length===0?eg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=hu(e,!1,!1),i=Math.log2(e)-Qb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rw(),this._integrationMaterial=sw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/bg);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tw)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yg*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aw());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function rw(){return mo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yg}u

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
	`)}function sw(){return mo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bg}},`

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
	`)}function aw(){return mo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ew}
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
	`)}function ow(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===ll||p===cl)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let w=new _l(g.height);return w.fromEquirectangularTexture(n,u),e.set(u,w),u.addEventListener("dispose",c),o(w.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===ll||p===cl,w=p===qr||p===Ms;if(g||w){let x=t.get(u),m=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new uu(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let S=u.image;return g&&S&&S.height>0||w&&S&&l(S)?(i===null&&(i=new uu(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,p){return p===ll?u.mapping=qr:p===cl&&(u.mapping=Ms),u}function l(u){let p=0,g=6;for(let w=0;w<g;w++)u[w]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function lw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&pr("WebGLRenderer: "+i+" extension not supported."),r}}}function cw(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);let w=s.get(g);w&&(e.remove(w),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),a.register(w,w.id,w),t.memory.geometries++),w}function f(g){let w=g.attributes;for(let x in w)e.update(w[x],n.ARRAY_BUFFER)}function d(g){let w=g.index,x=g.attributes.position,m=0;if(x===void 0)return;let S=w!==null?w.count:x.count-1,I=x.count>=65535?jo:Ko,R=new I(Math.ceil(S/3)*6,1),P=R.array;if(w!==null){let v=w.array;m=w.version;for(let A=0,B=0;A<S;A+=3){let N=v[A+0],k=v[A+1],Z=v[A+2];P[B++]=N,P[B++]=k,P[B++]=k,P[B++]=Z,P[B++]=Z,P[B++]=N}}else{m=x.version;for(let v=0,A=0;v<S;v+=3){let B=v+0,N=v+1,k=v+2;P[A++]=B,P[A++]=N,P[A++]=N,P[A++]=k,P[A++]=k,P[A++]=B}}R.version=m;let T=s.get(g);T&&e.remove(T),s.set(g,R)}function u(g){let w=s.get(g);if(w){let x=g.index;x!==null&&w.version<x.version&&d(g)}else d(g);return s.get(g)}function p(){for(let g in r){let w=r[g].deref();w!==void 0&&l(w)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function hw(n,e,t){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let w=0;for(let x=0;x<p;x++)w+=u[x];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function uw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fw(n,e,t){let i=new WeakMap,r=new jt;function s(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let B=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],I=0;p===!0&&(I=1),g===!0&&(I=2),w===!0&&(I=3);let R=o.attributes.position.count*I,P=1;R>e.maxTextureSize&&(P=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let T=new Float32Array(R*P*4*d),v=new Zo(T,R,P,d);v.type=ki,v.needsUpdate=!0;let A=I*4;for(let N=0;N<d;N++){let k=x[N],Z=m[N],z=S[N],q=R*P*4*N;for(let K=0;K<k.count;K++){let ne=K*A;p===!0&&(r.fromBufferAttribute(k,K),T[q+ne+0]=r.x,T[q+ne+1]=r.y,T[q+ne+2]=r.z,T[q+ne+3]=0),g===!0&&(r.fromBufferAttribute(Z,K),T[q+ne+4]=r.x,T[q+ne+5]=r.y,T[q+ne+6]=r.z,T[q+ne+7]=0),w===!0&&(r.fromBufferAttribute(z,K),T[q+ne+8]=r.x,T[q+ne+9]=r.y,T[q+ne+10]=r.z,T[q+ne+11]=z.itemSize===4?r.w:1)}}u={count:d,texture:v,size:new St(R,P)},i.set(o,u),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function dw(n,e,t,i,r){let s=new WeakMap;function a(c){let f=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function o(){s=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var pw={[xd]:"LINEAR_TONE_MAPPING",[vd]:"REINHARD_TONE_MAPPING",[_d]:"CINEON_TONE_MAPPING",[yd]:"ACES_FILMIC_TONE_MAPPING",[wd]:"AGX_TONE_MAPPING",[Sd]:"NEUTRAL_TONE_MAPPING",[bd]:"CUSTOM_TONE_MAPPING"};function mw(n,e,t,i,r,s){let a=new Si(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ui;f.setAttribute("position",new Oi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Oi([0,2,0,0,2,0],2));let d=new Wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(f,d),p=new yh(-1,1,1,-1,0,1),g=null,w=null,x=!1,m,S=null,I=[],R=!1,P=performance.now();this.setSize=function(T,v){a.setSize(T,v),o!==null&&o.setSize(T,v),l!==null&&l.setSize(T,v);for(let A=0;A<I.length;A++){let B=I[A];B.setSize&&B.setSize(T,v)}},this.setEffects=function(T){I=T,R=I.length>0&&I[0].isRenderPass===!0;let v=a.width,A=a.height;I.length>0&&o===null&&(o=new Si(v,A,{type:ir,depthBuffer:!1,stencilBuffer:!1}),l=new Si(v,A,{type:ir,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&I.some(N=>N.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new Hr(v,A),s===!0&&(c.format=br,c.type=ea)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let N=0;N<I.length;N++){let k=I[N];k.setSize&&k.setSize(v,A),B&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(T,v){if(x||T.toneMapping===_r&&I.length===0)return!1;if(S=v,v!==null){let A=v.width,B=v.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return R===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=_r,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,x=!0;let v=performance.now(),A=(v-P)/1e3;P=v;let B=a,N=o;for(let k=0;k<I.length;k++){let Z=I[k];Z.enabled!==!1&&(Z.render(T,N,B,A),Z.needsSwap!==!1&&(B=N,N=N===o?l:o))}if(g!==T.outputColorSpace||w!==T.toneMapping){g=T.outputColorSpace,w=T.toneMapping,d.defines={},_t.getTransfer(g)===Gt&&(d.defines.SRGB_TRANSFER="");let k=pw[w];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(S),T.render(u,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var wg=new Bn,Sg=new Hr(1,1),Mg=new tl(1),Tg=new Zo,Ag=new ah,Eg=new el,tg=[],ng=[],ig=new Float32Array(16),rg=new Float32Array(9),sg=new Float32Array(4);function go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=tg[r];if(s===void 0&&(s=new Float32Array(r),tg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function An(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function En(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function du(n,e){let t=ng[e];t===void 0&&(t=new Int32Array(e),ng[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2fv(this.addr,e),En(t,e)}}function vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;n.uniform3fv(this.addr,e),En(t,e)}}function _w(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4fv(this.addr,e),En(t,e)}}function yw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;sg.set(i),n.uniformMatrix2fv(this.addr,!1,sg),En(t,i)}}function bw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;rg.set(i),n.uniformMatrix3fv(this.addr,!1,rg),En(t,i)}}function ww(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(An(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(An(t,i))return;ig.set(i),n.uniformMatrix4fv(this.addr,!1,ig),En(t,i)}}function Sw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Mw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2iv(this.addr,e),En(t,e)}}function Tw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3iv(this.addr,e),En(t,e)}}function Aw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4iv(this.addr,e),En(t,e)}}function Ew(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;n.uniform2uiv(this.addr,e),En(t,e)}}function Cw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;n.uniform3uiv(this.addr,e),En(t,e)}}function Iw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;n.uniform4uiv(this.addr,e),En(t,e)}}function pu(n){return n.version===0&&(n.compareFunction=Fd,n.needsUpdate=!0),n}function Pw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=pu(Sg):s=wg,t.setTexture2D(e||s,r)}function Lw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ag,r)}function Dw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=pu(Mg):s=Eg,t.setTextureCube(e||s,r)}function Nw(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Tg,r)}function Uw(n){switch(n){case 5126:return gw;case 35664:return xw;case 35665:return vw;case 35666:return _w;case 35674:return yw;case 35675:return bw;case 35676:return ww;case 5124:case 35670:return Sw;case 35667:case 35671:return Mw;case 35668:case 35672:return Tw;case 35669:case 35673:return Aw;case 5125:return Ew;case 36294:return Rw;case 36295:return Cw;case 36296:return Iw;case 35678:case 36198:case 36298:case 36306:case 35682:return Pw;case 35679:case 36299:case 36307:return Lw;case 35680:case 36300:case 36308:case 36293:return Dw;case 36289:case 36303:case 36311:case 36292:return Nw}}function Fw(n,e){n.uniform1fv(this.addr,e)}function Ow(n,e){let t=go(e,this.size,2);n.uniform2fv(this.addr,t)}function kw(n,e){let t=go(e,this.size,3);n.uniform3fv(this.addr,t)}function Bw(n,e){let t=go(e,this.size,4);n.uniform4fv(this.addr,t)}function zw(n,e){let t=go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vw(n,e){let t=go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gw(n,e){let t=go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hw(n,e){n.uniform1iv(this.addr,e)}function Ww(n,e){n.uniform2iv(this.addr,e)}function qw(n,e){n.uniform3iv(this.addr,e)}function Xw(n,e){n.uniform4iv(this.addr,e)}function Yw(n,e){n.uniform1uiv(this.addr,e)}function Zw(n,e){n.uniform2uiv(this.addr,e)}function Jw(n,e){n.uniform3uiv(this.addr,e)}function $w(n,e){n.uniform4uiv(this.addr,e)}function Kw(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=pu(Sg):a=wg;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function jw(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ag,s[a])}function Qw(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pu(Mg):a=Eg;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function eS(n,e,t){let i=this.cache,r=e.length,s=du(t,r);An(i,s)||(n.uniform1iv(this.addr,s),En(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Tg,s[a])}function tS(n){switch(n){case 5126:return Fw;case 35664:return Ow;case 35665:return kw;case 35666:return Bw;case 35674:return zw;case 35675:return Vw;case 35676:return Gw;case 5124:case 35670:return Hw;case 35667:case 35671:return Ww;case 35668:case 35672:return qw;case 35669:case 35673:return Xw;case 5125:return Yw;case 36294:return Zw;case 36295:return Jw;case 36296:return $w;case 35678:case 36198:case 36298:case 36306:case 35682:return Kw;case 35679:case 36299:case 36307:return jw;case 35680:case 36300:case 36308:case 36293:return Qw;case 36289:case 36303:case 36311:case 36292:return eS}}var Kd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uw(t.type)}},jd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tS(t.type)}},Qd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},Zd=/(\w+)(\])?(\[|\.)?/g;function ag(n,e){n.seq.push(e),n.map[e.id]=e}function nS(n,e,t){let i=n.name,r=i.length;for(Zd.lastIndex=0;;){let s=Zd.exec(i),a=Zd.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ag(t,c===void 0?new Kd(o,n,e):new jd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Qd(o),ag(t,d)),t=d}}}var po=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);nS(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function og(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var iS=37297,rS=0;function sS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var lg=new tt;function aS(n){_t._getMatrix(lg,_t.workingColorSpace,n);let e=`mat3( ${lg.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case qo:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+sS(n.getShaderSource(e),o)}else return s}function oS(n,e){let t=aS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lS={[xd]:"Linear",[vd]:"Reinhard",[_d]:"Cineon",[yd]:"ACESFilmic",[wd]:"AgX",[Sd]:"Neutral",[bd]:"Custom"};function cS(n,e){let t=lS[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lu=new V;function hS(){_t.getLuminanceCoefficients(lu);let n=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function fS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vl(n){return n!==""}function hg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ug(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ep(n){return n.replace(pS,mS)}function mS(n,e){let t=mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ep(t)}var gS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(n){return n.replace(gS,xS)}function xS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function dg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var vS={[ol]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function _S(n){return vS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yS={[Ms]:"ENVMAP_MODE_REFRACTION"};function bS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wS={[gd]:"ENVMAP_BLENDING_MULTIPLY",[P0]:"ENVMAP_BLENDING_MIX",[L0]:"ENVMAP_BLENDING_ADD"};function SS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wS[n.combine]||"ENVMAP_BLENDING_NONE"}function MS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=_S(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=bS(t),d=SS(t),u=uS(t),p=fS(s),g=r.createProgram(),w,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vl).join(`
`),w.length>0&&(w+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(vl).join(`
`),x.length>0&&(x+=`
`)):(w=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),x=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?mt.tonemapping_pars_fragment:"",t.toneMapping!==_r?cS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,oS("linearToOutputTexel",t.outputColorSpace),hS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vl).join(`
`)),a=ep(a),a=hg(a,t),a=ug(a,t),o=ep(o),o=hg(o,t),o=ug(o,t),a=fg(a),o=fg(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,x=["#define varying in",t.glslVersion===As?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===As?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=m+w+a,I=m+x+o,R=og(r,r.VERTEX_SHADER,S),P=og(r,r.FRAGMENT_SHADER,I);r.attachShader(g,R),r.attachShader(g,P),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function T(N){if(n.debug.checkShaderErrors){let k=r.getProgramInfoLog(g)||"",Z=r.getShaderInfoLog(R)||"",z=r.getShaderInfoLog(P)||"",q=k.trim(),K=Z.trim(),ne=z.trim(),X=!0,re=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,R,P);else{let J=cg(r,R,"vertex"),se=cg(r,P,"fragment");$e("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+J+`
`+se)}else q!==""?et("WebGLProgram: Program Info Log:",q):(K===""||ne==="")&&(re=!1);re&&(N.diagnostics={runnable:X,programLog:q,vertexShader:{log:K,prefix:w},fragmentShader:{log:ne,prefix:x}})}r.deleteShader(R),r.deleteShader(P),v=new po(r,g),A=dS(r,g)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(g,iS)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rS++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=R,this.fragmentShader=P,this}var TS=0,tp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new np(e),t.set(e,i)),i}},np=class{constructor(e){this.id=TS++,this.code=e,this.usedTimes=0}};function AS(n){return n===Ts||n===pl||n===ml}function ES(n,e,t,i,r,s){let a=new ro,o=new tp,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,A,B,N,k,Z){let z=N.fog,q=k.geometry,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=e.get(v.envMap||K,ne),re=u[v.type],J=i.precision;v.precision!==null&&(J=i.getMaxPrecision(v.precision),J!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",J,"instead."));let se=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ie=se!==void 0?se.length:0,De=0;q.morphAttributes.position!==void 0&&(De=1),q.morphAttributes.normal!==void 0&&(De=2),q.morphAttributes.color!==void 0&&(De=3);let at,te,we,Ne;if(re){let Ae=Sr[re];at=Ae.vertexShader,te=Ae.fragmentShader}else{at=v.vertexShader,te=v.fragmentShader;let Ae=o.getVertexShaderStage(v),pt=o.getFragmentShaderStage(v);o.update(v,Ae,pt),we=Ae.id,Ne=pt.id}let We=n.getRenderTarget(),Me=n.state.buffers.depth.getReversed(),it=k.isInstancedMesh===!0,cn=k.isBatchedMesh===!0,Ze=!!v.map,Ft=!!v.matcap,qt=!!X,Tt=qt&&X.isPMREMTexture===!0,Fn=!!v.aoMap,hn=!!v.lightMap,Pi=!!v.bumpMap&&v.wireframe===!1,en=!!v.normalMap,Zi=!!v.displacementMap,On=!!v.emissiveMap,_i=!!v.metalnessMap,Li=!!v.roughnessMap,Di=v.anisotropy>0,O=v.clearcoat>0,Ni=v.diffuseRoughness>0,tn=v.dispersion>0,nn=v.retroreflectivity>0,ve=v.iridescence>0,Mn=v.sheen>0,Ke=v.transmission>0,rt=Di&&!!v.anisotropyMap,C=O&&!!v.clearcoatMap,y=O&&!!v.clearcoatNormalMap,G=O&&!!v.clearcoatRoughnessMap,le=Ni&&!!v.diffuseRoughnessMap,ie=ve&&!!v.iridescenceMap,ge=ve&&!!v.iridescenceThicknessMap,_e=Mn&&!!v.sheenColorMap,Q=Mn&&!!v.sheenRoughnessMap,ee=!!v.specularMap,xe=!!v.specularColorMap,Oe=!!v.specularIntensityMap,L=Ke&&!!v.transmissionMap,j=Ke&&!!v.thicknessMap,ce=!!v.gradientMap,pe=!!v.alphaMap,Se=v.alphaTest>0,Te=!!v.alphaHash,je=!!v.extensions,he=_r;v.toneMapped&&(We===null||We.isXRRenderTarget===!0)&&(he=n.toneMapping);let ht=Tt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ge={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:at,fragmentShader:te,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:J,batching:cn,batchingColor:cn&&k._colorsTexture!==null,instancing:it,instancingColor:it&&k.instanceColor!==null,instancingMorph:it&&k.morphTexture!==null,outputColorSpace:We===null?n.outputColorSpace:We.isXRRenderTarget===!0?We.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ze,matcap:Ft,envMap:qt,envMapMode:qt&&X.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?ht.length-1:null,envMapSize:Tt?ht[0].width:null,aoMap:Fn,lightMap:hn,bumpMap:Pi,normalMap:en,displacementMap:Zi,emissiveMap:On,normalMapObjectSpace:en&&v.normalMapType===U0,normalMapTangentSpace:en&&v.normalMapType===Dd,packedNormalMap:en&&v.normalMapType===Dd&&AS(v.normalMap.format),metalnessMap:_i,roughnessMap:Li,anisotropy:Di,anisotropyMap:rt,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:G,diffuseRoughness:Ni,diffuseRoughnessMap:le,dispersion:tn,retroreflection:nn,iridescence:ve,iridescenceMap:ie,iridescenceThicknessMap:ge,sheen:Mn,sheenColorMap:_e,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:xe,specularIntensityMap:Oe,transmission:Ke,transmissionMap:L,thicknessMap:j,gradientMap:ce,opaque:v.transparent===!1&&v.blending===uo&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:Se,alphaHash:Te,combine:v.combine,mapUv:Ze&&p(v.map.channel),aoMapUv:Fn&&p(v.aoMap.channel),lightMapUv:hn&&p(v.lightMap.channel),bumpMapUv:Pi&&p(v.bumpMap.channel),normalMapUv:en&&p(v.normalMap.channel),displacementMapUv:Zi&&p(v.displacementMap.channel),emissiveMapUv:On&&p(v.emissiveMap.channel),metalnessMapUv:_i&&p(v.metalnessMap.channel),roughnessMapUv:Li&&p(v.roughnessMap.channel),anisotropyMapUv:rt&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(v.sheenRoughnessMap.channel),specularMapUv:ee&&p(v.specularMap.channel),specularColorMapUv:xe&&p(v.specularColorMap.channel),specularIntensityMapUv:Oe&&p(v.specularIntensityMap.channel),transmissionMapUv:L&&p(v.transmissionMap.channel),thicknessMapUv:j&&p(v.thicknessMap.channel),alphaMapUv:pe&&p(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(en||Di),vertexNormals:!!q.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(Ze||pe),fog:!!z,useFog:v.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||q.attributes.normal===void 0&&en===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Me,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:De,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:he,decodeVideoTexture:Ze&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===Gt,decodeVideoTextureEmissive:On&&v.emissiveMap.isVideoTexture===!0&&_t.getTransfer(v.emissiveMap.colorSpace)===Gt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ii,flipSided:v.side===ni,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:je&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&v.extensions.multiDraw===!0||cn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function w(v){let A=[];if(v.shaderID?A.push(v.shaderID):(A.push(v.customVertexShaderID),A.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)A.push(B),A.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(A,v),m(A,v)),A.push(v.customProgramCacheKey),A.join()}function x(v,A){v.push(A.precision),v.push(A.outputColorSpace),v.push(A.envMapMode),v.push(A.envMapPMREM),v.push(A.envMapMaxLod),v.push(A.envMapSize),v.push(A.mapUv),v.push(A.alphaMapUv),v.push(A.lightMapUv),v.push(A.aoMapUv),v.push(A.bumpMapUv),v.push(A.normalMapUv),v.push(A.displacementMapUv),v.push(A.emissiveMapUv),v.push(A.metalnessMapUv),v.push(A.roughnessMapUv),v.push(A.anisotropyMapUv),v.push(A.clearcoatMapUv),v.push(A.clearcoatNormalMapUv),v.push(A.clearcoatRoughnessMapUv),v.push(A.diffuseRoughnessMapUv),v.push(A.iridescenceMapUv),v.push(A.iridescenceThicknessMapUv),v.push(A.sheenColorMapUv),v.push(A.sheenRoughnessMapUv),v.push(A.specularMapUv),v.push(A.specularColorMapUv),v.push(A.specularIntensityMapUv),v.push(A.transmissionMapUv),v.push(A.thicknessMapUv),v.push(A.combine),v.push(A.fogExp2),v.push(A.sizeAttenuation),v.push(A.morphTargetsCount),v.push(A.numSunLights),v.push(A.numDirLights),v.push(A.numPointLights),v.push(A.numSpotLights),v.push(A.numSpotLightMaps),v.push(A.numHemiLights),v.push(A.numRectAreaLights),v.push(A.numSunLightShadows),v.push(A.numDirLightShadows),v.push(A.numPointLightShadows),v.push(A.numSpotLightShadows),v.push(A.numSpotLightShadowsWithMaps),v.push(A.numLightProbeGrids),v.push(A.shadowMapType),v.push(A.toneMapping),v.push(A.numClippingPlanes),v.push(A.numClipIntersection),v.push(A.depthPacking)}function m(v,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function S(v){let A=u[v.type],B;if(A){let N=Sr[A];B=Z0.clone(N.uniforms)}else B=v.uniforms;return B}function I(v,A){let B=f.get(A);return B!==void 0?++B.usedTimes:(B=new MS(n,A,v,r),c.push(B),f.set(A,B)),B}function R(v){if(--v.usedTimes===0){let A=c.indexOf(v);c[A]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function P(v){o.remove(v)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:w,getUniforms:S,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:c,dispose:T}}function RS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function CS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function pg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,w,x,m){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:w,renderOrder:u.renderOrder,z:x,group:m},n[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=g,S.materialVariant=a(u),S.groupOrder=w,S.renderOrder=u.renderOrder,S.z=x,S.group=m),e++,S}function l(u,p,g,w,x,m,S){S.reversedDepth===!0&&(x=-x);let I=o(u,p,g,w,x,m);g.transmission>0?i.push(I):g.transparent===!0?r.push(I):t.push(I)}function c(u,p,g,w,x,m){let S=o(u,p,g,w,x,m);g.transmission>0?i.unshift(S):g.transparent===!0?r.unshift(S):t.unshift(S)}function f(u,p){t.length>1&&t.sort(u||CS),i.length>1&&i.sort(p||pg),r.length>1&&r.sort(p||pg)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:f}}function IS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new mg,n.set(i,[a])):r>=s.length?(a=new mg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function PS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Lt};break;case"SpotLight":t={position:new V,direction:new V,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":t={color:new Lt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function LS(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var DS=0;function NS(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function US(n){let e=new PS,t=LS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Bt,a=new Bt;function o(c){let f=0,d=0,u=0,p=0,g=0,w=0,x=0,m=0,S=0,I=0,R=0,P=0,T=0,v=0,A=0,B=0;c.sort(NS);for(let k=0,Z=c.length;k<Z;k++){let z=c[k],q=z.color,K=z.intensity,ne=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ts?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*K,d+=q.g*K,u+=q.b*K;else if(z.isSunLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[g]=se,i.sunShadowMap[g]=X;let Ie=J.getViewportCount();for(let De=0;De<Ie;De++)i.sunShadowMatrix[w+De]=J.getMatrix(De),i.sunShadowCascade[w+De]=J._cascadeData[De];w+=Ie,g++}i.sun[p]=re,p++}else if(z.isDirectionalLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.directionalShadow[x]=se,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=z.shadow.matrix,P++}i.directional[x]=re,x++}else if(z.isSpotLight){let re=e.get(z);re.position.setFromMatrixPosition(z.matrixWorld),re.color.copy(q).multiplyScalar(K),re.distance=ne,re.coneCos=Math.cos(z.angle),re.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),re.decay=z.decay,i.spot[S]=re;let J=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,J.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[S]=J.matrix,z.castShadow){let se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,i.spotShadow[S]=se,i.spotShadowMap[S]=X,v++}S++}else if(z.isRectAreaLight){let re=e.get(z);re.color.copy(q).multiplyScalar(K),re.halfWidth.set(z.width*.5,0,0),re.halfHeight.set(0,z.height*.5,0),i.rectArea[I]=re,I++}else if(z.isPointLight){let re=e.get(z);if(re.color.copy(z.color).multiplyScalar(z.intensity),re.distance=z.distance,re.decay=z.decay,z.castShadow){let J=z.shadow,se=t.get(z);se.shadowIntensity=J.intensity,se.shadowBias=J.bias,se.shadowNormalBias=J.normalBias,se.shadowRadius=J.radius,se.shadowMapSize=J.mapSize,se.shadowCameraNear=J.camera.near,se.shadowCameraFar=J.camera.far,i.pointShadow[m]=se,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=z.shadow.matrix,T++}i.point[m]=re,m++}else if(z.isHemisphereLight){let re=e.get(z);re.skyColor.copy(z.color).multiplyScalar(K),re.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[R]=re,R++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;(N.sunLength!==p||N.directionalLength!==x||N.pointLength!==m||N.spotLength!==S||N.rectAreaLength!==I||N.hemiLength!==R||N.numSunShadows!==g||N.numDirectionalShadows!==P||N.numPointShadows!==T||N.numSpotShadows!==v||N.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=x,i.spot.length=S,i.rectArea.length=I,i.point.length=m,i.hemi.length=R,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,N.sunLength=p,N.directionalLength=x,N.pointLength=m,N.spotLength=S,N.rectAreaLength=I,N.hemiLength=R,N.numSunShadows=g,N.numDirectionalShadows=P,N.numPointShadows=T,N.numSpotShadows=v,N.numSpotMaps=A,i.version=DS++)}function l(c,f){let d=0,u=0,p=0,g=0,w=0,x=0,m=f.matrixWorldInverse;for(let S=0,I=c.length;S<I;S++){let R=c[S];if(R.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),d++}else if(R.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),u++}else if(R.isSpotLight){let P=i.spot[g];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),g++}else if(R.isRectAreaLight){let P=i.rectArea[w];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(R.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),w++}else if(R.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),p++}else if(R.isHemisphereLight){let P=i.hemi[x];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function gg(n){let e=new US(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function FS(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new gg(n),e.set(r,[o])):s>=a.length?(o=new gg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var OS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kS=`uniform sampler2D shadow_pass;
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
}`,BS=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],zS=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],xg=new Bt,xl=new V,Jd=new V;function VS(n,e,t){let i=new $s,r=new St,s=new St,a=new jt,o=new lh,l=new ch,c={},f=t.maxTextureSize,d={[Ss]:ni,[ni]:Ss,[ii]:ii},u=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:OS,fragmentShader:kS}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new ui;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new nt(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ol;let m=this.type;this.render=function(T,v,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===f0&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ol);let B=n.getRenderTarget(),N=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Ks),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let z=m!==this.type;z&&v.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=T.length;q<K;q++){let ne=T[q],X=ne.shadow;if(X===void 0){et("WebGLShadowMap:",ne,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let re=X.getFrameExtents();r.multiply(re),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/re.x),r.x=s.x*re.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/re.y),r.y=s.y*re.y,X.mapSize.y=s.y));let J=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ho){if(ne.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Si(r.x,r.y,{format:Ts,type:ir,minFilter:kn,magFilter:kn,generateMipmaps:!1}),X.map.texture.name=ne.name+".shadowMap",X.map.depthTexture=new Hr(r.x,r.y,ki),X.map.depthTexture.name=ne.name+".shadowMapDepth",X.map.depthTexture.format=mr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on}else ne.isPointLight?(X.map=new _l(r.x),X.map.depthTexture=new tl(r.x,nr)):(X.map=new Si(r.x,r.y),X.map.depthTexture=new Hr(r.x,r.y,nr)),X.map.depthTexture.name=ne.name+".shadowMap",X.map.depthTexture.format=mr,this.type===ol?(X.map.depthTexture.compareFunction=J?Ud:Nd,X.map.depthTexture.minFilter=kn,X.map.depthTexture.magFilter=kn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=on,X.map.depthTexture.magFilter=on);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let se=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ne.isPointLight!==!0&&X.updateMatrices(ne,A);let Ie=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:A.layers;for(let De=0;De<se;De++){let at=X.getCamera(De);if(ne.isPointLight){let te=X.camera,we=X.matrix,Ne=ne.distance||te.far;Ne!==te.far&&(te.far=Ne,te.updateProjectionMatrix()),xl.setFromMatrixPosition(ne.matrixWorld),te.position.copy(xl),Jd.copy(te.position),Jd.add(BS[De]),te.up.copy(zS[De]),te.lookAt(Jd),te.updateMatrixWorld(),we.makeTranslation(-xl.x,-xl.y,-xl.z),xg.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),X._frustum.setFromProjectionMatrix(xg,te.coordinateSystem,te.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,De),n.clear();else{De===0&&(n.setRenderTarget(X.map),n.clear());let te=X.getViewport(De);a.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),Z.viewport(a)}i=X.getFrustum(De),R(v,A,at,ne,Ie,this.type)}X.isPointLightShadow!==!0&&this.type===ho&&S(X,A),X.needsUpdate=!1}m=this.type,x.needsUpdate=!1,n.setRenderTarget(B,N,k)};function S(T,v){let A=e.update(w);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Si(r.x,r.y,{format:Ts,type:ir}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(v,null,A,u,w,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(v,null,A,p,w,null)}function I(T,v,A,B){let N=null,k=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(k!==void 0)N=k;else if(N=A.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Z=N.uuid,z=v.uuid,q=c[Z];q===void 0&&(q={},c[Z]=q);let K=q[z];K===void 0&&(K=N.clone(),q[z]=K,v.addEventListener("dispose",P)),N=K}if(N.visible=v.visible,N.wireframe=v.wireframe,B===ho?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:d[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,A.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let Z=n.properties.get(N);Z.light=A}return N}function R(T,v,A,B,N,k){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&k===ho)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let q=e.update(T),K=T.material;if(Array.isArray(K)){let ne=q.groups;for(let X=0,re=ne.length;X<re;X++){let J=ne[X],se=K[J.materialIndex];if(se&&se.visible){let Ie=I(T,se,B,k);T.onBeforeShadow(n,T,v,A,q,Ie,J),n.renderBufferDirect(A,null,q,Ie,T,J),T.onAfterShadow(n,T,v,A,q,Ie,J)}}}else if(K.visible){let ne=I(T,K,B,k);T.onBeforeShadow(n,T,v,A,q,ne,null),n.renderBufferDirect(A,null,q,ne,T,null),T.onAfterShadow(n,T,v,A,q,ne,null)}}let z=T.children;for(let q=0,K=z.length;q<K;q++)R(z[q],v,A,B,N,k)}function P(T){T.target.removeEventListener("dispose",P);for(let A in c){let B=c[A],N=T.target.uuid;N in B&&(B[N].dispose(),delete B[N])}}}function GS(n,e){function t(){let L=!1,j=new jt,ce=null,pe=new jt(0,0,0,0);return{setMask:function(Se){ce!==Se&&!L&&(n.colorMask(Se,Se,Se,Se),ce=Se)},setLocked:function(Se){L=Se},setClear:function(Se,Te,je,he,ht){ht===!0&&(Se*=he,Te*=he,je*=he),j.set(Se,Te,je,he),pe.equals(j)===!1&&(n.clearColor(Se,Te,je,he),pe.copy(j))},reset:function(){L=!1,ce=null,pe.set(-1,0,0,0)}}}function i(){let L=!1,j=!1,ce=null,pe=null,Se=null;return{setReversed:function(Te){if(j!==Te){let je=e.get("EXT_clip_control");Te?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),j=Te;let he=Se;Se=null,this.setClear(he)}},getReversed:function(){return j},setTest:function(Te){Te?Me(n.DEPTH_TEST):it(n.DEPTH_TEST)},setMask:function(Te){ce!==Te&&!L&&(n.depthMask(Te),ce=Te)},setFunc:function(Te){if(j&&(Te=X0[Te]),pe!==Te){switch(Te){case Zc:n.depthFunc(n.NEVER);break;case Jc:n.depthFunc(n.ALWAYS);break;case $c:n.depthFunc(n.LESS);break;case eo:n.depthFunc(n.LEQUAL);break;case Kc:n.depthFunc(n.EQUAL);break;case jc:n.depthFunc(n.GEQUAL);break;case Qc:n.depthFunc(n.GREATER);break;case eh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Te}},setLocked:function(Te){L=Te},setClear:function(Te){Se!==Te&&(Se=Te,j&&(Te=1-Te),n.clearDepth(Te))},reset:function(){L=!1,ce=null,pe=null,Se=null,j=!1}}}function r(){let L=!1,j=null,ce=null,pe=null,Se=null,Te=null,je=null,he=null,ht=null;return{setTest:function(Ge){L||(Ge?Me(n.STENCIL_TEST):it(n.STENCIL_TEST))},setMask:function(Ge){j!==Ge&&!L&&(n.stencilMask(Ge),j=Ge)},setFunc:function(Ge,Ae,pt){(ce!==Ge||pe!==Ae||Se!==pt)&&(n.stencilFunc(Ge,Ae,pt),ce=Ge,pe=Ae,Se=pt)},setOp:function(Ge,Ae,pt){(Te!==Ge||je!==Ae||he!==pt)&&(n.stencilOp(Ge,Ae,pt),Te=Ge,je=Ae,he=pt)},setLocked:function(Ge){L=Ge},setClear:function(Ge){ht!==Ge&&(n.clearStencil(Ge),ht=Ge)},reset:function(){L=!1,j=null,ce=null,pe=null,Se=null,Te=null,je=null,he=null,ht=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],w=null,x=!1,m=null,S=null,I=null,R=null,P=null,T=null,v=null,A=new Lt(0,0,0),B=0,N=!1,k=null,Z=null,z=null,q=null,K=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,re=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=re>=1):J.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=re>=2);let se=null,Ie={},De=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),te=new jt().fromArray(De),we=new jt().fromArray(at);function Ne(L,j,ce,pe){let Se=new Uint8Array(4),Te=n.createTexture();n.bindTexture(L,Te),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ce;je++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(j+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Te}let We={};We[n.TEXTURE_2D]=Ne(n.TEXTURE_2D,n.TEXTURE_2D,1),We[n.TEXTURE_CUBE_MAP]=Ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),We[n.TEXTURE_2D_ARRAY]=Ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),We[n.TEXTURE_3D]=Ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Me(n.DEPTH_TEST),a.setFunc(eo),en(!1),Zi(ud),Me(n.CULL_FACE),hn(Ks);function Me(L){f[L]!==!0&&(n.enable(L),f[L]=!0)}function it(L){f[L]!==!1&&(n.disable(L),f[L]=!1)}function cn(L,j){return L===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[L]===j?!1:(n.bindFramebuffer(L,j),u[L]=j,!0)}function Ze(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),u[L]||null}function Ft(L,j){let ce=g,pe=!1;if(L){ce=p.get(j),ce===void 0&&(ce=[],p.set(j,ce));let Se=L.textures;if(ce.length!==Se.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,je=Se.length;Te<je;Te++)ce[Te]=n.COLOR_ATTACHMENT0+Te;ce.length=Se.length,pe=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,pe=!0);pe&&n.drawBuffers(ce)}function qt(L){return w!==L?(n.useProgram(L),w=L,!0):!1}let Tt={[Qs]:n.FUNC_ADD,[p0]:n.FUNC_SUBTRACT,[m0]:n.FUNC_REVERSE_SUBTRACT};Tt[g0]=n.MIN,Tt[x0]=n.MAX;let Fn={[v0]:n.ZERO,[_0]:n.ONE,[y0]:n.SRC_COLOR,[pd]:n.SRC_ALPHA,[A0]:n.SRC_ALPHA_SATURATE,[M0]:n.DST_COLOR,[w0]:n.DST_ALPHA,[b0]:n.ONE_MINUS_SRC_COLOR,[md]:n.ONE_MINUS_SRC_ALPHA,[T0]:n.ONE_MINUS_DST_COLOR,[S0]:n.ONE_MINUS_DST_ALPHA,[E0]:n.CONSTANT_COLOR,[R0]:n.ONE_MINUS_CONSTANT_COLOR,[C0]:n.CONSTANT_ALPHA,[I0]:n.ONE_MINUS_CONSTANT_ALPHA};function hn(L,j,ce,pe,Se,Te,je,he,ht,Ge){if(L===Ks){x===!0&&(it(n.BLEND),x=!1);return}if(x===!1&&(Me(n.BLEND),x=!0),L!==d0){if(L!==m||Ge!==N){if((S!==Qs||P!==Qs)&&(n.blendEquation(n.FUNC_ADD),S=Qs,P=Qs),Ge)switch(L){case uo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case js:n.blendFunc(n.ONE,n.ONE);break;case fd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",L);break}else switch(L){case uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case fd:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dd:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",L);break}I=null,R=null,T=null,v=null,A.set(0,0,0),B=0,m=L,N=Ge}return}Se=Se||j,Te=Te||ce,je=je||pe,(j!==S||Se!==P)&&(n.blendEquationSeparate(Tt[j],Tt[Se]),S=j,P=Se),(ce!==I||pe!==R||Te!==T||je!==v)&&(n.blendFuncSeparate(Fn[ce],Fn[pe],Fn[Te],Fn[je]),I=ce,R=pe,T=Te,v=je),(he.equals(A)===!1||ht!==B)&&(n.blendColor(he.r,he.g,he.b,ht),A.copy(he),B=ht),m=L,N=!1}function Pi(L,j){L.side===ii?it(n.CULL_FACE):Me(n.CULL_FACE);let ce=L.side===ni;j&&(ce=!ce),en(ce),L.blending===uo&&L.transparent===!1?hn(Ks):hn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);let pe=L.stencilWrite;o.setTest(pe),pe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_i(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Me(n.SAMPLE_ALPHA_TO_COVERAGE):it(n.SAMPLE_ALPHA_TO_COVERAGE)}function en(L){k!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),k=L)}function Zi(L){L!==h0?(Me(n.CULL_FACE),L!==Z&&(L===ud?n.cullFace(n.BACK):L===u0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):it(n.CULL_FACE),Z=L}function On(L){L!==z&&(X&&n.lineWidth(L),z=L)}function _i(L,j,ce){L?(Me(n.POLYGON_OFFSET_FILL),(q!==j||K!==ce)&&(q=j,K=ce,a.getReversed()&&(j=-j,ce=-ce),n.polygonOffset(j,ce))):it(n.POLYGON_OFFSET_FILL)}function Li(L){L?Me(n.SCISSOR_TEST):it(n.SCISSOR_TEST)}function Di(L){L===void 0&&(L=n.TEXTURE0+ne-1),se!==L&&(n.activeTexture(L),se=L)}function O(L,j,ce){ce===void 0&&(se===null?ce=n.TEXTURE0+ne-1:ce=se);let pe=Ie[ce];pe===void 0&&(pe={type:void 0,texture:void 0},Ie[ce]=pe),(pe.type!==L||pe.texture!==j)&&(se!==ce&&(n.activeTexture(ce),se=ce),n.bindTexture(L,j||We[L]),pe.type=L,pe.texture=j)}function Ni(){let L=Ie[se];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function tn(){try{n.compressedTexImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function nn(){try{n.compressedTexImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function ve(){try{n.texSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function Mn(){try{n.texSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function C(){try{n.texStorage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function y(){try{n.texStorage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function G(){try{n.texImage2D(...arguments)}catch(L){$e("WebGLState:",L)}}function le(){try{n.texImage3D(...arguments)}catch(L){$e("WebGLState:",L)}}function ie(L){return d[L]!==void 0?d[L]:n.getParameter(L)}function ge(L,j){d[L]!==j&&(n.pixelStorei(L,j),d[L]=j)}function _e(L){te.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function Q(L){we.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),we.copy(L))}function ee(L,j){let ce=c.get(j);ce===void 0&&(ce=new WeakMap,c.set(j,ce));let pe=ce.get(L);pe===void 0&&(pe=n.getUniformBlockIndex(j,L.name),n.uniformBlockBinding(j,pe,pe),ce.set(L,pe))}function xe(L,j,ce){let Se=c.get(j).get(L);l[Se]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ce),l[Se]=ce)}function Oe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},se=null,Ie={},u={},l={},p=new WeakMap,g=[],w=null,x=!1,m=null,S=null,I=null,R=null,P=null,T=null,v=null,A=new Lt(0,0,0),B=0,N=!1,k=null,Z=null,z=null,q=null,K=null,te.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Me,disable:it,bindFramebuffer:cn,getBoundFramebuffer:Ze,drawBuffers:Ft,useProgram:qt,setBlending:hn,setMaterial:Pi,setFlipSided:en,setCullFace:Zi,setLineWidth:On,setPolygonOffset:_i,setScissorTest:Li,activeTexture:Di,bindTexture:O,unbindTexture:Ni,compressedTexImage2D:tn,compressedTexImage3D:nn,texImage2D:G,texImage3D:le,pixelStorei:ge,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:xe,texStorage2D:C,texStorage3D:y,texSubImage2D:ve,texSubImage3D:Mn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:rt,scissor:_e,viewport:Q,reset:Oe}}function HS(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new St,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,w=new FinalizationRegistry(C=>g.delete(C)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return x?new OffscreenCanvas(C,y):Yo("canvas")}function S(C,y,G){let le=1,ie=rt(C);if((ie.width>G||ie.height>G)&&(le=G/Math.max(ie.width,ie.height)),le<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(le*ie.width),_e=Math.floor(le*ie.height);u===void 0&&(u=m(ge,_e));let Q=y?m(ge,_e):u;return Q.width=ge,Q.height=_e,Q.getContext("2d").drawImage(C,0,0,ge,_e),et("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ge+"x"+_e+")."),Q}else return"data"in C&&et("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),C;return C}function I(C){return C.type===ki&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function R(C){n.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,y,G,le,ie,ge=!1){if(C!==null){if(n[C]!==void 0)return n[C];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let _e;le&&(_e=e.get("EXT_texture_norm16"),_e||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=y;if(y===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.R16_EXT),G===n.SHORT&&_e&&(Q=_e.R16_SNORM_EXT)),y===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),y===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RG16_EXT),G===n.SHORT&&_e&&(Q=_e.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),y===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),y===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),y===n.RGB&&(G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGB16_EXT),G===n.SHORT&&_e&&(Q=_e.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),y===n.RGBA){let ee=ge?qo:_t.getTransfer(ie);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=ee===Gt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&_e&&(Q=_e.RGBA16_EXT),G===n.SHORT&&_e&&(Q=_e.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(C,y){let G;return C?y===null||y===nr||y===ea?G=n.DEPTH24_STENCIL8:y===ki?G=n.DEPTH32F_STENCIL8:y===fo&&(G=n.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===nr||y===ea?G=n.DEPTH_COMPONENT24:y===ki?G=n.DEPTH_COMPONENT32F:y===fo&&(G=n.DEPTH_COMPONENT16),G}function A(C,y){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==kn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function B(C){let y=new WeakRef(C);i.get(C).__ref=y,g.add(y),w.register(C,y,y)}function N(C){let y=i.get(C).__ref;y!==void 0&&(g.delete(y),w.unregister(y))}function k(C){z(C.target)}function Z(C){q(C.target)}function z(C){C.removeEventListener("dispose",k),N(C),ne(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function q(C){C.removeEventListener("dispose",Z),N(C),re(C)}function K(){for(let C of g){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?q(y):z(y))}g.clear(),d.clear()}function ne(C){let y=i.get(C);if(y.__webglInit===void 0)return;let G=C.source,le=p.get(G);if(le){let ie=le[y.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&X(C),Object.keys(le).length===0&&p.delete(G)}i.remove(C)}function X(C){let y=i.get(C);n.deleteTexture(y.__webglTexture);let G=C.source,le=p.get(G);delete le[y.__cacheKey],a.memory.textures--}function re(C){let y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&z(G),C.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(y.__webglFramebuffer[ie]))for(let ge=0;ge<y.__webglFramebuffer[ie].length;ge++)n.deleteFramebuffer(y.__webglFramebuffer[ie][ge]);else n.deleteFramebuffer(y.__webglFramebuffer[ie]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ie])}else{if(Array.isArray(y.__webglFramebuffer))for(let ie=0;ie<y.__webglFramebuffer.length;ie++)n.deleteFramebuffer(y.__webglFramebuffer[ie]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ie=0;ie<y.__webglColorRenderbuffer.length;ie++)y.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ie]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let le=C.textures;for(let ie=0,ge=le.length;ie<ge;ie++){let _e=i.get(le[ie]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),a.memory.textures--),i.remove(le[ie])}i.remove(C)}let J=0;function se(){J=0}function Ie(){return J}function De(C){J=C}function at(){let C=J;return C>=r.maxTextures&&et("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,C}function te(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function we(C,y){let G=i.get(C);if(C.isVideoTexture&&Mn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let le=C.image;if(le===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{hn(G,C,y);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+y)}function Ne(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){hn(G,C,y);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+y)}function We(C,y){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){hn(G,C,y);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+y)}function Me(C,y){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Pi(G,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+y)}let it={[to]:n.REPEAT,[dr]:n.CLAMP_TO_EDGE,[th]:n.MIRRORED_REPEAT},cn={[on]:n.NEAREST,[Sh]:n.NEAREST_MIPMAP_NEAREST,[Td]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[D0]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},Ze={[O0]:n.NEVER,[Fd]:n.ALWAYS,[k0]:n.LESS,[Nd]:n.LEQUAL,[B0]:n.EQUAL,[Ud]:n.GEQUAL,[z0]:n.GREATER,[V0]:n.NOTEQUAL};function Ft(C,y){let G=y.magFilter,le=y.minFilter;if(y.type===ki&&y.format!==mr&&y.format!==br&&e.has("OES_texture_float_linear")===!1&&((G!==on||le!==on&&le!==Sh)&&pr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=on,le=le!==on&&le!==kn&&y.mipmaps.length>0?Sh:on),n.texParameteri(C,n.TEXTURE_WRAP_S,it[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,it[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,it[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,cn[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,cn[le]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ze[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===on||y.minFilter!==Td&&y.minFilter!==yr||y.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function qt(C,y){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",k),B(y));let le=y.source,ie=p.get(le);ie===void 0&&(ie={},p.set(le,ie));let ge=te(y);if(ge!==C.__cacheKey){ie[ge]===void 0&&(ie[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ie[ge].usedTimes++;let _e=ie[C.__cacheKey];_e!==void 0&&(ie[C.__cacheKey].usedTimes--,_e.usedTimes===0&&X(y)),C.__cacheKey=ge,C.__webglTexture=ie[ge].texture}return G}function Tt(C,y,G){return Math.floor(Math.floor(C/G)/y)}function Fn(C,y,G,le){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,G,le,y.data);else{ge.sort((Oe,L)=>Oe.start-L.start);let _e=0;for(let Oe=1;Oe<ge.length;Oe++){let L=ge[_e],j=ge[Oe],ce=L.start+L.count,pe=Tt(j.start,y.width,4),Se=Tt(L.start,y.width,4);j.start<=ce+1&&pe===Se&&Tt(j.start+j.count-1,y.width,4)===pe?L.count=Math.max(L.count,j.start+j.count-L.start):(++_e,ge[_e]=j)}ge.length=_e+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ee=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Oe=0,L=ge.length;Oe<L;Oe++){let j=ge[Oe],ce=Math.floor(j.start/4),pe=Math.ceil(j.count/4),Se=ce%y.width,Te=Math.floor(ce/y.width),je=pe,he=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te),t.texSubImage2D(n.TEXTURE_2D,0,Se,Te,je,he,G,le,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function hn(C,y,G){let le=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(le=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(le=n.TEXTURE_3D);let ie=qt(C,y),ge=y.source;t.bindTexture(le,C.__webglTexture,n.TEXTURE0+G);let _e=i.get(ge);if(ge.version!==_e.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let he=_t.getPrimaries(_t.workingColorSpace),ht=y.colorSpace===Bi?null:_t.getPrimaries(y.colorSpace),Ge=y.colorSpace===Bi||he===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=S(y.image,!1,r.maxTextureSize);ee=Ke(y,ee);let xe=s.convert(y.format,y.colorSpace),Oe=s.convert(y.type),L=T(y.internalFormat,xe,Oe,y.normalized,y.colorSpace,y.isVideoTexture);Ft(le,y);let j,ce=y.mipmaps,pe=y.isVideoTexture!==!0,Se=_e.__version===void 0||ie===!0,Te=ge.dataReady,je=A(y,ee);if(y.isDepthTexture)L=v(y.format===br,y.type),Se&&(pe?t.texStorage2D(n.TEXTURE_2D,1,L,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,L,ee.width,ee.height,0,xe,Oe,null));else if(y.isDataTexture)if(ce.length>0){pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,L,ce[0].width,ce[0].height);for(let he=0,ht=ce.length;he<ht;he++)j=ce[he],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,xe,Oe,j.data):t.texImage2D(n.TEXTURE_2D,he,L,j.width,j.height,0,xe,Oe,j.data);y.generateMipmaps=!1}else pe?(Se&&t.texStorage2D(n.TEXTURE_2D,je,L,ee.width,ee.height),Te&&Fn(y,ee,xe,Oe)):t.texImage2D(n.TEXTURE_2D,0,L,ee.width,ee.height,0,xe,Oe,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pe&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,L,ce[0].width,ce[0].height,ee.depth);for(let he=0,ht=ce.length;he<ht;he++)if(j=ce[he],y.format!==Ai)if(xe!==null)if(pe){if(Te)if(y.layerUpdates.size>0){let Ge=Gd(j.width,j.height,y.format,y.type);for(let Ae of y.layerUpdates){let pt=j.data.subarray(Ae*Ge/j.data.BYTES_PER_ELEMENT,(Ae+1)*Ge/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,Ae,j.width,j.height,1,xe,pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,xe,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,he,L,j.width,j.height,ee.depth,0,j.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,he,0,0,0,j.width,j.height,ee.depth,xe,Oe,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,he,L,j.width,j.height,ee.depth,0,xe,Oe,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pe&&Se&&t.texStorage2D(n.TEXTURE_2D,je,L,ce[0].width,ce[0].height);for(let he=0,ht=ce.length;he<ht;he++)j=ce[he],y.format!==Ai?xe!==null?pe?Te&&t.compressedTexSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,xe,j.data):t.compressedTexImage2D(n.TEXTURE_2D,he,L,j.width,j.height,0,j.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,j.width,j.height,xe,Oe,j.data):t.texImage2D(n.TEXTURE_2D,he,L,j.width,j.height,0,xe,Oe,j.data)}else if(y.isDataArrayTexture)if(pe){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,je,L,ee.width,ee.height,ee.depth),Te)if(y.layerUpdates.size>0){let he=Gd(ee.width,ee.height,y.format,y.type);for(let ht of y.layerUpdates){let Ge=ee.data.subarray(ht*he/ee.data.BYTES_PER_ELEMENT,(ht+1)*he/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ht,ee.width,ee.height,1,xe,Oe,Ge)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,xe,Oe,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,L,ee.width,ee.height,ee.depth,0,xe,Oe,ee.data);else if(y.isData3DTexture)pe?(Se&&t.texStorage3D(n.TEXTURE_3D,je,L,ee.width,ee.height,ee.depth),Te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,xe,Oe,ee.data)):t.texImage3D(n.TEXTURE_3D,0,L,ee.width,ee.height,ee.depth,0,xe,Oe,ee.data);else if(y.isFramebufferTexture){if(Se)if(pe)t.texStorage2D(n.TEXTURE_2D,je,L,ee.width,ee.height);else{let he=ee.width,ht=ee.height;for(let Ge=0;Ge<je;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,L,he,ht,0,xe,Oe,null),he>>=1,ht>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let he=n.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==he){he.appendChild(ee),d.add(y),he.onpaint=pt=>{let bn=pt.changedElements;for(let Ji of d)bn.includes(Ji.image)&&(Ji.needsUpdate=!0)},he.requestPaint();return}let ht;try{ht=he.getElementImageDefaultSize(ee)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;he.requestPaint();return}let Ge=Math.ceil(ht.width),Ae=Math.ceil(ht.height);if(Ge===0||Ae===0)return;(Se||C.__width!==Ge||C.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ge,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Ge,C.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ee,{width:Ge,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(pe&&Se){let he=rt(ce[0]);t.texStorage2D(n.TEXTURE_2D,je,L,he.width,he.height)}for(let he=0,ht=ce.length;he<ht;he++)j=ce[he],pe?Te&&t.texSubImage2D(n.TEXTURE_2D,he,0,0,xe,Oe,j):t.texImage2D(n.TEXTURE_2D,he,L,xe,Oe,j);y.generateMipmaps=!1}else if(pe){if(Se){let he=rt(ee);t.texStorage2D(n.TEXTURE_2D,je,L,he.width,he.height)}Te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Oe,ee)}else t.texImage2D(n.TEXTURE_2D,0,L,xe,Oe,ee);I(y)&&y.mipmapsAutoUpdate===!0&&R(le),_e.__version=ge.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Pi(C,y,G){if(y.image.length!==6)return;let le=qt(C,y),ie=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ge=i.get(ie);if(ie.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+G);let _e=_t.getPrimaries(_t.workingColorSpace),Q=y.colorSpace===Bi?null:_t.getPrimaries(y.colorSpace),ee=y.colorSpace===Bi||_e===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let xe=y.isCompressedTexture||y.image[0].isCompressedTexture,Oe=y.image[0]&&y.image[0].isDataTexture,L=[];for(let Ae=0;Ae<6;Ae++)!xe&&!Oe?L[Ae]=S(y.image[Ae],!0,r.maxCubemapSize):L[Ae]=Oe?y.image[Ae].image:y.image[Ae],L[Ae]=Ke(y,L[Ae]);let j=L[0],ce=s.convert(y.format,y.colorSpace),pe=s.convert(y.type),Se=T(y.internalFormat,ce,pe,y.normalized,y.colorSpace),Te=y.isVideoTexture!==!0,je=ge.__version===void 0||le===!0,he=ie.dataReady,ht=A(y,j);Ft(n.TEXTURE_CUBE_MAP,y);let Ge;if(y.isDepthTexture){if(Se=v(y.format===br,y.type),je)if(Te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,j.width,j.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,j.width,j.height,0,ce,pe,null)}else if(xe){Te&&je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Se,j.width,j.height);for(let Ae=0;Ae<6;Ae++){Ge=L[Ae].mipmaps;for(let pt=0;pt<Ge.length;pt++){let bn=Ge[pt];y.format!==Ai?ce!==null?Te?he&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,bn.width,bn.height,ce,bn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,Se,bn.width,bn.height,0,bn.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,0,0,bn.width,bn.height,ce,pe,bn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt,Se,bn.width,bn.height,0,ce,pe,bn.data)}}}else{if(Ge=y.mipmaps,Te&&je){Ge.length>0&&ht++;let Ae=rt(L[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ht,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Oe){Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,L[Ae].width,L[Ae].height,ce,pe,L[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,L[Ae].width,L[Ae].height,0,ce,pe,L[Ae].data);for(let pt=0;pt<Ge.length;pt++){let Ji=Ge[pt].image[Ae].image;Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,Ji.width,Ji.height,ce,pe,Ji.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,Se,Ji.width,Ji.height,0,ce,pe,Ji.data)}}else{Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ce,pe,L[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,ce,pe,L[Ae]);for(let pt=0;pt<Ge.length;pt++){let bn=Ge[pt];Te?he&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,0,0,ce,pe,bn.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,pt+1,Se,ce,pe,bn.image[Ae])}}}I(y)&&y.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),ge.__version=ie.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function en(C,y,G,le,ie,ge){let _e=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),ee=T(G.internalFormat,_e,Q,G.normalized,G.colorSpace),xe=i.get(y),Oe=i.get(G);if(Oe.__renderTarget=y,!xe.__hasExternalTextures){let L=Math.max(1,y.width>>ge),j=Math.max(1,y.height>>ge);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,ge,ee,L,j,y.depth,0,_e,Q,null):t.texImage2D(ie,ge,ee,L,j,0,_e,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,ie,Oe.__webglTexture,0,nn(y)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,le,ie,Oe.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Zi(C,y,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){let le=y.depthTexture,ie=le&&le.isDepthTexture?le.type:null,ge=v(y.stencilBuffer,ie),_e=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(y),ge,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(y),ge,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ge,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,C)}else{let le=y.textures;for(let ie=0;ie<le.length;ie++){let ge=le[ie],_e=s.convert(ge.format,ge.colorSpace),Q=s.convert(ge.type),ee=T(ge.internalFormat,_e,Q,ge.normalized,ge.colorSpace);ve(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(y),ee,y.width,y.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(y),ee,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ee,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function On(C,y,G){let le=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(y.depthTexture);ie.__renderTarget=y;let ge=le?y.depthTexture.image[0]:y.depthTexture.image;(!ie.__webglTexture||ge.width!==y.width||ge.height!==y.height)&&(ge.width=y.width,ge.height=y.height,y.depthTexture.needsUpdate=!0),le?Me(y.depthTexture,0):we(y.depthTexture,0);let _e=ie.__webglTexture,Q=nn(y),ee=le?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,xe=y.depthTexture.format===br?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===mr)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,_e,0);else if(y.depthTexture.format===br)ve(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,ee,_e,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,xe,ee,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _i(C){let y=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let le=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),le){let ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=le}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let le=0;le<6;le++)On(y.__webglFramebuffer[le],C,le);else C.texture.mipmaps.length>0?On(y.__webglFramebuffer[0],C,0):On(y.__webglFramebuffer,C,0);else if(G){y.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[le]),y.__webglDepthbuffer[le]===void 0)y.__webglDepthbuffer[le]=n.createRenderbuffer(),Zi(y.__webglDepthbuffer[le],C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer[le];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),Zi(y.__webglDepthbuffer,C,!1);else{let ie=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Li(C,y,G){let le=i.get(C);y!==void 0&&en(le.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&_i(C)}function Di(C){let y=C.texture,G=i.get(C),le=i.get(y);C.addEventListener("dispose",Z),B(C);let ie=C.textures,ge=C.isWebGLCubeRenderTarget===!0,_e=ie.length>1;if(_e||(le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture()),le.__version=y.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let ee=0;ee<y.mipmaps.length;ee++)G.__webglFramebuffer[Q][ee]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(y.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<y.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(_e)for(let Q=0,ee=ie.length;Q<ee;Q++){let xe=i.get(ie[Q]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ve(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<ie.length;Q++){let ee=ie[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let xe=s.convert(ee.format,ee.colorSpace),Oe=s.convert(ee.type),L=T(ee.internalFormat,xe,Oe,ee.normalized,ee.colorSpace,C.isXRRenderTarget===!0),j=nn(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,L,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Zi(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,y);for(let Q=0;Q<6;Q++)if(y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)en(G.__webglFramebuffer[Q][ee],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else en(G.__webglFramebuffer[Q],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);I(y)?R(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let Q=0,ee=ie.length;Q<ee;Q++){let xe=ie[Q],Oe=i.get(xe),L=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(L,Oe.__webglTexture),Ft(L,xe),en(G.__webglFramebuffer,C,xe,n.COLOR_ATTACHMENT0+Q,L,0),I(xe)&&R(L)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,le.__webglTexture),Ft(Q,y),y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)en(G.__webglFramebuffer[ee],C,y,n.COLOR_ATTACHMENT0,Q,ee);else en(G.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,Q,0);I(y)?R(Q):y.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&_i(C)}function O(C){let y=C.textures;for(let G=0,le=y.length;G<le;G++){let ie=y[G];if(I(ie)&&ie.mipmapsAutoUpdate===!0){let ge=P(C),_e=i.get(ie).__webglTexture;t.bindTexture(ge,_e),R(ge),t.unbindTexture()}}}let Ni=[];function tn(C){if(C.samples>0){if(ve(C)===!1){let y=C.textures,G=C.width,le=C.height,ie=n.COLOR_BUFFER_BIT,ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(C),Q=y.length>1;if(Q)for(let xe=0;xe<y.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let xe=0;xe<y.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Oe=i.get(y[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Oe,0)}n.blitFramebuffer(0,0,G,le,0,0,G,le,ie,n.NEAREST),l===!0&&(Ni.length=0,Ni.push(n.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Ni.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ni))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let xe=0;xe<y.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,_e.__webglColorRenderbuffer[xe]);let Oe=i.get(y[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,Oe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function nn(C){return Math.min(r.maxSamples,C.samples)}function ve(C){let y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Mn(C){let y=a.render.frame;f.get(C)!==y&&(f.set(C,y),C.update())}function Ke(C,y){let G=C.colorSpace,le=C.format,ie=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==Ys&&G!==Bi&&(_t.getTransfer(G)===Gt?(le!==Ai||ie!==Ti)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",G)),y}function rt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=at,this.resetTextureUnits=se,this.getTextureUnits=Ie,this.setTextureUnits=De,this.setTexture2D=we,this.setTexture2DArray=Ne,this.setTexture3D=We,this.setTextureCube=Me,this.rebindTextures=Li,this.setupRenderTarget=Di,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=_i,this.setupFrameBufferTexture=en,this.useMultisampledRTT=ve,this.dispose=K}function WS(n,e){function t(i,r=Bi){let s,a=_t.getTransfer(r);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ah)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ad)return n.BYTE;if(i===Ed)return n.SHORT;if(i===fo)return n.UNSIGNED_SHORT;if(i===Mh)return n.INT;if(i===nr)return n.UNSIGNED_INT;if(i===ki)return n.FLOAT;if(i===ir)return n.HALF_FLOAT;if(i===Id)return n.ALPHA;if(i===Pd)return n.RGB;if(i===Ai)return n.RGBA;if(i===mr)return n.DEPTH_COMPONENT;if(i===br)return n.DEPTH_STENCIL;if(i===Ld)return n.RED;if(i===Eh)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ch)return n.RGBA_INTEGER;if(i===hl||i===ul||i===fl||i===dl)if(a===Gt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===hl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===hl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ul)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===dl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ih||i===Ph||i===Lh||i===Dh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ih)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ph)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nh||i===Uh||i===Fh||i===Oh||i===kh||i===pl||i===Bh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nh||i===Uh)return a===Gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oh)return s.COMPRESSED_R11_EAC;if(i===kh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===pl)return s.COMPRESSED_RG11_EAC;if(i===Bh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zh||i===Vh||i===Gh||i===Hh||i===Wh||i===qh||i===Xh||i===Yh||i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$h)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qh)return a===Gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eu||i===tu||i===nu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===eu)return a===Gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===iu||i===ru||i===ml||i===su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===iu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ml)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ea?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var qS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XS=`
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

}`,ip=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new nl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new vr({vertexShader:qS,fragmentShader:XS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new il(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rp=class extends gr{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,g=null,w=typeof XRWebGLBinding<"u",x=new ip,m={},S=t.getContextAttributes(),I=null,R=null,P=[],T=[],v=new St,A=null,B=null,N=new ti;N.viewport=new jt;let k=new ti;k.viewport=new jt;let Z=[N,k],z=new bh,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=P[te];return we===void 0&&(we=new so,P[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=P[te];return we===void 0&&(we=new so,P[te]=we),we.getGripSpace()},this.getHand=function(te){let we=P[te];return we===void 0&&(we=new so,P[te]=we),we.getHandSpace()};function ne(te){let we=T.indexOf(te.inputSource);if(we===-1)return;let Ne=P[we];Ne!==void 0&&(Ne.update(te.inputSource,te.frame,c||a),Ne.dispatchEvent({type:te.type,data:te.inputSource}))}function X(){r.removeEventListener("select",ne),r.removeEventListener("selectstart",ne),r.removeEventListener("selectend",ne),r.removeEventListener("squeeze",ne),r.removeEventListener("squeezestart",ne),r.removeEventListener("squeezeend",ne),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",re);for(let te=0;te<P.length;te++){let we=T[te];we!==null&&(T[te]=null,P[te].disconnect(we))}q=null,K=null,x.reset();for(let te in m)delete m[te];if(e.setRenderTarget(I),p=null,u=null,d=null,r=null,R=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),B!==null){let te=B.camera;te.fov=B.fov,te.zoom=B.zoom,te.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){o=te,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&w&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",ne),r.addEventListener("selectstart",ne),r.addEventListener("selectend",ne),r.addEventListener("squeeze",ne),r.addEventListener("squeezestart",ne),r.addEventListener("squeezeend",ne),r.addEventListener("end",X),r.addEventListener("inputsourceschange",re),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ne=null,We=null,Me=null;S.depth&&(Me=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ne=S.stencil?br:mr,We=S.stencil?ea:nr);let it={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(it),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new Si(u.textureWidth,u.textureHeight,{format:Ai,type:Ti,depthTexture:new Hr(u.textureWidth,u.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Ne),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ne={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new Si(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),at.setContext(r),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function re(te){for(let we=0;we<te.removed.length;we++){let Ne=te.removed[we],We=T.indexOf(Ne);We>=0&&(T[We]=null,P[We].disconnect(Ne))}for(let we=0;we<te.added.length;we++){let Ne=te.added[we],We=T.indexOf(Ne);if(We===-1){for(let it=0;it<P.length;it++)if(it>=T.length){T.push(Ne),We=it;break}else if(T[it]===null){T[it]=Ne,We=it;break}if(We===-1)break}let Me=P[We];Me&&Me.connect(Ne)}}function J(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let we=te.near,Ne=te.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(Ne=x.depthFar)),z.near=k.near=N.near=we,z.far=k.far=N.far=Ne,(q!==z.near||K!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,K=z.far),z.layers.mask=te.layers.mask|6,N.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let We=te.parent,Me=z.cameras;J(z,We);for(let it=0;it<Me.length;it++)J(Me[it],We);z.projectionMatrix.copy(N.projectionMatrix),z.projectionMatrixInverse.copy(N.projectionMatrixInverse),B===null&&te.isPerspectiveCamera&&(B={camera:te,fov:te.fov,zoom:te.zoom}),se(te,z,We)};function se(te,we,Ne){Ne===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Ne.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ih*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(te){l=te,u!==null&&(u.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(te){return m[te]};let Ie=null;function De(te,we){if(f=we.getViewerPose(c||a),g=we,f!==null){let Ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(R,p.framebuffer),e.setRenderTarget(R));let We=!1;Ne.length!==z.cameras.length&&(z.cameras.length=0,We=!0);for(let Ze=0;Ze<Ne.length;Ze++){let Ft=Ne[Ze],qt=null;if(p!==null)qt=p.getViewport(Ft);else{let Fn=d.getViewSubImage(u,Ft);qt=Fn.viewport,Ze===0&&(e.setRenderTargetTextures(R,Fn.colorTexture,Fn.depthStencilTexture),e.setRenderTarget(R))}let Tt=Z[Ze];Tt===void 0&&(Tt=new ti,Tt.layers.enable(Ze),Tt.viewport=new jt,Z[Ze]=Tt),Tt.matrix.fromArray(Ft.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Ft.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(qt.x,qt.y,qt.width,qt.height),Ze===0&&(z.matrix.copy(Tt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),We===!0&&z.cameras.push(Tt)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){d=i.getBinding();let Ze=d.getDepthInformation(Ne[0]);Ze&&Ze.isValid&&Ze.texture&&x.init(Ze,r.renderState)}if(Me&&Me.includes("camera-access")&&w){e.state.unbindTexture(),d=i.getBinding();for(let Ze=0;Ze<Ne.length;Ze++){let Ft=Ne[Ze].camera;if(Ft){let qt=m[Ft];qt||(qt=new nl,m[Ft]=qt);let Tt=d.getCameraImage(Ft);qt.sourceTexture=Tt}}}}for(let Ne=0;Ne<P.length;Ne++){let We=T[Ne],Me=P[Ne];We!==null&&Me!==void 0&&Me.update(We,we,c||a)}Ie&&Ie(te,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),g=null}let at=new vg;at.setAnimationLoop(De),this.setAnimationLoop=function(te){Ie=te},this.dispose=function(){}}},YS=new Bt,Rg=new tt;Rg.set(-1,0,0,0,1,0,0,0,1);function ZS(n,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function i(x,m){m.color.getRGB(x.fogColor.value,Bd(n)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,S,I,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),d(x,m)):m.isMeshPhongMaterial?(s(x,m),f(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),u(x,m),m.isMeshPhysicalMaterial&&p(x,m,R)):m.isMeshMatcapMaterial?(s(x,m),g(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),w(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,S,I):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===ni&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===ni&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let S=e.get(m),I=S.envMap,R=S.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(YS.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Rg),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,S,I){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*S,x.scale.value=I*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function d(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function u(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function p(x,m,S){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,m){m.matcap&&(x.matcap.value=m.matcap)}function w(x,m){let S=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function JS(n,e,t,i){let r={},s={};function a(S,I){let R=I.program;i.uniformBlockBinding(S,R,r[S.id])}function o(S,I){let R=r[S.id];R===void 0&&(g(S),R=l(S),r[S.id]=R,S.addEventListener("dispose",x));let P=I.program;i.updateUBOMapping(S,P);let T=e.render.frame;s[S.id]!==T&&(c(S),s[S.id]=T)}function l(S){let I=n.createBuffer(),R=S.__size,P=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(S){let I=r[S.id],R=S.uniforms,P=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,v=R.length;T<v;T++){let A=R[T];if(Array.isArray(A))for(let B=0,N=A.length;B<N;B++)f(A[B],T,B,P);else f(A,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,I,R,P){if(u(S,I,R,P)===!0){let T=S.__offset,v=S.value;if(Array.isArray(v)){let A=0;for(let B=0;B<v.length;B++){let N=v[B],k=w(N,!0);d(N,S.__data,A),A+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,S.__data)}}function d(S,I,R){typeof S=="number"||typeof S=="boolean"?I[R]=S:S.isMatrix3?(I[R]=S.elements[0],I[R+1]=S.elements[1],I[R+2]=S.elements[2],I[R+3]=0,I[R+4]=S.elements[3],I[R+5]=S.elements[4],I[R+6]=S.elements[5],I[R+7]=0,I[R+8]=S.elements[6],I[R+9]=S.elements[7],I[R+10]=S.elements[8],I[R+11]=0):ArrayBuffer.isView(S)?I.set(S.subarray(0,I.length-R),R):S.toArray(I,R)}function u(S,I,R,P){let T=S.value,v=I+"_"+R;if(Array.isArray(T)){P[v]===void 0&&(P[v]=[]);let A=P[v],B=!1;for(let N=0;N<T.length;N++)p(T[N],A,N)===!0&&(B=!0);return B}return p(T,P,v)}function p(S,I,R){if(I[R]===void 0)return typeof S=="number"||typeof S=="boolean"?I[R]=S:ArrayBuffer.isView(S)?I[R]=S.slice():I[R]=S.clone(),!0;{let P=I[R];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return I[R]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(P.equals(S)===!1)return P.copy(S),!0}}return!1}function g(S){let I=S.uniforms,R=0,P=16;for(let v=0,A=I.length;v<A;v++){let B=Array.isArray(I[v])?I[v]:[I[v]];for(let N=0,k=B.length;N<k;N++){let Z=B[N],z=Array.isArray(Z.value)?Z.value:[Z.value],q=Array.isArray(I[v])||Array.isArray(Z.value),K=R;for(let X=0,re=z.length;X<re;X++){let J=z[X],se=w(J,q),Ie=R%P,De=Ie%se.boundary,at=Ie+De;R+=De,at!==0&&P-at<se.storage&&(R+=P-at),X===0&&(K=R),R+=se.storage}let ne=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ne((R-K)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=K}}let T=R%P;return T>0&&(R+=P-T),S.__size=R,S.__cache={},this}function w(S,I){let R={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(R.boundary=4,R.storage=4):S.isVector2?(R.boundary=8,R.storage=8):S.isVector3||S.isColor?(R.boundary=16,R.storage=12):S.isVector4?(R.boundary=16,R.storage=16):S.isMatrix3?(R.boundary=16,R.storage=48):S.isMatrix4?(R.boundary=16,R.storage=64):S.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(R.boundary=16,R.storage=S.byteLength):et("WebGLRenderer: Unsupported uniform value type.",S),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function x(S){let I=S.target;I.removeEventListener("dispose",x),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let S in r)n.deleteBuffer(r[S]);r={},s={}}return{bind:a,update:o,dispose:m}}var $S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wr=null;function KS(){return wr===null&&(wr=new oo($S,16,16,Ts,ir),wr.name="DFG_LUT",wr.minFilter=kn,wr.magFilter=kn,wr.wrapS=dr,wr.wrapT=dr,wr.generateMipmaps=!1,wr.needsUpdate=!0),wr}var fu=class{constructor(e={}){let{canvas:t=H0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ti}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let w=p,x=new Set([Ch,Rh,Eh]),m=new Set([Ti,nr,fo,ea,Th,Ah]),S=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,v=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,k=!1,Z=null,z=null,q=null,K=null;this._outputColorSpace=wi;let ne=0,X=0,re=null,J=-1,se=null,Ie=new jt,De=new jt,at=null,te=new Lt(0),we=0,Ne=t.width,We=t.height,Me=1,it=null,cn=null,Ze=new jt(0,0,Ne,We),Ft=new jt(0,0,Ne,We),qt=!1,Tt=new $s,Fn=new oh,hn=!1,Pi=!1,en=new Bt,Zi=new V,On=new jt,_i={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Li=!1;function Di(){return re===null?Me:1}let O=i;function Ni(b,F){return t.getContext(b,F)}let tn,nn,ve,Mn,Ke,rt,C,y,G,le,ie,ge,_e,Q,ee,xe,Oe,L,j,ce,pe,Se,Te;try{let b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),O===null){let F="webgl2";if(O=Ni(F,b),O===null)throw Ni(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(b){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),$e("WebGLRenderer: "+b.message),b}function je(){tn=new lw(O),tn.init(),pe=new WS(O,tn),nn=new Kb(O,tn,e,pe),ve=new GS(O,tn),nn.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),z=O.createFramebuffer(),q=O.createFramebuffer(),K=O.createFramebuffer(),Mn=new uw(O),Ke=new RS,rt=new HS(O,tn,ve,Ke,nn,pe,Mn),C=new ow(N),y=new h_(O),Se=new Jb(O,y),G=new cw(O,y,Mn,Se),le=new dw(O,G,y,Se,Mn),L=new fw(O,nn,rt),ee=new jb(Ke),ie=new ES(N,C,tn,nn,Se,ee),ge=new ZS(N,Ke),_e=new IS,Q=new FS(tn),Oe=new Zb(N,C,ve,le,g,l),xe=new VS(N,le,nn),Te=new JS(O,Mn,nn,ve),j=new $b(O,tn,Mn),ce=new hw(O,tn,Mn),Mn.programs=ie.programs,N.capabilities=nn,N.extensions=tn,N.properties=Ke,N.renderLists=_e,N.shadowMap=xe,N.state=ve,N.info=Mn}w!==Ti&&(B=new mw(w,t.width,t.height,o,r,s));let he=new rp(N,O);this.xr=he,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=tn.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=tn.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(b){b===void 0||b===Me||(Me=b,this.setSize(Ne,We,!1))},this.getSize=function(b){return b.set(Ne,We)},this.setSize=function(b,F,Y=!0){if(he.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Ne=b,We=F,t.width=Math.floor(b*Me),t.height=Math.floor(F*Me),Y===!0&&(t.style.width=b+"px",t.style.height=F+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(Ne*Me,We*Me).floor()},this.setDrawingBufferSize=function(b,F,Y){Ne=b,We=F,Me=Y,t.width=Math.floor(b*Y),t.height=Math.floor(F*Y),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(w===Ti){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Ie)},this.getViewport=function(b){return b.copy(Ze)},this.setViewport=function(b,F,Y,H){b.isVector4?Ze.set(b.x,b.y,b.z,b.w):Ze.set(b,F,Y,H),ve.viewport(Ie.copy(Ze).multiplyScalar(Di()).round())},this.getScissor=function(b){return b.copy(Ft)},this.setScissor=function(b,F,Y,H){b.isVector4?Ft.set(b.x,b.y,b.z,b.w):Ft.set(b,F,Y,H),ve.scissor(De.copy(Ft).multiplyScalar(Di()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(b){ve.setScissorTest(qt=b)},this.setOpaqueSort=function(b){it=b},this.setTransparentSort=function(b){cn=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let H=0;if(b){let W=!1;if(re!==null){let ye=re.texture.format;W=x.has(ye)}if(W){let ye=re.texture.type,Be=m.has(ye),be=Oe.getClearColor(),Pe=Oe.getClearAlpha(),qe=be.r,Qe=be.g,At=be.b;Be?(S[0]=qe,S[1]=Qe,S[2]=At,S[3]=Pe,O.clearBufferuiv(O.COLOR,0,S)):(I[0]=qe,I[1]=Qe,I[2]=At,I[3]=Pe,O.clearBufferiv(O.COLOR,0,I))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),B!==null&&B.dispose(),Oe.dispose(),_e.dispose(),Q.dispose(),rt.dispose(),Ke.dispose(),C.dispose(),le.dispose(),G.dispose(),Se.dispose(),Te.dispose(),ie.dispose(),he.dispose(),he.removeEventListener("sessionstart",Rm),he.removeEventListener("sessionend",Cm),Bs.stop()};function ht(b){b.preventDefault(),Od("WebGLRenderer: Context Lost."),k=!0}function Ge(){Od("WebGLRenderer: Context Restored."),k=!1;let b=Mn.autoReset,F=xe.enabled,Y=xe.autoUpdate,H=xe.needsUpdate,W=xe.type;je(),Mn.autoReset=b,xe.enabled=F,xe.autoUpdate=Y,xe.needsUpdate=H,xe.type=W}function Ae(b){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function pt(b){let F=b.target;F.removeEventListener("dispose",pt),bn(F)}function bn(b){Ji(b),Ke.remove(b)}function Ji(b){let F=Ke.get(b).programs;F!==void 0&&(F.forEach(function(Y){ie.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&ie.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,Y,H,W,ye){F===null&&(F=_i);let Be=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=yv(b,F,Y,H,W);ve.setMaterial(H,Be);let Pe=Y.index,qe=1;if(H.wireframe===!0){if(Pe=G.getWireframeAttribute(Y),Pe===void 0)return;qe=2}let Qe=Y.drawRange,At=Y.attributes.position,Ve=Qe.start*qe,vt=(Qe.start+Qe.count)*qe;ye!==null&&(Ve=Math.max(Ve,ye.start*qe),vt=Math.min(vt,(ye.start+ye.count)*qe)),Pe!==null?(Ve=Math.max(Ve,0),vt=Math.min(vt,Pe.count)):At!=null&&(Ve=Math.max(Ve,0),vt=Math.min(vt,At.count));let un=vt-Ve;if(un<0||un===1/0)return;Se.setup(W,H,be,Y,Pe);let Yt,Xt=j;if(Pe!==null&&(Yt=y.get(Pe),Xt=ce,Xt.setIndex(Yt)),W.isMesh)H.wireframe===!0?(ve.setLineWidth(H.wireframeLinewidth*Di()),Xt.setMode(O.LINES)):Xt.setMode(O.TRIANGLES);else if(W.isLine){let qn=H.linewidth;qn===void 0&&(qn=1),ve.setLineWidth(qn*Di()),W.isLineSegments?Xt.setMode(O.LINES):W.isLineLoop?Xt.setMode(O.LINE_LOOP):Xt.setMode(O.LINE_STRIP)}else W.isPoints?Xt.setMode(O.POINTS):W.isSprite&&Xt.setMode(O.TRIANGLES);if(W.isBatchedMesh)if(tn.get("WEBGL_multi_draw"))Xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qn=W._multiDrawStarts,ze=W._multiDrawCounts,ei=W._multiDrawCount,kt=Pe?y.get(Pe).bytesPerElement:1,zs=Ke.get(H).currentProgram.getUniforms();for(let Xn=0;Xn<ei;Xn++)zs.setValue(O,"_gl_DrawID",Xn),Xt.render(qn[Xn]/kt,ze[Xn])}else if(W.isInstancedMesh)Xt.renderInstances(Ve,un,W.count);else if(Y.isInstancedBufferGeometry){let qn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ze=Math.min(Y.instanceCount,qn);Xt.renderInstances(Ve,un,ze)}else Xt.render(Ve,un)};function Em(b,F,Y,H){Z!==null&&b.isNodeMaterial&&Z.setObject(H,b),hn===!0&&ee.setState(b,Y,!1),b.transparent===!0&&b.side===ii&&b.forceSinglePass===!1?(b.side=ni,b.needsUpdate=!0,Bo(b,F,H),b.side=Ss,b.needsUpdate=!0,Bo(b,F,H),b.side=ii):Bo(b,F,H)}this.compile=function(b,F,Y=null){Y===null&&(Y=b),Z!==null&&Z.renderStart(b,F,Y),T=Q.get(Y),T.init(F),A.push(T),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),b!==Y&&b.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),Z!==null&&Z.updateLights(T.state.lightsArray),Pi=this.localClippingEnabled,hn=ee.init(this.clippingPlanes,Pi),hn===!0&&ee.setGlobalState(this.clippingPlanes,F),Z!==null&&xe.render(T.state.shadowsArray,Y,F);let H=new Set;return b.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ye=W.material;if(ye)if(Array.isArray(ye))for(let Be=0;Be<ye.length;Be++){let be=ye[Be];Em(be,Y,F,W),H.add(be)}else Em(ye,Y,F,W),H.add(ye)}),T=A.pop(),Z!==null&&Z.renderEnd(),H},this.compileAsync=function(b,F,Y=null){let H=this.compile(b,F,Y);return new Promise(W=>{function ye(){if(H.forEach(function(Be){let Pe=Ke.get(Be).currentProgram;(Pe===void 0||Pe.isReady())&&H.delete(Be)}),H.size===0){W(b);return}setTimeout(ye,10)}tn.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Lf=null;function vv(b){Lf&&Lf(b)}function Rm(){Bs.stop()}function Cm(){Bs.start()}let Bs=new vg;Bs.setAnimationLoop(vv),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(b){Lf=b,he.setAnimationLoop(b),b===null?Bs.stop():Bs.start()},he.addEventListener("sessionstart",Rm),he.addEventListener("sessionend",Cm),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Z!==null&&Z.renderStart(b,F);let Y=he.enabled===!0&&he.isPresenting===!0,H=B!==null&&(re===null||Y)&&B.begin(N,re);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(F),F=he.getCamera()),b.isScene===!0&&b.onBeforeRender(N,b,F,re),T=Q.get(b,A.length),T.init(F),T.state.textureUnits=rt.getTextureUnits(),A.push(T),en.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Fn.setFromArrayCamera(F):Tt.setFromProjectionMatrix(en,Fi,F.reversedDepth),Pi=this.localClippingEnabled,hn=ee.init(this.clippingPlanes,Pi),P=_e.get(b,v.length),P.init(),v.push(P),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Be=N.xr.getDepthSensingMesh();Be!==null&&Df(Be,F,-1/0,N.sortObjects)}Df(b,F,0,N.sortObjects),P.finish(),Z!==null&&Z.updateLights(T.state.lightsArray),N.sortObjects===!0&&P.sort(it,cn),Li=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Li&&Oe.addToRenderList(P,b),this.info.autoReset===!0&&this.info.reset(),hn===!0&&ee.beginShadows();let W=T.state.shadowsArray;if(xe.render(W,b,F),hn===!0&&ee.endShadows(),(H&&B.hasRenderPass())===!1){let Be=P.opaque,be=P.transmissive;if(T.setupLights(),F.isArrayCamera){let Pe=F.cameras;if(be.length>0)for(let qe=0,Qe=Pe.length;qe<Qe;qe++){let At=Pe[qe];Pm(Be,be,b,At)}Li&&Oe.render(b);for(let qe=0,Qe=Pe.length;qe<Qe;qe++){let At=Pe[qe];Im(P,b,At,At.viewport)}}else be.length>0&&Pm(Be,be,b,F),Li&&Oe.render(b),Im(P,b,F)}re!==null&&X===0&&(rt.updateMultisampleRenderTarget(re),rt.updateRenderTargetMipmap(re)),H&&B.end(N),b.isScene===!0&&b.onAfterRender(N,b,F),Se.resetDefaultState(),J=-1,se=null,A.pop(),A.length>0?(T=A[A.length-1],rt.setTextureUnits(T.state.textureUnits),hn===!0&&ee.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,Z!==null&&Z.renderEnd()};function Df(b,F,Y,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Be=F.isArrayCamera?Fn:Tt;if(!b.frustumCulled||b.intersectsFrustum(Be)){H&&On.setFromMatrixPosition(b.matrixWorld).applyMatrix4(en);let be=le.update(b),Pe=b.material;Pe.visible&&P.push(b,be,Pe,Y,On.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Be=F.isArrayCamera?Fn:Tt;if(!b.frustumCulled||b.intersectsFrustum(Be)){let be=le.update(b),Pe=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),On.copy(b.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),On.copy(be.boundingSphere.center)),On.applyMatrix4(b.matrixWorld).applyMatrix4(en)),Array.isArray(Pe)){let qe=be.groups;for(let Qe=0,At=qe.length;Qe<At;Qe++){let Ve=qe[Qe],vt=Pe[Ve.materialIndex];vt&&vt.visible&&P.push(b,be,vt,Y,On.z,Ve,F)}}else Pe.visible&&P.push(b,be,Pe,Y,On.z,null,F)}}}let ye=b.children;for(let Be=0,be=ye.length;Be<be;Be++)Df(ye[Be],F,Y,H)}function Im(b,F,Y,H){let{opaque:W,transmissive:ye,transparent:Be}=b;T.setupLightsView(Y),hn===!0&&ee.setGlobalState(N.clippingPlanes,Y),H&&ve.viewport(Ie.copy(H)),W.length>0&&_c(W,F,Y),ye.length>0&&_c(ye,F,Y),Be.length>0&&_c(Be,F,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Pm(b,F,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Ve=tn.has("EXT_color_buffer_half_float")||tn.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Si(1,1,{generateMipmaps:!0,type:Ve?ir:Ti,minFilter:yr,samples:Math.max(4,nn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let ye=T.state.transmissionRenderTarget[H.id],Be=H.viewport||Ie;ye.setSize(Be.z*N.transmissionResolutionScale,Be.w*N.transmissionResolutionScale);let be=N.getRenderTarget(),Pe=N.getActiveCubeFace(),qe=N.getActiveMipmapLevel();N.setRenderTarget(ye),N.getClearColor(te),we=N.getClearAlpha(),we<1&&N.setClearColor(16777215,.5),N.clear(),Li&&Oe.render(Y);let Qe=N.toneMapping;N.toneMapping=_r;let At=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),hn===!0&&ee.setGlobalState(N.clippingPlanes,H),_c(b,Y,H),rt.updateMultisampleRenderTarget(ye),rt.updateRenderTargetMipmap(ye),tn.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let vt=0,un=F.length;vt<un;vt++){let Yt=F[vt],{object:Xt,geometry:qn,material:ze,group:ei}=Yt;if(ze.side===ii&&Xt.layers.test(H.layers)){let kt=ze.side;ze.side=ni,ze.needsUpdate=!0,Lm(Xt,Y,H,qn,ze,ei),ze.side=kt,ze.needsUpdate=!0,Ve=!0}}Ve===!0&&(rt.updateMultisampleRenderTarget(ye),rt.updateRenderTargetMipmap(ye))}N.setRenderTarget(be,Pe,qe),N.setClearColor(te,we),At!==void 0&&(H.viewport=At),N.toneMapping=Qe}function _c(b,F,Y){let H=F.isScene===!0?F.overrideMaterial:null;for(let W=0,ye=b.length;W<ye;W++){let Be=b[W],{object:be,geometry:Pe,group:qe}=Be,Qe=Be.material;Qe.allowOverride===!0&&H!==null&&(Qe=H),be.layers.test(Y.layers)&&Lm(be,F,Y,Pe,Qe,qe)}}function Lm(b,F,Y,H,W,ye){Z!==null&&W.isNodeMaterial&&Z.setObject(b,W),b.onBeforeRender(N,F,Y,H,W,ye),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),W.onBeforeRender(N,F,Y,H,b,ye),W.transparent===!0&&W.side===ii&&W.forceSinglePass===!1?(W.side=ni,W.needsUpdate=!0,N.renderBufferDirect(Y,F,H,W,b,ye),W.side=Ss,W.needsUpdate=!0,N.renderBufferDirect(Y,F,H,W,b,ye),W.side=ii):N.renderBufferDirect(Y,F,H,W,b,ye),b.onAfterRender(N,F,Y,H,W,ye)}function Dm(b){let F=0;for(let Y of b)Y.texture!==null&&F++;return F}function Bo(b,F,Y){F.isScene!==!0&&(F=_i);let H=Ke.get(b),W=T.state.lights,ye=T.state.shadowsArray,Be=W.state.version,be=ie.getParameters(b,W.state,ye,F,Y,T.state.lightProbeGridArray),Pe=ie.getProgramCacheKey(be),qe=H.programs;H.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let Qe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;H.envMap=C.get(b.envMap||H.environment,Qe),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,qe===void 0&&(b.addEventListener("dispose",pt),qe=new Map,H.programs=qe,H.programVariants=new Map);let At=qe.get(Pe);if(At!==void 0){if(H.currentProgram===At&&H.lightsStateVersion===Be)return Um(b,be),At}else be.uniforms=ie.getUniforms(b),Z!==null&&b.isNodeMaterial&&Z.build(b,Y,be),b.onBeforeCompile(be,N),At=ie.acquireProgram(be,Pe),qe.set(Pe,At),H.uniforms=be.uniforms;let Ve=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ve.clippingPlanes=ee.uniform),Um(b,be),H.needsLights=wv(b),H.lightsStateVersion=Be,H.needsLights&&(Ve.ambientLightColor.value=W.state.ambient,Ve.sunLights.value=W.state.sun,Ve.sunLightShadows.value=W.state.sunShadow,Ve.directionalLights.value=W.state.directional,Ve.directionalLightShadows.value=W.state.directionalShadow,Ve.spotLights.value=W.state.spot,Ve.spotLightShadows.value=W.state.spotShadow,Ve.rectAreaLights.value=W.state.rectArea,Ve.ltc_1.value=W.state.rectAreaLTC1,Ve.ltc_2.value=W.state.rectAreaLTC2,Ve.pointLights.value=W.state.point,Ve.pointLightShadows.value=W.state.pointShadow,Ve.hemisphereLights.value=W.state.hemi,Ve.sunShadowMatrix.value=W.state.sunShadowMatrix,Ve.sunShadowCascade.value=W.state.sunShadowCascade,Ve.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ve.spotLightMatrix.value=W.state.spotLightMatrix,Ve.spotLightMap.value=W.state.spotLightMap,Ve.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Dm(T.state.lightProbeGridArray),H.currentProgram=At,H.uniformsList=null,At}function _v(b,F,Y,H,W){let ye=Ke.get(b),Be=ye.currentProgram.id+","+H+","+W,be=ye.programVariants.get(Be);return be===void 0?(be=Bo(b,F,Y),ye.programVariants.set(Be,be)):(ye.currentProgram=be,ye.uniformsList=null,ye.outputColorSpace=H,ye.toneMapping=W),be}function Nm(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=po.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Um(b,F){let Y=Ke.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function yv(b,F,Y,H,W){F.isScene!==!0&&(F=_i),rt.resetTextureUnits();let ye=F.fog,Be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,be=re===null?N.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:_t.workingColorSpace,Pe=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,qe=C.get(H.envMap||Be,Pe),Qe=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,At=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ve=!!Y.morphAttributes.position,vt=!!Y.morphAttributes.normal,un=!!Y.morphAttributes.color,Yt=_r;H.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Yt=N.toneMapping);let Xt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qn=Xt!==void 0?Xt.length:0,ze=Ke.get(H),ei=T.state.lights;if(hn===!0&&(Pi===!0||b!==se)){let Jt=b===se&&H.id===J;ee.setState(H,b,Jt)}let kt=!1,zs=!1;H.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==ei.state.version||W.isBatchedMesh&&ze.batching===!1||!W.isBatchedMesh&&ze.batching===!0||W.isBatchedMesh&&ze.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&ze.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&ze.instancing===!1||!W.isInstancedMesh&&ze.instancing===!0||W.isSkinnedMesh&&ze.skinning===!1||!W.isSkinnedMesh&&ze.skinning===!0||W.isInstancedMesh&&ze.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ze.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ze.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ze.instancingMorph===!1&&W.morphTexture!==null||ze.envMap!==qe||H.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ee.numPlanes||ze.numIntersection!==ee.numIntersection)||ze.vertexAlphas!==Qe||ze.vertexTangents!==At||ze.morphTargets!==Ve||ze.morphNormals!==vt||ze.morphColors!==un||ze.morphTargetsCount!==qn||ze.numLightProbeGrids!==Dm(T.state.lightProbeGridArray)?kt=!0:(ze.outputColorSpace!==be||ze.toneMapping!==Yt)&&(zs=!0):(kt=!0,ze.__version=H.version);let Xn=ze.currentProgram;(kt===!0||zs===!0)&&(Xn=zs===!0?_v(H,F,W,be,Yt):Bo(H,F,W),Z&&H.isNodeMaterial&&Z.onUpdateProgram(H,Xn,ze));let yc=!1,fs=!1,Vs=!1,Pt=Xn.getUniforms(),Ln=ze.uniforms;if(ve.useProgram(Xn.program)&&(yc=!0,fs=!0,Vs=!0),H.id!==J&&(J=H.id,fs=!0),yc||se!==b){ve.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Pt.setValue(O,"projectionMatrix",b.projectionMatrix),Pt.setValue(O,"viewMatrix",b.matrixWorldInverse);let Tn=Pt.map.cameraPosition;Tn!==void 0&&Tn.setValue(O,Zi.setFromMatrixPosition(b.matrixWorld)),nn.logarithmicDepthBuffer&&Pt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Pt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),se!==b&&(se=b,fs=!0,Vs=!0)}if(ze.needsLights&&(ei.state.sunShadowMap.length>0&&Pt.setValue(O,"sunShadowMap",ei.state.sunShadowMap,rt),ei.state.directionalShadowMap.length>0&&Pt.setValue(O,"directionalShadowMap",ei.state.directionalShadowMap,rt),ei.state.spotShadowMap.length>0&&Pt.setValue(O,"spotShadowMap",ei.state.spotShadowMap,rt),ei.state.pointShadowMap.length>0&&Pt.setValue(O,"pointShadowMap",ei.state.pointShadowMap,rt)),W.isSkinnedMesh){Pt.setOptional(O,W,"bindMatrix"),Pt.setOptional(O,W,"bindMatrixInverse");let Jt=W.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Pt.setValue(O,"boneTexture",Jt.boneTexture,rt))}W.isBatchedMesh&&(Pt.setOptional(O,W,"batchingTexture"),Pt.setValue(O,"batchingTexture",W._matricesTexture,rt),Pt.setOptional(O,W,"batchingIdTexture"),Pt.setValue(O,"batchingIdTexture",W._indirectTexture,rt),Pt.setOptional(O,W,"batchingColorTexture"),W._colorsTexture!==null&&Pt.setValue(O,"batchingColorTexture",W._colorsTexture,rt));let $i=Y.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&L.update(W,Y,Xn),(fs||ze.receiveShadow!==W.receiveShadow)&&(ze.receiveShadow=W.receiveShadow,Pt.setValue(O,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(Ln.envMapIntensity.value=F.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=KS()),fs){if(Pt.setValue(O,"toneMappingExposure",N.toneMappingExposure),ze.needsLights&&bv(Ln,Vs),ye&&H.fog===!0&&ge.refreshFogUniforms(Ln,ye),ge.refreshMaterialUniforms(Ln,H,Me,We,T.state.transmissionRenderTarget[b.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Jt=R,Tn=0;for(let hr of T.state.lightProbeGridArray)hr.texture!==null&&(Jt.textures[Tn]=hr.texture,Jt.min[Tn]=hr.boundingBox.min,Jt.max[Tn]=hr.boundingBox.max,Jt.resolution[Tn]=hr.resolution,Jt.intensity[Tn]=hr.intensity,Tn++);for(let hr in Jt)Jt[hr].length=Tn;Ln.probesSH.value=Jt.textures,Ln.probesMin.value=Jt.min,Ln.probesMax.value=Jt.max,Ln.probesResolution.value=Jt.resolution,Ln.probesIntensity.value=Jt.intensity}po.upload(O,Nm(ze),Ln,rt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(po.upload(O,Nm(ze),Ln,rt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Pt.setValue(O,"center",W.center),Pt.setValue(O,"modelViewMatrix",W.modelViewMatrix),Pt.setValue(O,"normalMatrix",W.normalMatrix),Pt.setValue(O,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Jt=H.uniformsGroups;for(let Tn=0,hr=Jt.length;Tn<hr;Tn++){let Om=Jt[Tn];Te.update(Om,Xn),Te.bind(Om,Xn)}}return Xn}function bv(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function wv(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(b,F,Y){let H=Ke.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ke.get(b.texture).__webglTexture=F,Ke.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let Y=Ke.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Y=0){re=b,ne=F,X=Y;let H=null,W=!1,ye=!1;if(b){let be=Ke.get(b);if(be.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(O.FRAMEBUFFER,be.__webglFramebuffer),Ie.copy(b.viewport),De.copy(b.scissor),at=b.scissorTest,ve.viewport(Ie),ve.scissor(De),ve.setScissorTest(at),J=-1;return}else if(be.__webglFramebuffer===void 0)rt.setupRenderTarget(b);else if(be.__hasExternalTextures)rt.rebindTextures(b,Ke.get(b.texture).__webglTexture,Ke.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Qe=b.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&Ke.has(Qe)&&(b.width!==Qe.image.width||b.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(b)}}let Pe=b.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ye=!0);let qe=Ke.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?H=qe[F][Y]:H=qe[F],W=!0):b.samples>0&&rt.useMultisampledRTT(b)===!1?H=Ke.get(b).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[Y]:H=qe,Ie.copy(b.viewport),De.copy(b.scissor),at=b.scissorTest}else Ie.copy(Ze).multiplyScalar(Me).round(),De.copy(Ft).multiplyScalar(Me).round(),at=qt;if(Y!==0&&(H=z),ve.bindFramebuffer(O.FRAMEBUFFER,H)&&ve.drawBuffers(b,H),ve.viewport(Ie),ve.scissor(De),ve.setScissorTest(at),W){let be=Ke.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,Y)}else if(ye){let be=F;for(let Pe=0;Pe<b.textures.length;Pe++){let qe=Ke.get(b.textures[Pe]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Pe,qe.__webglTexture,Y,be)}}else if(b!==null&&Y!==0){let be=Ke.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,be.__webglTexture,Y)}J=-1};function Fm(b){let F=Ke.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=nn.textureFormatReadable(b.format),F.__typeReadable=nn.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,Y,H,W,ye,Be,be=0){if(!(b&&b.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let qe=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Pe);try{let Qe=b.textures[be],At=Qe.format,Ve=Qe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let vt=Fm(Qe);if(vt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-W&&O.readPixels(F,Y,H,W,pe.convert(At),pe.convert(Ve),ye)}finally{ve.bindFramebuffer(O.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,H,W,ye,Be,be=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=Ke.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Be!==void 0&&(Pe=Pe[Be]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(F>=0&&F<=b.width-H&&Y>=0&&Y<=b.height-W){let qe=ve.getBoundFramebuffer(O.READ_FRAMEBUFFER);ve.bindFramebuffer(O.READ_FRAMEBUFFER,Pe);let Qe=b.textures[be],At=Qe.format,Ve=Qe.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+be);let vt=Fm(Qe);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,un),O.bufferData(O.PIXEL_PACK_BUFFER,ye.byteLength,O.STREAM_READ),O.readPixels(F,Y,H,W,pe.convert(At),pe.convert(Ve),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(O.READ_FRAMEBUFFER,qe);let Yt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await q0(O,Yt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,un),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ye),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(un),O.deleteSync(Yt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(b.image.width*H),ye=Math.floor(b.image.height*H),Be=F!==null?F.x:0,be=F!==null?F.y:0;rt.setTexture2D(b,0),ve.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Be,be,W,ye),ve.unbindTexture()},this.copyTextureToTexture=function(b,F,Y=null,H=null,W=0,ye=0){let Be,be,Pe,qe,Qe,At,Ve,vt,un,Yt=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(Y!==null)Be=Y.max.x-Y.min.x,be=Y.max.y-Y.min.y,Pe=Y.isBox3?Y.max.z-Y.min.z:1,qe=Y.min.x,Qe=Y.min.y,At=Y.isBox3?Y.min.z:0;else{let Pt=Math.pow(2,-W);Be=Math.floor(b.width*Pt),be=Math.floor(b.height*Pt),b.isDataArrayTexture?Pe=Yt.depth:b.isData3DTexture?Pe=Math.floor(Yt.depth*Pt):Pe=1,qe=0,Qe=0,At=0}H!==null?(Ve=H.x,vt=H.y,un=H.z):(Ve=0,vt=0,un=0);let Xt=pe.convert(F.format),qn=pe.convert(F.type),ze;F.isData3DTexture?(rt.setTexture3D(F,0),ze=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(rt.setTexture2DArray(F,0),ze=O.TEXTURE_2D_ARRAY):(rt.setTexture2D(F,0),ze=O.TEXTURE_2D),ve.activeTexture(O.TEXTURE0),ve.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),ve.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ve.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let ei=ve.getParameter(O.UNPACK_ROW_LENGTH),kt=ve.getParameter(O.UNPACK_IMAGE_HEIGHT),zs=ve.getParameter(O.UNPACK_SKIP_PIXELS),Xn=ve.getParameter(O.UNPACK_SKIP_ROWS),yc=ve.getParameter(O.UNPACK_SKIP_IMAGES);ve.pixelStorei(O.UNPACK_ROW_LENGTH,Yt.width),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Yt.height),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,At);let fs=b.isDataArrayTexture||b.isData3DTexture,Vs=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let Pt=Ke.get(b),Ln=Ke.get(F),$i=Ke.get(Pt.__renderTarget),Jt=Ke.get(Ln.__renderTarget);ve.bindFramebuffer(O.READ_FRAMEBUFFER,$i.__webglFramebuffer),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Tn=0;Tn<Pe;Tn++)fs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(b).__webglTexture,W,At+Tn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ke.get(F).__webglTexture,ye,un+Tn)),O.blitFramebuffer(qe,Qe,qe+Be,Qe+be,Ve,vt,Ve+Be,vt+be,O.DEPTH_BUFFER_BIT,O.NEAREST);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(W!==0||b.isRenderTargetTexture||Ke.has(b)){let Pt=Ke.get(b),Ln=Ke.get(F);ve.bindFramebuffer(O.READ_FRAMEBUFFER,q),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,K);for(let $i=0;$i<Pe;$i++)fs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pt.__webglTexture,W,At+$i):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Pt.__webglTexture,W),Vs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ln.__webglTexture,ye,un+$i):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ln.__webglTexture,ye),W!==0?O.blitFramebuffer(qe,Qe,qe+Be,Qe+be,Ve,vt,Ve+Be,vt+be,O.COLOR_BUFFER_BIT,O.NEAREST):Vs?O.copyTexSubImage3D(ze,ye,Ve,vt,un+$i,qe,Qe,Be,be):O.copyTexSubImage2D(ze,ye,Ve,vt,qe,Qe,Be,be);ve.bindFramebuffer(O.READ_FRAMEBUFFER,null),ve.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Vs?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(ze,ye,Ve,vt,un,Be,be,Pe,Xt,qn,Yt.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,ye,Ve,vt,un,Yt.width,Yt.height,Pe,Xt,Yt.data):O.texSubImage3D(ze,ye,Ve,vt,un,Be,be,Pe,Xt,qn,Yt):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ye,Ve,vt,Be,be,Xt,qn,Yt.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ye,Ve,vt,Yt.width,Yt.height,Xt,Yt.data):O.texSubImage2D(O.TEXTURE_2D,ye,Ve,vt,Be,be,Xt,qn,Yt);ve.pixelStorei(O.UNPACK_ROW_LENGTH,ei),ve.pixelStorei(O.UNPACK_IMAGE_HEIGHT,kt),ve.pixelStorei(O.UNPACK_SKIP_PIXELS,zs),ve.pixelStorei(O.UNPACK_SKIP_ROWS,Xn),ve.pixelStorei(O.UNPACK_SKIP_IMAGES,yc),ye===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(ze),ve.unbindTexture()},this.initRenderTarget=function(b){Ke.get(b).__webglFramebuffer===void 0&&rt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?rt.setTextureCube(b,0):b.isData3DTexture?rt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?rt.setTexture2DArray(b,0):rt.setTexture2D(b,0),ve.unbindTexture()},this.resetState=function(){ne=0,X=0,re=null,ve.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}};var Ei=Uint8Array,xo=Uint16Array,jS=Int32Array,Cg=new Ei([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ig=new Ei([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),QS=new Ei([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Pg=function(n,e){for(var t=new xo(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new jS(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Lg=Pg(Cg,2),Dg=Lg.b,eM=Lg.r;Dg[28]=258,eM[258]=28;var Ng=Pg(Ig,0),tM=Ng.b,CR=Ng.r,op=new xo(32768);for(zt=0;zt<32768;++zt)Xr=(zt&43690)>>1|(zt&21845)<<1,Xr=(Xr&52428)>>2|(Xr&13107)<<2,Xr=(Xr&61680)>>4|(Xr&3855)<<4,op[zt]=((Xr&65280)>>8|(Xr&255)<<8)>>1;var Xr,zt,yl=(function(n,e,t){for(var i=n.length,r=0,s=new xo(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new xo(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new xo(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],f=e-n[r],d=a[n[r]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)o[op[d]>>l]=c}else for(o=new xo(i),r=0;r<i;++r)n[r]&&(o[r]=op[a[n[r]-1]++]>>15-n[r]);return o}),bl=new Ei(288);for(zt=0;zt<144;++zt)bl[zt]=8;var zt;for(zt=144;zt<256;++zt)bl[zt]=9;var zt;for(zt=256;zt<280;++zt)bl[zt]=7;var zt;for(zt=280;zt<288;++zt)bl[zt]=8;var zt,Ug=new Ei(32);for(zt=0;zt<32;++zt)Ug[zt]=5;var zt;var nM=yl(bl,9,1);var iM=yl(Ug,5,1),sp=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},rr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},ap=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},rM=function(n){return(n+7)/8|0},sM=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ei(n.subarray(e,t))};var aM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],sr=function(n,e,t){var i=new Error(e||aM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,sr),!t)throw i;return i},oM=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ei(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new Ei(r*3));var c=function(Ze){var Ft=t.length;if(Ze>Ft){var qt=new Ei(Math.max(Ft*2,Ze));qt.set(t),t=qt}},f=e.f||0,d=e.p||0,u=e.b||0,p=e.l,g=e.d,w=e.m,x=e.n,m=r*8;do{if(!p){f=rr(n,d,1);var S=rr(n,d+1,3);if(d+=3,S)if(S==1)p=nM,g=iM,w=9,x=5;else if(S==2){var T=rr(n,d,31)+257,v=rr(n,d+10,15)+4,A=T+rr(n,d+5,31)+1;d+=14;for(var B=new Ei(A),N=new Ei(19),k=0;k<v;++k)N[QS[k]]=rr(n,d+k*3,7);d+=v*3;for(var Z=sp(N),z=(1<<Z)-1,q=yl(N,Z,1),k=0;k<A;){var K=q[rr(n,d,z)];d+=K&15;var I=K>>4;if(I<16)B[k++]=I;else{var ne=0,X=0;for(I==16?(X=3+rr(n,d,3),d+=2,ne=B[k-1]):I==17?(X=3+rr(n,d,7),d+=3):I==18&&(X=11+rr(n,d,127),d+=7);X--;)B[k++]=ne}}var re=B.subarray(0,T),J=B.subarray(T);w=sp(re),x=sp(J),p=yl(re,w,1),g=yl(J,x,1)}else sr(1);else{var I=rM(d)+4,R=n[I-4]|n[I-3]<<8,P=I+R;if(P>r){l&&sr(0);break}o&&c(u+R),t.set(n.subarray(I,P),u),e.b=u+=R,e.p=d=P*8,e.f=f;continue}if(d>m){l&&sr(0);break}}o&&c(u+131072);for(var se=(1<<w)-1,Ie=(1<<x)-1,De=d;;De=d){var ne=p[ap(n,d)&se],at=ne>>4;if(d+=ne&15,d>m){l&&sr(0);break}if(ne||sr(2),at<256)t[u++]=at;else if(at==256){De=d,p=null;break}else{var te=at-254;if(at>264){var k=at-257,we=Cg[k];te=rr(n,d,(1<<we)-1)+Dg[k],d+=we}var Ne=g[ap(n,d)&Ie],We=Ne>>4;Ne||sr(3),d+=Ne&15;var J=tM[We];if(We>3){var we=Ig[We];J+=ap(n,d)&(1<<we)-1,d+=we}if(d>m){l&&sr(0);break}o&&c(u+131072);var Me=u+te;if(u<J){var it=s-J,cn=Math.min(J,Me);for(it+u<0&&sr(3);u<cn;++u)t[u]=i[it+u]}for(;u<Me;++u)t[u]=t[u-J]}}e.l=p,e.p=De,e.b=u,e.f=f,p&&(f=1,e.m=w,e.d=g,e.n=x)}while(!f);return u!=t.length&&a?sM(t,0,u):t.subarray(0,u)};var lM=new Ei(0);var cM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&sr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},hM=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function mu(n,e){var t=cM(n);return t+8>n.length&&sr(6,"invalid gzip data"),oM(n.subarray(t,-8),{i:2},e&&e.out||new Ei(hM(n)),e&&e.dictionary)}var uM=typeof TextDecoder<"u"&&new TextDecoder,fM=0;try{uM.decode(lM,{stream:!0}),fM=1}catch{}async function ar(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:f}=await l.read();if(c)break;s(),o.push(f)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function gu(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}_t.enabled=!1;var Zr=document.querySelector("canvas"),zn=(()=>{try{return new fu({canvas:Zr,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw gu("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();zn.outputColorSpace=Ys;var ut=new Jo,me=new ti(66,.5,.012,60);me.rotation.order="YXZ";ut.add(me);var Ri=(n=0,e=0,t=0)=>new V(n,e,t),Re={lamp:{value:Ri()},corr:{value:Ri()},moon:{value:Ri()},tube:{value:Ri()},spill:{value:Ri()},amb:{value:Ri()},lampAt:{value:Ri(1.162,1.07,.292)},torchAt:{value:Ri()},torchTo:{value:Ri(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:Ri()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:Ri(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:Ri(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},vu=`precision highp float;precision highp int;precision highp sampler2D;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,dM=vu+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+_u+`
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
  o=vec4(grade(col*gain),1.);}`,pM=vu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+_u+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,mM=vu+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+_u+`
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
  o=vec4(grade(c),1.);}`,bu=n=>{let e={};for(let t in Re)e[t]=Re[t];return Object.assign(e,n)};function Rn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c=n==="D"||n==="Q",gain:f=1,probe:d=[.1,.1,.3]}){let u={};i&&(u.FLOOR=1),r&&(u.FIG=1),s&&(u.VCOL=1),a&&(u.PIC=1),o&&(u.MORPH=1),l&&(u.OUT=1),c&&(u.HUT=1),n==="Q"&&(u.HFIG=1);let p=n?xu[n]:{};return new Wr({glslVersion:As,vertexShader:yu,fragmentShader:dM,defines:u,side:ii,uniforms:bu({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:Ri(...d)}})})}var gM=()=>new Wr({glslVersion:As,vertexShader:yu,fragmentShader:pM,side:ii,uniforms:bu({})}),wl=n=>new Wr({glslVersion:As,vertexShader:yu,fragmentShader:mM,side:ii,uniforms:bu({side:{value:n}})}),Yr=(n,e={},t={})=>new Wr({glslVersion:As,vertexShader:yu,fragmentShader:vu+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+_u+n,side:ii,uniforms:bu(e),...t}),xu={};function Sl(n,e){return ar(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Bn(t);return i.flipY=!1,i.colorSpace=Bi,i.anisotropy=4,i.needsUpdate=!0,i})}function Og(n){let e=new _s(n);return e.colorSpace=Bi,e.anisotropy=8,e.minFilter=yr,e}function xM(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let d=Float32Array.from({length:f*f},t);return(u,p,g=f)=>{u*=f,p*=g;let w=Math.floor(u),x=Math.floor(p),m=u-w,S=p-x;m=m*m*(3-2*m),S=S*S*(3-2*S);let I=(R,P)=>d[(R%f+f)%f+(P%g+g)%g*f];return(I(w,x)*(1-m)+I(w+1,x)*m)*(1-S)+(I(w,x+1)*(1-m)+I(w+1,x+1)*m)*S}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let f=0,d=0;f<512;f++)for(let u=0;u<512;u++,d+=4){let p=u/512,g=f/512,w=s(p,g)*.16+a(p,g)*.4+o(p,g)*.44;e[d]=255*Math.min(1,Math.max(0,.5+(w-.5)*1.5+(r(p,g)-.5)*.1));let x=Math.sin(u*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[d+1]=255*Math.min(1,Math.max(0,.5+x+(a(p,g)-.5)*.5+(s(p,g)-.5)*.3)),e[d+2]=255*Math.min(1,Math.max(0,.5+(o(p,g)-.5)*.5+(l(p,g,16)-.5)*.4+(a(p,g)>.84?.3:0))),e[d+3]=255*Math.min(1,Math.max(0,.5+(l(p,g,8)-.5)*.9+(o(p,g,13)-.5)*.5))}let c=new oo(e,512,512,Ai);return c.wrapS=c.wrapT=to,c.minFilter=yr,c.magFilter=kn,c.generateMipmaps=!0,c.needsUpdate=!0,c}var ae={},Jr={};function Ci(n,e,t,i,r){let s=new ui;return s.setAttribute("position",new Zt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Zt(e,4,!0):new Zt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Zt(t,2,!0):new Zt(t,2)),i&&s.setAttribute("prop",new Zt(i,4,!0)),s.setIndex(new Zt(r,1)),s}var lp=n=>n[0]===31&&n[1]===139?mu(n):n;function cp(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let d=0;d<a.nv;d++)for(let u=0;u<3;u++)l[d*3+u]=a.min[u]+o[d*4+u]/65535*a.ext[u];let c=Ci(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new nt(c,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,ut.add(f),ae[a.name]=f}return r}async function kg(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([ar(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>Sl(n+r,e))]);return xu.D={col:i[0],l1:i[1],l2:i[2]},xu.Q={col:i[3]},cp(lp(new Uint8Array(t)),r=>Rn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function Bg(){let n=lp(new Uint8Array(await(await ar("assets/men.bin.gz")).arrayBuffer())),e={};return cp(n,()=>{let t=Rn({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=ae[t],ut.remove(ae[t]),delete ae[t]}),e}var Fg={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function zg(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Re.tDet.value=xM();let s=ar(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),lp(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,f])=>{let d=await Sl(r+f,i);(xu[l]||={})[c]=d}));let o=cp(await s,l=>l.name in Fg?Yr(`void main(){o=vec4(grade(${Fg[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Yr("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):gM():Rn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Jr[l]=o.pics[l]}function gn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let f=0,d=0;f<=i;f++)for(let u=0;u<=t;u++,d++)s.set([(u/t-.5)*n,(.5-f/i)*e,0],d*3),a.set([0,0,1],d*3),o.set([u/t,1-f/i],d*2),f<i&&u<t&&c.push(d,d+t+1,d+1,d+1,d+t+1,d+t+2);return Ci(s,a,o,l,new Uint16Array(c))}function Vg(n,e){let t=e.rot,i=new Bt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var ot={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function vo(){let n=innerWidth,e=innerHeight;zn.setPixelRatio(ot.scale),zn.setSize(n,e,!1),me.aspect=n/e,me.userData.wide=n>e,Re.res.value.set(zn.domElement.width,zn.domElement.height,1),me.updateProjectionMatrix()}function Gg(n){if(n>.2||ot.lock)return;ot.ms+=(n*1e3-ot.ms)*.06,ot.fps=1e3/ot.ms;let e=ot.half?36:21.5,t=Math.abs(ot.ms-33.3)<1.6;if(ot.ms>e){if(ot.good=0,++ot.bad<46)return;if(ot.bad=0,t&&ot.step?.at30){ot.scale=ot.step.scale,ot.half=!0,ot.step=null,vo();return}ot.scale>.95?(ot.step={scale:ot.scale,at30:t},ot.scale=Math.max(.9,ot.scale*.84),vo()):ot.half||(ot.half=!0,ot.ms=33)}else ot.bad=0,!ot.half&&ot.ms<17.4&&ot.scale<ot.max&&++ot.good>600&&(ot.good=0,ot.scale=Math.min(ot.max,ot.scale*1.1),vo())}function Hg(){Object.assign(ot,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:Mr,cos:BR,PI:Ar,abs:hp,min:Wg,max:Ml,exp:Es,hypot:up,atan2:qg,asin:Xg,sqrt:zR}=Math,xt=(n,e=0,t=1)=>Ml(e,Wg(t,n)),ft=n=>(n=xt(n),n*n*(3-2*n)),Tr=(n,e,t)=>n+(e-n)*t,ct={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.8,.5,.8],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},bedside:{p:[.98,1.26,2.74],at:[1.52,.8,2.6],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},fp=n=>qg(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),dp=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return Xg(e[1]/up(...e))},M={at:"cover",p:new V(...ct.cover.p),yaw:fp(ct.cover),pitch:dp(ct.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},Yg=(n,e)=>{let t=(n-e)%(2*Ar);return e+(t>Ar?t-2*Ar:t<-Ar?t+2*Ar:t)};function yt(n,e){if(M.at===n&&M.t>=1)return M.ox*=.999,Promise.resolve(!0);M.glance=null;let t=ct[n],i=M.p.clone(),r=new V(...t.p),s=up(i.x-r.x,i.z-r.z),a=M.yaw+M.ox,o=Yg(fp(t),a);if(M.from={a:i,b:r,yaw:a,pitch:M.pitch+M.oy,y1:o,p1:dp(t),mid:null,d:s,fov:M.fov,f1:t.fov||0},t.hut)t.mid&&(M.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)M.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=Tr(l.x,.1,Ml(i.z,r.z)>1.9?.9:.25),l.y=Ml(i.y,r.y,1.5),M.from.mid=l}return M.dur=e||xt(.55+s*.62,.6,t.out?3.6:3),M.t=0,M.at=n,M.ox=M.oy=M.vx=M.vy=0,M.stepped=0,M.onArrive?.(!1),new Promise(l=>M.onArrive=l)}function pp(n,e){let t=1.55/innerHeight*1.25;M.vx=n*t,M.vy=e*t,M.ox+=M.vx,M.oy+=M.vy}function Dt(n,e,t,i=1){let[r,s,a]=ct[M.at].look,o=r<5,l=Yg(qg(-(n-M.p.x),-(t-M.p.z)),M.yaw+M.ox)-M.yaw,c=Xg(xt((e-M.p.y)/up(n-M.p.x,e-M.p.y,t-M.p.z),-1,1))-M.pitch;o&&(l=xt(l,-r*.8,r*.8),c=xt(c,-a*.8,s*.8)),M.glance={yaw:l,pitch:c,k:i,t:o?1.2:3}}function Zg(n){let e=ct[M.at];if(M.phase+=n,M.t<1){let I=M.from;M.t=Wg(1,M.t+n/M.dur);let R=ft(M.t);if(I.mid){let T=1-R;M.p.set(0,0,0).addScaledVector(I.a,T*T).addScaledVector(I.mid,2*T*R).addScaledVector(I.b,R*R)}else M.p.lerpVectors(I.a,I.b,R);let P=ft(M.t*(I.mid?1.05:1.25));if(M.yaw=Tr(I.yaw,I.y1,P),M.pitch=Tr(I.pitch,I.p1,ft(M.t*1.1-.1))-(I.d>1?.1*Mr(Ar*M.t):0),M.fov=Tr(I.fov,I.f1,R),I.d>.8){let T=Ml(1,Math.round(I.d/.68)),v=M.t*T;M.bob=Mr(Ar*(v%1))*.026*Mr(Ar*xt(M.t*1.15)),Math.floor(v)>M.stepped&&(M.stepped=Math.floor(v),M.onStep?.())}if(M.t===1){let T=M.onArrive;M.onArrive=null,M.bob=0,T?.(!0)}}if(M.glance&&(M.glance.t-=n)<0&&(M.glance=null),M.glance&&!M.grab){let I=M.glance,R=1-Es(-n*2.6*I.k);M.ox+=(I.yaw-M.ox)*R,M.oy+=(I.pitch-M.oy)*R,hp(I.yaw-M.ox)<.03&&(M.glance=null)}if(M.grab)M.glance=null;else{M.ox+=M.vx*n*60*.9,M.oy+=M.vy*n*60*.9;let I=Es(-n*5.2);M.vx*=I,M.vy*=I}let[t,i,r]=e.look,s=1-Es(-n*9),a=M.t<1?M.from.p1:M.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&hp(M.ox)>t&&(M.ox=Tr(M.ox,Math.sign(M.ox)*t,s)),M.oy>l&&(M.oy=Tr(M.oy,l,s)),M.oy<o&&(M.oy=Tr(M.oy,o,s)),t<5){let I=Es(-n*(M.grab?0:.9));M.ox*=I,M.oy*=I}let c=M.breath,f=M.phase,d=Mr(f*1.45)*c,u=Mr(f*.61+1)*.6+Mr(f*.37)*.4;M.shake*=Es(-n*4.2),M.jolt*=Es(-n*7),M.roll+=(M.rollTo-M.roll)*(1-Es(-n*3));let p=M.shake,g=M.yaw+M.ox+.0065*u+p*.02*Mr(f*47),w=M.pitch+M.oy+.0042*d+p*.024*Mr(f*53)-M.jolt*.03;me.position.copy(M.p).add(M.extra),me.position.y+=.0042*d-M.bob+p*.006*Mr(f*61),me.position.x+=.004*u+Mr(Ar*M.stepped)*M.bob,me.rotation.set(w,g,M.roll+.004*u-M.vx*.22,"YXZ");let x=me.aspect>1,m=M.fov||(x?48:xt(66+(.46-me.aspect)*60,60,74));x&&M.fov&&(m=M.fov*.8),M.scanZoom=(M.scanZoom||0)+((M.at==="field"?1:0)-(M.scanZoom||0))*(1-Es(-n*5));let S=360/Ar*Math.atan(.405/me.aspect);m+=Ml(0,S-m)*M.scanZoom,hp(me.fov-m)>.01&&(me.fov=m,me.updateProjectionMatrix()),me.updateMatrixWorld(),Re.eye.value.copy(me.position)}function ri(n){let e=ct[n];M.at=n,M.t=1,M.p.set(...e.p),M.yaw=fp(e),M.pitch=dp(e),M.ox=M.oy=M.vx=M.vy=M.bob=0,M.fov=e.fov||0,M.roll=M.rollTo=0,M.glance=null,M.onArrive=null,M.extra.set(0,0,0)}var Mt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new Kt,tips:{},tap:0},zi,$r,Rs;async function Qg(){let n=new Uint8Array(await(await ar("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=mu(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Rs=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Rs.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Rs.poses.length*i*6/4)*4+i*4,Rs.tri*3),zi={},$r={},Rs.poses.forEach((l,c)=>{let f=new Int16Array(e,s+c*i*6,i*3),d=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)d[p]=f[p]/32767*Rs.scale;for(let p=0;p<r.length;p+=3){let g=r[p]*3,w=r[p+1]*3,x=r[p+2]*3,m=d[w]-d[g],S=d[w+1]-d[g+1],I=d[w+2]-d[g+2],R=d[x]-d[g],P=d[x+1]-d[g+1],T=d[x+2]-d[g+2],v=S*T-I*P,A=I*R-m*T,B=m*P-S*R;for(let N of[g,w,x])u[N]+=v,u[N+1]+=A,u[N+2]+=B}for(let p=0;p<i*3;p+=3){let g=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=g,u[p+1]/=g,u[p+2]/=g}zi[l]=d,$r[l]=u});let a=new Uint8Array(e,s+Math.ceil(Rs.poses.length*i*6/4)*4,i*4);[a,r]=vM(a,r),i=a.length/4;let o=Ci(zi.relax.slice(),$r.relax.slice(),new Float32Array(i*2),a,r);Mt.mesh=new nt(o,Rn({vcol:!0,live:1,probe:[.12,.08,.3]})),Mt.mesh.frustumCulled=!1,Mt.mesh.visible=!1,Mt.tips=Rs.tips,ut.add(Mt.mesh)}function vM(n,e){let t=n.length/4,i=zi.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let m=0;m<t;m++){let S=[0,1,2].map(I=>Math.round(i[m*3+I]*2e4)).join();r.has(S)||r.set(S,m),s[m]=r.get(S)}for(let m=0;m<e.length;m+=3)for(let S=0;S<3;S++){let I=e[m+S],R=e[m+(S+1)%3],P=s[I]<s[R]?s[I]+"_"+s[R]:s[R]+"_"+s[I];a.has(P)?a.set(P,null):a.set(P,[I,R])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([m])=>i[m*3+2]));l=l.filter(([m,S])=>i[m*3+2]>c-.05&&i[S*3+2]>c-.05);let f=[...new Set(l.flat())],d=new Map(f.map((m,S)=>[m,S])),u=Mt.ring=f.length,p=[[.1,1.12],[.62,1.7]],g=t+u*p.length,w=[...e];l.forEach(([m,S])=>{let I=[m,S],R=P=>P;p.forEach((P,T)=>{let v=N=>t+T*u+d.get(N),A=T?t+(T-1)*u+d.get(m):m,B=T?t+(T-1)*u+d.get(S):S;w.push(B,A,v(m),B,v(m),v(S))})});for(let m in zi){let S=new Float32Array(g*3),I=new Float32Array(g*3),R=[0,0,0];S.set(zi[m]),I.set($r[m]);for(let P of f)for(let T=0;T<3;T++)R[T]+=zi[m][P*3+T]/u;p.forEach(([P,T],v)=>f.forEach((A,B)=>{let N=(t+v*u+B)*3;for(let k=0;k<3;k++)S[N+k]=R[k]+(zi[m][A*3+k]-R[k])*(k<2?T:0)+(k===2?P:0),I[N+k]=$r[m][A*3+k]})),zi[m]=S,$r[m]=I}let x=new Uint8Array(g*4);return x.set(n),p.forEach((m,S)=>f.forEach((I,R)=>x.set(n.subarray(I*4,I*4+4),(t+S*u+R)*4))),[x,new Uint16Array(w)]}var Jg=new V,Tl=new V,Cs=new V,$g=new Bt,na=new V,Kg=new V,wu=new Kt,jg=new V;function xn(n,e,t="i"){Mt.mesh&&(Mt.pose!==e&&(_M(),Mt.pose=e,Mt.blend=0),Mt.target=n,Mt.tip=t,!Mt.on&&Mt.k<.02&&(Mt.k=0,Mt.fresh=!0),Mt.on=!0)}Mt.gripPose=()=>({p:zi.grip,n:$r.grip});Mt.poses=()=>({P:zi,N:$r});var Vi=()=>{Mt.on=!1},Su,mp;function _M(){let n=Mt.mesh.geometry;Su=n.attributes.position.array.slice(),mp=n.attributes.normal.array.slice()}function ex(n){let e=Mt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Su){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=zi[e.pose],f=$r[e.pose],d=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<o.length;u++)o[u]=Su[u]+(c[u]-Su[u])*d,l[u]=mp[u]+(f[u]-mp[u])*d;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();na.copy(t.at),jg.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(me.matrixWorld),t.arm?Cs.copy(t.arm):Cs.copy(jg).sub(na),Cs.normalize(),Tl.copy(t.up||me.up),Tl.addScaledVector(Cs,-Tl.dot(Cs)).normalize(),Jg.crossVectors(Tl,Cs),$g.makeBasis(Jg,Tl,Cs),wu.setFromRotationMatrix($g);let i=e.tips[e.pose][e.tip];Kg.set(i[0],i[1],i[2]).applyQuaternion(wu),na.sub(Kg);let r=1-e.k;na.addScaledVector(Cs,r*.34+e.tap*.035),na.y-=r*.16,e.fresh&&(e.pos.copy(na),e.q.copy(wu),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(na,s),e.q.slerp(wu,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var yM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},nx=[],ix=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{nx[e]=await createImageBitmap(await ar(`assets/${n}.jpg`))})),rx=()=>Promise.all(Object.entries(yM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),tx=11,Qt=()=>(tx=Math.imul(tx,1664525)+1013904223>>>0)/4294967296,Ru="#1b2450";var Au="#8c2420";function _o(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Qt()*n,c=Qt()*e,f=(.05+Qt()*.3)*n,d=s.createRadialGradient(l,c,0,l,c,f);d.addColorStop(0,`rgba(${Qt()<.5?"96,70,36":"225,215,185"},${.05*i})`),d.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=d,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${Qt()*.22})`,s.beginPath(),s.arc(Qt()*n,Qt()*e,Qt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function Je(n,e,t,i,r,s="lee",a=Ru,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(Qt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+Qt()*.18,n.fillText(c,l,(Qt()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var Gi=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function Eu(n,e,t,i,r=Ru,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(Qt()+.3)+(a/9%s-s/2)*2);n.stroke()}function ia(n,e,t,i=1,r=Ru,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),o=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),o&&n.lineTo(-5+33*o,18-46*o),n.stroke(),n.restore()}var Vn=768,Al=1040,xp=[Vn,Al],bM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],Kr=n=>330+n*62;function El(n,e,t=!0){let[i,r]=_o(Vn,Al);if(t)for(let s of[Vn*.3,Vn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return Je(r,n,56,122,40,"form","#22262c"),Je(r,e,56,164,25,"form","#3b3f45"),Gi(r,50,182,Vn-50,182,4),[i,r]}function sx(n=[],e=!1){let[t,i]=El("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return Je(i,"DATE",56,232,24,"form","#3b3f45"),Je(i,e?"29 Aug 96":"28 Aug 96",134,232,36),Je(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),Je(i,e?"0600 h":"2230 h",582,232,36),Je(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),Je(i,"PRESENT",596,282,23,"form","#3b3f45"),bM.forEach((r,s)=>{Gi(i,50,Kr(s)+18,Vn-50,Kr(s)+18,1.5,"rgba(40,50,60,.35)"),Je(i,s+1+"",66,Kr(s),29,"form","#22262c"),Je(i,"REC "+r,126,Kr(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Kr(s)-32,40,40)}),Gi(i,50,840,Vn-50,840,4),Je(i,"STRENGTH",56,898,28,"form","#22262c"),Je(i,"PRESENT",300,898,28,"form","#22262c"),Je(i,"ABSENT",540,898,28,"form","#22262c"),Je(i,"8",212,902,50),Je(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),Gi(i,250,984,Vn-60,984,1.5),Je(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&ia(i,650,Kr(s)-12)),t}var vp=(n,e,t,i,r,s,a)=>e.forEach(o=>{if(o){let[l,...c]=Array.isArray(o)?o:[o];if(Je(n,l,60,t,r,i,a),c[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(l).width;Eu(n,56,t-r*.28,f,a),Eu(n,60,t-r*.18,f-10,a,3)}}t+=s});function ax(){let[n,e]=El("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let t=0;t<12;t++)Gi(e,50,250+t*62,Vn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return vp(e,["2230  Last parade. 8 present.","2240  Lights out.",["2315  Phone rang. Ravi.","x"],["          I put it down.","x"],"2315  Wrong number.","0000  All asleep.","0100  All asleep."],244,"lee",37,62,Ru),n}function ox(){let[n,e]=El("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)Gi(e,50,250+t*62,Vn-50,250+t*62,1.2,"rgba(60,80,110,.3)");vp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)Je(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return Je(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",Au,-.05),n}function lx(){let[n,e]=El("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)Gi(e,50,250+t*62,Vn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return vp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function ra(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=El(n,e);for(let r=0;r<12;r++)Gi(i,50,250+r*62,Vn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function cx(){let[n,e]=_o(Vn,Al,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Qt()*Vn,Qt()*Al,1+Qt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),Je(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),Je(e,"A COY",160,700,27,"form","#3b3f45"),Je(e,"P. TEKONG",430,700,27,"form","#3b3f45"),Je(e,"From  Jan 87",160,768,40),Je(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Vn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Vn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Qt()*.7})`,e.beginPath(),e.ellipse(Qt()*Vn,Qt()*Al*.5,Qt()*9,Qt()*3,Qt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var or=(n,e,t,i,r=1)=>{let[s,a]=_o(n,e,t,r);return i(a,n,e),s},Gn={p_orders:n=>or(512,708,"#d2ccb8",(e,t)=>{Je(e,"STANDING ORDERS",60,70,43,"form","#20242a"),Je(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),Gi(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])Je(e,r,36,i,31,"form","#262a30"),i+=53;Gi(e,86,i-40,470,i-40,4,Au)}),p_card:()=>or(512,711,"#d8d2bd",(n,e)=>{Je(n,"TELEPHONE",120,84,50,"form",Au),Gi(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{Je(n,t,40,220+r*118,47,"form","#22262c"),Je(n,i+"",418,226+r*118,72,"form","#22262c"),Gi(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>or(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=Au,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>Tu("REC RAVI"),p_nameLee:()=>Tu("REC LEE W M"),p_bunk1:()=>Tu("LEE"),p_bunk2:()=>Tu("RAVI"),p_torch:()=>or(384,82,"#b9ae8c",n=>Je(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>or(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Mu(44),p_out42:()=>Mu(42),p_out43:()=>Mu(43),p_out44:()=>Mu(44),p_str42:()=>gp(42,"7","1"),p_str43:()=>gp(43,"8","-"),p_str44:()=>gp(44,"8","-"),p_note:()=>or(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>Je(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),Je(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>or(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),Je(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),Je(e,"Amma",128,396,64,"ravi","#5b1f2c"),Je(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?Je(e,"Lee",236,488,46,"lee","#1b2450"):Je(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>or(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Mu=n=>or(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),gp=(n,e,t)=>or(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),Je(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&Je(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(Qt()*r,100+Qt()*340),i.rotate(-.4+Qt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Tu=n=>or(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function hx(){let[n,e]=_o(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function ux(){let[n,e]=_o(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Is(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Is=n=>(62+n*29.5)*Math.PI/180;function fx(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Is(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Is(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Er=n=>Og(n);function dx(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function px(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Qt()*.3})`,e.fillRect(0,t,64,1);return n}function Cu(n){let[e,t]=_o(360,522,"#e4dfd0",.4),i=nx[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),Je(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Tp={};Nf(Tp,{V:()=>ue,W:()=>_,book:()=>He,build:()=>bp,closeBook:()=>TM,dialAt:()=>Nl,dialPoint:()=>Mp,fig:()=>Nt,flip:()=>ts,hitBox:()=>lr,holdPencil:()=>ua,onPlane:()=>fa,pagePoint:()=>wo,pages:()=>es,pic:()=>ln,rayAt:()=>mi,screen:()=>Sp,track:()=>ku,update:()=>wp});var{sin:rn,cos:di,PI:pi,abs:Dl,min:yo,max:Qr,exp:$n,atan2:wM,hypot:vx}=Math,ue=(n,e,t)=>new V(n,e,t),_={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},ln={},Cl={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},He={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Hn(n,e,t,i=1,r=!1){let s=Jr[n],a=new nt(gn(s.w,s.h),Rn({tex:Er(e),pic:!0,live:i,probe:t,out:r}));return Vg(a,s),n==="p_dial"&&a.translateZ(.0032),ut.add(a),ln[n]=a,a}var Ou=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Er(e),this.mesh=new nt(gn(He.w*(i?1.04:1),He.h*(i?1.03:1),1,r),Rn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(He.x,He.y+.013-t*.0012,He.z-He.h/2),this.mesh.frustumCulled=!1,ut.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=He.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=He.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let f=c/s,d=this.stiff?this.f*pi*.985:pi*.985*ft(xt(this.f*1.7-.7*(1-f)))+l*f*f*3;for(let u=0;u<2;u++)e.position.setXYZ(c*2+u,u?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+u,0,di(d),-rn(d));i+=rn(d)*a,r+=di(d)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&He.top===this.i?1:0;t!==(this.l||0)&&(this.l=Dl(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-$n(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-$n(-e*30)):Dl(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-$n(-e*7.5)),this.bend())}},wo=(n,e,t=.002)=>ue(He.x+(n-.5)*He.w,He.y+.013+t,He.z-He.h/2+e*He.h),Fu,ha,_x,yx,oa,Ps,Iu,yp,la;function SM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function ku(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],f)=>{let d=s===3?.2:.125,u=di(l),p=rn(l);for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let x=g*d,m=w*c;e.push(a-x*u+m*p,.003+f*2e-5,o+x*p+m*u),t.push(0,1,0),i.push((s+.5+g*.98)/4,.5+w)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),la.geometry.dispose(),la.geometry=Ci(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),la.visible=n.length>0}function MM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new nt(gn(.78,1.05),new Js({map:new _s(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-pi/2,i.visible=!1,ut.add(i),i}function bp(){let n=new nt(gn(34,14),wl(1));n.position.set(0,3,13),n.rotation.y=pi,ut.add(n);let e=new nt(gn(150,40),wl(-1));e.position.set(0,3,-7),ut.add(e),Hn("p_orders",Gn.p_orders(),[.35,.08,.4]),Hn("p_card",Gn.p_card(),[.25,.05,.4]),Hn("p_calendar",Gn.p_calendar(),[.3,.1,.4]),Hn("p_44",Gn.p_44(),[.05,.15,.4]),Hn("p_nameRavi",Gn.p_nameRavi(),[.12,.2,.4]),Hn("p_nameLee",Gn.p_nameLee(),[.12,.2,.4]),Hn("p_bunk1",Gn.p_bunk1(),[.05,.25,.4]),Hn("p_bunk2",Gn.p_bunk2(),[.05,.25,.4]),Hn("p_torch",Gn.p_torch(),[.2,.05,.4]),Hn("p_cig",Gn.p_cig(),[.02,.1,.2]),Hn("p_clock",hx(),[.6,.2,.5]),Hn("p_note",Gn.p_note(),[.1,.1,.2]),Hn("p_birthday",Gn.p_birthday(),[.02,.08,.15]),Hn("p_photo",Cu(),[.1,.1,.2]),Jr.p_bag&&(Hn("p_bag",Gn.p_bag(),[.05,.15,.5]),ae.kitbag.attach(ln.p_bag),ln.p_bag.rotateZ(pi),_.bagY=ae.kitbag.position.y);let t=(u,p,g)=>{let w=gn(u,p);w.translate(0,p*.42,0);let x=new nt(w,Yr("void main(){o=vec4(grade(vec3(.004)),1.);}"));return x.position.set(.2,2.79,.0445+g),ut.add(x),x};_x=t(.01,.058,0),yx=t(.007,.086,6e-4);let i=(u,p,g,w)=>{ae[p].attach(u),u.position.set(g,w,-.0112),u.rotation.set(0,pi,0)};i(ln.p_note,"lockRavi",-.155,.47),i(ln.p_photo,"lockRavi",-.125,.28),ae.lockRavi.attach(ln.p_nameRavi),ae.lockLee.attach(ln.p_nameLee),ln.p_nameRavi.position.set(-.138,.63,.0092),ln.p_nameLee.position.set(-.138,.63,.0092),ae.door.attach(ae.bolt),ae.door.attach(ae.handle),ae.door.attach(ln.p_44),ae.torch.attach(ln.p_torch),_.boltX=ae.bolt.position.x;let r=Hn("p_dial",ux(),[.2,.04,.4]);Fu=new nt(gn(.114,.114),Rn({tex:Er(fx()),pic:!0,live:1,probe:[.2,.04,.4]})),Fu.position.z=.0022,r.add(Fu),Iu=new nt(gn(.03,.006),Rn({tex:Er(dx()),pic:!0,live:1})),Iu.position.set(di(-.24)*.048,rn(-.24)*.048,.0034),Iu.rotation.z=-.24,r.add(Iu),ha=new nt(RM(),Yr("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),ha.frustumCulled=!1,ut.add(ha);let s=new nt(AM(He.w*1.04,.012,He.h*1.03),Rn({tex:Er(px()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(He.x,He.y+2e-4,He.z),ut.add(s),He.board=s,oa=new Vr;let a=new nt(EM(),Rn({vcol:!0,live:1}));oa.add(a),oa.visible=!1,ut.add(oa);let o=Mt.mesh.geometry.clone(),l=Mt.gripPose(),c=o.attributes.position.array,f=o.attributes.normal.array;for(let u=0;u<c.length;u+=3)c[u]=-l.p[u],c[u+1]=l.p[u+1],c[u+2]=l.p[u+2],f[u]=-l.n[u],f[u+1]=l.n[u+1],f[u+2]=l.n[u+2];let d=o.index.array;for(let u=0;u<d.length;u+=3){let p=d[u];d[u]=d[u+1],d[u+1]=p}Ps=new nt(o,Rn({vcol:!0,live:1,probe:[.11,.07,.24]})),Ps.frustumCulled=!1,Ps.visible=!1,ut.add(Ps);for(let u of[42,43,44])for(let p of["p_out","p_str"]){let g=Hn(p+u,Gn[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&ae.door.attach(g)}la=new nt(gn(.01,.01),new Js({map:new _s(SM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),la.frustumCulled=!1,la.visible=!1,ut.add(la),ae.strayboot.visible=!1,_.home={recv:{p:ae.receiver.position.clone(),q:ae.receiver.quaternion.clone()},torch:{p:ae.torch.position.clone(),q:ae.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])ae[u].visible=!1;yp=MM()}function es(n){for(let e of He.sheets)ut.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();He.top=0,He.sheets=[new Ou(cx(),0,!0),...n.map((e,t)=>new Ou(e,t+1))],He.top=0}function ts(n){let e=He,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function TM(){for(let n of He.sheets)n.to=0;He.top=0}function AM(n,e,t){let i=gn(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,f,d,u],p)=>{for(let[g,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+f[0]*g+d[0]*w,c[1]+f[1]*g+d[1]*w,c[2]+f[2]*g+d[2]*w),s.push(...u),a.push(g+.5,w+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Ci(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function EM(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let f=0;f<s;f++){let d=f/s*2*pi;if(e.push(a*di(d),o,a*rn(d)),t.push(di(d),0,rn(d)),i.push(...l.map(u=>(u/255)**2*255),255),c){let u=(c-1)*s+f,p=(c-1)*s+(f+1)%s;r.push(u,u+s,p,p,u+s,p+s)}}}),Ci(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var aa=300,si=5;function RM(){let n=[];for(let e=0;e<aa-1;e++)for(let t=0;t<si;t++){let i=e*si+t,r=e*si+(t+1)%si;n.push(i,i+si,r,r,i+si,r+si)}return Ci(new Float32Array(aa*si*3),new Float32Array(aa*si*3),new Float32Array(aa*si*2),new Uint8Array(aa*si*4),new Uint16Array(n))}var Pu=ue(),Lu=ue(),Il=ue(),Du=ue(),mx=ue(),Pl=ue(),Nu=ue(),Uu=ue(),_p=ue(),sa=ue();function CM(){Pu.set(1.625+.235*ft(_.recv),.778,.19+.05*_.recv),Lu.set(-.098,-.03,0).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position);let n=Pu.distanceTo(Lu);Il.addVectors(Pu,Lu).multiplyScalar(.5),Il.y-=Qr(.02,.42-n*.5),Il.z-=.02,Il.x-=.16-.26*_.recv;let e=ha.geometry.attributes.position,t=ha.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Pu,(1-a)*(1-a)).addScaledVector(Il,2*a*(1-a)).addScaledVector(Lu,a*a),r=.0068,s=40;for(let a=0;a<aa;a++){let o=a/(aa-1);i(o,Du),i(yo(1,o+.01),mx),Nu.subVectors(mx,i(Qr(0,o-.01),Pl)).normalize(),Uu.set(0,0,1).cross(Nu).normalize(),_p.crossVectors(Nu,Uu);let l=o*s*2*pi,c=r*ft(o*14)*ft((1-o)*14);Du.y=Qr(Du.y,.7725),Pl.copy(Du).addScaledVector(Uu,di(l)*c).addScaledVector(_p,rn(l)*c);for(let f=0;f<si;f++){let d=f/si*2*pi;sa.set(0,0,0).addScaledVector(Uu,di(l)*di(d)).addScaledVector(_p,rn(l)*di(d)).addScaledVector(Nu,rn(d)),e.setXYZ(a*si+f,Pl.x+sa.x*.0021,Pl.y+sa.y*.0021,Pl.z+sa.z*.0021),t.setXYZ(a*si+f,sa.x,sa.y,sa.z)}}e.needsUpdate=t.needsUpdate=!0}var Ll=new Kt,jr=ue(),bx=new Bt,Rr=ue(),ca=ue(),bo=ue(),IM=(n,e,t,i)=>(Rr.copy(e).normalize(),ca.copy(t).addScaledVector(Rr,-t.dot(Rr)).normalize(),bo.crossVectors(Rr,ca),n.setFromRotationMatrix(bx.makeBasis(Rr,ca,bo))),Nt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},fi=0;function wp(n,e){fi+=n,Re.time.value=fi;for(let v in _.L)_.L[v]+=(_.T[v]-_.L[v])*(1-$n(-n*(v==="spill"?9:5)));let t=_.L,i=1-.05*(rn(fi*31)>.93?1:0)-.02*rn(fi*7.3),r=_.flicker>0?rn(fi*43)+rn(fi*71)>.1?1:.12:1;_.flicker=Qr(0,_.flicker-n),Re.lamp.value.set(...Cl.lamp).multiplyScalar(t.lamp*(1+.012*rn(fi*13))*r),Re.corr.value.set(...Cl.corr).lerp(jr.set(1,.8,.58),_.dawn).multiplyScalar(t.corr*i*(_.corrF??1)*(_.dip>0?.03:1)),_.dip=Qr(0,(_.dip||0)-n);let s=Re.flash.value;Re.moon.value.set(...Cl.moon).lerp(jr.set(1,.93,.82),_.dawn).multiplyScalar(t.moon+s*(_.hut?.25:5)),Re.tube.value.set(...Cl.tube).multiplyScalar(t.tube*(_.tubeF??1)),Re.spill.value.set(...Cl.spill).multiplyScalar(t.spill*i),Re.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Re.moon.value,.012),Re.dawn.value=_.dawn,Re.away.value.set(Qr(0,t.corr)*i*(_.midF??1)*(_.dip>0?.03:1),Qr(0,t.corr)*i*(_.farF??1)*(_.dip>0?.03:1),ft(Dl(_.door)/1.2)),Re.gap.value=t.corr*.95*i*(1-ft(_.door*3)),Re.flash.value*=$n(-n*7);let a=-rn(me.rotation.y)*di(me.rotation.x),o=-di(me.rotation.y)*di(me.rotation.x),l=1.35-me.position.x,c=.25-me.position.z,f=vx(l,c),d=ft(((a*l+o*c)/f-.35)/.5)*ft((3.2-f)/2)*yo(1,t.lamp);d=Qr(d,ft(-me.rotation.x*1.4-.5)*(f<1?1:0),yo(1,t.tube),yo(1,t.spill*1.4)*(M.at==="open"?.85:.7),_.torch&&_.torchOn?.55:0),me.position.z<-.1&&(d=.3+.55*yo(1,me.position.x>-3.6?_.corrF??1:me.position.x>-9?_.midF??1:_.farF??1));let u=_.hut?_.hut*_.expo:_.expo*Tr(4.1,1,d)*(!_.torch&&["lockRavi","lockLee","low"].includes(M.at)?1.7:1);Re.expo.value+=(u-Re.expo.value)*(1-$n(-n*(u<Re.expo.value?4:1.3))),_.door+=(_.doorTo-_.door)*(1-$n(-n*3.4)),_.rattle*=$n(-n*7),ae.door.material?.uniforms&&(ae.door.material.uniforms.gain.value=Tr(1,.26,ft(Dl(_.door)/1.2))),ae.door.rotation.y=_.door+_.rattle*.012*rn(fi*58),ae.bolt.position.x=_.boltX+_.bolt*.083+_.rattle*.002*rn(fi*77),ae.bolt.rotation.x=-_.boltTurn||0,ae.handle.rotation.z=-_.handle*.62-_.rattle*.03*rn(fi*49);for(let v of["lockRavi","lockLee"])_[v]+=(_[v+"To"]-_[v])*(1-$n(-n*5)),ae[v].rotation.y=_[v];_.fanV+=(_.fan-_.fanV)*(1-$n(-n*.7)),_.fanA=(_.fanA||0)+n*4.4*_.fanV,ae.fan0.rotation.y=_.fanA,ae.fan1.rotation.y=-_.fanA*.93+1;let p=_.home.recv,g=ae.receiver;_.recv+=((_.held?1:0)-_.recv)*(1-$n(-n*7));let w=ft(_.recv),x=me.aspect>1,m=M.at==="dial"?.022:0;jr.set((x?.125:.07)+m,-.047-m,-.128).applyMatrix4(me.matrixWorld),IM(Ll,Rr.set(-.2,-.62,-.74).transformDirection(me.matrixWorld).clone(),ca.set(.85,-.42,.1).transformDirection(me.matrixWorld).clone()),g.position.lerpVectors(p.p,jr,w),g.position.y+=rn(w*pi)*.05,g.quaternion.slerpQuaternions(p.q,Ll,w),_.ring&&!_.held&&(g.position.y+=Dl(rn(fi*95))*.0016*_.ring,g.rotation.z+=rn(fi*88)*.006*_.ring),g.material.uniforms.live.value=w,g.material.uniforms.probe.value.set(.15,.08,.3),(w>.002||_.ring||!ha.done)&&(CM(),ha.done=w<=.002&&!_.ring),ln.p_dial.material.uniforms.live.value=1,Fu.rotation.z=-_.dial;for(let v of He.sheets)v.step(n);yx.rotation.z=-_.minutes/60*2*pi,_x.rotation.z=-_.minutes/720*2*pi;let S=ae.torch,I=_.home.torch;_.torchK=(_.torchK||0)+((_.torch?1:0)-(_.torchK||0))*(1-$n(-n*6));let R=ft(_.torchK);_.low=(_.low||0)+((["desk","book","dial","gap"].includes(M.at)||_.stow?1:0)-(_.low||0))*(1-$n(-n*5)),jr.set((x?-.21:-.098)-.06*_.low,-.158-.17*_.low+.01*rn(fi*1.4),-.335).applyMatrix4(me.matrixWorld);let P=ca.set(.02,.1,-1).transformDirection(me.matrixWorld).clone();if(_.aim||=P.clone(),_.aim.lerp(P,1-$n(-n*9)).normalize(),bo.copy(_.aim),Rr.set(0,1,0).cross(bo).normalize(),ca.crossVectors(bo,Rr),Ll.setFromRotationMatrix(bx.makeBasis(Rr,ca,bo)),R>.001){let v=_.torchFix||=LM();Ll.multiply(v),S.position.lerpVectors(I.p,jr,R),S.quaternion.slerpQuaternions(I.q,Ll,R)}S.material.uniforms.live.value=R,S.material.uniforms.probe.value.set(.04,.03,.12),Re.torch.value+=((_.torch&&_.torchOn?1.25*(1-.75*_.low):0)*(_.torchF??1)-Re.torch.value)*(1-$n(-n*22)),_.torchSelf&&!_.torch?(Re.torch.value+=(.9*(_.torchF??1)-Re.torch.value)*(1-$n(-n*30)),Re.torchAt.value.set(1.93,.83,.6),Re.torchTo.value.set(-.02,-.015,1).normalize()):(Re.torchTo.value.copy(_.aim),Re.torchAt.value.copy(jr.set(-.1,-.09,-.34).applyMatrix4(me.matrixWorld))),Ps.visible=R>.5,Ps.visible&&(Ps.position.set((x?-.245:-.128)-.06*_.low,-.222-.17*_.low+.01*rn(fi*1.4),-.215).applyMatrix4(me.matrixWorld),Ps.quaternion.copy(me.quaternion).multiply(PM));let T=Nt.it.on?Nt.it:Nt.ravi.on?Nt.ravi:null;yp.visible=!!T&&T.z>-2,T&&yp.position.set(T.x,.006,T.z+.27);for(let v in Nt){let A=Nt[v],B=ae["fig_"+v];B.visible=A.on,A.on&&(B.position.set(A.x,A.y||0,A.z),B.rotation.set(A.rx||0,A.yaw,A.rz||0),B.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),B.material.uniforms.gain.value=v==="it"?.07:.5)}}var PM=new Kt().setFromAxisAngle(ue(1,0,0),.38).multiply(new Kt().setFromAxisAngle(ue(0,0,1),.95)).multiply(new Kt().setFromAxisAngle(ue(0,1,0),-.22));function LM(){return new Kt().setFromAxisAngle(ue(0,1,0),34*pi/180).multiply(new Kt().setFromAxisAngle(ue(1,0,0),pi/2)).invert()}function ua(n,e,t=!0){oa.visible=t,n&&(oa.position.copy(n),oa.quaternion.setFromUnitVectors(jr.set(0,1,0),Rr.copy(e).normalize()))}var gx=new al,xx=new St,iC=ue();function mi(n,e){return xx.set(n/innerWidth*2-1,1-e/innerHeight*2),gx.setFromCamera(xx,me),gx.ray}function fa(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,ue()):null}function lr(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,f,d,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),g=(d-u/2-c)*p,w=(d+u/2-c)*p;if(g>w&&([g,w]=[w,g]),o=Qr(o,g),l=yo(l,w),o>l)return null}return o}function Sp(n){let e=n.clone().project(me);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function Nl(n,e,t=mi(n,e)){let i=ln.p_dial,r=ue(0,0,1).applyQuaternion(i.quaternion),s=jr.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,ue()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:wM(o.y,o.x),r:vx(o.x,o.y),p:a}}var Mp=(n,e)=>{let t=Is(n)-e;return ue(di(t)*.0383,rn(t)*.0383,.004).applyQuaternion(ln.p_dial.quaternion).add(ln.p_dial.position)};var So=[],oe={now:0},E=n=>new Promise(e=>So.push({at:oe.now+n,ok:e})),Ue=(n,e=1/0)=>new Promise(t=>So.push({test:n,at:oe.now+e,ok:t}));function wx(n){oe.now+=n;let e=So;So=[];for(let t of e)t.test?.()?t.ok(!0):oe.now>=t.at?t.ok(!1):So.push(t)}var Sx=()=>{So=[]};var Bu=["present","wrong","nobody","two","seven"],Tx=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",Mx=2,DM=()=>{try{return JSON.parse(localStorage.getItem(Tx))||{}}catch{return{}}},Ap=()=>({nights:0,found:[],resume:null,met:!1}),Ax=new URLSearchParams(location.search).has("range"),Ep=DM();Ax&&Object.assign(Ep,Ap(),{rhythm:null});var Ye=Object.assign({captions:2,bright:1,sound:1,sway:1},Ap(),Ep,Ep.edition===Mx?null:Ap(),{edition:Mx}),Cr=()=>{try{Ax||localStorage.setItem(Tx,JSON.stringify(Ye))}catch{}};function Ul(){let n=Ye.rhythm;return Array.isArray(n)&&n.length===2&&n.every(e=>Number.isFinite(e)&&e>=.06&&e<=.96)?n:null}var h={};function Rp(n){for(let e in h)delete h[e];Object.assign(h,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}Rp("range");var Ex={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var ke,ns,kl,Ol,Lp,Ls,ga,Mo,Cp,xa={},Vu={},zu=new Set,Dn={ready:!1,vol:1,muffle:0,inside:0},Ip={},Rx=["voice","fx","rain","air","night","fan","dread","zinc"],NM={rain(){da("rain",.19,{at:[0,2,9]}),da("rain",.11,{via:Lp,at:[0,1.5,-2.4],rate:.93})},night(){da("night",.1,{at:[0,1.5,10]})},zinc(){da("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){da("air",.1,{})},fan(){da("fan",.07,{at:[0,2.7,2.6]})},dread(){da("dread",0,{},"dread")}},Cx=n=>Promise.all(Rx.map(e=>ar(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Ip[e]=t,n?.(),Ix(e)}).catch(()=>{Dn.missing=!0})));async function Ix(n){let e=Ip[n];!ke||!e||(Ip[n]=null,await new Promise(t=>{ke.decodeAudioData(e,r=>{xa[n]=r,t()},t)?.catch?.(t)}),xa[n]&&NM[n]?.())}async function Gu(){if(ke){ke.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}ke=new(window.AudioContext||window.webkitAudioContext),Dn.ctx=ke,ke.resume();let n=ke.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,ns=ke.createGain(),ns.gain.value=0,ns.gain.linearRampToValueAtTime(1,ke.currentTime+1.2),ns.connect(n);let e=ke.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(ke.destination),Dn.out=n,kl=ke.createGain(),kl.connect(ns),Ol=ke.createConvolver(),Ol.buffer=UM(1.25,3.1,3600);let t=ke.createGain();t.gain.value=.55,Ol.connect(t),t.connect(ns),Ls=ke.createBiquadFilter(),Ls.type="lowpass",Ls.frequency.value=900,Ls.Q.value=.3,ga=ke.createGain(),ga.gain.value=.8,Lp=Ls,Ls.connect(ga),ga.connect(kl);let i=ke.createGain();i.gain.value=.5,ga.connect(i),i.connect(Ol),Mo=ke.createBiquadFilter(),Mo.type="highpass",Mo.frequency.value=420;let r=ke.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=ke.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=ke.createWaveShaper();a.curve=Float32Array.from({length:1024},(l,c)=>Math.tanh((c/512-1)*2.6)*.7),Cp=ke.createGain();let o=ke.createStereoPanner?ke.createStereoPanner():ke.createGain();o.pan&&(o.pan.value=.72),Mo.connect(r),r.connect(s),s.connect(a),a.connect(Cp),Cp.connect(o),o.connect(ns),Rx.forEach(Ix),Dn.ready=!0}function UM(n,e,t){let i=ke.sampleRate*n|0,r=ke.createBuffer(2,i,ke.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,f=Math.exp(-2*Math.PI*(t*(1-.75*c))/ke.sampleRate);o=o*f+(Math.random()*2-1)*(1-f),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*ke.sampleRate|0]+=.22}return r}function Px(n,e=1.1,t=1.15){let i=ke.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,Lx(i,n),i}var Lx=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function U(n,e={}){let t=Ex[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!ke||!t||!xa[t[0]?"fx":"voice"])return r;let s=ke.createBufferSource(),a=ke.createGain(),o=a,l,c=ke.currentTime+(e.delay||0)+.003;if(s.buffer=xa[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let d=ke.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,a.connect(d),o=d}if(e.at&&(l=Px(e.at,e.ref,e.roll),o.connect(l),o=l),e.via==="phone")o.connect(Mo);else if(e.via==="out")o.connect(Lp);else{o.connect(kl);let d=e.wet??(e.via==="head"?0:.5);if(d){let u=ke.createGain();u.gain.value=d,(e.at?l:o).connect(u),u.connect(Ol)}}s.start(c,t[1],t[2]+.03);let f={len:i,stop(d=.08){try{a.gain.setTargetAtTime(0,ke.currentTime,d/3),s.stop(ke.currentTime+d)}catch{}},move(d){l&&Lx(l,d)},gain(d,u=.1){a.gain.setTargetAtTime(d,ke.currentTime,u)}};if(e.face&&s.buffer.copyFromChannel){let d=new Float32Array(960),u=s.buffer;f.energy=()=>{let p=ke.currentTime-c;if(p<0||p>=i||!zu.has(f))return 0;let g=Math.floor((t[1]+p)*u.sampleRate);if(g+d.length>u.length)return 0;u.copyFromChannel(d,0,g);let w=0;for(let x=0;x<d.length;x+=4)w+=d[x]**2;return Math.min(1,Math.sqrt(w/(d.length/4))*7)}}return zu.add(f),s.onended=()=>{zu.delete(f),s.disconnect(),a.disconnect(),l?.disconnect()},f}function da(n,e,t,i){if(!xa[n])return;let r=ke.createBufferSource(),s=ke.createGain(),a=s;if(r.buffer=xa[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=Px(t.at,3,.8);s.connect(l),a=l}a.connect(t.via||kl),r.start(0,Math.random()*xa[n].duration);let o=i||n+(t.via?"Out":"");Pp[o]!=null&&(s.gain.value=e*Pp[o]),Vu[o]={v:s,g:e,s:r}}var Pp={zinc:0},lt=(n,e,t=.8)=>{Pp[n]=e;let i=Vu[n];i&&i.v.gain.setTargetAtTime(e*i.g,ke.currentTime,t)},Ot=(n,e=1.6)=>{let t=Vu.dread;t&&t.v.gain.setTargetAtTime(n,ke.currentTime,e)};function Wt(n=0,e=.25,t=0){if(!ke)return;let i=ke.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Vu[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Fl;function Rt(n){if(!ke)return;if(Fl){let c=Fl;Fl=null,c.g.gain.setTargetAtTime(0,ke.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=ke.createGain(),t=ke.createOscillator();t.frequency.value=425;let i=ke.currentTime,r=ke.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Mo),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[f,d]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+f),r.gain.setValueAtTime(0,i+.5+c*3+d)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),Fl={g:e,o:t};let s=ke.createBufferSource(),a=ke.sampleRate*2,o=ke.createBuffer(1,a,ke.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Fl.n=s}var pa=new V,ma=new V;function Dx(n){if(!ke)return;let e=ke.listener,t=me.position;pa.set(0,0,-1).applyQuaternion(me.quaternion),ma.set(0,1,0).applyQuaternion(me.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=pa.x,e.forwardY.value=pa.y,e.forwardZ.value=pa.z,e.upX.value=ma.x,e.upY.value=ma.y,e.upZ.value=ma.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(pa.x,pa.y,pa.z,ma.x,ma.y,ma.z));let i=850+1700*Dn.muffle+9e3*Dn.inside,r=1-Math.exp(-n*8);Ls.frequency.value+=(i-Ls.frequency.value)*r,ga.gain.value+=(.8+.55*Dn.muffle+.3*Dn.inside-ga.gain.value)*r}var Hu=n=>{ke&&(n?ke.suspend():ke.resume())},Nx=()=>{for(let n of zu)n.stop(.05);Rt(null)},Wu=n=>{Dn.vol=n,ns&&ns.gain.setTargetAtTime(n,ke.currentTime,.1)};var To=n=>document.querySelector(n),Ds=To("#cap"),qu=To("#hint"),Bl=To("#card"),va=To("#mark"),_a=To("#form"),Fx=0,Np=0;function fe(n,e="",t=2.6,i=1){if(Ye.captions<i)return;if(Ds.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Ds.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ds.append(r),Ds.className="on",Fx=oe.now+t}async function dt(n,e=4){fe(n,"",e-.25,0),await E(e)}function gt(n,e=6){qu.textContent=n,qu.className="on",Np=oe.now+e}var Ct=()=>{Np=0};async function Ir(n,e,t=4.2){Bl.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Bl.append(s)}Bl.className="on",await E(t),Bl.className="",await E(1.1)}var gi=null;function It(n,e=1.2){return gi={a:Re.shut.value,b:n,t:0,d:e},E(e)}function Xu(n){let e=innerHeight<510&&innerWidth>innerHeight&&(M.at==="book"||M.at==="orders");if(e!==Xu.reading&&(Xu.reading=e,Ds.style.top=e?"env(safe-area-inset-top, 0px)":"",Ds.style.bottom=e?"auto":""),oe.now>Fx&&(Ds.className=""),oe.now>Np&&(qu.className=""),gi){gi.t=Math.min(1,gi.t+n/gi.d);let t=gi.t*gi.t*(3-2*gi.t);Re.shut.value=gi.a+(gi.b-gi.a)*t,gi.t===1&&(gi=null)}}var Ox=()=>{Ds.className=qu.className=Bl.className="",gi=null},Ux=0,kx=n=>{clearTimeout(Ux),va.classList.remove("rest"),Ux=setTimeout(()=>va.classList.add("rest"),n)},is=n=>{va.hidden=!n,n&&kx(9e3)};addEventListener("pointerdown",n=>{!va.hidden&&n.clientY<innerHeight*.16&&kx(4e3)},!0);var ya={on:!1},Up={again(){}},FM=[["Captions",()=>["off","voices","voices and sounds"][Ye.captions],()=>{Ye.captions=(Ye.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((Ye.bright-.75)/.25)]||"normal",()=>{Ye.bright=Ye.bright>=1.5?.75:Ye.bright+.25}],["Sound",()=>["off","half","full"][Math.round(Ye.sound*2)],()=>{Ye.sound=Ye.sound>=1?0:Ye.sound+.5,Wu(Ye.sound)}],["Head movement",()=>Ye.sway?"natural":"steady",()=>{Ye.sway=Ye.sway?0:1}]];function Bx(){let n=_a.querySelector("ul");n.innerHTML="";for(let[e,t,i]of FM){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Cr(),Bx()},r.append(s),n.append(r)}_a.querySelector("#found").textContent=`Nights on record: ${Ye.found.length} of ${Bu.length}`}function Ao(n){ya.on!==n&&(ya.on=n,_a.hidden=!n,Hu(n),n&&Bx())}va.onclick=()=>Ao(!0);_a.querySelector("#back").onclick=()=>Ao(!1);_a.querySelector("#again").onclick=()=>{Ao(!1),Up.again()};_a.addEventListener("click",n=>{n.target===_a&&Ao(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!va.hidden?Ao(!0):document.hidden?Hu(!0):ya.on||Hu(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&!va.hidden&&Ao(!ya.on)});var Dp=/[?&]fps/.test(location.search)?To("#fps"):null;Dp&&(Dp.hidden=!1,setInterval(()=>{Dp.textContent=`${Math.round(ot.fps)} fps  ${ot.ms.toFixed(1)} ms  x${ot.scale.toFixed(2)}${ot.half?"  steady 30":""}`},400));var Qp={};Nf(Qp,{FOOT:()=>qp,SLEEPERS:()=>as,addTargets:()=>Zp,bookPoint:()=>Zl,boxAt:()=>ss,buzz:()=>Fe,cancel:()=>af,coverAt:()=>rs,down:()=>Jp,drawRoll:()=>Aa,hangUp:()=>Nn,holeMax:()=>Xl,inspect:()=>Wl,lift:()=>Sa,move:()=>$p,newRoll:()=>Po,on:()=>Ce,pen:()=>Le,penHold:()=>Ea,penRest:()=>Wi,pencilAt:()=>Qx,pick:()=>s1,putBack:()=>Ra,resetTouch:()=>$l,rollPage:()=>li,stepTouch:()=>jp,touch:()=>Cn,up:()=>Kp,walk:()=>ai,writeTick:()=>Jl});var{PI:OM,cos:zp,sin:Vp,exp:kM}=Math,Ns=(n,e,t)=>new V(n,e,t);function zx([n,e],t,i){let r=[],s=[],a=[],o=[],l=6;for(let[c,f]of[[n[1],0],[e[1],l]])for(let d=0;d<l;d++){let u=d/l*2*OM;if(r.push(zp(u)*t,c,Vp(u)*t),s.push(zp(u),0,Vp(u)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(d+1)%l;o.push(d,d+l,p,p,d+l,p+l)}}return new nt(Ci(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(o)),Rn({vcol:!0,live:1}))}var $u=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Zu(){let n=zx([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=zx([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var Fp=n=>(n.layers.enable(1),n.frustumCulled=!1,n),Xe={on:!1,at:Ns(0,0,0),arm:Ns(0,0,-1),up:Ns(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},Kn,ba,Gp,Yu,Wx,zl=[],Vl=[];function qx(){let{P:n,N:e}=Mt.poses(),t=Mt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=Op[0],i[o+1]*=Op[1],i[o+2]*=Op[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,f=0,d=0;if(l)for(let u=0;u<o.length;u+=3)Math.abs(o[u+2]-kp+.006)<.006&&(c-=o[u],f+=o[u+1],d++);for(let u=0;u<o.length;u+=3)if(o[u]=-o[u],l&&o[u+2]>kp){let p=o[u]-c/d,g=o[u+1]-f/d,w=Math.min(1,.02/Math.hypot(p,g));o[u+2]=kp,o[u]=c/d+p*w,o[u+1]=f/d+g*w}return o},a=o=>{o=s(o);let l=Mt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};ba=[s(n.fist,!0),s(e.fist),a(n.fist)],Gp=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(ba[0]),t.attributes.normal.array.set(ba[1]),Wx=Rn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Yu=Rn({vcol:!0,live:1}),$u(Yu),Kn=Fp(new nt(t,Yu)),Kn.visible=!1,ut.add(Kn);for(let o=0;o<2;o++){let l=Fp(Zu());Fp(l.head),l.visible=!1,ut.add(l),zl.push(l)}for(let o=0;o<2;o++){let l=Zu();l.visible=!1,l.frustumCulled=!1,ut.add(l),Vl.push(l)}}var Vx=-1,Op=[.4,.47,.58],kp=.045,Gx=Ns(),Bp=Ns(),Eo=Ns(),Hx=new Bt,wa=Ns(),Ju=Ns(0,1,0),BM=[[.04,-.026,-.047],[.04,-.012,-.05]],zM=[.018,-.033,-.062];function Xx(n){Kn.visible=Xe.on||Xe.k>.02,Xe.k+=((Xe.on?1:0)-Xe.k)*(1-kM(-n*5));for(let e of zl)e.visible=!1;if(Kn.visible){Kn.material=Re.bare.value?Yu:Wx;for(let e of zl)e.material=e.head.material=Kn.material;if(Xe.hold?.(),Xe.open+(Xe.bare?2:0)!==Vx){Vx=Xe.open+(Xe.bare?2:0);let e=Xe.bare?2:0,t=Kn.geometry.attributes.position,i=Kn.geometry.attributes.normal,r=Xe.open*Xe.open*(3-2*Xe.open);for(let s=0;s<t.array.length;s++)t.array[s]=ba[e][s]+(Gp[e][s]-ba[e][s])*r,i.array[s]=ba[1][s]+(Gp[1][s]-ba[1][s])*r;t.needsUpdate=i.needsUpdate=!0}Eo.copy(Xe.arm).normalize(),Bp.copy(Xe.up).addScaledVector(Eo,-Xe.up.dot(Eo)).normalize(),Gx.crossVectors(Bp,Eo),Hx.makeBasis(Gx,Bp,Eo),Kn.quaternion.setFromRotationMatrix(Hx),Kn.position.copy(Xe.at).addScaledVector(Eo,Xe.hold?0:(1-Xe.k)*.3),Kn.updateMatrixWorld(),zl.forEach((e,t)=>{if(!Xe.show[t])return;if(e.visible=!0,Xe.open>.5){e.position.copy(wa.set(...zM)).applyMatrix4(Kn.matrixWorld),e.quaternion.setFromUnitVectors(Ju,wa.set(-.9,0,-.42).normalize().transformDirection(Kn.matrixWorld));return}let i=wa.set(1,.1*(t?1:-1),-.12).normalize().transformDirection(Kn.matrixWorld).clone();e.quaternion.setFromUnitVectors(Ju,i),e.position.copy(wa.set(...BM[t])).applyMatrix4(Kn.matrixWorld).addScaledVector(i,-.03+.016+.034*Xe.pull[t])})}}var Ku=n=>zl[n].head.localToWorld(wa.set(0,.042,0)).clone(),Ro=[1.585,.7735,.545],Yx=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Ju,wa.set(Vp(r),0,zp(r)))};function Hi(n){for(let e of Vl)e.visible=!1;n==="desk"&&Yx(Vl[0],...Ro,2.2)}function Zx(n,e){let t=Vl[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Ju,wa.copy(e).normalize())}function Us(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Vl[s];a.visible=s<n,s<n&&Yx(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Ht,min:Ma,max:Ta,exp:Co,hypot:Io,PI:nf,floor:DC}=Math,Ce={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){}},Fe=n=>{try{navigator.vibrate?.(n)}catch{}},Xp=ue(0,1,0),Yp={sx:.2,sy:-.42,sz:-.3},oi=0;function Cn(n,e,t,i=.55,r=Xp){xn(()=>({at:n,up:r}),e,t),oi=oe.now+i}var vi=(n=.12)=>{oi=oe.now+n};async function ai(n){let e=ct[M.at].out,t=ct[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(M.at)&&!await ai("d44")||n!=="open"&&!await ai("open"))||t&&!e&&!["door","open"].includes(M.at)&&!await ai("open"))return!1;_.held&&!["desk","dial"].includes(n)&&Nn(),h.lifted&&Ra(),M.at!==n&&((ct[n].stand||ct[M.at].stand)&&U("cloth",{g:.25}),Vi(),Ce.look(n));let i=await yt(n);return i&&e&&n==="open"&&M.at==="open"&&h.phase==="night"&&Ce.returned(),i&&n==="book"&&M.at==="book"&&h.phase==="night"&&Ce.page(He.top),i}var VM=n=>!n.at||n.at.includes(M.at)&&M.t>.8;function Sa(){_.held||(_.held=!0,_.ring=0,U("pick",{at:[1.72,.9,.25],g:.8}),Fe(12),xn(()=>({at:ue(.012,.012,.022).applyQuaternion(ae.receiver.quaternion).add(ae.receiver.position),up:ue(1,.3,.55).transformDirection(me.matrixWorld)}),"grip","m"),oi=1/0,Ce.lift())}function Nn(){_.held&&(_.held=!1,Rt(null),U("clack",{at:[1.72,.85,.25],g:.7}),vi(.4),Ce.hang())}var Lr=null,Xl=n=>Is(n)+.24;function GM(n,e){return Lr={i:n,turn:0,full:!1,back:!1,last:0},oi=1/0,xn(()=>({at:Mp(n,_.dial),up:ue(0,1,.3),...Yp}),"point","i"),{move(t,i){let{a:r,r:s}=Nl(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));jx(xt(Lr.turn+a,0,Xl(n)))}e=r},up(t){if(t.cancelled)Lr.full=!1;else if(!t.moved){Lr.auto=!0;return}Lr.back=!0,vi(.2)}}}function jx(n){let e=Lr;e.turn=n,_.dial=n,Ht(n-e.last)>.13&&(e.last=n,U("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Xl(e.i)-.07&&(e.full=!0,U("tap",{at:[1.71,.85,.33],g:.9}),Fe(10))}function HM(n){let e=Lr;if(e&&(e.auto&&(jx(Ma(Xl(e.i),e.turn+n*7)),e.full&&e.turn>=Xl(e.i)-.001&&(e.auto=!1,e.back=!0,vi(.1))),e.back&&(e.turn=Ta(0,e.turn-n*5.6),_.dial=e.turn,Ht(e.turn-e.last)>.24&&(e.last=e.turn,U("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Lr=null,e.full&&Ce.digit(t)}}var rf=xp[0],Yl=xp[1],ss=n=>({x:650,y:Kr(n)-12}),Zl=n=>{let e=fa(n,1,He.y+.015);return e&&{u:(e.x-He.x)/He.w+.5,v:(e.z-He.z)/He.h+.5,p:e}},li={base:null,page:null,ticks:[],smudge:0,seven:0},WM=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Po(n,e=!1){let t=li;return t.base=sx([],e),t.total=n.every(i=>i),t.page=WM(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,Aa(),t.page}function Aa(n=-1,e=1){let t=li,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),t.ticks.forEach((s,a)=>{if(s||a===n){let o=ss(a);ia(i,o.x,o.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=ss(5);ia(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&ia(i,s.x,s.y)}t.total&&(Je(i,"8",440,904,54,"lee","#1b2450"),t.seven||Je(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(Eu(i,432,886,44,"#3a3836",5),Je(i,"7",486,904,54,"lee","#3a3836"),Je(i,"1",658,904,50,"lee","#3a3836"));let r=He.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var ef=ue(.8,.46,.6).normalize();function Qx(n,e,t=.002,i=!1){let r=wo(n,e,t);return i?ua(r.clone().addScaledVector(ef,.1695),ef.clone().negate()):ua(r,ef),r}var Le={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Ea(n=!0){Le.on=n,n?(Le.lay=!1,xn(()=>({at:Le.p.clone().addScaledVector(ef,Le.rub?.07:.06),up:ue(-.45,1,.25),...Yp}),"pinch","i"),oi=1/0):vi(0)}function Wi(){Le.on=!1,Le.lay=!0,vi(0)}var ql=null;function qM(){let n=h.phase==="night"&&!h.busy&&!h.corrected&&M.at==="book"&&M.t>=1&&He.top===1&&He.sheets[1]?.f<.05&&(h.reveal||h.read.has("faizal"))&&!xi?.h&&!Wn;if(n&&!Le.on){let e=ss(5);Le.offer=Le.rub=!0,Le.tu=e.x/rf+.02,Le.tv=e.y/Yl+.03,Le.tup=.012,Ea()}else!n&&Le.offer&&(Le.offer=!1,xi?.h?h.rubbing||(Le.on=Le.rub=!1,Le.lay=!0):(Le.rub=!1,Wi()))}function Jl(n){ql={i:n,k:0},U("tick",{at:[1.46,.78,.45],g:.8})}function XM(n){Wn?.alone&&(M.at==="book"&&He.top===1?t1(n):sf()),qM();let e=1-Co(-n*13);if(Le.u+=(Le.tu-Le.u)*e,Le.v+=(Le.tv-Le.v)*e,Le.up+=(Le.tup-Le.up)*e,ql){let t=ql;t.k=Ma(1,t.k+n*2.6);let i=ss(t.i),r=Ma(1,t.k*2.6),s=Ta(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Le.u=Le.tu=a/rf,Le.v=Le.tv=o/Yl,Le.up=6e-4,Le.tup=6e-4,Aa(t.i,t.k),t.k===1&&(li.ticks[t.i]=1,Aa(),ql=null,Le.tup=.018)}if(Le.on)Le.p=Qx(Le.u,Le.v,Le.up,Le.rub);else if(Le.lay){let t=He.sheets[He.top];t&&t.canvas===li.page&&t.f<.05?ua(wo(.93,.86,.005),ue(-.04,.012,-1)):ua(wo(1.1,.86,-.012),ue(.06,.01,-1))}else ua(null,Xp,!1)}var Wn=null;function YM(n){let e=n.x0,t=n.y0,i=oe.now,r=0,s=null,a=ss(5),o={u:a.x/rf,v:a.y/Yl};return Le.offer=!1,Wn={at:{...o},home:o,begun:!1,sound:0,alone:!1},h.rubbing=Le.rub=!0,Ea(),Le.tup=.001,Le.tu=o.u,Le.tv=o.v,{step(l){!s&&(Wn?.begun||oe.now-i>.4)&&t1(l)},move(l,c){if(s)return s.move(l,c);if(!Wn)return;let f=Zl(mi(l,c)),d=Io(l-e,c-t);if(e=l,t=c,r+=d,!f)return;let u=Ht(f.u-o.u)>.15||Ht(f.v-o.v)>.075;if(u&&!Wn.begun)return Wn=null,h.rubbing=Le.rub=!1,Wi(),s=n1(n),s.move(l,c);Wn.at.u=xt(f.u,o.u-.05,o.u+.05),Wn.at.v=xt(f.v,o.v-.03,o.v+.03),!u&&(Wn.begun||r+(h.scrubs||0)>(Ht(l-n.x0)>Ht(c-n.y0)?12:42))&&e1(Ma(d,40)/700)},up(l){if(s)return s.up(l);Wn&&(Wn.begun||(h.scrubs=(h.scrubs||0)+r,U("tap",{at:[1.46,.78,.47],g:.3}),Ce.dab()),h.rub>.5&&!h.corrected&&!l?.cancelled?Wn.alone=!0:sf())}}}function sf(){Wn=null,h.rubbing=Le.rub=!1,h.corrected||Wi()}function e1(n){if(h.corrected||h.busy||h.phase!=="night")return;let e=Wn;e.begun||(e.begun=!0,Ce.pull("rub")),h.rub=Ma(h.rubMax??1,h.rub+n),li.ticks[5]=0,li.smudge=Ta(.1,h.rub),Aa(),oe.now>e.sound&&(e.sound=oe.now+.17,U("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),h.rub>=1&&(h.corrected=!0,sf(),Ce.rubbed())}function t1(n){let e=Wn;if(!e)return;if(h.busy||h.phase!=="night"){sf();return}let t=oe.now*15;Le.tu=e.at.u+.03*Math.sin(t),Le.tv=e.at.v+.012*Math.sin(t+.5),e1(n*(e.alone?.36:.27))}function n1(n){let e=He,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let o=(n.y0-a)/(innerHeight*.34);if(!i&&Ht(o)>.03){if(i=o>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,U("page",{at:[1.4,.78,.45],g:.55,rate:.95}),xn(()=>({at:wo(.8,xt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(nf*xt(r.f))),up:ue(-.2,1,.2),...Yp}),"pinch","i"),oi=1/0}r&&(r.to=i>0?xt(o):xt(1+o))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(ts(i),Ce.page(e.top)):r.to=i>0?0:1,vi(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Zl(mi(s.x,s.y));a&&a.v>.55&&e.top<t?(ts(1),U("page",{at:[1.4,.78,.45],g:.55}),Ce.page(e.top)):a&&a.v<.2&&e.top>1&&(ts(-1),U("page",{at:[1.4,.78,.45],g:.55}),Ce.page(e.top))}}}}var st=null,Wp=new V,Jx=new Kt;function Wl(n){let e=ln[n];if(st)return;st={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},ut.attach(e),st.p1=e.position.clone(),st.q1=e.quaternion.clone(),h.lifted=n,U("page",{g:.35,rate:1.25});let t=Jr[n].w,i=Jr[n].h,r=Math.tan(me.fov*nf/360);st.d=Ta(t/(2*r*me.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),xn(()=>({at:ue(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:ue(.5,.45,.7).transformDirection(me.matrixWorld)}),"pinch","t"),oi=1/0,Ce.find(n)}function Ra(){!st||!st.to||(st.to=0,vi(.05),U("page",{g:.25,rate:1.1}))}function ZM(n){if(!st)return;st.k+=(st.to-st.k)*(1-Co(-n*8));let e=ft(st.k),t=st.m;Wp.set(0,.012+.002*Math.sin(oe.now*1.3),-st.d).applyMatrix4(me.matrixWorld),Jx.copy(me.quaternion),st.to||(st.parent.updateWorldMatrix(!0,!1),st.p1.copy(st.p0).applyMatrix4(st.parent.matrixWorld),st.parent.getWorldQuaternion(st.q1),st.q1.multiply(st.q0)),t.position.lerpVectors(st.p1,Wp,e),t.quaternion.slerpQuaternions(st.q1,Jx,e),!st.to&&st.k<.02&&(st.parent.add(t),t.position.copy(st.p0),t.quaternion.copy(st.q0),t.material.uniforms.probe.value.copy(st.pr),st=null,h.lifted=null)}var JM=(n,e)=>{let t=fa(mi(n,e),2,.006);return t?ue(xt(t.x,-.4,.42),xt(t.y,.5,1.95),.004):ue(0,1.3,.004)};function $M(n){let e=JM(n.x0,n.y0),t=oe.now,i=!1,r=!1;return xn(()=>({at:e,up:Xp,sx:.22,sy:-.34}),"fist","k"),oi=1/0,{step(){if(!i&&!r&&oe.now-t>.34){i=!0,h.pressing=!0,ct.press.p[0]=xt(e.x+.14,-.26,.3),ct.press.at[0]=xt(e.x-.12,-.45,.3);let s=ue(xt(e.x,-.36,.3),xt(e.y,1.12,1.42),.004);xn(()=>({at:s,up:ue(0,.25,1),arm:ue(.42,-.75,.55)}),"palm","p"),U("cloth",{g:.3}),yt("press",.7),Ce.press(!0)}},move(s,a,o,l){if(i)pp(o*.5,l*.5);else if(Io(s-n.x0,a-n.y0)>22&&oe.now-t<.3)return r=!0,Vi(),"look"},up(s){r=!0,i?(h.pressing=!1,Ce.press(!1),vi(.05),M.at==="press"&&yt("door",.6)):M.at==="door"&&!s.cancelled&&(Mt.tap=1,U("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),_.rattle=Ta(_.rattle,.12),Fe(14),vi(.5),Ce.knock(oe.now))}}}var KM=()=>ue(-.385+_.bolt*.083,1.15,.058),Gl={at:[-.38,1.15,.05]};function jM(n){let e=fa(mi(n.x0,n.y0),2,.05)?.x??0,t=_.bolt,i=_.bolt,r=_.bolt,s=0,a=_.bolt,o=oe.now;h.bolting=!0,xn(()=>({at:KM(),up:ue(.1,1,.25)}),"pinch","i"),oi=1/0,U("bolt_move",{...Gl,g:.35,rate:1.2});let l=f=>{let d=_.bolt;_.bolt=f,Ht(f-r)>.16&&(r=f,U("bolt_move",{...Gl,g:.7,rate:.92+Math.random()*.16}),Fe(8)),(f===0&&d>0||f===1&&d<1)&&(U("bolt_clack",{...Gl,g:1}),Fe(22))},c=!1;return{step(f){if(c||!h.siege||!_.bolt||i>.97||oe.now-o<.15)return;let d=Ta(0,_.bolt-.42*f);t-=_.bolt-d,l(d),a=d},move(f){Ht(f-n.x0)>6&&(c=!0);let d=fa(mi(f,n.y0),2,.05);if(!d||!c)return;let u=t+(d.x-e)/.083*.82;!h.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=xt(u,0,h.allowBolt?1:Ta(.46,i)),s*(u-a)>0?a=u:Ht(u-a)>.07&&(s=Math.sign(u-a),a=u),l(u)},up(f){h.bolting=!1,vi(.15),!h.allowBolt&&c&&_.bolt>i&&!f?.cancelled&&(U("rattle",{...Gl,g:.6}),Ce.locked("bolt"));let d=_.bolt,u=!h.allowBolt||f?.cancelled?d>.95&&h.allowBolt?1:0:d>.97?1:d<.1||s<=0?0:d>.4?1:0;u!==d&&(U("bolt_clack",{...Gl,g:.9}),Fe(18)),_.bolt=u,u||(_.creep=0),u===1&&i<.97&&Ce.unbolt()}}}function QM(n){let e=0,t=!1,i=()=>{t||(t=!0,vi(.25),Fe(10),Ce.push())},r=()=>{Us(1,.3,.16,e)};return r(),xn(()=>({at:ue(-.022,.012,.335-.14*e),up:ue(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),oi=1/0,U("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=xt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function e2(){let n=oe.now,e=_.bolt>.9&&h.allowBolt,t=!1,i=0;xn(()=>({at:ue(-.33,.995-.03*_.handle,.05),up:ue(0,.5,1)}),"grip","m"),oi=1/0;let r=()=>{t||(t=!0,Ce.open())};return{step(){t||(_.handle=Ma(1,_.handle+.2),e?oe.now-n>.3&&r():oe.now>i&&(i=oe.now+1.1,_.rattle=.7,U("rattle",{at:[-.35,1,.04],g:.7}),Fe([10,40,10]),Ce.locked()))},move(){},up(s){vi(.3),e&&!s.cancelled&&r()}}}var Pr=null,qp=.98;function rs(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=qp+(t-qp)*n.scale.x,n.scale.y=1+.1*Math.sin(e*nf),n===ae.ravicover&&t2(n.visible,e)}function t2(n,e){let t=ae.kitbag;t.position.y=_.bagY-(n?.1*(1-ft(xt(e*1.3))):0),n&&(t.visible=e>.08)}function n2(n){Pr=null;let e=ae.ravishape.visible?ae.ravishape:ae.ravicover,t=0,i=!1;xn(()=>({at:ue(2.38-1.2*t,.9-.12*t,2.42),up:ue(0,1,0)}),"grip","m"),oi=1/0;let r=0;return{move(s,a){i||(t=xt(Io(s-n.x0,a-n.y0)/(innerHeight*.24)),Ht(t-r)>.3&&(r=t,U("blanket",{at:[1.7,.8,2.5],g:.6})),rs(e,ft(t)*.9),t>=1&&(i=!0,vi(.1),rs(e,0),Ce.pull(e===ae.ravishape?"shape":"cover")))},up(s){i||(t<.3&&!s?.cancelled&&(t=.45,Ce.tug?.(),U("blanket",{at:[1.7,.8,2.5],g:.55}),rs(e,ft(t)*.9),Fe(9)),vi(.1),Pr={o:e,k:ft(t)*.9})}}}var sn=(...n)=>e=>lr(e,n),Hp=new Kt,ju=new V,Qu=new V,Hl=(n,e=.012)=>t=>{let i=ln[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(Hp).invert(),ju.copy(t.origin).sub(Wp.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(Hp),Qu.copy(t.direction).applyQuaternion(Hp);let r=-ju.z/Qu.z;if(!(r>0))return null;let s=ju.x+Qu.x*r,a=ju.y+Qu.y*r;return Ht(s)>=Jr[n].w/2+e||Ht(a)>=Jr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},as=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),i2=()=>h.phase!=="hut"&&h.phase!=="title"&&h.phase!=="roll"&&h.phase!=="last"&&h.phase!=="end",bt=()=>i2()&&!h.busy,i1=()=>bt()&&_.door<.15,$x=()=>i1()||h.morning===1&&_.door<.15,r1=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function r2(n,e,t){let i=n>=4,r="padlock"+n;if(ct[r]||(ct[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await ai(r)||!bt())return;Cn(ue(e,.99,t),"pinch","i",.54),U("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Fe(14),Ce.find("padlock"+n);let s=h.triedLocks||=new Set;if(s.add(n),s.size!==2||h.lockEcho||(h.lockEcho=!0,await E(1.3),!bt()||M.at!==r||h.ringing||h.siege))return;let[a,o]=r1[[...s][0]];U("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),fe("(The first padlock rattles again.)","",2.5,2)}async function s2(){if(!(!await ai("drawer")||!bt())&&(Cn(ue(1.72,.655,.69),"grip","m",.6),U("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Fe([15,65,18]),Ce.find("drawer"),M.shake=.12,fe("(The drawer sticks.)","",1.6,2),await E(.82),!(!bt()||M.at!=="drawer"||h.ringing||h.siege)&&!h.drawerEcho)){h.drawerEcho=!0;for(let n=0;n<2;n++)U("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await E(.4);fe("(Two knocks from inside the drawer.)","",2.8,2)}}var tf=[{id:"drawer",when:bt,hit:sn(1.72,.65,.675,.43,.13,.055),tap:s2},...r1.map(([n,e],t)=>({id:"padlock"+t,when:bt,hit:sn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>r2(t,n,e)})),{id:"watchPhone",when:()=>h.watch==="lift"||h.watch==="drop",hit:sn(1.72,.87,.26,.36,.28,.34),tap:()=>{h.watch==="lift"?Sa():Nn()}},{id:"tapping",when:()=>h.tapping&&_.held,hit:n=>lr(n,[1.72,.85,.26,.26,.16,.22])?null:.001,tap:()=>{Mt.tap=.8,U("tap",{via:"phone",g:1.6,rate:.8}),Fe(12),Ce.tapped(oe.now)}},{id:"match",when:()=>bt()&&h.phase==="night"&&h.match==="desk",at:["desk","book","dial"],hit:n=>lr(n,[Ro[0],Ro[1],Ro[2]+.01,.085,.04,.075])&&.01,tap:()=>{Cn(ue(...Ro),"pinch","i",.5,ue(.3,1,.2)),Ce.take()}},{id:"push",when:()=>bt()&&h.match==="pocket",at:["gap"],hit:()=>.001,grab:QM},{id:"title",when:()=>h.phase==="title",hit:()=>0,tap:()=>Ce.title()},{id:"putback",when:()=>st&&st.to,hit:()=>0,tap:Ra},{id:"endpage",when:()=>h.phase==="end",hit:sn(1.4,.78,.475,.3,.04,.42),grab:n=>({move(){},up(){Ce.page("end")}})},{id:"tick",when:()=>h.phase==="roll"||h.phase==="last"&&M.at==="book",at:["book"],hit:n=>{let e=Zl(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Yl+12-Kr(0))/62);return t<0||t>7||e.v<.26?null:(tf.row=t,.01)},tap:()=>Ce.tick(tf.row)},{id:"rub",when:()=>h.phase==="night"&&bt()&&!h.corrected&&He.sheets[He.top]?.canvas===li.page&&He.sheets[He.top].f<.05,at:["book"],hit:n=>{let e=Zl(n),t=ss(5);return e&&Ht(e.u-t.x/rf)<.12&&Ht(e.v-t.y/Yl)<.052?.01:null},grab:YM},{id:"page",when:()=>bt()&&h.phase!=="last",at:["book"],hit:sn(1.4,.78,.475,.26,.04,.36),grab:n1},{id:"book",when:()=>bt()&&M.at!=="book",hit:sn(1.4,.78,.475,.26,.05,.36),go:"book"},{id:"dial",when:()=>(bt()||h.watch==="dial")&&!Lr&&!(h.ringing&&!_.held),at:["dial"],hit:n=>{let{r:e}=Nl(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Nl(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Ht(e.a-Is(r));s=Ma(s,Ht(s-2*nf)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(_.held||Sa(),GM(t,e.a))}},{id:"phone",when:bt,hit:sn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(_.held){Nn();return}if(M.at==="dial"||h.ringing&&M.at==="desk")Sa();else{let n=h.ringing;await ai(n?"desk":"dial")&&(n||h.ringing)&&Sa()}}},{id:"torch",when:()=>bt()&&!_.torch,hit:sn(1.94,.77,.48,.17,.12,.22),tap:async()=>{M.at!=="desk"&&M.at!=="dial"&&!await ai("desk")||(_.torch=!0,_.torchOn=!0,U("torch",{g:.7}),U("cloth",{g:.3}),Fe(12),Ce.find("torch"))}},{id:"leaf",when:()=>bt()&&_.doorTo>.5&&_.door>.7,at:["open","door"],hit:sn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Cn(ue(.4,1,.8),"palm","p",.5),Ce.shut()}},{id:"out",when:()=>bt()&&_.door>.7,at:["open","door"],hit:sn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>bt()&&_.door>.7&&ct[M.at].out,hit:sn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:bt,at:["d"+n],hit:Hl("p_str"+n,.02),tap:()=>{let e=ln["p_str"+n].position;Cn(ue(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),U("tap",{at:[e.x,e.y,e.z],g:.4}),Ce.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>bt()&&ct[M.at].out,hit:sn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(M.at!=="d"+n){ai("d"+n);return}let e=ct[M.at].at[0]+.5;Cn(ue(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)U("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Ce.other(n)}})),{id:"bolt",when:$x,at:["door"],hit:n=>{let e=lr(n,[-.385+_.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:jM},{id:"handle",when:$x,at:["door"],hit:n=>{let e=lr(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:e2},{id:"switch",when:bt,at:["door","lockRavi","orders"],hit:sn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Cn(ue(-.65,1.32,.035),"point","i",.5),U("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Ce.switch()}},{id:"gap",when:i1,at:["door"],hit:sn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:bt,at:["door"],hit:n=>_.door<.1?lr(n,[0,1.15,0,.92,1.8,.03]):null,grab:$M},{id:"knockout",when:()=>h.shutOut,hit:n=>lr(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=ue(xt(mi(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Cn(e,"fist","k",.5),U("knock_me",{at:[e.x,1.3,-.1],g:1}),_.rattle=.12,Fe(14),Ce.knock(oe.now)}},{id:"door",when:()=>bt()&&M.at!=="door"&&!ct[M.at].out&&_.door<.7,hit:sn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>bt()&&!["door","open"].includes(M.at)&&!ct[M.at].out&&_.door>.7,hit:sn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>bt()&&!_.held,at:["desk","dial"],hit:Hl("p_card",.012),tap:()=>Wl("p_card")},{id:"lever",when:bt,at:["desk","dial"],hit:sn(1.575,1.66,.02,.12,.26,.08),tap:()=>{U("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Fe(8),Ce.lever()}},{id:"orders",when:bt,hit:sn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>bt()&&Ht(_.lockRavi)>1,at:["lockRavi"],hit:Hl(n,.026),tap:()=>Wl(n)})),{id:"p_birthday",when:()=>bt()&&Ht(_.lockRavi)>1,at:["lockRavi"],hit:Hl("p_birthday",.03),tap:()=>Wl("p_birthday")},{id:"p_cig",when:()=>bt()&&Ht(_.lockLee)>1,at:["lockLee"],hit:Hl("p_cig",.03),tap:()=>Wl("p_cig")},{id:"boots",when:()=>bt()&&Ht(_.lockLee)>1,at:["lockLee","low"],hit:sn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{M.at!=="low"&&!await ai("low")||(Cn(ue(-1.52,.2,.46),"point","i",.9),U("drip",{at:[-1.5,.2,.4],g:.8}),Ce.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:bt,hit:sn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(M.at!==n){let t=!["lockRavi","lockLee","low"].includes(M.at);if(!await ai(n))return;if(Ht(_[n+"To"])>1||t&&h.found.size<1){n==="lockRavi"&&Ht(_.lockRaviTo)>1&&Dt(-.76,1.27,.5,.9);return}}Ht(_[n+"To"])<1?a2(n,e):n==="lockRavi"&&(U("page",{g:.25}),Dt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>bt()&&!h.bare,at:["bed"],hit:sn(1.95,.68,2.55,1.95,.6,1),grab:n2},{id:"bedRavi",when:bt,hit:sn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...as.map(n=>({id:"sleep",when:bt,hit:sn(...n.box),tap:async()=>{Io(me.position.x-n.at[0],me.position.z-n.at[2])>2.9?await ai(n.at[2]>4?"aisle":"bed")&&Dt(...n.at):Ce.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:bt,hit:sn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Zp=n=>tf.unshift(...n);function a2(n,e){let t=Ht(_[n+"To"])<1;_[n+"To"]=t?2.6*(_.lockSign||1):0,Cn(ue(e+.22,1.15,.56),"pinch","i",.5),U(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Fe(12),t&&(Ce.find(n),n==="lockRavi"&&Dt(-.76,1.27,.5,.9))}var o2=["door","lockRavi","lockLee","bed","aisle","window","desk"];function l2(n,e){let t=fa(mi(n,e),1,0);if(t&&ct[M.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Ht(t.x)>2.9)return null;let i=null,r=9;for(let s of o2){let a=Io(ct[s].p[0]-t.x,ct[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var c2=new Set(["in","count42","count43","count44","d42","d43","knockout","putback"]);function s1(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=mi(n+r,e+s);for(let l of tf){if(h.phase==="night"&&ct[M.at].out&&!c2.has(l.id)||l.when&&!l.when()||l.at&&!VM(l))continue;let c=l.hit(o);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function Kx(n){_.held&&Nn(),ai(n)}var xi=null;function Jp(n,e,t,i){if(Ce.any(),xi){if(!i)return;af(xi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:oe.now,moved:!1,h:null,target:null};if(xi=r,_.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(M.at)){r.target={tap(){_.torchOn=!_.torchOn,U("torch",{g:.6,rate:_.torchOn?1:.92}),Fe(8)}};return}r.target=s1(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function $p(n,e,t){let i=xi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Io(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&h.phase!=="title"&&(M.grab=!0,pp(r,s))}function Kp(n){let e=xi;if(!e||e.id!==n)return;if(xi=null,M.grab=!1,e.h){e.h.up(e);return}if(e.moved){let i=ct[M.at].up;i&&M.t>=1&&bt()&&Ht(e.x-e.x0)>innerWidth*.3&&Ht(e.x-e.x0)>Ht(e.y-e.y0)*1.3&&Kx(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==M.at&&ai(t.go);else if(bt()){let i=l2(e.x,e.y),r=ct[M.at].up;r?Kx(r):_.held?Nn():i&&i!==M.at&&ai(i)}}}var af=n=>{if(xi&&(n==null||n===xi.id)){let e=xi;xi=null,M.grab=!1,e.cancelled=!0,e.h?.up(e)}};function jp(n){xi?.h?.step?.(n),HM(n),XM(n),ZM(n),_.handle>.01&&(_.handle*=Co(-n*5)),Pr&&(Pr.k*=Co(-n*7),rs(Pr.o,Pr.k),Pr.k<.01&&(rs(Pr.o,0),Pr=null)),_.boltTurn=(_.boltTurn||0)+((h.bolting?.5:0)-(_.boltTurn||0))*(1-Co(-n*12)),Dn.muffle+=((h.pressing?1:M.at==="gap"?.7:M.at==="door"?.25:0)-Dn.muffle)*(1-Co(-n*6)),Dn.inside=ft(Ht(_.door)/1.2),oe.now>oi&&(Vi(),oi=1/0)}function $l(){xi=null,Lr=null,ql=null,Pr=null,oi=0,Hi(""),Le.on=Le.lay=Le.rub=Le.offer=!1,Wn=null,_.dial=0,st&&(st.m.material.uniforms.probe.value.copy(st.pr),st.parent.add(st.m),st.m.position.copy(st.p0),st.m.quaternion.copy(st.q0),st=null),h.lifted=null,Vi(),_.held=!1}var{abs:Ca,sign:a1,max:h2,min:u2,exp:o1,random:f2,sin:d2}=Math,de={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},Lo=()=>de.kind==="ravi",l1={it:.7,ravi:.46};function Kl(n,e){Object.assign(de,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),de.speed=n==="it"?1.12:.52}var Dr=()=>{de.on=!1,Nt.it.on=Nt.ravi.on=!1,Re.sil.value.y=0,Re.feet.value.z=0},em=async(n,e)=>{de.tx=n,e&&(de.speed=e),await Ue(()=>Ca(de.x-de.tx)<.02)};function p2(){let n=[de.x,.1,-1],e=de.quiet?.35:.9;Lo()?de.foot++%2?U("drag",{at:n,via:"out",g:e*.8,rate:.95+f2()*.1}):U("boot"+de.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):U("boot"+de.foot++%3,{at:n,via:"out",g:e,rate:1})}function c1(n){let e=de,t=Re.sil.value,i=Re.feet.value;if(e.on){let r=e.tx-e.x;if(Ca(r)>.02){let d=u2(Ca(r),e.speed*n);e.x+=a1(r)*d,e.stride+=d,e.stride>l1[e.kind]&&(e.stride=0,p2())}else e.x=e.tx;let s=Ca(r)>.02,a=Lo()?d2(e.stride/l1.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*ft((9-Ca(e.x))/4),.16);let o=s?.06:0,l=e.down?.26:.11;i.set(e.x-l+o,e.x+l-o,Ca(e.x)<1.3?1:0);let c=Nt[e.kind],f=Nt[e.kind==="it"?"ravi":"it"];if(f.on=!1,c.lit=e.kind==="it"&&ct[M.at].out?.4:void 0,c.on=Ca(e.x)<(ct[M.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&M.at!=="gap"),ct[M.at].out&&!Lo()&&s){let d=Math.floor(e.x/.8)*.8;d!==e.q&&(e.q=d,_.dip=.13)}else e.q=e.x;c.x=e.q+.02,c.z=e.z??(ct[M.at].out?-1.15:-.78)-(e.back||0)-(Lo()&&M.at==="gap"?.16:0),c.yaw=s?a1(r)*1.57:e.face??(e.away?3.14:0),c.y=Lo()?-.03:0,c.rz=Lo()?M.at==="gap"?.28:.12:0}else t.y*=o1(-n*6),i.z*=o1(-n*8)}async function Fs(n=[.55,.55],e={}){let t=n.length+1;e.silent||fe(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)U(e.sound||"knock"+i%3,{at:[de.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),_.rattle=h2(_.rattle,.22*(e.g??1)),Fe(M.at==="press"||M.at==="door"?18:0),i<t-1&&await E(n[i])}function of(n=1){U("thump",{at:[de.x,1.1,-.1],via:"out",g:n}),_.rattle=1.3*n,M.shake=M.at==="press"?.8*n:M.at==="door"?.4*n:.12,Fe([30,30,40])}var fn=(...n)=>new V(...n),lf={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},cf={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function im([n,e,t,i]){let r=fn(...t).normalize(),s=fn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:fn(...n),pivot:fn(...e),axes:new tt().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var ci=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function m2(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=s(t[l]);i[s(t[l+1])]=c,i[s(t[l+2])]=c}let a=new Map;for(let l=0;l<e.count;l++){let c=s(l);a.has(c)||a.set(c,{count:0,at:fn()});let f=a.get(c);f.count++,f.at.add(fn().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,c)=>c.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var h1={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},tm=fn(0,1,0);function g2(n,e){let[t,i,r]=h1[e],s=fn(...t),a=i*Math.PI/180,o=g=>g.clone().sub(s).applyAxisAngle(tm,-a);if(e==="slump")return o;let l=[],c=[],f=[],d=[];for(let g of[-1,1]){let w=l.length/3;for(let x=0;x<=6;x++)for(let m=0;m<=6;m++){let S=x/6,I=m/6,R=g*(.01+.049*S+I*(.052-.018*S)),P=.032*S-.062*I*(1-S)-.018*I*S,T=r-.076*S*S+.011*Math.sin(I*Math.PI)-.014*I*S+.002,v=fn(R,P,T).applyAxisAngle(tm,a).add(s);if(l.push(...v.toArray()),c.push(I,S),d.push(R,P,T,4),x&&m){let A=w+x*7+m;f.push(A-8,A-7,A,A-8,A,A-1)}}}let u=new ui;u.setAttribute("position",new Zt(new Float32Array(l),3)),u.setAttribute("uv",new Zt(new Float32Array(c),2)),u.setAttribute("prop",new Zt(new Float32Array(l.length/3*4),4)),u.setAttribute("anatomy",new Zt(new Float32Array(d),4)),u.setIndex(f),u.computeVertexNormals();let p=new nt(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var x2=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:fn(...n),x:fn(...e),y:fn(...t),z:fn(...e).cross(fn(...t)).normalize()}));function v2(n,e,t){let{c:i,x:r,y:s,z:a}=x2[e],o=n.clone().sub(i),l=o.dot(s),c=ci(-.006,.075,o.dot(r)),f=t*c*(e?1:.16+.84*ci(.012,.043,l));n.addScaledVector(a,-.034*f).addScaledVector(r,-.021*f).addScaledVector(s,-.26*l*c);let d=(1-ci(-.061,-.034,l))*(1-ci(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*d*t).addScaledVector(r,.012*d*t)}var nm=new WeakMap;function rm(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(nm.has(r))throw Error("Use makeRecruit for a second character");nm.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=im(cf[e]),c=l.clone().transpose(),f=g2(n,e),d=m2(r),u=new Float32Array(a.count*4),p=fn(),g=fn(),w=fn();for(let x=0;x<a.count;x++){p.fromBufferAttribute(a,x),g.copy(p).sub(o).applyMatrix3(c);let{x:m,y:S,z:I}=g,R=Math.abs(m),P=d.at(x),T=0;if(P===d.head){T=1;let v=ci(.04,.096,-S),A=ci(-.068,.008,I),B=1-ci(.009,.023,R),N=v*(1-ci(.012,.048,R)),k=(t.jaw-1)*v+(t.cheek-1)*(1-ci(.015,.062,Math.abs(S+.033)));w.set(m*k,-t.chin*N,t.chin*N+(t.nose-1)*Math.max(0,I-.018)*B*(1-ci(.03,.05,Math.abs(S+.032)))+t.brow*(1-ci(.006,.021,Math.abs(S-.02)))),p.addScaledVector(w.applyMatrix3(l),A*ci(-.142,-.112,S))}else if(P===d.cloth){T=2,g.copy(f(p));let v=(1-ci(.12,.22,Math.abs(g.y+.09)))*(1-ci(.16,.25,Math.abs(g.x)))*(1-ci(.13,.21,g.z)),A=.0028*Math.sin(162*g.y+19*g.x+1.5*Math.sin(44*g.x));w.set(g.x*(t.build-1),0,A),p.addScaledVector(w.applyAxisAngle(tm,h1[e][1]*Math.PI/180),v)}else e==="sit"&&P.count>550&&P.at.z>.32?(T=5,v2(p,P.at.y<.3?1:0,t.fingerCurl)):P.count>500&&P.count<1300&&e!=="slump"?T=5:P.count<100&&Math.abs(S)<.042&&R<.068&&I>-.02&&(T=3);a.setXYZ(x,p.x,p.y,p.z),u.set([g.x,g.y,g.z,T],4*x)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Zt(u,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:fn(...t.eyes)},mouthMap:{value:fn(...t.mouth)},complexion:{value:fn(...t.skin)},crop:{value:fn(...t.hair)},hairline:{value:t.hairline},fabric:{value:fn(...t.shirt)}}),s.needsUpdate=!0}function u1(n,e={},t=n.material.uniforms.portrait?.value){let i=nm.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new nt(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),rm(o,i.pose,{...lf,...e},t),o}var{sin:Un,cos:_2,exp:Ia,random:hf,max:r5,min:s5,PI:uf,abs:a5}=Math,jn=(n,e,t)=>new V(n,e,t),f1=["lean","sit","fallen","slump"],D={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:jn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:jn(4.42,-1.22,-1.46),beamAim:jn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},jl={lean:jn(),sit:jn()},dn={},df=[];async function x1(n,e={}){if(!cf[n])throw Error("Unknown recruit pose");if(!await Pa())throw Error("Character assets unavailable");let t=ae[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Sl(e.texture,()=>{}):void 0;return u1(t,e,i)}var Pa=()=>D.ready||=Promise.all([kg(),Sl(lf.texture,()=>{}).catch(()=>null)]).then(([n,e])=>(df=n,y2(e),D.ok=!0,!0)).catch(n=>(console.warn("hut",n),D.ready=null,!1));function os(n,e){return n.layers.set(1),n.frustumCulled=!1,ut.add(n),dn[e]=n,n}var Do=(n,e)=>Yr(n,e,{transparent:!0,depthWrite:!1,blending:js});function y2(n){for(let o of df)ae[o].layers.set(1),ae[o].visible=!0;Mt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-uf/2],[-24,0,uf/2]]){let f=new nt(gn(90,40),wl(-1));f.position.set(o,6,l),f.rotation.y=c,os(f,"sky"+c)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[o,l,c]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let f=new nt(gn(c,7),Do(o<-3?e.replace("i<3","i<2"):e,{dense:{value:l}}));f.position.set(0,2.6,o),os(f,"rain"+o)}let t=new nt(gn(9,7),Do(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=uf/2,t.position.set(7.5,2.4,-2),os(t,"rainside");let i=Zu();$u(i.material),$u(i.head.material),os(i,"stick"),i.head.layers.set(1),os(new nt(gn(.13,.17),Do("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),os(new nt(gn(.05,.05),Do("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new nt(M2(.053,.015,.036),Rn({tex:Er(S2()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,os(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,f]of s){let d=new nt(gn(2.6*f,2.6*f),Do("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));d.position.set(o,l,c),os(d,"camp"+o).face=!0}let a=new nt(gn(.07,.07),Do("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-uf/2,os(a,"lens");for(let o of["lean","sit"]){let l=ae["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}ae.extra.userData.far=ae.extra.position.clone(),ae.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(cf)){let c=ae[o==="door"?"fig_ravi":"ravi_"+o];if(n&&rm(c,o,lf,n),o==="slump"||o==="door")continue;let f=c.material;f.defines.RAVI=f.defines["RAVI_"+o.toUpperCase()]=1;let{origin:d,pivot:u,axes:p}=im(l);Object.assign(f.uniforms,{eyeMid:{value:d},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}b2(ae.ravi_sit.geometry,d1(ae.ravi_sit.geometry,[.432,.15,.44])),d1(ae.ravi_slump.geometry,[-.346,-.048,-.21]),jl.lean.set(...m1.lean),jl.sit.set(...m1.sit)}var v1={sit:!0,lean:!0,fallen:!0};function d1(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let p=0;p<r;p++){let g=[0,1,2].map(w=>Math.round(t[p*3+w]*2e3)).join();a.has(g)||(a.set(g,o.length),o.push(o.length)),s[p]=a.get(g)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let g=l(s[i[p]]);o[l(s[i[p+1]])]=g,o[l(s[i[p+2]])]=g}let c=1,f=0;for(let p=0;p<r;p++){let g=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);g<c&&(c=g,f=l(s[p]))}let d=[],u=[];for(let p=0;p<i.length;p+=3)(l(s[i[p]])===f?u:d).push(i[p],i[p+1],i[p+2]);return i.set([...d,...u]),n.index.needsUpdate=!0,n.parts=[i.length,d.length],{p:t,n:r,id:s,par:o,rest:d}}function b2(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let g=0;g<t;g++)a[i[g]]=jn(e[g*3],e[g*3+1],e[g*3+2]);let c=new Map;for(let g=0;g<s.length;g+=3)for(let w=0;w<3;w++){let x=i[s[g+w]],m=i[s[g+(w+1)%3]],S=Math.min(x,m)*65536+Math.max(x,m);c.set(S,(c.get(S)||0)+1),o.has(x)||o.set(x,[]),o.has(m)||o.set(m,[]),o.get(x).push(m),o.get(m).push(x)}let f=[],d=jn(.43,.24,.305);for(let[g,w]of c)if(w===1)for(let x of[g%65536,g/65536|0])a[x].distanceTo(d)<.075&&l[x]&&(l[x]=0,f.push(x));for(;f.length;){let g=f.shift();for(let w of o.get(g)){let x=l[g]+a[g].distanceTo(a[w]);x<l[w]-1e-6&&x<.34&&(l[w]=x,f.push(w))}}let u=n.attributes.prop,p=u.array;for(let g=0;g<t;g++)p[g*4+3]=255*ft((.3-l[i[g]])/.14);u.needsUpdate=!0,n.cuffs=l.filter(g=>!g).length}var w2=jn(.35,.32,.07),sm=jn(.314,-.275,.909),_1=jn(.32,.585,.74).normalize(),ff=sm.clone().cross(_1).normalize(),p1=Math.acos(sm.clone().normalize().dot(_1)),pf=(n,e)=>{let t=ae["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function mf(n,e){let t=ae.ravi_sit,i=t.material.uniforms.offer.value;i[0]=ff.x,i[1]=ff.y,i[2]=ff.z,i[3]=p1*n,pf("sit",e);let r=sm.clone().normalize().applyAxisAngle(ff,p1*n);return t.updateMatrixWorld(),{at:w2.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var m1={lean:[.31,.895,.23],sit:[.3,.99,.31]};function S2(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function M2(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,f,d,u,p,g,w,x],m)=>{let S=jn(d,u,p).cross(jn(g,w,x)).normalize(),I=m===2||m===3;for(let[R,P]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+d*R+g*P,c+u*R+w*P,f+p*R+x*P),s.push(S.x,S.y,S.z),a.push(I?R+.5:.5+R*.02,I?P+.5:.06);o.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),Ci(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function La(n){D.on=n,_.hut=n?D.expo:0,me.layers.set(n?1:0),me.far=60,Re.bare.value=n?1:0,Re.lampAt.value.set(1.162,1.07,.292),Mt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Nt.it.on=Nt.ravi.on=!1,Re.gap.value=0)}function cr(n){if(D.pose=n,D.voice=null,D.glance=D.nod=D.tilt=D.brow=D.smile=D.clasp=0,D.arm=-.12,D.blinkAt=an+1.35,D.shiftAt=an+.6,D.eyeX=D.eyeY=0,v1[n]){let e=ae["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&mf(0)}}function T2(n){let e=ae["ravi_"+D.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=D.pose==="fallen",o=D.pose==="sit",l=an-D.blinkAt;i[0]=ft(l/.065)*(1-ft((l-.075)/.115)),l>.19&&(D.blinkAt=an+(a?1.2:2.4)+hf()*2.6),an>=D.shiftAt&&(D.shiftAt=an+.55+hf()*1.8,D.eyeX=(hf()-.5)*.003,D.eyeY=(hf()-.7)*.002);let c=1-Ia(-n*4.6),f=1-Ia(-n*21),d=D.voice?.energy?.()||0;if(i[1]+=(d-i[1])*(1-Ia(-n*(d>i[1]?32:16))),i[2]+=(D.brow+.32*d-i[2])*c,i[3]+=(D.smile-i[3])*c,s[0]+=(D.eyeX+xt(D.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(D.eyeY-.008*D.nod-s[1])*f,t[0]+=(D.glance+.02*Un(an*1.6)-t[0])*c,t[1]+=(D.nod+.017*Un(an*2.3)+.044*i[1]-t[1])*c,r[0]+=(D.arm+.035*Un(an*1.9)-r[0])*(1-Ia(-n*3.2)),r[1]+=((D.clasp?.05:.52+.27*Un(an*4.3))-r[1])*c,r[2]+=(D.tilt+(a?.013:.009)*Un(an*1.23)-r[2])*c,o){let u=_2(r[0]),p=Un(r[0]);jl.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),jl.sit.applyQuaternion(ae.ravi_sit.quaternion).add(ae.ravi_sit.position)}}var A2=jn(0,1,0),y1=jn(),g1=jn(),E2=new Kt,an=0,Da=(n,e,t)=>y1.set(n,e,t).applyMatrix4(me.matrixWorld).clone();function b1(n){if(!D.on)return;an+=n;for(let i of f1){let r=ae["ravi_"+i];if(r.visible=D.pose===i,r.visible&&r.userData.q){let s=.006*Un(an*1.3)+.003*Un(an*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*Un(an*1.3)}if(i==="fallen"&&r.visible){let s=.01*Un(an*2.1)+.006*Un(an*5.3);r.rotation.set(s,.5*s,s)}}v1[D.pose]&&T2(n),D.near?ae.extra.position.set(-.18,-.12,-5.4):ae.extra.position.copy(ae.extra.userData.far),ae.extra.visible=D.extra,ae.hutphone.visible=D.handset,ae.morningphone.visible=!D.handset,ae.huttorch.visible=D.torch,dn.lens.visible=D.torch;for(let i in dn)i.startsWith("rain")&&(dn[i].visible=D.rain>.02);for(let i in dn)dn[i].face&&(dn[i].quaternion.copy(me.quaternion),dn[i].visible=!D.morning);D.flame+=(D.flameTo-D.flame)*(1-Ia(-n*(D.flameTo>D.flame?16:9)));let e=D.flame*(.9+.07*Un(an*19)+.05*Un(an*31+1)+.03*Un(an*47));_.L.lamp=_.T.lamp=0,Re.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Re.lampAt.value.copy(D.at).add(y1.set(.002*Un(an*23),.022,.002*Un(an*17))),dn.stick.visible=D.stick>0,dn.stick.visible&&(dn.stick.position.copy(D.base||=jn(1,1,.5)),dn.stick.quaternion.setFromUnitVectors(A2,g1.copy(D.at).sub(D.base).normalize())),dn.flame.visible=D.flame>.02,dn.flame.position.copy(D.at).y+=.021,dn.flame.quaternion.copy(me.quaternion),dn.box.visible=D.box,D.box&&(dn.box.position.copy(Da(-.068,-.145-.2*(1-ft(D.boxK??1)),-.44)),dn.box.quaternion.copy(me.quaternion).multiply(E2.setFromAxisAngle(g1.set(1,.25,.1).normalize(),.75)));let t=jl[D.pose];D.ember+=(D.emberTo-D.ember)*(1-Ia(-n*2.4)),dn.ember.visible=!!t&&D.ember>.02,t&&(dn.ember.position.copy(t),dn.ember.quaternion.copy(me.quaternion),dn.ember.material.uniforms.k.value=D.ember*(.8+.2*Un(an*9))),D.beam+=(D.beamTo-D.beam)*(1-Ia(-n*6)),Re.torch.value=(D.pose==="fallen"?.52:1)*D.beam*(.94+.06*Un(an*27)),Re.torchAt.value.copy(D.beamAt),Re.torchTo.value.copy(D.beamAim).sub(D.beamAt).normalize();for(let i of f1)ae["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Re.amb.value.multiplyScalar(1.4),_.hut=D.expo,Re.gap.value=0}var gf=()=>{let n=me.layers.mask,e={};me.layers.set(1);for(let t of df)e[t]=ae[t].visible,ae[t].visible=!0;zn.compile(ut,me),zn.render(ut,me);for(let t of df)ae[t].visible=e[t];me.layers.mask=n};var{random:hm,hypot:b5,min:om,max:Ql,PI:R2,sin:C2}=Math,w1=ue(0,1,0),No=[.2,1,.15],xf=[.8,.45,-.06],lm=[11,1.5,-6],$={},bf;$.hold=()=>T1();var M1=n=>{bf=n};async function vn(n,e=.5,t={}){let i=await bf(n,"Ravi",{at:$.voice||No,g:2.1,wet:.15,ref:1.2,face:!!D.pose,...t},e);return D.voice=i,await E(i.len+e),D.voice=null,!0}var Uo=async(n,e=.4)=>{let t=await bf(n,"You",{via:"head",g:1},e);await E(t.len+e)},cm=(n,e=!0)=>{Re.flash.value=n,E(.1).then(()=>{Re.flash.value=n*.75}),E(.22).then(()=>{Re.flash.value=Ql(Re.flash.value,n*.9)}),e&&U("thunder"+(hm()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},I2=n=>{Object.assign(_.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},am=()=>Da(-.068+.03*$.k,-.132+.007*$.k,-.43);function T1(){let n=()=>($.lit?ue(-.42,.9,-.05):ue(-.92,.34,-.12)).normalize().transformDirection(me.matrixWorld);D.stick=1,xn(()=>{let e=D.at.clone().addScaledVector(n(),-.046);return D.base=e,{at:e,up:$.lit?ue(.75,.55,.35).transformDirection(me.matrixWorld):ue(-.3,1,.2),sx:$.lit?.44:.3,sy:$.lit?-.56:-.46,sz:$.lit?-.12:-.02}},"pinch","i")}var P2=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!$.strike||(i=Ql(i,Math.hypot(s-n.x0,a-n.y0)/e),$.k=.8-1.65*xt(i),!r&&i>.18&&(r=!0,U("strike",{at:[.95,.95,.45],g:1,rate:.95+hm()*.1}),Fe(10)),i>=1&&(t=!0,$.struck=!0))},up(s){t||!$.strike||($.k=.8,!(s?.cancelled||!r)&&($.tries++,D.flame=.95,Fe(12),gt("Swipe across the box",3)))}}};function S1(n,e){if(!$.scan)return;let t=mi(n,e);D.beamAt.copy(t.origin),t.at(12,D.beamAim),$.aimed||($.aimed=!0,Ct(),Fe(9))}function _f(n){$.scan=n,n?($.aimed=!1,D.beamAt.copy(M.p),D.beamAim.set(-5,1,-9),D.beamTo=3.5,U("torch",{via:"head",g:.44}),yt("field",.88)):(Ct(),yt("talk",.86),D.beam=D.beamTo=0,D.beamAt.set(4.42,-1.22,-1.46),D.beamAim.set(4.02,-.6,-1.78))}Zp([{id:"hutLine",when:()=>D.on&&$.prank&&!$.checked,hit:n=>{let e=ae.hutphone.position;return lr(n,[e.x,e.y,e.z,.44,.56,.35])},tap:()=>{$.checked=!0;let n=ae.hutphone.position.clone();Cn(n,"grip","m",.58),Fe(12),U("pick",{at:n.toArray(),g:.6}),U("ring",{via:"phone",delay:.22,g:.3}),U("clack",{at:n.toArray(),delay:.74,g:.5})}},{id:"sweep",when:()=>D.on&&$.scan,hit:()=>.001,grab:n=>(S1(n.x0,n.y0),{move:S1,up(){}})},{id:"strike",when:()=>D.on&&$.strike,hit:()=>.001,grab:P2},{id:"crate",when:()=>D.on&&$.knock,hit:()=>.001,tap:n=>{$.taps.push(oe.now);let e=mi(n.x0,n.y0),t=(xf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,ue()):ue(...xf);Cn(ue(xt(i.x,.62,.98),xf[1],xt(i.z,-.16,.08)),"fist","k",.5),U("knock1",{at:xf,g:1.2,rate:1.15}),Fe(14)}},{id:"draw",when:()=>D.on&&$.draw,hit:()=>.001,grab:n=>{let e=a=>{let o=Ku(a),l=Sp(o);return Math.hypot(l.x-n.x0,l.y-n.y0)};$.pick=e(0)<e(1)?0:1;let t=$.pick;A1(t),Fe(8);let i=0,r=!1,s=a=>{$.pulled=Ql($.pulled,a),Xe.pull[t]=$.pulled};return $.pulled=0,Xe.pull[1-t]=0,{step(a){r&&s(om(1,$.pulled+a*1.6))},move(a,o){i=Ql(i,Math.hypot(a-n.x0,o-n.y0)),s(xt(i/(innerHeight*.13)))},up(){if($.pulled<1&&$.draw){let a=()=>{$.pulled<1&&$.draw&&(s(om(1,$.pulled+.08)),E(.03).then(a))};a()}}}}},{id:"run",when:()=>D.on&&$.run,hit:()=>.001,tap:()=>{$.gone=!0}},{id:"hold",when:()=>D.on&&$.reach,hit:()=>.001,grab:()=>($.holding=!0,U("grip",{at:[4.4,-.4,-1.8],g:1}),Fe([18,30,18]),{move(){},up(){$.holding=!1}})},{id:"receiver",when:()=>D.on&&$.receiver,hit:()=>.001,tap:()=>{$.lifted=!0}}]);async function wf(){for(let o in $)delete $[o];Object.assign($,{k:.8,tries:0,taps:[]}),h.phase="hut";let n=Pa(),e=!1;if(await Ir("2150","Pulau Tekong, August 1996. The range, out of bounds.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ue(()=>e,14),e!=="yes")return;gf(),La(!0),Object.assign(D,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),cr("lean"),I2({moon:.3,spill:.22}),Object.assign(_.L,_.T),ri("hut"),lt("fan",0,.1),lt("zinc",1,1.2),lt("rain",.7,1),lt("rainOut",0,.1),lt("night",.8,1),M.onStep=()=>D.on&&U("mud"+($.step=(($.step||0)+1)%3),{at:[M.p.x,.05,M.p.z],g:.9}),await It(0,1.8),await E(.5),await vn("h_lee",.5),cm(.22),await E(.5),await vn("h_light",.3),D.box=!0;for(let o=0;o<=12;o++)D.boxK=o/12,await E(.03);D.at.copy(am()),$.lit=!1,T1(),$.strike=!0;let t=oe.now,i=!1;for(;!$.struck&&oe.now-t<24;)D.at.copy(am()),!i&&oe.now-t>1.6&&!$.tries&&(i=!0,gt("Swipe across the box",9)),await Ue(()=>$.struck,.001);$.strike=!1,Ct(),U("flare",{at:[.9,1,.45],g:1.1}),Fe([10,20,30]),D.flame=1.6,D.flameTo=1,$.lit=!0,D.expo=2;let r=am(),s=ue(.375,.925,.285);await E(.45);for(let o=1;o<=40;o++)D.at.lerpVectors(r,s,ft(o/40)).y+=.05*C2(o/40*R2),o===8&&(D.box=!1),await E(.028);await E(.35),D.emberTo=1,U("puff",{at:No,g:.5,rate:1.5}),await E(1.1),D.emberTo=.5;let a=ue(.6,1,.33);for(let o=1;o<=24;o++)D.at.lerpVectors(s,a,ft(o/24)),await E(.03);U("puff",{at:No,g:.8}),await vn("h_last",.9),D.flameTo=.55,await E(.7),D.flame=0,D.flameTo=0,U("fizz",{at:[.6,1,.3],g:.8}),D.stick=0,Vi(),await E(.35),cr(""),await E(.75),cr("sit"),D.expo=2.5,U("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])_.tubeF=o,_.L.tube=_.T.tube=1,await E(.07);U("tap",{at:[-.3,.6,.5],g:.9}),await E(.4),_.tubeF=1,await E(1),F2(),D.smile=.35,D.tilt=.035,D.arm=-.22,D.brow=.5,D.glance=-.3,_f(!0),gt("Drag to aim the torch",3.5),await vn("h_paint",.35),D.glance=0,await Uo("y_what",.25),_f(!1),D.smile=1,D.brow=.95,D.arm=-.6,D.tilt=-.07,await vn("h_smile",.8),D.arm=-.12,D.emberTo=1,U("puff",{at:No,g:.5}),await E(1.1),D.emberTo=.45,D.arm=-.5,D.brow=0,D.glance=.38,D.smile=.8,M.grab||Dt(...ae.hutphone.position.toArray(),1.3),$.prank=!0,await vn("h_prank",.7),$.prank=!1,D.glance=0,yf(),await E(.3),D.smile=.55,D.tilt=-.05,D.arm=-.4,await vn("h_sunday",.5),D.arm=-.68,D.smile=.95,D.brow=.5,await vn("h_cook",.3),await Uo("y_come",.5),await dt("He\u2019d saved two dollars a day for her cake.",3),await L2(),await D2(),D.brow=.6,D.tilt=.045,D.smile=.2,await vn("h_ans",.5),await Uo("h_can",.4),D.smile=.8,D.nod=.12,await vn("h_thank",1),D.nod=0,await dt("I\u2019d have to let him in after lights out. \u201CHow do I know it\u2019s you?\u201D",4),D.tilt=-.08,D.brow=-.35,D.arm=-.36,await vn("h_knock",.3),Dt(.62,.55,0,.9),await E(.3),await vn("h_try",.1),D.nod=.2,D.arm=-.67,await O2(),D.nod=0,D.smile=.75,D.tilt=.055,yf(),await vn("h_see",1.1),await k2()}async function L2(){$.listening=!0,D.smile=0,D.arm=-.12,D.tilt=0,D.glance=.17,lt("zinc",.3,.5),lt("rain",.25,.5),lt("night",.2,.4),await E(1.7),D.brow=.8,await vn("h_who",.9),D.glance=0,await Uo("y_nobody",.6),D.glance=-.42,D.brow=-.3,_f(!0),await E(1.3);let n=ae.extra.userData.far.clone().add(ue(0,1.03,0)),e=ue(),t=ue(),i=()=>$.aimed&&e.subVectors(D.beamAim,D.beamAt).normalize().dot(t.subVectors(n,D.beamAt).normalize())>.994;D.extra=!0,cm(1),await E(.6),$.sawExtra=await Ue(i,4.2),$.sawExtra&&await E(.45),D.extra=!1,D.beamTo=0,U("torch",{via:"head",g:.35}),await E(.38),D.near=$.sawExtra;let r=D.near?[-.18,0,-5.4]:n.toArray();U("mud1",{at:r,ref:5,g:1.35}),fe(D.near?"(A wet step. Much closer.)":"(A footstep at the end of the row.)","",2,2),$.aimed||D.beamAim.copy(n),await E(.33),D.extra=!0,D.beamTo=2.4,cm(.85,!1),D.near&&Fe(22),await E(D.near?.82:1.3),D.extra=D.near=!1,await E(.62),_f(!1),await E(.55),D.glance=0,D.brow=.2,yf(),lt("zinc",1,.8),lt("rain",.7,.8),lt("night",.8,.8),await vn("h_rain",.5),D.smile=.3,$.listening=!1,await E(.5)}async function D2(){$.listening=!0,D.smile=0,D.arm=-.7,D.brow=-.8,D.glance=.65,U("mud0",{at:[6,0,-4],g:1.4,ref:4}),fe("(Boots in the mud.)","",2,2),await E(.65),U("torch",{at:[-.3,.6,.5],g:.8}),_.tubeF=.025,D.emberTo=.03,M.grab||Dt(4,1.1,-5,1.3),_.T.spill=1,await dt("Sergeant. Ten metres away. Neither of us said a word.",3.4),_.T.spill=.22,await N2();for(let n=0;n<5;n++)U("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await E(.5);yf(),D.glance=0,_.tubeF=.7,D.emberTo=.45,$.listening=!1,await E(.7)}async function N2(){let n=ue(.62,.84,.16),e=0;D.glance=0,D.brow=.2,_.tubeF=.42,yt("draw",1.5),Object.assign(Xe,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),Xe.hold=()=>{let s=mf(e,!0);Xe.at.copy(s.at).addScaledVector(s.arm,-.018),Xe.arm.copy(s.arm),Xe.up.copy(s.arm).cross(w1).normalize().lerp(w1,1-e)},U("cloth",{at:No,g:.5});for(let s=1;s<=24;s++)e=ft(s/24),await E(.03);if(await E(.4),$.draw=!0,$.pick=-1,$.pulled=0,dt("Long one goes back first. Short one waits.",4),E(4.6).then(()=>{$.draw&&$.pick<0&&gt("Pull one out",8)}),await Ue(()=>$.pulled>=1,17),$.draw=!1,Ct(),$.pulled<1)for($.pick=Ql(0,$.pick),A1($.pick);$.pulled<1;)$.pulled=om(1,$.pulled+.07),Xe.pull[$.pick]=$.pulled,await E(.03);let t=$.pick,i=Ku(t);Xe.show[t]=!1,Fe(16),U("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Da(.015,-.055,-.38);D.at.copy(i),D.base=null,U2();for(let s=1;s<=20;s++)D.at.lerpVectors(i,r,ft(s/20)),await E(.03);Xe.pull[1-t]=-.9,await E(.5),U("cloth",{at:No,g:.4});for(let s=23;s>=0;s--)e=ft(s/24),await E(.03);await dt("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)D.at.lerpVectors(r,Da(.12,-.42,-.3),ft(s/14)),await E(.03);D.stick=0,Vi(),U("cloth",{via:"head",g:.3}),Xe.show=[!1,!1],Xe.on=!1,Xe.k=0,Xe.hold=null,mf(0),await yt("hut",1.2)}var A1=n=>xn(()=>({at:Ku(n).add(ue(0,.001,0)),up:ue(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),U2=()=>{D.stick=1,xn(()=>{let n=ue(-.3,.95,.05).normalize().transformDirection(me.matrixWorld);return D.base=D.at.clone().addScaledVector(n,-.046),{at:D.base,up:ue(1,.25,.35).transformDirection(me.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},yf=()=>{M.grab||Dt(.19,.99,.2,1.25)};async function F2(){for(;D.on&&D.pose==="sit"&&_.T.tube&&(await E(5+hm()*6),!!_.T.tube);)$.listening||(_.tubeF=.25,await E(.07),_.tubeF=1,await E(.09),_.tubeF=.5,await E(.05),_.tubeF=1)}async function O2(){let n=0;for(let e=0;e<4;e++){$.taps=[],$.knock=!0;let t=oe.now;if(e||E(3.5).then(()=>{$.knock&&!$.taps.length&&gt("Knock on the crate",8)}),await Ue(()=>$.taps.length&&oe.now-$.taps[$.taps.length-1]>.95,11),$.knock=!1,Ct(),$.taps.length===3||e===3)break;n++;for(let i=0;i<3;i++)U("knock1",{at:[.1,.4,.1],g:1,rate:1.05}),await E(.4);if(fe("(He knocks. One, two, three.)","",2.4,2),!$.taps.length&&n>1)break;await E(.7)}Ye.rhythm=$.taps.length===3?[$.taps[1]-$.taps[0],$.taps[2]-$.taps[1]]:null,await E(.25);for(let e=0;e<2;e++)U("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await E(.36);fe("(Ravi knocks twice.)","",2,2),await E(.7)}async function k2(){U("whistle",{at:lm,g:1.3,ref:4}),fe("(A whistle.)","",2,2),await E(.6);let n=bf("s_who","Sergeant",{at:lm,g:2.6,ref:4,wet:.5},.1);_.T.spill=1,M.grab||Dt(4,1.1,-5,1.6),await n,await E(.7),_.T.tube=0,_.tubeF=0,U("torch",{at:[-.3,.6,.5],g:.9}),D.emberTo=D.ember=0,D.torch=!1,cr(""),$.run=!0,vn("h_run",.1,{at:[1.2,1.4,-1.4]}),gt("Run",6),await Ue(()=>$.gone,5),$.run=!1,Ct();for(let e=0;e<8;++e)U("mud"+e%3,{at:[-1+e*.58,.1,1-e*.34],delay:.2+e*.31,g:.45+e*.09,ref:2.1,rate:.82});Ot(.25,.5),M.breath=3,D.expo=3,await yt("hutout",.95),lt("zinc",.35,.6),lt("rain",1.6,.4),Fe(10),await yt("plank",1.25),U("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),yt("across",.9),await E(.35),fe("(The plank. Something heavy, behind you.)","",2.6,2),M.shake=.5,Fe([30,40,60]),await Ue(()=>M.t>=1,2),await E(.5),cr("fallen"),D.brow=-.9,D.tilt=-.12,$.voice=[4.1,-.8,-1.8],await Uo("y_ravi",.1),D.beamTo=1.5,_.T.spill=.5,await yt("edge",1.7),Ot(0,1),await E(.4),await vn("h_leg",.6),await B2()}async function B2(){let n=oe.now,e=!1;$.reach=!0;let t=0,i=0,r=!1,s=oe.now,a=[()=>vn("h_go",.5),()=>vn("h_come",.4),()=>Uo("h_prom",.9)],o=!1,l=!1,c=()=>xn(()=>({at:ue(...vf),up:ue(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>xn(()=>({at:ue(vf[0]+.17,vf[1]+.17,vf[2]+.03),up:ue(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(E(.9).then(()=>{$.reach&&!$.holding&&f()});;){await E(.05);let d=oe.now-n,u=!r&&!$.holding&&d>20;if(!r&&!$.holding&&t&&!o&&i<3&&d>2&&!e&&(e=!0,gt("Hold on until he finishes",6),Fe([12,70,12])),!!$.holding!==r)if(r=!!$.holding,D.clasp=r,D.tilt=r?-.035:-.12,D.brow=r?.65:-.9,r)Ct(),t++,M.shake=.12,c();else{if(i>=3&&!o)break;n=oe.now,e=!1,f(),o||(o=!0,vn("h_dont",.3).then(()=>{o=!1}))}if(!r&&!o&&!t&&oe.now-s>2.6&&!l&&(l=!0,gt("Hold his hand",9)),(r||u)&&!o&&i<3&&(o=!0,a[i++]().then(()=>{o=!1})),i>=3&&!o){if(u||!r)break;if(!$.whistled)$.whistled=oe.now,U("whistle",{at:lm,g:.8,ref:4}),fe("(Last parade.)","",2.4,2);else if(oe.now-$.whistled>3.4&&!$.tipped)$.tipped=!0,gt("Let go",9);else if(oe.now-$.whistled>26)break}}$.reach=!1,Ct(),Vi(),Fe(24),U("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await E(.5),U("torch",{at:[4.6,-.6,-1.7],g:.6}),D.beamTo=0,M.oy+=.1,await E(.7),yt("across",1.1),vn("h_dont",.2,{g:1.6}),await E(1),await It(1,.9);for(let d=0;d<6;d++)U("mud"+d%3,{via:"head",g:.7-d*.07}),await E(.27);Sf(),await E(.5),await Ir("2230","I had the whole walk back to work out what to tell Sergeant.",4),await dt("I\u2019d get him back myself. As soon as Sergeant left.",3.4)}var vf=[4.39,-.36,-1.67],E1=()=>{D.on&&Sf()};function Sf(){Xe.on=!1,Xe.k=0,La(!1),M.onStep=null,M.breath=1,Rt(null),Vi(),D.stick=0,D.box=!1,D.beam=D.beamTo=0,_.tubeF=1,cr(""),lt("zinc",0,.4),lt("rain",1,.6),lt("rainOut",1,.4),lt("night",1,.6),lt("fan",1,.6),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T)}var um={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var yn=[1.95,.75,2.55],Nr=[1.72,.88,.24],ec=0,_n=()=>oe.now>=ec,R1=()=>{ec=0};async function Sn(n,e,t,i=.3){for(;!_n();)await Ue(_n);let r=U(n,t),s=r.len||1.5;return ec=oe.now+s+i,fe(um[n],e,s+.7),r}var pn=async(n,e=.3)=>{let t=await Sn(n,"",{via:"head",g:.95},e);await E(t.len+e)},Qn=async(n,e=.3)=>{let t=await Sn(n,"You",{via:"head",g:1,wet:.35},e);await E(t.len+e)},In=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Sn(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await E(r.len+t)};async function mn(n,e=.5,t={}){if(!_.held)return!1;let i=await Sn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!_.held)return i.stop(),!1;let r=await Ue(()=>!_.held,i.len+e);return r&&(i.stop(),ec=oe.now),!r}var Na=async(n,e=.4)=>_.held?(await Qn(n,e),_.held):!1;async function Ua(n,e=.4,t={}){for(;!_n();)await Ue(_n);let i=U(n,_.held?{via:"phone",g:1.15}:{at:Nr,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;ec=oe.now+r+e,fe(um[n],t.who||"Phone",r+.7),await E(r+e)}var ls=async(n=.8,e=.6)=>{U("crackle",_.held?{via:"phone",g:e}:{at:Nr,g:e}),await E(n)},Fa=()=>{_.held&&Rt("tone")};async function tc(n,e,t){for(await E(Math.random()*3);;)if(t()){let i=U("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});h.breaths.push(i),await E(i.len+.3+Math.random()*1.4)}else await E(.4)}var Os=()=>{for(let n of h.breaths)n.stop(.25);h.breaths=[]},Vt=async(n,e)=>{await E(n),e()};var{PI:z2,random:V2}=Math,Oa={42:-12.5,43:-6.4,44:0},hi=()=>!!ct[M.at].out,Ur=()=>_.doorTo>.5,nc=z2/2;function G2(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),nc+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function H2(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),nc+.12]),t.push([3,i+.16,-.62-.04*(r%3),nc-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,nc-.5]);return[...t,[3,e,-.46,nc,.5],[0,e-.2,-.52,.5]]}var W2=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,o=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(o),a-(i++%2?.1:-.1)*Math.sin(o),o])}return n},ic=[null,0,!1];function Fo(n,e,t=ic[2]){ic=[n,e,t];let i=n==="it"?G2:H2,r=[-15.4,Oa[42],Oa[43],Oa[44]],s=t?W2():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));ku(s),ae.strayboot.visible=n==="ravi"&&e>1}async function ka(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])_[n]=t,await E(.05+V2()*.11);_[n]=e,Math.abs(M.p.z)>0&&U("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var C1=()=>Fo(ic[0]||"it",ic[1],!0);function I1(){ic=[null,0,!1],_.farF=_.midF=1,_.dip=0,ku([]),ae.strayboot.visible=!1}async function P1(n){await E(1),U("sleep"+(n===42?0:2),{at:[Oa[n],1,.6],g:1.1,lp:900}),await E(.5),U("sleep1",{at:[Oa[n]+1,1,1.2],g:.8,lp:800}),fe(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:q2,PI:fm,sin:X2}=Math,rc=null,Oo=!1;function Y2(){let n=ae.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=c=>{let f=t[c*3],d=t[c*3+1],u=t[c*3+2],p=Math.abs(f),g=Math.abs(u-5.55)<.56,w=Math.abs(u-2.55)<.56&&f<0;return(g||w)&&p>1.085&&p<2.94&&(d>.522&&d<1.02||d>1.452&&d<2.05)};for(let c=0;c<i.length;c+=3)(a(i[c])&&a(i[c+1])&&a(i[c+2])?s:r).push(i[c],i[c+1],i[c+2]);let o=c=>{let f=new ui;for(let d in e.attributes)f.setAttribute(d,e.attributes[d]);return f.setIndex(new Zt(new i.constructor(c),1)),f},l=new nt(o(s),n.material);l.position.copy(n.position),n.geometry=o(r),ut.add(l),ae.sleepers=l}var L1=()=>Bg().then(n=>{Y2(),rc=as.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},ut.add(a),a})}).catch(n=>console.warn("men",n));function cs(n){if(Oo=n&&!!rc,!!rc){ae.sleepers.visible=!Oo;for(let e of rc){if(e.visible=Oo,!Oo)continue;let{top:t,side:i}=e.userData,r=q2(me.position.x-e.position.x,me.position.z-e.position.z),s=-i*fm/2,a=r-s;a-=Math.round(a/(2*fm))*2*fm,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var D1=()=>Oo;function N1(n){if(Oo)for(let e of rc)e.rotation.z=.006*X2(n*.9+e.position.z)}var ym={};Nf(ym,{again:()=>_m,allPresent:()=>sc,nobodyLooked:()=>mm,setTitle:()=>vm,strengthSeven:()=>xm,twoOfUs:()=>gm,wrongRavi:()=>pm});var{random:dm,max:Z2,PI:J2}=Math;function F1(){_.dawn=1,Object.assign(_.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(_.L,_.T),_.doorTo=_.door=0,_.fan=1,_.bolt=0,_.corrF=1,_.minutes=360,_.creep=0,h.still=!1,h.siege=!1,h.ringing=!1,Re.hut.value=0,_.torch=!1,Pn.on=!1,cs(!1),Dr(),Wt(.35,1),lt("night",.3),Ot(0)}async function O1(n,e,t){if(!D.ok&&!await Promise.race([Pa(),E(8)]))return!1;for(let r in $)typeof $[r]!="function"&&delete $[r];let i=h.phase;return h.phase="hut",$2(),gf(),La(!0),Object.assign(D,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),cr(t),_.dawn=e?0:1,_.tubeF=1,Object.assign(_.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(_.L,_.T),ri(n),M.onStep=()=>D.on&&U("mud"+($.step=(($.step||0)+1)%3),{at:[M.p.x,.05,M.p.z],g:.5}),()=>{Sf(),h.phase=i}}var $2=()=>{lt("fan",0,.1),lt("rain",.08,.4),lt("rainOut",0,.1),lt("zinc",0,.1),lt("night",.5,.5)};async function k1(n,e,t){let i=ue(...n),r=ue(...e).normalize(),s=ue(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=o=>{Xe.arm.copy(r),Xe.at.copy(i).addScaledVector(r,-.018),Xe.up.copy(s).applyAxisAngle(r,o)};Object.assign(Xe,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await E(1.4),U("cloth",{at:n,g:.5});for(let o=1;o<=26;o++)a(J2*.94*ft(o/26)),await E(.03);await E(.35),Xe.show=[!0,!1];for(let o=1;o<=30;o++)Xe.open=o/30,await E(.03);Fe(12),await E(.8)}async function sc(n){if(n!=="caught"){if(h.opened)return;oc(),_.corrF=.5,yt("open",1.2),await E(n==="early"?1.4:.4),_.doorTo=1.5,U("door_open",{at:[0,1,0],g:.9}),Object.assign(Pn,{on:!0,x:.34,y:1.44,z:-.62}),_.T.spill=1.6,Wt(.2,.2),Fe(24),await E(1.7),Nt.it.on=!0,Object.assign(Nt.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await Qn("y_yes",.5);for(let t=0;t<=50;t++)Pn.x=.34-.72*ft(t/50),_.T.spill=1.6-.5*ft(t/50),await E(.03);fe("(The torch goes over you. It does not stop.)","",3,2),await E(2.4),await In("s_out",[.2,1.6,-.4],.4),Pn.on=!1,_.T.spill=.2,await E(.7),It(1,1.1),await E(.5),Nt.it.on=!1,await bm("(Boots. Past you, and on.)","(Your bed takes a weight.)"),U("door_open",{at:[0,1,0],g:.7,rate:1.2}),await E(1.2)}await dt(n==="caught"?"The bolt slid home from inside. Someone had taken my bunk.":"Sergeant counted eight men. He looked straight through me.",4),await Ir("THE RANGE","One blink. I was back at the hut, beside the field phone.",3.2);let e=await O1("hutphone",!0,h.real==="range"?"slump":"");if(e){lt("zinc",.8,1),lt("rain",.6,1),await It(0,2.2),await E(.8),$.receiver=!0,$.lifted=!1,Vt(2.2,()=>{$.receiver&&gt("Ring the bunk",8)}),await Ue(()=>$.lifted,13),$.receiver=!1,Ct(),Cn(ue(.44,1.5,1.38),"grip","m",1.1,ue(0,1,.2)),U("pick",{at:[.42,1.5,1.42],g:1}),D.handset=!1,await E(1.2),Rt("ring"),fe("(It rings.)","",2.2,2),await E(3.1),Rt("open"),await E(.5);let t=async(i,r)=>{let s=await Sn(i,r,{via:"phone",g:1.15},.4);await E(s.len+.5)};h.answered&&!h.calledRange&&await t("y_hello","Phone, in your voice"),await Qn("y_itsme",.9),Wt(.3,.3),await t(h.answered?"y_wrong":"present","Phone, in your voice"),Rt("tone"),await E(1.8),Rt(null),h.real==="range"?(Dt(.4,.45,1,.9),await E(1.4),await dt("Ravi moved over to make room.",3.6)):await dt("Nobody came out to look.",3.4),await It(1,1.6),e()}ac("present")}async function pm(){Re.shut.value<.9&&await It(1,1),await B1(!0),ac("wrong")}async function B1(n){let e=await O1("back",!1,"slump");if(e){if(U("koel",{at:[6,5,-14],g:.5,ref:5}),await It(0,2.4),await E(1.2),await yt("found",3.2),await E(1),$.receiver=!0,$.lifted=!1,U("crackle",{at:[.45,.2,1],g:.5}),Vt(4,()=>{$.receiver&&!$.lifted&&gt("The receiver is still in his hand",7)}),await Ue(()=>$.lifted,12),$.receiver=!1,Ct(),Cn(ue(.47,.24,.98),"grip","m",3.2,ue(0,1,.3)),U("cloth",{g:.4}),await E(1),U("crackle",{via:"phone",g:.4}),await E(.8),U("present",{via:"phone",g:1.1}),fe("Present, Sergeant.","Phone, in your voice",2.8),await E(2.6),Rt("tone"),await E(1.1),Rt(null),n){pf("slump",!0);let t=k1([.117,.112,1.107],[.62,.42,.62]);yt("otherhand",1.6),await dt("His other hand was shut.",2.6),await t,await dt("His match was as long as mine. He\u2019d made sure I got away first.",4.8),await dt("I\u2019d let something else sleep in his bed.",3.8)}await It(1,1.8),Xe.on=!1,Xe.k=0,pf("slump",!1),e()}}async function mm(){if(!(h.opened||h.ended)){if(h.opened=h.busy=!0,h.ringing=!1,_.held&&Nn(),await It(1,2),await E(.8),await B1(!1),await dt("I\u2019d kept the door shut until daylight. Nobody went to the range until morning.",5),await Ir("1998","They sent me back to Tekong as a sergeant. My last night in camp.",4.4),_.dawn=0,_.T.lamp=1.5,Object.assign(_.T,{corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(_.L,_.T),_.bolt=0,_.minutes=118,hs("p_calendar",1),Ba("bare"),ae.kitbag.visible=!1,Hi(""),Re.hut.value=1,Re.hutman.value=.6,es([ra()[0]]),h.phase="epilogue",ri("desk"),Wt(.8,1),lt("fan",1,.5),lt("rain",0,.1),lt("rainOut",0,.1),await It(0,2),await E(1.6),h.ringing=!0,h.watch="lift",Vt(5,()=>{h.watch==="lift"&&gt("Lift the receiver",7)}),await Ue(()=>_.held,16),h.ringing=!1,h.watch="",Ct(),_.held){Rt("open"),await E(1.1);let n=async(e,t)=>{let i=await Sn(e,"Phone",{via:"phone",g:1.1},t);await E(i.len+t)};await n("p_lee",1.6),await n("p_said",.9)}else await E(1);await It(1,1.4),_.held&&Nn(),hs("p_calendar",0),ac("nobody")}}async function gm(){Re.shut.value<.9&&await It(1,1),await z1(),await In("s_lee",U1),await Qn("present",.6),await In("s_ravi",U1,.3);let n=(e,t)=>U("r_ravi",{at:e,g:t,wet:.5,ref:1.4});n(yn,1.5),fe("Present, Sergeant.","Ravi",2.2),await E(1.5),n([-.1,1.5,.5],1.7),fe("Present, Sergeant.","Ravi, behind you",2.4),Fe([16,60,16]),Ot(.3,.3),await E(1.2),M.grab||Dt(.9,.9,1.6,.9),await E(1.4),h.expect=5,Ea(),cc(5),Vt(3,()=>{h.expect===5&&gt("Tick the box",6)}),await Ue(()=>h.done===5,12),Ct(),h.expect=-1,Wi(),await E(.8),await dt("Sergeant looked up. He looked at his book. He wrote eight.",4),await dt("Ravi was back. Last night\u2019s false tick was still in the book.",4.5),h.ringing=!0,await E(5.2),await It(1,1.8),h.ringing=!1,_.ring=0,ac("two")}var U1=[.3,1.65,3.6];async function z1(){F1(),h.phase="last",h.done=h.expect=-1,h.bare=!0,Ba("shape"),h.shape=!1,h.breath=!0,tc(yn,1,()=>h.phase==="last"),es([Po([1,1,1,1,1,0,1,1],!0),ra()[0]]),lc(),Wi(),ri("book"),U("koel",{at:[2,4,14],g:.5,ref:5}),await E(1),await It(0,2.4),await E(1)}async function xm(){if(h.opened)return;let n=h.real==="range";oc(),["door","open"].includes(M.at)?yt("open",.9):await yt("open",1.4),_.corrF=.8,_.doorTo=1.5,Object.assign(Pn,{on:!0,x:.16,y:1.46,z:-.66}),_.T.spill=1.7,Wt(.6,.3),await E(1.4);let e=[.2,1.6,-.4];n?(await In("s_seven",e,.5),await In("x_who",e,.6),await pn("truth",.4),await Qn("y_name",.7),await In("x_go",e,.3)):(Nt.ravi.on=!0,Object.assign(Nt.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),Dt(-.24,.62,-.62,1.2),await E(1.2),await Qn("y_ravi",.7),await In("s_seven",e,.5),await pn("truth",.5)),U("buzz",{at:[0,3,3.7],g:.6}),_.T.tube=.95;for(let i of[.3,1,.2])_.tubeF=i,await E(.09);_.tubeF=1,Pn.on=!1;for(let i=0;i<8;i++)U("boot"+i%3,{at:[-1+dm()*2,.1,2+dm()*3],g:.7,delay:.3+i*.17});await E(1.4),await It(1,1.5),Nt.ravi.on=!1,_.T.tube=0,_.doorTo=_.door=0,await Ir("0600",n?"They carried him in at twenty to four.":"They let him sleep in his own bed.",3.2),await z1(),h.phase="epilogue",ri("bed"),M.pitch+=.04,await E(.6),yt("bedside",2.4),await k1([1.6,.8,2.57],[.88,-.4,-.16],!0);let t=await Sn("e_long","Ravi",{at:yn,g:1.7,wet:.35,ref:1.3},.3);await E(t.len+1.1),await dt("I asked him why he\u2019d let me go first.",3.2),t=await Sn("e_why","Ravi",{at:yn,g:1.7,wet:.35,ref:1.3},.3),await E(t.len+1.6),Wt(.05,.1),h.breath=!1,de.x=0,await dt("Sergeant made me read the corrected count to the search party.",4.2),await dt("Seven at lights out. Eight only when Ravi came back.",4.3),await It(1,1.4),Xe.on=Xe.bare=!1,Xe.k=0,ac("seven")}var K2={present:["All present",["0252  Lee accounted for.","0600  Strength 8. Present 8.","I rang the bunk. I answered."]],wrong:["The wrong Ravi",["0251  He came in and lay down.","0600  Strength 8. Present 8.","0640  Found him at the range."]],nobody:["Nobody went looking",["0600  Door still bolted.","0640  Found him at the range.","I wrote \u201CAll asleep\u201D."]],two:["Two of us",["0251  Opened. It was Ravi.","0600  Called him. Two answered.","We don\u2019t pick up any more."]],seven:["Strength seven",["0252  Strength 7. One missing.","Confined two weeks. Both of us.","We count the beds first."]]},j2={present:()=>["On Sunday I stood outside his mum\u2019s flat.","She called my name. From inside, I heard myself answer."],wrong:()=>["On Sunday his mum rang. \u201CThanks for bringing Ravi home.\u201D","Through the phone I heard it again. \u201CThank you, Lee.\u201D"],nobody:()=>["I had taken the birthday card home to his mum.","She asked when he\u2019d last called. I knew the exact minute."],two:()=>["On Sunday we ate in her kitchen. The phone rang all through lunch.","When she got up, we both grabbed her wrist."],seven:()=>["We missed the birthday. His mum brought the cake to the camp gate.","He lit the candle with his match. I\u2019ve still got mine."]},V1=()=>{},vm=n=>{V1=n};async function ac(n){if(h.ended)return;h.ended=h.busy=!0,h.phase="end",Ye.resume=null,Ye.nights++,Ye.found.includes(n)||Ye.found.push(n),Cr(),is(!1),Re.shut.value<.9&&await It(1,1),Os(),F1(),h.breath=!1,Ba(n==="seven"||n==="two"?"shape":h.bare?"bare":"cover");let[e,t]=ra("OCCURRENCES","29 AUG 96    DUTY RECRUIT: LEE W. M.");es([e]),lc();let i=He.sheets[1];i.bend(),$l(),ri("book"),h.phase="end",Vt(3.2,()=>is(!0)),n!=="seven"&&U("koel",{at:[2,4,14],g:.4,ref:5,delay:1.5}),await E(.6),It(0,2.4),await E(1.4);let[r,s]=K2[n];for(let a=0;a<s.length;a++){let o=60;for(let l of s[a].split(new RegExp("(?<=\\S)\\s+(?=\\S)")))t.font="40px blee",Je(t,l,o,306+a*62,40,"lee","#1b2450"),o+=t.measureText(l+(/^\d{4}$/.test(l)?"  ":" ")).width,i.tex.needsUpdate=!0,U("write",{at:[1.4,.78,.45],g:.35,rate:.9+dm()*.3}),await E(.2+l.length*.025);await E(.5)}for(let a of j2[n]())await dt(a,Z2(3.8,a.length/14));await E(.5),U("clack",{at:[1.4,.78,.5],g:.5}),Fe(14),t.textAlign="center",Je(t,r,384,660,r.length>18?48:60,"form","#7a2320"),t.textAlign="left",Je(t,"NIGHTS ON RECORD",56,800,24,"form","#3b3f45"),Bu.forEach((a,o)=>{let l=84+o*82;t.strokeStyle="rgba(40,50,60,.7)",t.lineWidth=2.5,t.strokeRect(l-24,826,48,48),Ye.found.includes(a)&&ia(t,l,850)}),i.tex.needsUpdate=!0,Je(t,"P.T.O.",640,985,30,"form","#3b3f45"),i.tex.needsUpdate=!0,await E(1),h.turnable=!0,Vt(7,()=>{h.turnable&&gt("Turn the page",9999)})}async function _m(){U("page",{g:.7}),Ct(),await It(1,.8),V1(),Re.shut.value=1,It(0,1.2)}async function us(n){h.reveal||h.opened||h.ended||(h.reveal=!0,h.ringing=!1,h.call=h.recall=null,_.creep=0,h.tapping=!1,Ct(),h.siege||(h.siege=h.still=!0,Os(),h.breath=!1,_.fan=0,lt("fan",0,1)),h.real==="range"&&de.on&&(Wt(.4,.6),Dr()),n==="dial"?(Rt("ring"),fe("(It rings.)","",2.4,2),await Ue(()=>!_.held,3.2)):(await E(2.2),fe(h.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await E(1.4),h.ringing=!0,Vt(5,()=>{h.ringing&&!_.held&&gt("Lift the receiver",8)}),await Ue(()=>_.held,17),h.ringing=!1,Ct()),_.held&&Rt("open"),h.busy=!0,await ls(.6),_.held||(U("pick",{at:[1.72,.9,.25],g:.9}),fe("(The receiver lifts off by itself.)","",2.2,2),await E(1.6)),await Ua("g_1",.4,{who:"Guardroom"}),await Qn("y_missing",.5),await dt("I gave him my name. Lee. Duty recruit, Bunk 44.",3.5),lt("rain",.2,.6),lt("night",0,.4),await Ua("x_lee",1.1,{who:"Sergeant"}),await Qn("y_yes",1.2),await Ua("x_hell",.1,{who:"Sergeant"}),Wt(.04,.12),Fe([20,50,20]),h.lifted&&Ra(),await E(1),await ls(1.7,.45),await Ua("present",.5,{who:"On the line, in your voice"}),_.held&&Nn(),await Q2(),await pn("t_answered",.3),M.at==="turn"&&await yt("desk",1.25),M.at!=="book"&&Sm(1),await dt("Seven of us came back. I\u2019d signed for eight.",3.6),await dt("If Sergeant counted that other Lee, there\u2019d be no place left for me.",4.6),h.busy=!1,h.choiceReady=!0,eT())}async function Q2(){await E(.5),!ct[M.at].out&&yt("turn",1.7),await E(1.5),_.T.lamp=.25,Wt(0,.2),U("buzz",{at:[0,3,3.7],g:.8}),cs(!0),_.T.tube=_.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])_.tubeF=e,await E(t);_.tubeF=1,Ot(.9,.08),Fe([30,30,90]),M.shake=.25,await E(1.2),M.grab||Dt(-1.5,1.35,3.3,.8),await E(1.5),M.grab||Dt(.7,1.45,5.5,.8),await E(1.3);for(let e of[.2,1,.1])_.tubeF=e,await E(.05);_.tubeF=0,_.T.tube=_.L.tube=0,U("ping",{at:[0,3,3.7],g:.5}),cs(!1),Ot(.1,.5),await E(1.1),_.T.lamp=1.5,Wt(.6,1),await E(.6)}async function eT(){h.allowBolt=!0,h.atDoor=!0,_.corrF=.7,fe("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;Vt(5,()=>{!h.corrected&&!h.confessing&&gt(M.at==="book"?"Hold Ravi\u2019s tick to erase it":"Correct the roll call or hold the door shut",9)});for(let t=0;t<n&&!h.corrected&&!h.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])U("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await Ue(()=>h.corrected||h.opened,.6)}if(!(h.corrected||h.opened)&&(h.arrived=!0,await hc(h.real==="range"?"x_open":"x_here"),!ks())){await wm(),Mf(15),h.waiting=!0,Vt(3,()=>{!ks()&&!h.confessing&&M.at!=="book"&&gt("Hold it shut, or put it right",7)});for(let t=0;t<7&&!ks();t++){if(await Ue(()=>ks()||h.heldOut>8,6.5),ks())return;if(h.heldOut>8){if(h.waiting=!1,h.real==="range"){tT();return}_.creep=0,U("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),uc(!0);return}if(!h.confessing){if(t%2?await hc("x_open"):await wm(),ks())return;!_.creep&&!h.pressing&&Mf(11)}}ks()||uc(!0)}}var ks=()=>h.corrected||h.opened||h.ended,hc=async n=>{for(;!_n();)await Ue(_n);if(ks()&&!h.corrected)return;let e=await Sn(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await Ue(()=>h.opened,e.len+.3)};async function wm(){for(let n=0;n<4;n++)U("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),_.rattle=1,Fe(M.at==="press"?40:20),await E(.34)}var uc=async()=>{h.opened||h.corrected||h.ended||sc(h.arrived?"door":"early")};async function tT(){_.creep=0,await hc("s_out");for(let n=0;n<10;n++){for(let e of[0,1])U("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&fe("(The boots go away. Two pairs.)","",3,2),await E(.58)}h.corrected||h.opened||(await E(1.5),mm())}async function G1(){if(h.confessing)return;h.confessing=!0;let n=oe.now;Ue(()=>(h.rubMax=xt(.45+(oe.now-n)/9,0,.96),h.rubMax>=.96)),await pn("scared",.25),await pn("present",.3),h.rubMax=1}Ce.rubbed=async()=>{if(h.corrected=!0,_.creep=0,h.waiting=!1,Ct(),Le.rub=!1,hs("p_orders",0),Wt(0,.05),Ot(0,.2),_.corrF=1,fe("(Everything stops.)","",2.4,2),await E(.3),U("write",{at:[1.44,.78,.52],g:.9}),Le.tu=502/768,Le.tv=890/1040,Le.tup=.001,await E(.45),li.seven=1,Aa(),Fe(18),await E(.6),Wi(),await E(1.3),Wt(1,1.4),_.fan=1,lt("fan",1,1),h.still=!1,h.breath=!0,!h.arrived){fe("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)U("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await E(.3)}await hc(h.real==="range"?"x_gone":"x_here"),h.allowBolt=!0,Vt(2.5,()=>{h.letIn||gt("Open the door",9)});let n=0;for(;!await Ue(()=>h.letIn,9)&&n++<2;)await wm(),await hc("x_open");xm()};var Pn={on:!1,x:.1,y:1.45,z:-.7,k:0},qi;function H1(n){qi||(qi=new nt(gn(3.4,3.4),Yr("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:js})),qi.frustumCulled=!1,qi.visible=!1,ut.add(qi)),Pn.k+=((Pn.on?1:0)-Pn.k)*(1-Math.exp(-n*9)),qi.visible=Pn.k>.01,qi.visible&&(qi.position.set(Pn.x,Pn.y,Pn.z),qi.quaternion.copy(me.quaternion),qi.material.uniforms.k.value=Pn.k*(.93+.07*Math.sin(oe.now*23)))}var W1=()=>{Pn.on=!1,Pn.k=0,qi&&(qi.visible=!1)};var{random:Tf,abs:ko,max:Af,min:fc,sin:Ef}=Math,Yi=Symbol("cut"),wt=()=>h.phase!=="night"||h.opened||h.ended||h.reveal;async function Ut(n){if(await Ue(wt,n)||wt())throw Yi}async function Xi(n,e=1,t=.3){if(wt())throw Yi;let i=await Sn(n,"Door",{at:[de.x,de.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await Ue(wt,i.len+t))throw i.stop(.05),Yi}var nT=n=>(...e)=>n(...e).catch(t=>{if(t!==Yi)throw t}),J1=nT(async()=>{if(h.siege||h.reveal)return;h.siege=!0,h.allowBolt=!1;let n=h.real==="range";h.breath=!1,Os(),_.fan=0,lt("fan",0,1.2),lt("night",.1,.8),lt("rain",.55,1),Ot(.18,3),h.still=!0,await Ut(h.hurry?.8:2.2);let e=hi()||Ur();if(e){(!hi()||!n)&&ka("farF"),fe(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)U(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Ut(n?.62:.9);(!hi()||!n)&&ka("midF"),await Ut(.6),e=hi()||Ur()}else _.farF=_.midF=0;if(Kl(n?"it":"ravi",e?n?-13.6:-7.6:n?h.hurry?-4.4:-7:-4.2),fe(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),Fo(n?"it":"ravi",2),await em(n&&!h.hurry&&!e?3.4:n?-.02:.03,n&&(h.hurry||e)?1.35:0),wt())throw Yi;if(Fo(n?"it":"ravi",3),Ur()&&(h.atDoor=!0,await Ut(.5),Ur())){n?Rf():dc();return}if(n&&de.x>.5&&(h.hurry||await Ut(1.6),fe("(The boots come back.)","",2.4,2),await em(-.02,h.hurry?1.5:.95)),n&&_.bolt>.5&&(await Ut(1.4),_.handle=1,U("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),fe("(The handle. The bolt is open.)","",3,2),await Ut(h.hurry?4.5:3.2),_.bolt>.5)){_.bolt=1,Rf();return}return iT(),M.at!=="orders"&&hs("p_orders",1),await Ut(h.hurry?.5:1.4),h.allowBolt=!0,h.atDoor=!0,n?sT():oT()});async function iT(){for(let n=0;n<7;n++)_.corrF=.25+Tf()*.6,await E(.05+Tf()*.09);_.corrF=.82}var rT=n=>{_.held?h.recall=()=>Vt(1.6,()=>{wt()||h.busy||(h.ringing=!0,h.call=n)}):(h.ringing=!0,h.call=n)};async function $1(n,e=26){let t=!1;rT(async()=>{await n(),t=!0}),Ye.nights||Vt(9,()=>{h.ringing&&!_.held&&gt("Lift the receiver",7)});let i=oe.now;if(await Ue(()=>wt()||t||h.talking||!h.recall&&oe.now-i>e,90),wt())throw Yi;if(!t&&!h.talking)return h.ringing=!1,h.call=null,!1;if(await Ue(()=>wt()||t,90),wt())throw Yi;return!0}function Mf(n,e=1){if(h.pressing){of(.7);return}let t=Af(.3,1-_.bolt);_.creep=t/n,_.creepCap=Af(e,_.bolt),_.creepWarn=1-t*.4,fe("(The bolt is sliding open.)","",3.4,2)}async function sT(){let n=Ul();if(n?await Fs(n,{sound:"knock1",rate:1.15,text:"(The same three knocks I made on the crate.)"}):await Fs([.62,.62]),await Ut(1.8),await pn("ours"),await Ut(.6),await Xi("h_lee"),await Ut(2.4),h.hurry){await Xi("h_dont",1.1),await Ut(2.4),us("ring");return}await Xi("h_come"),await Ut(4),await $1(aT),await Ut(2.5),await j1(),await Ut(h.result?4:1.5),await Xi("h_dont",1.05),await Ut(3),Mf(12,Ye.nights?1:.9),await Ut(h.result?13:10),of(.9),await Ut(2.5),!h.result&&h.tested&&await Q1(18),us("ring")}async function aT(){Rt("open"),await E(.6),!(!await mn("p_still",.4)||!await mn("p_follow",.5)||!await Na("y_door",.4))&&(de.on&&!wt()&&(await Xi("h_dont",1.1,.1).catch(()=>0),!await mn("p_notme",.6))||await K1()&&await mn("p_nine",.4)&&(await ls(.7),Fa()))}async function oT(){if(await Fs([.9,1.15],{g:.7,low:!0}),await Ut(2),await pn("ours"),await Xi("d_lah",.95),await Ut(4),h.hurry){await Xi("d_cold",.85),await Ut(2.4),us("ring");return}await Fs([.95,1.2],{g:.6,low:!0}),await Ut(2.4),await Xi("d_cold",.85),de.down=1,U("thump",{at:[0,.4,-.1],via:"out",g:.5}),_.rattle=.5,fe("(Something slides down the door.)","",3,2),await Ut(4),await $1(Mm)&&(_.held&&(gt("Put the receiver down",5),await Ue(()=>!_.held||wt(),6),Ct()),!wt()&&!_.held&&await lT()),await Ut(1.5),await Xi("d_hear",.8),await Ut(2.5),await j1(),await Ut(5),await Fs([1,1.35],{g:.5,low:!0}),await Ut(5),await Xi("d_leave",.75),await Ut(h.result?16:11),!h.result&&h.tested&&await Q1(18),us("ring")}async function Mm(){Rt("open"),await E(.6),!(!await mn("p_lee",.35)||!await mn("p_hut",.5)||!await Na("y_door",.9))&&await mn("y_door",.9,{who:"Phone, in your voice"})&&(Wt(.25,.1,4),await K1()&&await mn("h_dont",.3)&&(await ls(.8,.8),Fa()))}async function lT(){await Ut(1.6);let n=Ul();if(n&&!_.held){fe("(My three knocks. Inside the receiver.)","",2.4,2);for(let e of[...n,1.2]){if(_.held)return;U("knock1",{at:Nr,g:1.1,rate:1.15}),Fe(12),await Ut(e)}}_.held||(U("crackle",{at:Nr,g:.6}),fe("(The phone is on its cradle.)","",2.4,2),await Ut(1.3),!_.held&&(await Ua("h_come",.3,{who:"Phone, hung up"}),Ot(.35,.4),Vt(3,()=>wt()||Ot(.15))))}async function K1(){for(let n=0;n<2;n++){h.taps=[],h.tapping=!0;let e=oe.now;if(n||E(1).then(()=>{h.tapping&&!h.taps.length&&gt("Tap the receiver, three times",8)}),await Ue(()=>!_.held||h.taps.length&&oe.now-h.taps[h.taps.length-1]>.95||!h.taps.length&&oe.now-e>9,14),h.tapping=!1,Ct(),!_.held)return!1;if(!h.taps.length){for(let t=0;t<3;t++)U("tap",{via:"phone",g:1.6,rate:.8}),Fe(12),await E(.42);fe("(You tap it. One, two, three.)","",2.2,2),h.taps.length=3}if(await E(.8),!_.held)return!1;if(h.taps.length===3){for(let t=0;t<2;t++)U("knock2",{via:"phone",g:.9}),t||fe("(Two knocks, on the line.)","",2.4,2),await E(.4);return h.phoneKnows=!0,await E(1.1),_.held}if(U("knock2",{via:"phone",g:.7}),fe("(One knock. Then he waits.)","",2.4,2),await E(1.4),!_.held)return!1}return!0}var q1=0;Ce.knock=async n=>{if(h.shutOut){h.outs=(h.outs||0)+1;return}h.knocks.push(n),h.touchedDoor=!0;let e=++q1;if(await E(1),e!==q1)return;let t=h.knocks;if(h.knocks=[],!de.on||!h.atDoor||wt()||ko(de.x)>.6)return;_n()||await Ue(_n);let i=h.real==="door";await E(i?.4:.15),t.length===3?(await Fs([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),h.doorKnows=!0):await Fs([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function j1(){let n=Ye.nights<2;if(!h.doorKnows&&(M.at==="desk"&&Dt(0,1.25,0,.9),await Ue(()=>wt()||h.doorKnows,6),wt()||!h.doorKnows&&(gt(["door","press"].includes(M.at)?"Knock three times":"Knock on the door, three times",9),await Ue(()=>wt()||h.doorKnows,15),Ct(),wt()))||(await Ut(.9),h.doorKnows&&h.phoneKnows?(await dt("Two back from the phone. Two back from the door.",3.2),await pn("t_loud",.8)):(h.doorKnows||h.phoneKnows)&&await dt("Anyone listening at the range would know the answer.",3.3),wt())||(await pn("t_never",.3),h.tested=!0,h.match==="desk"?(_.flicker=.5,M.at==="desk"&&Dt(1.585,.78,.55,1.2),Vt(n?15:17,()=>{!wt()&&h.match==="desk"&&gt("The match, on the desk",8)})):h.match==="pocket"&&Vt(4,()=>{!wt()&&h.match==="pocket"&&gt("Push it under the door",8)}),await Ue(()=>wt()||h.result,h.match==="under"?8:n?34:26),wt()))throw Yi}async function Q1(n){if(h.match==="pocket"||h.match==="under"){if(await Ue(()=>wt()||h.result,n),wt())throw Yi;await Ut(8)}}Ce.push=async()=>{h.match="under",U("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)Us(1,.16,-.34,t,.3),await E(.03);if(Hi(""),h.touchedDoor=!0,await E(2.2),!(de.on&&h.atDoor&&!wt()&&ko(de.x)<.6)){fe("(Nobody takes it.)","",2.4,2),await E(.8);for(let t=0;t<=1;t+=.12)Us(1,-.2,.2,t),await E(.03);h.match="pocket",await E(.6),Hi("");return}let e=h.real==="door";U("cloth",{at:[de.x,.2,-.3],via:"out",g:1.2}),await E(1.5),U("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)Us(e?2:1,-.32,.19,t,.5),await E(.035);Fe(e?[12,80,12]:12),h.match="back",fe(e?"(Two matches.)":"(One match.)","",2.6,2),await E(1.5),h.result=e?"two":"one",!wt()&&(e?(Xi("d_kept",.9).catch(()=>0),await E(2.4),wt()||await dt("I\u2019d only pushed one.",3)):(Ot(.4,.3),await dt("Mine. It gave me back what I\u2019d given it.",3.8),wt()||Ot(.18,2)))};Ce.press=n=>{h.touchedDoor=!0,n&&(h.ear=oe.now,!de.on&&!h.reveal&&h.phase==="night"&&!(oe.now<h.earSaid)&&Vt(.9,()=>{h.pressing&&!de.on&&_n()&&(h.earSaid=oe.now+9,fe(X1[fc(h.ears=(h.ears||0)+1,X1.length)-1],"",3,2))}),h.siege&&!wt()&&cT())};var X1=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function cT(){let n=++h.listened;if(await E(1.5),!h.pressing||wt()||n!==h.listened||(h.atDoor||(await Ue(()=>!h.pressing||wt()||h.atDoor),await E(2)),!h.pressing||wt()||n!==h.listened))return;let e=h.real==="range",t=[de.x,de.down?.6:1.42,-.1],i;e?(i=U("sleep1",{at:t,via:"out",g:1.5,rate:.8}),fe("(Slow breathing, right against the wood.)","",3,2)):(i=U("gasp",{at:t,via:"out",g:1.2}),fe("(Short, shaking breaths.)","",3,2)),await Ue(()=>!h.pressing||wt(),4.2),i.stop(.2),!(!h.pressing||wt()||!e)&&(await E(1.4),h.pressing&&!wt()&&_n()&&Xi("h_lee",.8).catch(()=>0))}function ev(){if(!h.opened){if(h.corrected){h.letIn=!0;return}if(h.reveal){h.busy||uc(!0);return}if(!h.siege||!h.atDoor){hT();return}h.real==="range"?Rf():dc()}}Ce.unbolt=async()=>{if(h.corrected||!h.atDoor||h.reveal){h.corrected&&(h.letIn=!0);return}Fe(30),h.real==="door"&&(_.handle=1,U("drag",{at:[0,.5,-.2],via:"out",g:.9}),fe("(He pulls himself up by the handle.)","",2.6,2)),await E(h.real==="range"?1.3:2.6),_.bolt>.9&&!wt()&&ev()};Ce.open=()=>{if(h.morning){h.morning=2;return}ev()};async function hT(){Ur()||h.busy||(_.held&&Nn(),U("latch",{at:[-.3,1,0],g:.8}),U("door_open",{at:[0,1,0],g:.8}),_.doorTo=1.5,_.T.spill=.9,yt("open",1),await E(1.7),Ur()&&!de.on&&fe("(Rain. Nobody.)","",2.4,2))}Ce.shut=async()=>{Ur()&&(_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,0],g:.6,rate:1.25}),await E(.75),U("latch",{at:[0,1,0],g:1}),Fe(18),!hi()&&!h.opened&&M.at==="open"&&yt("door",.7),await E(2.2),_.bolt>.5&&!Ur()&&!h.opened&&!h.boltTold&&(h.boltTold=!0,fe("(The bolt is still back.)","",2.6,2)))};Ce.locked=n=>{if(n==="bolt"){h.talking||fe(h.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}fe(_.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function oc(){h.opened=!0,is(!1),h.lifted&&Ra(),h.busy=!0,h.ringing=!1,_.creep=0,Ct(),_.held&&Nn(),Ur()||(U("latch",{at:[-.3,1,0],g:1}),U("door_open",{at:[0,1,0],g:1})),Wt(.25,.2)}var uT=()=>{M.at==="low"?yt("lockLee",.6).then(()=>Dt(0,1.4,-.5,1.6)):["door","open"].includes(M.at)?Dt(0,1.4,-.5,1.6):yt("away",1.5)};async function Rf(n){h.opened||h.busy||(oc(),h.slid=n,n?(_.corrF=.03,await E(.2),uT()):["door","open"].includes(M.at)||yt("open",1.1),await E(.35),de.inside=!0,_.doorTo=1.5,_.T.spill=n?.06:.7,_.T.lamp=.35,_.corrF=n?.5:.7,Ot(.4,.8),await E(1.5),U("drip",{at:[0,.1,-.6],g:.8}),fe("(Nobody.)","",1.6,2),await E(1.7),await fT(),await E(.9),U("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),fe("Thank you, Lee.","Ravi",2.6),await E(1.7),await pT(),pm())}async function fT(){U("buzz",{at:[0,2.7,-1.7],g:.7}),_.corrF=.02,_.T.spill=.1,_.torch&&(_.torchF=0),await E(.32),de.away=de.inside=!1,de.back=0,de.on=!0,de.kind="it",de.x=de.tx=-.02,_.T.spill=.5,Ot(.8,.1),Fe([20,30,60]),dT()}async function dT(){let n=-1.02;de.z=n;for(let e=0;e<26&&h.phase!=="end";e++)e%6===5&&(_.corrF=.02,U("buzz",{at:[0,2.7,-1.7],g:.5}),await E(.13),de.z=n=fc(-.4,n+.16),await E(.09)),_.corrF=.5+Tf()*.12,await E(.1+Tf()*.12)}async function pT(){_.corrF=.2;for(let n=0;n<2;n++)U("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await E(.5);It(1,.75);for(let n=0,e=de.z??-.6;n<40;n++)de.z=e+n*.03,await E(.02);de.z=void 0,Dr(),_.corrF=1,_.torchF=1,await bm("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function bm(n,e){fe(n,"",2,2);for(let t=0;t<4;t++)U("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await E(.52);U("bed",{at:yn,g:1}),fe(e,"",1.9,2),await E(1.7),U("sleep1",{at:yn,g:.9}),await E(1.5)}async function dc(){if(h.opened||h.busy)return;oc();let n=hi();!n&&!["door","open"].includes(M.at)&&yt("open",1.1),await E(.4),de.down=0,Nt.ravi.warm=.34,_.corrF=.5,_.doorTo=1.5,_.T.spill=.6,n&&(de.tx=de.x,de.face=1.4,ko(M.p.x-de.x)>3&&(yt("d44",xt(ko(M.p.x)*.28,1,3.4)),await Ue(()=>M.t>=1,4)),de.face=M.p.x>de.x?1.4:-1.4);let e=n&&ko(M.p.x-de.x)<1.3,[t,i]=n?[de.x,-1.15]:[0,-.72];await E(.7),Dt(t-.12,.42,e?i+.2:i,1.7),await E(1.5),Dt(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await E(.8),await pn("wasravi",.1),(n||M.at!=="open")&&await yt("open",1.3),Kl("ravi",0),de.face=0;let r=ue(.08,1.04,0);_.T.spill=.32,_.corrF=.28,Dt(0,1.28,0,1.4),U("drag",{at:[0,.1,-.3],g:.8});for(let s=0;s<=48;s++){let a=s/48;de.z=-.72+1.47*(a*a*(3-2*a)),de.x=de.tx=.06*Ef(a*6.28),r.set(de.x+.08,1.08+.04*Ef(a*6.28),de.z+.14),s===25&&(U("blanket",{at:[0,1,.2],g:.8}),Cn(r,"grip","m",1.25),Fe(20)),s===30&&(pn("pulled",.5),M.shake=.17),s===40&&It(1,.55),await E(.045)}await E(.22),de.z=void 0,U("door_open",{at:[0,1,0],g:.7,rate:1.2}),Dr(),_.doorTo=0,_.T.spill=0,await E(1.8),U("bolt_clack",{at:[-.38,1.1,.05],g:1}),_.bolt=0,_.T.lamp=1.5,await E(1),U("ring",{at:Nr,g:.6}),await pn("secondlater",.6),gm()}async function Tm(){if(h.opened||h.busy)return;h.opened=h.busy=h.siege=!0,is(!1),Ct(),_.creep=0,h.ringing=!1,_.held&&Nn();let n=de.x;U("buzz",{at:[n,2.7,-1.7],g:.9}),_.corrF=_.midF=_.farF=.02,de.inside=!0,Wt(.3,.1),Fe([20,30,60]),Ot(.7,.2),M.shake=.5,await E(.5),fe("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=fc(n,M.p.x-.6);i<5;i++)U("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await E(.5);_.doorTo=0,_.T.spill=0,U("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await E(.55),U("latch",{at:[0,1,-.1],g:1.3}),M.shake=.4,Dr(),yt("shut",Af(1,fc(3.2,ko(M.p.x)*.3))),await E(.7),U("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await E(.35),U("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),fe("(The bolt, from the inside.)","",2.8,2),_.bolt=0,Fe(30),Ot(.15,1),await Ue(()=>M.t>=1,4);for(let i of[.3,.05,.5,.1,.62])_.corrF=i,await E(.09);Wt(1,2),h.knocks=[],h.shutOut=!0;let e=async i=>{let r=h.outs||0;if(await Ue(()=>(h.outs||0)>r,i),(h.outs||0)===r){fe("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)U("knock_me",{at:[0,1.3,-.1],g:1}),_.rattle=.12,Fe(14),await E(.42)}await E(1.5)},t=async(i,r,s="Inside")=>{let a=await Sn(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await E(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await E(.9);for(let i=0;i<4;i++)U("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await E(.5);U("bed",{at:yn,via:"out",g:2}),fe("(Somebody gets into your bed.)","",2.6,2),await E(2.2),_.corrF=.05,await E(.1),_.corrF=.4,await E(.12),h.shutOut=!1,await It(1,.5),_.corrF=1,sc("caught")}var Y1=0,Z1=!1;function tv(n){if(_.creep&&!h.opened)if(h.bolting)_.bolt<.02&&(_.creep=0);else if(h.pressing)h.held=(h.held||0)+n,h.held>2.4&&(h.held=0,_.creep=0,of(.9));else{let t=Ef(oe.now*5.1)+Ef(oe.now*8.3)>-.5?1.45:.1;["book","gap"].includes(M.at)&&(t*=.5),_.bolt=fc(1,_.bolt+_.creep*t*n),_.bolt>_.creepWarn&&(_.creepWarn=2,fe("(The bolt is nearly out.)","",3,2),U("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),Fe(20)),oe.now>Y1&&(Y1=oe.now+1.6,U("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),_.creepCap<1&&_.bolt>=_.creepCap&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),_.bolt>=1&&(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),h.reveal?uc(!0):Rf(!0))}h.siege&&h.pressing&&!h.bolting&&!h.opened&&_.bolt>0&&_.bolt<1&&(_.bolt=Af(0,_.bolt-.15*n),_.bolt||(_.creep=0,U("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),Fe(22))),h.waiting&&(h.pressing||h.bolting)&&(h.heldOut=(h.heldOut||0)+n);let e=hi()&&M.t>.5;e!==Z1&&(Z1=e,lt("rainOut",e?3:1,.5)),e&&de.on&&h.siege&&!h.opened&&!h.busy&&!h.reveal&&de.x>M.p.x-(h.real==="range"?1.1:1.6)&&de.x<M.p.x+1.2&&(h.real==="range"?Tm():dc()),de.on&&h.siege&&h.real==="range"&&!h.busy&&!h.reveal&&(de.x>-10.4&&de.x<-6&&_.farF>.9&&ka("farF"),de.x>-5&&de.x<0&&_.midF>.9&&ka("midF")),h.phase==="night"&&(_.T.amb=["low","lockLee","lockRavi"].includes(M.at)?M.at==="low"?3.4:2.2:1),M.breath+=((h.pressing?.35:h.siege?1.9:1)*(Ye.sway?1:.15)-M.breath)*.02}var{random:Ii,abs:mc,max:iP,min:mT,sin:gT,floor:rP,PI:xT}=Math;M1(Sn);async function vT(){let n=0;for(;;){if(!h.ringing||_.held){n=0,_.ring=0,await E(.15);continue}let e=h.call===Am&&!h.siege;++n;let t=e&&n>=6&&n%3===0;U("ring",{at:Nr,g:.85,wet:.6}),t&&U("ring",{at:yn,g:.78,ref:2,lp:950,delay:.33}),fe(t?"(A second ring, from Ravi\u2019s bed.)":"(The duty phone.)","",2,2),_.ring=1;let i=()=>_.held||!h.ringing;await Ue(i,1.65),_.ring=0,e&&n===4&&!i()&&U("bed2",{at:yn,g:1}),await Ue(i,e&&n>=9?.55:1.2)}}async function _T(){for(;;)await E(7),h.phase!=="title"&&h.phase!=="roll"&&(_.minutes++,h.breaths.length>20&&h.breaths.splice(0,10))}async function yT(){for(;;)await E(24+Ii()*38),h.phase==="night"&&!h.still&&gc(Ii()<.5?.5:.9)}function gc(n=1){Re.flash.value=n,Vt(.11,()=>{Re.flash.value=n*.8}),U("thunder"+(Ii()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var nv={},hs=(n,e)=>{nv[n]||=[ln[n].material.uniforms.tCol.value,Er(n==="p_photo"?Cu(!0):Gn[n](!0))],ln[n].material.uniforms.tCol.value=nv[n][e]};function bT(){E1(),Nx(),Sx(),Ox(),$l(),Dr(),R1(),cs(!1),W1(),Object.assign(_,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),I1(),Object.assign(_.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(de,{z:void 0,back:0,quiet:!1,inside:!1}),Nt.ravi.warm=0,Ba("cover"),Re.sat.value=1,Re.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])hs(n,0);h.breaths=[],Ot(0),Wt(1,.5)}function Ba(n){ae.ravicover.visible=n==="cover",ae.ravioff.visible=n==="bare",ae.kitbag.visible=n!=="shape",ae.ravishape.visible=n==="shape",rs(ae.ravicover,0),rs(ae.ravishape,0)}function xc(){bT();let n=Ye.resume;Rp(n?.real||(Ye.nights===0?"range":Ye.nights===1?"door":Ii()<.5?"range":"door")),h.breaths=[],h.phase="title",is(!1),es([lv(),ra()[0]]),ri("cover"),Le.on=Le.lay=!1,gt("Open the strength book",9999),(async()=>{for(;h.phase==="title";)await E(4+Ii()*5),h.phase==="title"&&(_.flicker=.12+Ii()*.3)})()}vm(xc);var lv=()=>Po(Ye.nights?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),lc=()=>{let n=He.sheets[0];n.f=n.to=1,n.bend(),He.top=1},cv=async()=>{},hv=n=>{cv=n};Ce.title=async()=>{if(!(h.phase!=="title"||h.opening)){if(h.opening=!0,Ct(),cv(),Ue(()=>Dn.missing,40).then(n=>n&&gt("Some sounds could not load. Captions are on.",6)),U("cover",{at:[1.4,.78,.5],g:.9}),Fe(14),ts(1),is(!0),vT(),_T(),yT(),Ye.resume){await E(1),await It(1,.8),await Ir("0158","I will tell it again from here.",3),uv();return}Ye.met||(h.eve=!0,await E(1.1),await It(1,.9),await wf(),h.phase="roll",es([lv(),ra()[0]]),lc(),ri("cover"),It(0,1.6)),wT()}};Up.again=()=>{Ye.resume=null,Cr(),xc()};var iv=["Each time I tell it, he is somewhere else.","I was awake. I heard everything.","Some nights I open the door.","Some nights I pick up the phone.","Eight beds. I still count."],cc=n=>{let e=ss(n);Le.tu=(e.x+4)/768,Le.tv=(e.y+2)/1040,Le.tup=.016};async function pc(n,e){h.expect=n,cc(n);let t=0;for(;!li.ticks[n]&&t<e&&!await Ue(()=>h.done===n,1.7);)t+=1.7,Le.up=.001,U("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});h.expect=-1,h.done!==n&&(n===5&&fe("(Your hand does it anyway.)","",2.8,2),Jl(n)),await Ue(()=>li.ticks[n]),h.done=-1}Ce.tick=n=>{h.expect>=0&&mc(n-h.expect)<=1?(h.done=h.expect,h.expect=-1,Jl(h.done),Fe(10)):Le.on&&(Le.up=.001,U("tap",{at:[1.46,.78,.45],g:.25,rate:1.5}))};async function wT(){h.phase="roll",h.expect=h.done=-1,yt("book",1.7),U("buzz",{at:[0,3,3.7],g:.4}),_.tubeF=.3,_.T.tube=.95,await E(.18),_.tubeF=1.1,await E(.09),_.tubeF=.2,await E(.16),_.tubeF=1;let n=!Ye.nights;if(n||h.eve){for(let r=0;r<3;r++)U("drip",{at:[1.3,.1,.9],g:.7,delay:.4+r*.8});await E(.9),await In("s_wet",void 0,.35),await Qn("y_toilet",.5),await In("s_mud",void 0,.9)}await E(n?.4:1),cc(2),Le.u=.95,Le.v=.7,Ea(),await E(.25);let e=r=>Sn(r,"",{at:as.find(s=>s.n===r.slice(2)).at.map((s,a)=>a===1?1.5:a===0?s*.5:s),g:2,wet:.7},.05);n&&(In("s_hafiz"),await E(.75),await e("r_hafiz"),await E(.25),Jl(2),await E(1),In("s_lee"),await E(.65),Qn("present",.05),Vt(1.6,()=>{li.ticks[3]||gt("Tick the box",5)}),await E(.5),await pc(3,14),Ct(),await E(.35),In("s_lim"),await E(.6),await e("r_lim"),await pc(4,9)),await E(.4);let t=In("s_ravi"),i=()=>h.done===5;if(await E(.6),cc(5),h.done=-1,h.expect=5,await t,lt("fan",.3,.6),!await Ue(i,2.6))for(let r=0;r<3&&!i();r++)U("boot"+r,{at:[.35,.1,4-r*.7],g:.8}),await Ue(i,.62);i()||await In("s_ravi2",[.4,1.65,2.2]),i()||await pc(5,7),h.expect=-1,await Ue(()=>li.ticks[5]),h.done=-1,await E(.55),await Qn("present",.5),lt("fan",1),gc(.25),await E(.8),n&&(In("s_tan"),await E(.55),await e("r_tan"),await pc(6,9),await E(.25),In("s_wee"),await E(.55),await e("r_wee"),await pc(7,9)),await E(.4),Wi(),await In("s_out"),U("clack",{at:[-.6,1.3,.1],g:1}),_.T.tube=0,_.tubeF=0;for(let r=n?0:2;r<4;r++)U("boot"+r%3,{at:[.2,.1,1.5-r*.8],g:.7-r*.12}),await E(.55);U("door_open",{at:[0,1,0],g:.5,rate:1.15}),await E(.5),await It(1,n?1.6:.9),U("latch",{at:[0,1,0],g:.6}),Wt(.25,.8),await E(.6),(n||h.eve)&&await ST(),await Ir("BUNK 44",Ye.nights?iv[mT(Ye.nights,iv.length)-1]:"0158  \xB7  Pulau Tekong",n?3.4:2.6),uv()}async function ST(){_.minutes=1365,ri("desk"),Wt(.85,1),await It(0,1.5),await pn("promised",.4),h.watch="lift",Vt(3,()=>{h.watch==="lift"&&gt("Lift the receiver",7)}),await Ue(()=>_.held,13),Ct(),_.held||Sa(),h.watch="dial",h.dialled=null,yt("dial",.9),await E(1.1),Vt(3.2,()=>{h.watch==="dial"&&h.dialled==null&&gt("Nine for the guardroom",7)}),await Ue(()=>h.dialled===9,17),Ct(),h.watch="",Rt("ring"),fe("(It rings.)","",2,2),await E(2.6),Rt("open"),await E(.4),await mn("g_1",.9),await dt("If I told him now, he\u2019d know I had lied.",3.4),h.watch="drop",await mn("g_1",.3,{rate:.97}),Vt(1.4,()=>{_.held&&gt("Put it down",7)}),await Ue(()=>!_.held,9),Ct(),h.watch="",_.held&&(fe("(Your hand does it anyway.)","",2.4,2),Nn()),yt("desk",1),Wt(.12,.8);let n=Ul();if(n&&h.eve){await E(1.2),fe("(My three knocks. From Ravi\u2019s bed.)","",2.2,2);for(let e of[...n,1.25])U("knock1",{at:yn,g:1.5,rate:1.15,ref:2}),Fe(14),await E(e)}else await E(3);await Sn("h_thank","Ravi\u2019s empty bed",{at:yn,g:1.5,wet:.5,ref:1.6},.2),M.grab||Dt(...yn,1.5),Fe([14,60,14]),await E(1.7),U("ping",{at:[1.16,1.07,.29],g:.5}),_.T.lamp=0,_.flicker=.25,Ot(.6,.15),await E(1.5),await It(1,.5),Ot(0,1.5),_.T.lamp=1.5,Wt(.25,.6),h.eve&&(Ye.met=!0,Cr()),await E(.7)}async function uv(){h.phase="night",Ye.resume={real:h.real},Cr(),_.minutes=118,_.tubeF=1,Re.sat.value=.9,Re.hut.value=h.real==="range"?1:0,Re.hutman.value=h.real==="range"?.6:0,_.T.lamp=1.5,es([Po([1,1,1,1,1,1,1,1]),ax(),lx(),ox()]),lc();for(let e of He.sheets)e.bend();Wi(),ri("desk"),M.oy=-.06,h.match="desk",Hi("desk"),Wt(1,1.6),as.forEach((e,t)=>{t!==1&&t!==4&&tc(e.at,t%3,()=>h.breath)}),tc(yn,1,()=>h.breath&&h.bedBreath),h.breath=h.bedBreath=!0;let n=!Ye.nights;await E(n?.4:.3),await It(0,n?2:1.2),PT()}var fv=async n=>{h.talking=!0,await n(),h.talking=h.out=!1;let e=h.wish;h.wish=null,e!=null&&_.held&&Ce.digit(e)};Ce.lift=()=>{if(Ct(),h.ringing){h.ringing=!1;let n=h.call;h.call=null,n&&fv(n)}else h.reveal||Rt("tone")};Ce.hang=()=>{if(h.recall){let n=h.recall;h.recall=null,n()}};async function Am(n=!1){h.calledRange=n,h.rang=!0,Rt("open"),await E(.6),(n||await Na("y_hello",.4))&&await mn("p_lee",.35)&&await Na("y_where",.3)&&await mn("p_hut",.5)&&await mn("p_said",.8)&&await Na("y_count",.8)&&await mn("p_who",1)&&await mn("p_crawl",.3),_.held&&(await ls(.9,.5),Fa(),await Ue(()=>!_.held,3.5),_.held&&Nn()),await E(.8);let e=as.find(i=>i.n==="hafiz");U("blanket",{at:e.at,g:.5}),M.at==="desk"&&Dt(...e.at,.8);let t=await Sn("m_who","Hafiz",{at:e.at,g:1.6,wet:.5,ref:1.6},.2);await E(t.len+.8),await Qn("y_wrong",.8),U("blanket",{at:e.at,g:.3}),MT(),h.siege||await dt("I\u2019d written eight. As long as that tick stayed there, nobody would go looking for him.",5),h.answered=!0}async function MT(){if(!(_.torch||_.torchSelf)){_.torchSelf=!0,U("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)_.torchF=Ii()<.5?.15:1,await E(.05+Ii()*.12);for(_.torchF=.85;!_.torch&&(await E(4+Ii()*5),!_.torch);)_.torchF=.1,await E(.08),_.torchF=.85;_.torchSelf=!1,_.torchF=1}}var TT={boots:async()=>{await E(.6),!h.remembered&&(h.remembered=!0,h.eve||(await pn("smoke"),await pn("couldnt",.5),await pn("promised",.4)),await pn("nobody",.5))},p_birthday:()=>{if(!h.siege)return dt("He\u2019d borrowed my blue pen for that last line.",3.6)}};Ce.find=async n=>{let e=!h.found.has(n);if(h.found.add(n),h.foundAt=oe.now,h.changed?.has(n)){h.changed.delete(n),await E(.7),h.lifted===n&&(Ot(.3,.4),await dt(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Ot(0,2));return}e&&TT[n]?.()};Ce.pull=n=>{if(n==="rub"){AT();return}Ct(),h.bare=!0,h.shape=!1,h.bareAt=oe.now,Ba("bare"),U("blanket",{at:[1.7,.7,2.5],g:.9}),h.found.add("bed"),h.bedBreath=!1,Os(),n==="cover"&&(h.breath=!1,Wt(.35,.1,3),fe("(The breathing stops.)","",3,2),Ot(.35,.4),Vt(5,()=>{h.breath=!h.still,Ot(.1)})),n==="shape"&&(U("h_thank",{at:yn,g:1.1,lp:1700}),fe("Thank you, Lee.","Under the blanket",2.6),Wt(.2,.08,3),M.shake=.5,Fe([20,30,60]),Ot(.8,.1),Vt(2.5,()=>Ot(.1)))};function AT(){if(h.reveal&&h.choiceReady){G1();return}h.smeared||(h.smeared=!0,h.rubMax=.3,Vt(1.4,()=>{!h.corrected&&!h.reveal&&fe("(It smears. It won\u2019t come out.)","",3,2)}))}var ET=["m_bed","m_back"];async function dv(n){let e=ET.find(t=>!h["said_"+t]);return!e||h.siege?!1:(h["said_"+e]=!0,U("blanket",{at:n.at,g:.3}),await E(.4),await Sn(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Ce.murmur=async n=>{(n.t||0)>oe.now||(n.t=oe.now+7,!(_n()&&await dv(n))&&(U("blanket",{at:n.at,g:.3}),await E(.5),U("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),fe("Present, Sergeant\u2026","Asleep",2.2)))};Ce.switch=async()=>{_.T.tube=.35,_.tubeF=1,U("buzz",{at:[0,3,3.7],g:.5}),await E(.12),_.tubeF=.1,await E(.2),_.tubeF=1.2,await E(.1),_.tubeF=0,_.T.tube=0,U("ping",{at:[0,3,3.7],g:.3})};Ce.page=n=>{if(n==="end"){h.turnable&&(h.turnable=!1,_m());return}let e=["","roll","tonight","faizal","yeo"][n];e&&(h.read.add(e),e!=="roll"&&(h.found.add(e),h.foundAt=oe.now))};Ce.any=()=>{h.lastTouch=oe.now};Ce.other=n=>{h.found.add("d"+n),P1(n)};Ce.dust=n=>{fe({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),h.found.add("count"+n)};Ce.lever=()=>fe("(Rusted open.)","",2,2);Ce.tug=()=>gt("Pull it off",4);Ce.dab=()=>{h.confessing||gt("Rub it out",4)};Ce.look=n=>{ct[n].out&&h.found.add(n==="d44"?"hall":n),n==="gap"&&h.siege&&(h.looks++,de.on&&h.real==="range"&&(de.away=h.looks===2,de.back=h.looks===1?0:h.looks===2?.25:-.42),de.on&&h.looks===3&&U("heart",{via:"head",g:.5}))};Ce.take=async()=>{h.match="pocket",Hi(""),U("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),h.found.add("match"),h.siege?M.at!=="gap"&&(await E(.6),gt("Push it under the door",7)):(await E(.3),_n()&&dt("The match. I\u2019d kept it.",2.8))};var Cf=ue(),If=(n,e,t,i=1.2)=>(Cf.set(n,e,t).project(me),Cf.z<1&&mc(Cf.x)<i&&mc(Cf.y)<i),rv={bed:{when:()=>h.bare&&!h.shape&&M.at!=="bed"&&oe.now-h.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>If(...n)),do(){Ba("shape"),h.shape=!0,h.bare=!1,h.bedBreath=!0,U("bed2",{at:yn,g:1}),fe("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>h.found.has("p_birthday")&&sv("p_birthday"),do(){av("p_birthday")}},photo:{when:()=>h.found.has("p_photo")&&sv("p_photo"),do(){av("p_photo")}},floor:{when:()=>oe.now-h.t0>26&&!hi()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!If(...n)),do(){C1(),h.wet=!0;for(let n=0;n<3;n++)U("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});fe("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>oe.now-h.t0>38&&_n()&&!h.ringing&&!_.held&&!h.lifted&&!hi()&&M.t>=1,do(){let n=Ii()<.5?"goh":"lim";dv(as.find(e=>e.n===n))}}},sv=n=>h.lifted!==n&&!["lockRavi","lockLee","low"].includes(M.at)&&oe.now-(h.foundAt||0)>5&&!If(-.9,1.2,.5,1.1);function av(n){hs(n,1),(h.changed||=new Set).add(n),mc(_.lockRaviTo)<1&&(_.lockRaviTo=2.6),U("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),fe("(Ravi\u2019s locker door swings.)","",2.6,2)}async function RT(){let n=["card","photo","floor","mate"].sort(()=>Ii()-.5);Ye.nights?n.length=3:n=["floor","mate",Ii()<.5?"card":"photo"],n=["bed",...n];let e=0;for(;!h.siege&&!h.reveal&&h.phase==="night";){if(await E(.35),h.wet&&!h.wetSeen&&!hi()&&If(.3,0,1.4,.8)&&_n()&&(h.wetSeen=!0,Ot(.3,.4),dt("Wet boots. Coming in. None going out.",3.4).then(()=>Ot(0,2)),h.found.add("wet")),oe.now-e<11||h.talking||h.ringing)continue;let t=n.find(i=>rv[i].when());t&&(e=oe.now,n.splice(n.indexOf(t),1),rv[t].do())}}Ce.returned=()=>{h.opened||h.ended||h.reveal||h.atDoor||(h.returnedAt=oe.now,Ce.shut(),!h.siege&&!h.talking&&_n()&&fe(h.found.has("count44")?"Eight on the door. Only seven of us inside.":"I\u2019d left Ravi at the range. I could still call for help.","",3.5,0))};function CT(){if(!(h.busy||h.opened||h.ended||h.rubbing||h.bolting||h.pressing||h.tapping)){if(h.lifted)return h.ringing?["Tap to put it down. The phone is ringing."]:null;if(hi())return M.at==="d44"||M.at==="hall"?["Tap the open doorway to go back inside",[0,1,-.12]]:[h.ringing?"Phone in Bunk 44. Tap the floor towards it.":"Tap the corridor floor towards Bunk 44",[M.p.x+4,.15,-1.2]];if(!(h.corrected||h.talking||h.rang&&!h.answered&&!h.siege)){if(_.held)return[h.recall?"Put the receiver down to take the call":"Tap the phone to hang up"];if(!(h.returnedAt&&M.at==="open"&&!_.doorTo)){if(h.returnedAt&&(!h.ringing||oe.now-h.returnedAt<10)&&M.at==="door"&&_.bolt>.5&&!_.doorTo&&!h.atDoor&&!h.reveal)return["Slide the bolt left to lock the door",[-.31,1.15,.04]];if(h.ringing)return ct[M.at].up&&M.at!=="dial"?["Tap away from the close-up to reach the ringing phone"]:["Tap the ringing phone on the desk",Nr];if(ct[M.at].up&&M.at!=="book"&&M.at!=="gap"&&(h.choiceReady||h.tested))return["Tap beside the object to step back"];if(h.reveal&&h.choiceReady&&h.allowBolt&&!h.confessing)return M.at==="gap"?["Swipe sideways to stand up"]:M.at!=="book"?["Tap the strength book on the desk",[1.4,.78,.48]]:[He.top>1?"Swipe down to the roll call":"Hold your finger on Ravi\u2019s tick to erase it"];if(h.tested&&!h.result&&!h.reveal){if(h.match==="desk")return["Take the match beside the book",[1.585,.78,.55]];if(h.match==="pocket")return M.at==="gap"?["Slide the match under the door"]:M.at!=="door"?["Tap the door to get closer",[0,1,0]]:["Tap the gap at the foot of the door",[0,.12,.1]]}if(h.result&&!h.reveal)return[h.result==="two"?"Unbolt the door, or call the guardroom on 9":"Dial 9 on the desk phone to report Ravi missing"];if(!(h.siege||h.reveal)){if(h.smeared)return M.at==="book"?["Tap beside the book to look up"]:["Hold the door to listen",[0,1,0]];if(h.answered||h.told)return M.at!=="book"?h.read.has("faizal")?null:["Check the old entries in the strength book",[1.4,.78,.48]]:He.top<3?["Swipe up through the book to March 1987"]:He.top>3?["Swipe down to March 1987"]:["Tap beside the book to look up"];if(h.missed)return["Dial 5 on the desk phone to call the range",Nr]}}}}}async function IT(){let n,e=0;for(;h.phase==="night"&&!h.ended&&!h.opened;){await E(.35);let t=CT();if(n&&n!==t?.[0]&&(document.querySelector("#hint").textContent===n&&Ct(),n=null),!t||M.t<1||M.grab||!_n()||oe.now-h.lastTouch<1.2||n&&oe.now-e<12||!h.ringing&&!h.returnedAt&&!h.reveal&&oe.now-h.lastTouch<5)continue;let[i,r]=t;n=i,e=oe.now,gt(i,7),r&&!ct[M.at].up&&!h.lifted&&!_.held&&!h.pressing&&Dt(...r,.86)}}async function PT(){h.t0=h.lastTouch=oe.now,h.allowBolt=!0;let n=!Ye.nights,e=()=>oe.now-h.t0,t=()=>_.held||h.busy||h.talking;if(IT(),LT(),RT(),h.real==="range"&&Vt(20+Ii()*10,DT),Vt(n?1.4:.8,()=>{fe("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),M.at==="desk"&&!M.grab&&Dt(...yn,.8)}),n&&Vt(6.5,()=>{M.at==="desk"&&oe.now-h.lastTouch>4&&gt("Drag to look around. Touch what you want to reach.",9)}),await Ue(()=>h.rang||h.smeared||h.returnedAt&&oe.now-h.returnedAt>4||e()>(n?48:28)&&h.found.size>=(n?4:3)||e()>(n?82:52)),await Ue(()=>h.rang||!h.lifted&&_n()&&!hi(),14),!h.rang){let s=44,a=oe.now;for(h.call=Am;!h.rang&&s>0;)h.ringing=!_.held,await E(.25),!hi()&&!_.held&&!h.talking&&!h.lifted&&M.t>=1&&(s-=oe.now-a),a=oe.now;h.rang||(h.ringing=!1,h.call=null,h.missed=!0,await dt("The ringing stopped. I still hadn\u2019t sent anyone for Ravi.",4))}h.missed||await Ue(()=>h.answered,90);let i=async s=>{let a=oe.now,o=()=>h.siege||h.smeared||h.ear>a+4&&oe.now-h.ear>1.6&&h.pressing;await Ue(o,n?s:s*.7),await Ue(()=>o()||oe.now-(h.foundAt||0)>8&&!h.lifted,14)},r=()=>h.siege||h.smeared;await i(9),r()||(await ov(42,["twoam","first"]),!r()&&!t()&&await dt("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await ov(43,["second"]),await E(1.5),!r()&&!t()&&(await dt("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await dt("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),await Ue(()=>!h.peek&&!h.talking,30),J1()}async function LT(){let n=oe.now,e=0,t=new Set,i=(r,s,a)=>{oe.now-h.lastTouch>3&&!h.lifted&&M.at==="desk"&&Dt(r,s,a,.7)};for(;!h.siege&&!h.reveal&&h.phase==="night";)if(await E(1.5),h.found.size!==e&&(e=h.found.size,n=h.foundAt=oe.now),!(oe.now-n<11||!_n()||_.held||h.ringing)){if(n=oe.now,!h.found.has("bed")&&!t.has("bed"))t.add("bed"),U("bed2",{at:yn,g:.9}),fe("(Ravi\u2019s bed creaks.)","",2.6,2),i(...yn);else if(!h.found.has("lockRavi")&&!t.has("r"))t.add("r"),U("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),_.lockRaviTo||(_.lockRaviTo=.42),fe("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!h.found.has("faizal")&&!t.has("p"))t.add("p"),M.at!=="book"&&Sm();else if(!h.found.has("boots")&&!t.has("l")){t.add("l"),_.lockLeeTo||(_.lockLeeTo=.38),fe("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)U("drip",{at:[-1.5,.3,.4],g:1.1}),await E(.9)}else if(!h.found.has("hall")&&!t.has("o")){t.add("o"),fe("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)U("drip",{at:[-.4,.1,-1],via:"out",g:2}),await E(.8)}}}async function ov(n,e){let t=Oa[n],i=n===42?"farF":"midF",r=()=>M.at==="d42"||n===43&&M.at==="d43",s=h.real==="range";if(r()){U("buzz",{at:[t,2.7,-1.7],g:.8}),_[i]=.4,fe(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)U(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await Ue(()=>!r(),s?.62:.95);if(r()&&s){de.on=!0,de.x=de.tx=M.p.x-1,Tm();return}if(r()){h.siege=!0,_[i]=.85,Kl("ravi",M.p.x-1),de.tx=de.x,dc();return}}await ka(i),U("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),fe("(Far down the corridor, a door handle.)","",2.6,2),await E(1.4),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(.5),U("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(1.1),Fo(s?"it":"ravi",n-41);for(let a of e)await pn(a);_[i]=.3,await E(.12),_[i]=.02,await E(.2),_[i]=.5}async function DT(){h.phase!=="night"||de.on||h.siege||(Nt.it.on=!0,Object.assign(Nt.it,{x:-.95,z:8.6,y:-.12,yaw:xT,lit:0}),gc(1),await E(.42),de.on||(Nt.it.on=!1),Nt.it.y=0,delete Nt.it.lit)}function Sm(n=3){if(M.at!=="book"){for(_.flicker=.7,U("page",{at:[1.4,.8,.45],g:.9}),fe("(A page turns on the desk.)","",2.6,2);He.top<n&&ts(1););for(;He.top>n&&ts(-1););M.at==="desk"&&Dt(1.4,.78,.45)}}Ce.tapped=n=>{h.taps?.push(n)};Ce.digit=async n=>{if(_.held){if(h.watch==="dial"){h.dialled=n,n!==9&&(Rt("busy"),fe("(Engaged.)","",2,2));return}if(!h.reveal){if(h.talking){h.wish=n;return}Rt(null),h.out=!0,fv(async()=>{if(await E(.35),!!_.held){if(n===9)return UT();if(n===5)return NT();if(n===2||n===4){Rt("ring"),fe("(It rings. Nobody picks up.)","",3,2);return}Rt("busy"),fe("(Engaged.)","",2,2)}})}}};var pv=()=>!_.held||h.wish!=null;async function NT(){Rt("ring"),fe("(It rings.)","",2.4,2);let n=!h.rang||h.real==="range"||h.siege;if(!await Ue(pv,n?4.6:11)){if(!n){U("crackle",{via:"phone",g:.5}),Rt("tone"),fe("(Nobody picks up.)","",3,2);return}if(!h.rang&&!h.siege)return h.missed=!1,h.ringing=!1,h.call=null,Am(!0);if(h.real!=="range")return Mm();Rt("open"),await E(.8),h.found.add("hut"),await mn("p_lee",.6)&&await mn(h.siege?"p_notme":"p_nine",.6)&&(await ls(.7,.5),Fa())}}async function UT(){if(h.siege)return us("dial");Rt("ring"),fe("(It rings.)","",2.4,2),!await Ue(pv,3.4)&&(Rt("open"),await E(.4),await mn("g_1",.5)&&(h.told&&!await mn("g_again",.4)||(await Qn("y_missing",.5),_.held&&(h.told=!0,await mn("g_book",.4),Fa()))))}var mv=n=>{tv(n),FT()};function FT(){let n=ae.ravishape.visible?ae.ravishape:ae.ravicover;h.phase!=="night"||!n.visible||mc(n.scale.x-1)>.001||(n.scale.y=1+(h.bedBreath&&!h.still?.055*(.5+.5*gT(oe.now*1.55)):0))}var gv=n=>document.querySelector(n);function vc(n){wx(n),mv(n),c1(n),jp(n),_.expo=Ye.bright,Zg(n),wp(n),b1(n),N1(oe.now),Xx(n),H1(n),ex(n),Xu(n),Dx(n)}var Pf=0;function xv(n){if(requestAnimationFrame(xv),window.HOLD){Pf=n;return}let e=(n-Pf)/1e3;ot.half&&e<.0265||(Pf=n,!ya.on&&(vc(Math.min(.05,e)),zn.render(ut,me),Gg(e)))}function OT(){Zr.addEventListener("pointerdown",n=>{n.preventDefault();try{Zr.setPointerCapture(n.pointerId)}catch{}Gu(),Jp(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Zr.addEventListener("pointermove",n=>$p(n.pointerId,n.clientX,n.clientY)),Zr.addEventListener("pointerup",n=>Kp(n.pointerId)),Zr.addEventListener("pointercancel",n=>af(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Dn.ctx&&Gu(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Hg());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Zr.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function kT(){let n=gv("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!zn.getContext())throw Error("webgl");Cx(),await Promise.all([zg(i=>t(i*.95)),Qg(),rx(),ix()]),bp(),qx(),addEventListener("resize",()=>{vo(),ya.on&&zn.render(ut,me)}),vo(),hv(async()=>{await Gu(),Wu(Ye.sound)}),xc(),vc(1/60),zn.compile(ut,me);for(let i in ae)ae[i].userData.v=ae[i].visible,ae[i].visible=!0;zn.render(ut,me);for(let i in ae)ae[i].visible=ae[i].userData.v;vc(1/60),zn.render(ut,me),t(1),OT(),Zr.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),gv("#load").classList.add("gone"),requestAnimationFrame(i=>{Pf=i,xv(i)}),Pa(),L1()}catch(i){console.error(i),gu("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:D,E:$,wake:cs,awake:D1,fist:Xe,match:{lay:Hi,slide:Us,carry:Zx},hut:{show:La,pose:cr,chest:Da,evening:wf,recruit:x1},endings:ym,reveal:us,glare:Pn,reach:xn,drop:Vi,G:h,W:_,U:Re,V:de,rig:M,reset:ri,ST:ct,world:Tp,obj:ae,hand:Mt,cam:me,perf:ot,clock:oe,touch:Qp,saved:Ye,save:Cr,play:U,A:Dn,fig:Nt,lightning:gc,frame:vc,title:xc,gl:zn,scene:ut,async run(n,e=1/30){for(let t=0;t<n;t+=e)vc(e),await 0,await 0,await 0,await 0},draw:()=>zn.render(ut,me)});kT();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
