(()=>{var Xx=Object.defineProperty;var Yf=(n,e)=>{for(var t in e)Xx(n,t,{get:e[t],enumerable:!0})};var L0=0,Md=1,D0=2;var xl=1,N0=2,go=3,Ts=0,ai=1,oi=2,na=0,vo=1,ia=2,Td=3,Ad=4,k0=5;var ra=100,U0=101,F0=102,O0=103,B0=104,z0=200,V0=201,G0=202,H0=203,Ed=204,Rd=205,W0=206,q0=207,X0=208,Y0=209,Z0=210,J0=211,$0=212,K0=213,j0=214,nh=0,ih=1,rh=2,so=3,sh=4,ah=5,oh=6,lh=7,Cd=0,Q0=1,eg=2,Rr=0,Id=1,Pd=2,Ld=3,Dd=4,Nd=5,kd=6,Ud=7;var Fd=300,Zr=301,As=302,yl=303,_l=304,ao=1e3,wr=1001,ch=1002,cn=1003,Ph=1004;var Od=1005;var Vn=1006,tg=1007;var Cr=1008;var Li=1009,Bd=1010,zd=1011,xo=1012,Lh=1013,hr=1014,Xi=1015,ur=1016,Dh=1017,Nh=1018,sa=1020,Vd=35902,Gd=35899,Hd=1021,Wd=1022,Di=1023,Mr=1026,Ir=1027,qd=1028,kh=1029,Es=1030,Uh=1031;var Fh=1033,bl=33776,wl=33777,Sl=33778,Ml=33779,Oh=35840,Bh=35841,zh=35842,Vh=35843,Gh=36196,Hh=37492,Wh=37496,qh=37488,Xh=37489,Tl=37490,Yh=37491,Zh=37808,Jh=37809,$h=37810,Kh=37811,jh=37812,Qh=37813,eu=37814,tu=37815,nu=37816,iu=37817,ru=37818,su=37819,au=37820,ou=37821,lu=36492,cu=36494,hu=36495,uu=36283,fu=36284,Al=36285,du=36286;var tl=2300,hh=2301,eh=2302,vd=2303,xd=2400,yd=2401,_d=2402;var ng=3200;var Xd=0,ig=1,Yi="",Ci="srgb",js="srgb-linear",nl="linear",Vt="srgb";var th=7680;var rg=519,sg=512,ag=513,og=514,Yd=515,lg=516,cg=517,Zd=518,Jd=519,hg=35044;var Rs="300 es",Wi=2e3,il=2001;function Yx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Zx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zx.Float16Array=Float16Array);function Jx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ug(){let n=rl("canvas");return n.style.display="block",n}var a0={},oo=null;function $d(...n){let e="THREE."+n.shift();oo?oo("log",e,...n):console.log(e,...n)}function fg(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=fg(n);let e="THREE."+n.shift();if(oo)oo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Ke(...n){n=fg(n);let e="THREE."+n.shift();if(oo)oo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Sr(...n){let e=n.join(" ");e in a0||(a0[e]=!0,nt(...n))}function dg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var pg={[nh]:nh,[rh]:oh,[sh]:sh,[so]:ah,[ih]:ih,[oh]:rh,[lh]:lh,[ah]:so},Tr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zf=Math.PI/180,uh=180/Math.PI;function El(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]).toLowerCase()}function Ct(n,e,t){return Math.max(e,Math.min(t,n))}function $x(n,e){return(n%e+e)%e}function Jf(n,e,t){return(1-t)*n+t*e}function pu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Kd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Kd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Kd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var np=class np{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};np.prototype.isVector2=!0;var Tt=np,Kt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,l){let c=i[r+0],h=i[r+1],f=i[r+2],d=i[r+3],u=s[a+0],p=s[a+1],v=s[a+2],S=s[a+3];if(d!==S||c!==u||h!==p||f!==v){let g=c*u+h*p+f*v+d*S;g<0&&(u=-u,p=-p,v=-v,S=-S,g=-g);let m=1-l;if(g<.9995){let M=Math.acos(g),I=Math.sin(M);m=Math.sin(m*M)/I,l=Math.sin(l*M)/I,c=c*m+u*l,h=h*m+p*l,f=f*m+v*l,d=d*m+S*l}else{c=c*m+u*l,h=h*m+p*l,f=f*m+v*l,d=d*m+S*l;let M=1/Math.sqrt(c*c+h*h+f*f+d*d);c*=M,h*=M,f*=M,d*=M}}e[t]=c,e[t+1]=h,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){let l=i[r],c=i[r+1],h=i[r+2],f=i[r+3],d=s[a],u=s[a+1],p=s[a+2],v=s[a+3];return e[t]=l*v+f*d+c*p-h*u,e[t+1]=c*v+f*u+h*d-l*p,e[t+2]=h*v+f*p+l*u-c*d,e[t+3]=f*v-l*d-c*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,h=l(i/2),f=l(r/2),d=l(s/2),u=c(i/2),p=c(r/2),v=c(s/2);switch(a){case"XYZ":this._x=u*f*d+h*p*v,this._y=h*p*d-u*f*v,this._z=h*f*v+u*p*d,this._w=h*f*d-u*p*v;break;case"YXZ":this._x=u*f*d+h*p*v,this._y=h*p*d-u*f*v,this._z=h*f*v-u*p*d,this._w=h*f*d+u*p*v;break;case"ZXY":this._x=u*f*d-h*p*v,this._y=h*p*d+u*f*v,this._z=h*f*v+u*p*d,this._w=h*f*d-u*p*v;break;case"ZYX":this._x=u*f*d-h*p*v,this._y=h*p*d+u*f*v,this._z=h*f*v-u*p*d,this._w=h*f*d+u*p*v;break;case"YZX":this._x=u*f*d+h*p*v,this._y=h*p*d+u*f*v,this._z=h*f*v-u*p*d,this._w=h*f*d-u*p*v;break;case"XZY":this._x=u*f*d-h*p*v,this._y=h*p*d-u*f*v,this._z=h*f*v+u*p*d,this._w=h*f*d+u*p*v;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],l=t[5],c=t[9],h=t[2],f=t[6],d=t[10],u=i+l+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-c)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>l&&i>d){let p=2*Math.sqrt(1+i-l-d);this._w=(f-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(l>d){let p=2*Math.sqrt(1+l-i-d);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+f)/p}else{let p=2*Math.sqrt(1+d-i-l);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(c+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,l=t._x,c=t._y,h=t._z,f=t._w;return this._x=i*f+a*l+r*h-s*c,this._y=r*f+a*c+s*l-i*h,this._z=s*f+a*h+i*c-r*l,this._w=a*f-i*l-r*c-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,r=-r,s=-s,a=-a,l=-l);let c=1-t;if(l<.9995){let h=Math.acos(l),f=Math.sin(h);c=Math.sin(c*h)/f,t=Math.sin(t*h)/f,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ip=class ip{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(o0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(o0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,h=2*(a*r-l*i),f=2*(l*t-s*r),d=2*(s*i-a*t);return this.x=t+c*h+a*d-l*f,this.y=i+c*f+l*h-s*d,this.z=r+c*d+s*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $f.copy(this).projectOnVector(e),this.sub($f)}reflect(e){return this.sub($f.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ip.prototype.isVector3=!0;var V=ip,$f=new V,o0=new Kt,rp=class rp{constructor(e,t,i,r,s,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,h)}set(e,t,i,r,s,a,l,c,h){let f=this.elements;return f[0]=e,f[1]=r,f[2]=l,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[3],c=i[6],h=i[1],f=i[4],d=i[7],u=i[2],p=i[5],v=i[8],S=r[0],g=r[3],m=r[6],M=r[1],I=r[4],R=r[7],P=r[2],T=r[5],y=r[8];return s[0]=a*S+l*M+c*P,s[3]=a*g+l*I+c*T,s[6]=a*m+l*R+c*y,s[1]=h*S+f*M+d*P,s[4]=h*g+f*I+d*T,s[7]=h*m+f*R+d*y,s[2]=u*S+p*M+v*P,s[5]=u*g+p*I+v*T,s[8]=u*m+p*R+v*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],h=e[7],f=e[8];return t*a*f-t*l*h-i*s*f+i*l*c+r*s*h-r*a*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],h=e[7],f=e[8],d=f*a-l*h,u=l*c-f*s,p=h*s-a*c,v=t*d+i*u+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/v;return e[0]=d*S,e[1]=(r*h-f*i)*S,e[2]=(l*i-r*a)*S,e[3]=u*S,e[4]=(f*t-r*c)*S,e[5]=(r*s-l*t)*S,e[6]=p*S,e[7]=(i*c-h*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,l){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*l)+a+e,-r*h,r*c,-r*(-h*a+c*l)+l+t,0,0,1),this}scale(e,t){return Sr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kf.makeScale(e,t)),this}rotate(e){return Sr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kf.makeRotation(-e)),this}translate(e,t){return Sr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};rp.prototype.isMatrix3=!0;var it=rp,Kf=new it,l0=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),c0=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){let n={enabled:!0,workingColorSpace:js,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Vt&&(r.r=qr(r.r),r.g=qr(r.g),r.b=qr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Vt&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yi?nl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[js]:{primaries:e,whitePoint:i,transfer:nl,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ci},outputColorSpaceConfig:{drawingBufferColorSpace:Ci}},[Ci]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:l0,fromXYZ:c0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ci}}}),n}var Mt=Qx();function qr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ro(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qa,fh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qa===void 0&&(qa=rl("canvas")),qa.width=e.width,qa.height=e.height;let r=qa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=rl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qr(t[i]/255)*255):t[i]=qr(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ey=0,lo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ey++}),this.uuid=El(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(jf(r[a].image)):s.push(jf(r[a]))}else s=jf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function jf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var ty=0,Qf=new V,Gn=class n extends Tr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=wr,r=wr,s=Vn,a=Cr,l=Di,c=Li,h=n.DEFAULT_ANISOTROPY,f=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=El(),this.name="",this.source=new lo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qf).x}get height(){return this.source.getSize(Qf).y}get depth(){return this.source.getSize(Qf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ao:e.x=e.x-Math.floor(e.x);break;case wr:e.x=e.x<0?0:1;break;case ch:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ao:e.y=e.y-Math.floor(e.y);break;case wr:e.y=e.y<0?0:1;break;case ch:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Fd;Gn.DEFAULT_ANISOTROPY=1;var sp=class sp{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,h=c[0],f=c[4],d=c[8],u=c[1],p=c[5],v=c[9],S=c[2],g=c[6],m=c[10];if(Math.abs(f-u)<.01&&Math.abs(d-S)<.01&&Math.abs(v-g)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+S)<.1&&Math.abs(v+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,R=(p+1)/2,P=(m+1)/2,T=(f+u)/4,y=(d+S)/4,A=(v+g)/4;return I>R&&I>P?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=T/i,s=y/i):R>P?R<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(R),i=T/r,s=A/r):P<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),i=y/s,r=A/s),this.set(i,r,s,t),this}let M=Math.sqrt((g-v)*(g-v)+(d-S)*(d-S)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(d-S)/M,this.z=(u-f)/M,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sp.prototype.isVector4=!0;var jt=sp,dh=class extends Tr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new jt(0,0,e,t),this.scissorTest=!1,this.viewport=new jt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let l=this.textures[s],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new lo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends dh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},sl=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ph=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=cn,this.minFilter=cn,this.wrapR=wr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ih=class Ih{constructor(e,t,i,r,s,a,l,c,h,f,d,u,p,v,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,h,f,d,u,p,v,S,g)}set(e,t,i,r,s,a,l,c,h,f,d,u,p,v,S,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=l,m[13]=c,m[2]=h,m[6]=f,m[10]=d,m[14]=u,m[3]=p,m[7]=v,m[11]=S,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ih().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Xa.setFromMatrixColumn(e,0).length(),s=1/Xa.setFromMatrixColumn(e,1).length(),a=1/Xa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),f=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let u=a*f,p=a*d,v=l*f,S=l*d;t[0]=c*f,t[4]=-c*d,t[8]=h,t[1]=p+v*h,t[5]=u-S*h,t[9]=-l*c,t[2]=S-u*h,t[6]=v+p*h,t[10]=a*c}else if(e.order==="YXZ"){let u=c*f,p=c*d,v=h*f,S=h*d;t[0]=u+S*l,t[4]=v*l-p,t[8]=a*h,t[1]=a*d,t[5]=a*f,t[9]=-l,t[2]=p*l-v,t[6]=S+u*l,t[10]=a*c}else if(e.order==="ZXY"){let u=c*f,p=c*d,v=h*f,S=h*d;t[0]=u-S*l,t[4]=-a*d,t[8]=v+p*l,t[1]=p+v*l,t[5]=a*f,t[9]=S-u*l,t[2]=-a*h,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let u=a*f,p=a*d,v=l*f,S=l*d;t[0]=c*f,t[4]=v*h-p,t[8]=u*h+S,t[1]=c*d,t[5]=S*h+u,t[9]=p*h-v,t[2]=-h,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*h,v=l*c,S=l*h;t[0]=c*f,t[4]=S-u*d,t[8]=v*d+p,t[1]=d,t[5]=a*f,t[9]=-l*f,t[2]=-h*f,t[6]=p*d+v,t[10]=u-S*d}else if(e.order==="XZY"){let u=a*c,p=a*h,v=l*c,S=l*h;t[0]=c*f,t[4]=-d,t[8]=h*f,t[1]=u*d+S,t[5]=a*f,t[9]=p*d-v,t[2]=v*d-p,t[6]=l*f,t[10]=S*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ny,e,iy)}lookAt(e,t,i){let r=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),ms.crossVectors(i,Ei),ms.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),ms.crossVectors(i,Ei)),ms.normalize(),Cc.crossVectors(Ei,ms),r[0]=ms.x,r[4]=Cc.x,r[8]=Ei.x,r[1]=ms.y,r[5]=Cc.y,r[9]=Ei.y,r[2]=ms.z,r[6]=Cc.z,r[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[4],c=i[8],h=i[12],f=i[1],d=i[5],u=i[9],p=i[13],v=i[2],S=i[6],g=i[10],m=i[14],M=i[3],I=i[7],R=i[11],P=i[15],T=r[0],y=r[4],A=r[8],B=r[12],k=r[1],O=r[5],J=r[9],z=r[13],q=r[2],K=r[6],ie=r[10],X=r[14],ae=r[3],$=r[7],oe=r[11],Le=r[15];return s[0]=a*T+l*k+c*q+h*ae,s[4]=a*y+l*O+c*K+h*$,s[8]=a*A+l*J+c*ie+h*oe,s[12]=a*B+l*z+c*X+h*Le,s[1]=f*T+d*k+u*q+p*ae,s[5]=f*y+d*O+u*K+p*$,s[9]=f*A+d*J+u*ie+p*oe,s[13]=f*B+d*z+u*X+p*Le,s[2]=v*T+S*k+g*q+m*ae,s[6]=v*y+S*O+g*K+m*$,s[10]=v*A+S*J+g*ie+m*oe,s[14]=v*B+S*z+g*X+m*Le,s[3]=M*T+I*k+R*q+P*ae,s[7]=M*y+I*O+R*K+P*$,s[11]=M*A+I*J+R*ie+P*oe,s[15]=M*B+I*z+R*X+P*Le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],h=e[13],f=e[2],d=e[6],u=e[10],p=e[14],v=e[3],S=e[7],g=e[11],m=e[15],M=c*p-h*u,I=l*p-h*d,R=l*u-c*d,P=a*p-h*f,T=a*u-c*f,y=a*d-l*f;return t*(S*M-g*I+m*R)-i*(v*M-g*P+m*T)+r*(v*I-S*P+m*y)-s*(v*R-S*T+g*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10];return t*(a*f-l*h)-i*(s*f-l*c)+r*(s*h-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],h=e[7],f=e[8],d=e[9],u=e[10],p=e[11],v=e[12],S=e[13],g=e[14],m=e[15],M=t*l-i*a,I=t*c-r*a,R=t*h-s*a,P=i*c-r*l,T=i*h-s*l,y=r*h-s*c,A=f*S-d*v,B=f*g-u*v,k=f*m-p*v,O=d*g-u*S,J=d*m-p*S,z=u*m-p*g,q=M*z-I*J+R*O+P*k-T*B+y*A;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/q;return e[0]=(l*z-c*J+h*O)*K,e[1]=(r*J-i*z-s*O)*K,e[2]=(S*y-g*T+m*P)*K,e[3]=(u*T-d*y-p*P)*K,e[4]=(c*k-a*z-h*B)*K,e[5]=(t*z-r*k+s*B)*K,e[6]=(g*R-v*y-m*I)*K,e[7]=(f*y-u*R+p*I)*K,e[8]=(a*J-l*k+h*A)*K,e[9]=(i*k-t*J-s*A)*K,e[10]=(v*T-S*R+m*M)*K,e[11]=(d*R-f*T-p*M)*K,e[12]=(l*B-a*O-c*A)*K,e[13]=(t*O-i*B+r*A)*K,e[14]=(S*I-v*P-g*M)*K,e[15]=(f*P-d*I+u*M)*K,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,l=e.y,c=e.z,h=s*a,f=s*l;return this.set(h*a+i,h*l-r*c,h*c+r*l,0,h*l+r*c,f*l+i,f*c-r*a,0,h*c-r*l,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,h=s+s,f=a+a,d=l+l,u=s*h,p=s*f,v=s*d,S=a*f,g=a*d,m=l*d,M=c*h,I=c*f,R=c*d,P=i.x,T=i.y,y=i.z;return r[0]=(1-(S+m))*P,r[1]=(p+R)*P,r[2]=(v-I)*P,r[3]=0,r[4]=(p-R)*T,r[5]=(1-(u+m))*T,r[6]=(g+M)*T,r[7]=0,r[8]=(v+I)*y,r[9]=(g-M)*y,r[10]=(1-(u+S))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Xa.set(r[0],r[1],r[2]).length(),l=Xa.set(r[4],r[5],r[6]).length(),c=Xa.set(r[8],r[9],r[10]).length();s<0&&(a=-a),sr.copy(this);let h=1/a,f=1/l,d=1/c;return sr.elements[0]*=h,sr.elements[1]*=h,sr.elements[2]*=h,sr.elements[4]*=f,sr.elements[5]*=f,sr.elements[6]*=f,sr.elements[8]*=d,sr.elements[9]*=d,sr.elements[10]*=d,t.setFromRotationMatrix(sr),i.x=a,i.y=l,i.z=c,this}makePerspective(e,t,i,r,s,a,l=Wi,c=!1){let h=this.elements,f=2*s/(t-e),d=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),v,S;if(c)v=s/(a-s),S=a*s/(a-s);else if(l===Wi)v=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(l===il)v=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=v,h[14]=S,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,l=Wi,c=!1){let h=this.elements,f=2/(t-e),d=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),v,S;if(c)v=1/(a-s),S=a/(a-s);else if(l===Wi)v=-2/(a-s),S=-(a+s)/(a-s);else if(l===il)v=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=v,h[14]=S,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ih.prototype.isMatrix4=!0;var Ot=Ih,Xa=new V,sr=new Ot,ny=new V(0,0,0),iy=new V(1,1,1),ms=new V,Cc=new V,Ei=new V,h0=new Ot,u0=new Kt,ys=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],h=r[5],f=r[9],d=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ct(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return h0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(h0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return u0.setFromEuler(this),this.setFromQuaternion(u0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ys.DEFAULT_ORDER="XYZ";var co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ry=0,f0=new V,Ya=new Kt,Br=new Ot,Ic=new V,Ko=new V,sy=new V,ay=new Kt,d0=new V(1,0,0),p0=new V(0,1,0),m0=new V(0,0,1),g0={type:"added"},oy={type:"removed"},Za={type:"childadded",child:null},ed={type:"childremoved",child:null},td=!0,nd=!0,Ar=class n extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ry++}),this.uuid=El(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new ys,i=new Kt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ot},normalMatrix:{value:new it}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=td,this.matrixWorldAutoUpdate=nd,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ya.setFromAxisAngle(e,t),this.quaternion.multiply(Ya),this}rotateOnWorldAxis(e,t){return Ya.setFromAxisAngle(e,t),this.quaternion.premultiply(Ya),this}rotateX(e){return this.rotateOnAxis(d0,e)}rotateY(e){return this.rotateOnAxis(p0,e)}rotateZ(e){return this.rotateOnAxis(m0,e)}translateOnAxis(e,t){return f0.copy(e).applyQuaternion(this.quaternion),this.position.add(f0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(d0,e)}translateY(e){return this.translateOnAxis(p0,e)}translateZ(e){return this.translateOnAxis(m0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Br.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ic.copy(e):Ic.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Br.lookAt(Ko,Ic,this.up):Br.lookAt(Ic,Ko,this.up),this.quaternion.setFromRotationMatrix(Br),r&&(Br.extractRotation(r.matrixWorld),Ya.setFromRotationMatrix(Br),this.quaternion.premultiply(Ya.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(g0),Za.child=e,this.dispatchEvent(Za),Za.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oy),ed.child=e,this.dispatchEvent(ed),ed.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Br.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Br.multiply(e.parent.matrixWorld)),e.applyMatrix4(Br),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(g0),Za.child=e,this.dispatchEvent(Za),Za.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,ay,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,f=c.length;h<f;h++){let d=c[h];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),h=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),v=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function a(l){let c=[];for(let h in l){let f=l[h];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Sr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Sr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),td=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Sr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Sr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nd=e}};Ar.DEFAULT_UP=new V(0,1,0);var Wr=class extends Ar{constructor(){super(),this.isGroup=!0,this.type="Group"}},ly={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let S of e.hand.values()){let g=t.getJointPose(S,i),m=this._getHandJoint(h,S);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,v=.005;h.inputState.pinching&&u>p+v?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-v&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(ly)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},mg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function id(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Nt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Mt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Mt.workingColorSpace){if(e=$x(e,1),t=Ct(t,0,1),i=Ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=id(a,s,e+1/3),this.g=id(a,s,e),this.b=id(a,s,e-1/3)}return Mt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ci){function i(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ci){let i=mg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qr(e.r),this.g=qr(e.g),this.b=qr(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ci){return Mt.workingToColorSpace(Qn.copy(this),e),Math.round(Ct(Qn.r*255,0,255))*65536+Math.round(Ct(Qn.g*255,0,255))*256+Math.round(Ct(Qn.b*255,0,255))}getHexString(e=Ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,r=Qn.g,s=Qn.b,a=Math.max(i,r,s),l=Math.min(i,r,s),c,h,f=(l+a)/2;if(l===a)c=0,h=0;else{let d=a-l;switch(h=f<=.5?d/(a+l):d/(2-a-l),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=f,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=Ci){Mt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,r=Qn.b;return e!==Ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(Ys),ar.s===0&&(ar.h=Ys.h),Ys.s===0&&(Ys.h=ar.h);let i=Jf(ar.h,Ys.h,t),r=Jf(ar.s,Ys.s,t),s=Jf(ar.l,Ys.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new Nt;Nt.NAMES=mg;var al=class extends Ar{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ys,this.environmentIntensity=1,this.environmentRotation=new ys,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},or=new V,zr=new V,rd=new V,Vr=new V,Ja=new V,$a=new V,v0=new V,sd=new V,ad=new V,od=new V,ld=new jt,cd=new jt,hd=new jt,ol=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),or.subVectors(e,t),r.cross(or);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){or.subVectors(r,t),zr.subVectors(i,t),rd.subVectors(e,t);let a=or.dot(or),l=or.dot(zr),c=or.dot(rd),h=zr.dot(zr),f=zr.dot(rd),d=a*h-l*l;if(d===0)return s.set(0,0,0),null;let u=1/d,p=(h*c-l*f)*u,v=(a*f-l*c)*u;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Vr)===null?!1:Vr.x>=0&&Vr.y>=0&&Vr.x+Vr.y<=1}static getInterpolation(e,t,i,r,s,a,l,c){return this.getBarycoord(e,t,i,r,Vr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Vr.x),c.addScaledVector(a,Vr.y),c.addScaledVector(l,Vr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return ld.setScalar(0),cd.setScalar(0),hd.setScalar(0),ld.fromBufferAttribute(e,t),cd.fromBufferAttribute(e,i),hd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ld,s.x),a.addScaledVector(cd,s.y),a.addScaledVector(hd,s.z),a}static isFrontFacing(e,t,i,r){return or.subVectors(i,t),zr.subVectors(e,t),or.cross(zr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return or.subVectors(this.c,this.b),zr.subVectors(this.a,this.b),or.cross(zr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,l;Ja.subVectors(r,i),$a.subVectors(s,i),sd.subVectors(e,i);let c=Ja.dot(sd),h=$a.dot(sd);if(c<=0&&h<=0)return t.copy(i);ad.subVectors(e,r);let f=Ja.dot(ad),d=$a.dot(ad);if(f>=0&&d<=f)return t.copy(r);let u=c*d-f*h;if(u<=0&&c>=0&&f<=0&&c-f>0)return a=c/(c-f),t.copy(i).addScaledVector(Ja,a);od.subVectors(e,s);let p=Ja.dot(od),v=$a.dot(od);if(v>=0&&p<=v)return t.copy(s);let S=p*h-c*v;if(S<=0&&h>=0&&v<=0)return l=h/(h-v),t.copy(i).addScaledVector($a,l);let g=f*v-p*d;if(g<=0&&d-f>=0&&p-v>=0)return v0.subVectors(s,r),l=(d-f)/(d-f+(p-v)),t.copy(r).addScaledVector(v0,l);let m=1/(g+S+u);return a=S*m,l=u*m,t.copy(i).addScaledVector(Ja,a).addScaledVector($a,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_s=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,lr):lr.fromBufferAttribute(s,a),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Pc.copy(i.boundingBox)),Pc.applyMatrix4(e.matrixWorld),this.union(Pc)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(jo),Lc.subVectors(this.max,jo),Ka.subVectors(e.a,jo),ja.subVectors(e.b,jo),Qa.subVectors(e.c,jo),!ud(cy,Ka,ja,Qa,Lc)))return!1;gs.subVectors(ja,Ka),vs.subVectors(Qa,ja),Zs.subVectors(Ka,Qa);let t=[0,-gs.z,gs.y,0,-vs.z,vs.y,0,-Zs.z,Zs.y,gs.z,0,-gs.x,vs.z,0,-vs.x,Zs.z,0,-Zs.x,-gs.y,gs.x,0,-vs.y,vs.x,0,-Zs.y,Zs.x,0];return ud(t,Ka,ja,Qa,Lc)?(Dc.crossVectors(gs,vs),t=[Dc.x,Dc.y,Dc.z],ud(t,Ka,ja,Qa,Lc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gr=[new V,new V,new V,new V,new V,new V,new V,new V],lr=new V,Pc=new _s,Ka=new V,ja=new V,Qa=new V,gs=new V,vs=new V,Zs=new V,jo=new V,Lc=new V,Dc=new V,Js=new V,cy=[1,0,0,0,1,0,0,0,1];function ud(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Js.fromArray(n,s);let l=r.x*Math.abs(Js.x)+r.y*Math.abs(Js.y)+r.z*Math.abs(Js.z),c=e.dot(Js),h=t.dot(Js),f=i.dot(Js);if(Math.max(-Math.max(c,h,f),Math.min(c,h,f))>l)return!1}return!0}var Tn=new V,Nc=new Tt,hy=0,Zt=class extends Tr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hg,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?Kd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nc.fromBufferAttribute(this,t),Nc.applyMatrix3(e),this.setXY(t,Nc.x,Nc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix3(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jx(e,this.array)}};var ll=class extends Zt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var cl=class extends Zt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qi=class extends Zt{constructor(e,t,i){super(new Float32Array(e),t,i)}},uy=new _s,Qo=new V,fd=new V,uo=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):uy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);let t=Qo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Qo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(fd)),this.expandByPoint(Qo.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fy=0,Hi=new Ot,dd=new Ar,eo=new V,Ri=new _s,el=new _s,_r=new V,kc=new V,Uc=new V,mi=class n extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fy++}),this.uuid=El(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yx(e)?cl:ll)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hi.makeRotationFromQuaternion(e),this.applyMatrix4(Hi),this}rotateX(e){return Hi.makeRotationX(e),this.applyMatrix4(Hi),this}rotateY(e){return Hi.makeRotationY(e),this.applyMatrix4(Hi),this}rotateZ(e){return Hi.makeRotationZ(e),this.applyMatrix4(Hi),this}translate(e,t,i){return Hi.makeTranslation(e,t,i),this.applyMatrix4(Hi),this}scale(e,t,i){return Hi.makeScale(e,t,i),this.applyMatrix4(Hi),this}lookAt(e){return dd.lookAt(e),dd.updateMatrix(),this.applyMatrix4(dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ri.setFromBufferAttribute(s),this.morphTargetsRelative?(kc.addVectors(this.boundingBox.min,Ri.min),Uc.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(kc),this.boundingBox.expandByPoint(Uc)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let l=t[s];el.setFromBufferAttribute(l),this.morphTargetsRelative?(kc.addVectors(Ri.min,el.min),Uc.addVectors(Ri.max,el.max),Ri.expandByPoint(kc),Ri.expandByPoint(Uc)):(Ri.expandByPoint(el.min),Ri.expandByPoint(el.max))}Ri.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)_r.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(_r));if(t)for(let s=0,a=t.length;s<a;s++){let l=t[s],c=this.morphTargetsRelative;for(let h=0,f=l.count;h<f;h++)_r.fromBufferAttribute(l,h),c&&(eo.fromBufferAttribute(e,h),_r.add(eo)),r=Math.max(r,i.distanceToSquared(_r))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Zt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(i.count);for(let B=0;B<i.count;B++)l[B]=new V,c[B]=new V;let f=new V,d=new V,u=new V,p=new Tt,v=new Tt,S=new Tt,g=new V,m=new V;function M(B,k,O){h[B]=h[k]=h[O]=1,f.fromBufferAttribute(i,B),d.fromBufferAttribute(i,k),u.fromBufferAttribute(i,O),p.fromBufferAttribute(s,B),v.fromBufferAttribute(s,k),S.fromBufferAttribute(s,O),d.sub(f),u.sub(f),v.sub(p),S.sub(p);let J=1/(v.x*S.y-S.x*v.y);isFinite(J)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(u,-v.y).multiplyScalar(J),m.copy(u).multiplyScalar(v.x).addScaledVector(d,-S.x).multiplyScalar(J),l[B].add(g),l[k].add(g),l[O].add(g),c[B].add(m),c[k].add(m),c[O].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let B=0,k=I.length;B<k;++B){let O=I[B],J=O.start,z=O.count;for(let q=J,K=Math.min(e.count,J+z);q<K;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let R=new V,P=new V,T=new V,y=new V;function A(B){T.fromBufferAttribute(r,B),y.copy(T);let k=l[B];R.copy(k),R.sub(T.multiplyScalar(T.dot(k))).normalize(),R.lengthSq()===0&&(Math.abs(y.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(y,R).normalize()),P.crossVectors(y,k);let J=P.dot(c[B])<0?-1:1;a.setXYZW(B,R.x,R.y,R.z,J)}for(let B=0,k=i.count;B<k;++B)h[B]&&A(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,l=new V,c=new V,h=new V,f=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),S=e.getX(u+1),g=e.getX(u+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,g),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,g),l.add(f),c.add(f),h.add(f),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,s),d.subVectors(r,s),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)_r.fromBufferAttribute(e,t),_r.normalize(),e.setXYZ(t,_r.x,_r.y,_r.z)}toNonIndexed(){function e(l,c){let h=l.array,f=l.itemSize,d=l.normalized,u=new h.constructor(c.length*f),p=0,v=0;for(let S=0,g=c.length;S<g;S++){l.isInterleavedBufferAttribute?p=c[S]*l.data.stride+l.offset:p=c[S]*f;for(let m=0;m<f;m++)u[v++]=h[p++]}return new Zt(u,f,d)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=e(c,i);t.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let c=[],h=s[l];for(let f=0,d=h.length;f<d;f++){let u=h[f],p=e(u,i);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let h=i[c];e.data.attributes[c]=h.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],f=[];for(let d=0,u=h.length;d<u;d++){let p=h[d];f.push(p.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let h in r){let f=r[h];this.setAttribute(h,f.clone(t))}let s=e.morphAttributes;for(let h in s){let f=[],d=s[h];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pd=new V,dy=new V,py=new it,cr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=pd.subVectors(i,t).cross(dy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(pd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||py.getNormalMatrix(e),r=this.coplanarPoint(pd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},my=0,Qs=class extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:my++}),this.uuid=El(),this.name="",this.type="Material",this.blending=vo,this.side=Ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ed,this.blendDst=Rd,this.blendEquation=ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=th,this.stencilZFail=th,this.stencilZPass=th,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hr=new V,md=new V,Fc=new V,Oc=new V,hl=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hr.copy(this.origin).addScaledVector(this.direction,t),Hr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){md.copy(e).add(t).multiplyScalar(.5),Fc.copy(t).sub(e).normalize(),Oc.copy(this.origin).sub(md);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Fc),l=Oc.dot(this.direction),c=-Oc.dot(Fc),h=Oc.lengthSq(),f=Math.abs(1-a*a),d,u,p,v;if(f>0)if(d=a*c-l,u=a*l-c,v=s*f,d>=0)if(u>=-v)if(u<=v){let S=1/f;d*=S,u*=S,p=d*(d+a*u+2*l)+u*(a*d+u+2*c)+h}else u=s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+h;else u=-s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+h;else u<=-v?(d=Math.max(0,-(-a*s+l)),u=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h):u<=v?(d=0,u=Math.min(Math.max(-s,-c),s),p=u*(u+2*c)+h):(d=Math.max(0,-(a*s+l)),u=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+u*(u+2*c)+h);else u=a>0?-s:s,d=Math.max(0,-(a*u+l)),p=-d*d+u*(u+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(md).addScaledVector(Fc,u),p}intersectSphere(e,t){if(e.radius<0)return null;Hr.subVectors(e.center,this.origin);let i=Hr.dot(this.direction),r=Hr.dot(Hr)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,l,c,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,r=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,r=(e.min.x-u.x)*h),f>=0?(s=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(s=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(l=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(l=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Hr)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,l=this.direction,c=l.x,h=l.y,f=l.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,v=t.x-a.x,S=t.y-a.y,g=t.z-a.z,m=i.x-a.x,M=i.y-a.y,I=i.z-a.z,R=Math.abs(c),P=Math.abs(h),T=Math.abs(f),y,A,B,k,O,J,z,q,K,ie,X,ae;if(R>=P&&R>=T?(B=c,J=d,K=v,ae=m,c>=0?(y=h,A=f,k=u,O=p,z=S,q=g,ie=M,X=I):(y=f,A=h,k=p,O=u,z=g,q=S,ie=I,X=M)):P>=T?(B=h,J=u,K=S,ae=M,h>=0?(y=f,A=c,k=p,O=d,z=g,q=v,ie=I,X=m):(y=c,A=f,k=d,O=p,z=v,q=g,ie=m,X=I)):(B=f,J=p,K=g,ae=I,f>=0?(y=c,A=h,k=d,O=u,z=v,q=S,ie=m,X=M):(y=h,A=c,k=u,O=d,z=S,q=v,ie=M,X=m)),B===0)return null;let $=y/B,oe=A/B,Le=1/B,Fe=k-$*J,ht=O-oe*J,ne=z-$*K,we=q-oe*K,Oe=ie-$*ae,Ye=X-oe*ae,Ae=Oe*we-Ye*ne,at=Fe*Ye-ht*Oe,dn=ne*ht-we*Fe;if(r){if(Ae<0||at<0||dn<0)return null}else if((Ae<0||at<0||dn<0)&&(Ae>0||at>0||dn>0))return null;let $e=Ae+at+dn;if($e===0)return null;let Ut=Le*(Ae*J+at*K+dn*ae);return($e>0?Ut<0:Ut>0)?null:this.at(Ut/$e,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ea=class extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ys,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},x0=new Ot,$s=new hl,Bc=new uo,y0=new V,zc=new V,Vc=new V,Gc=new V,_0=new V,b0=new V,w0=new V,Hc=new Tt,Wc=new Tt,qc=new Tt,gd=new jt,Xc=new jt,S0=new V,Yc=new V,rt=class extends Ar{constructor(e=new mi,t=new ea){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],l=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(a&&c){Xc.setScalar(0);for(let h=0,f=a.length;h<f;h++){let d=c[h];d!==0&&(gd.fromBufferAttribute(a[h],t),l?Xc.addScaledVector(gd,d):Xc.addScaledVector(gd.sub(i),d))}i.add(Xc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bc.copy(i.boundingSphere),Bc.applyMatrix4(s),$s.copy(e.ray).recast(e.near),!(Bc.containsPoint($s.origin)===!1&&($s.intersectSphere(Bc,y0)===null||$s.origin.distanceToSquared(y0)>(e.far-e.near)**2))&&(x0.copy(s).invert(),$s.copy(e.ray).applyMatrix4(x0),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,h=s.attributes.uv,f=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let g=u[v],m=a[g.materialIndex],M=Math.max(g.start,p.start),I=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let R=M,P=I;R<P;R+=3){let T=l.getX(R),y=l.getX(R+1),A=l.getX(R+2);r=Zc(this,m,e,i,h,f,d,T,y,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let g=v,m=S;g<m;g+=3){let M=l.getX(g),I=l.getX(g+1),R=l.getX(g+2);r=Zc(this,a,e,i,h,f,d,M,I,R),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,S=u.length;v<S;v++){let g=u[v],m=a[g.materialIndex],M=Math.max(g.start,p.start),I=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let R=M,P=I;R<P;R+=3){let T=R,y=R+1,A=R+2;r=Zc(this,m,e,i,h,f,d,T,y,A),r&&(r.faceIndex=Math.floor(R/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let g=v,m=S;g<m;g+=3){let M=g,I=g+1,R=g+2;r=Zc(this,a,e,i,h,f,d,M,I,R),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function gy(n,e,t,i,r,s,a,l){let c;if(e.side===ai?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,e.side===Ts,l),c===null)return null;Yc.copy(l),Yc.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Yc);return h<t.near||h>t.far?null:{distance:h,point:Yc.clone(),object:n}}function Zc(n,e,t,i,r,s,a,l,c,h){n.getVertexAttribute("position",l,zc),n.getVertexAttribute("position",c,Vc),n.getVertexAttribute("position",h,Gc);let f=gy(n,e,t,i,zc,Vc,Gc,S0);if(f){let d=new V;ol.getBarycoord(S0,zc,Vc,Gc,d),r&&(n.getVertexAttribute("uv",l,Hc),n.getVertexAttribute("uv",c,Wc),n.getVertexAttribute("uv",h,qc),f.uv=new Tt().addScaledVector(Hc,d.x).addScaledVector(Wc,d.y).addScaledVector(qc,d.z)),s&&(n.getVertexAttribute("uv1",l,Hc),n.getVertexAttribute("uv1",c,Wc),n.getVertexAttribute("uv1",h,qc),f.uv1=new Tt().addScaledVector(Hc,d.x).addScaledVector(Wc,d.y).addScaledVector(qc,d.z)),a&&(n.getVertexAttribute("normal",l,_0),n.getVertexAttribute("normal",c,b0),n.getVertexAttribute("normal",h,w0),f.normal=new V().addScaledVector(_0,d.x).addScaledVector(b0,d.y).addScaledVector(w0,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:l,b:c,c:h,normal:new V,materialIndex:0};ol.getNormal(zc,Vc,Gc,u.normal),f.face=u,f.barycoord=d}return f}var fo=class extends Gn{constructor(e=null,t=1,i=1,r,s,a,l,c,h=cn,f=cn,d,u){super(null,a,l,c,h,f,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=new uo,vy=new Tt(.5,.5),Jc=new V,ta=class{constructor(e=new cr,t=new cr,i=new cr,r=new cr,s=new cr,a=new cr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let r=this.planes,s=e.elements,a=s[0],l=s[1],c=s[2],h=s[3],f=s[4],d=s[5],u=s[6],p=s[7],v=s[8],S=s[9],g=s[10],m=s[11],M=s[12],I=s[13],R=s[14],P=s[15];if(r[0].setComponents(h-a,p-f,m-v,P-M).normalize(),r[1].setComponents(h+a,p+f,m+v,P+M).normalize(),r[2].setComponents(h+l,p+d,m+S,P+I).normalize(),r[3].setComponents(h-l,p-d,m-S,P-I).normalize(),i)r[4].setComponents(c,u,g,R).normalize(),r[5].setComponents(h-c,p-u,m-g,P-R).normalize();else if(r[4].setComponents(h-c,p-u,m-g,P-R).normalize(),t===Wi)r[5].setComponents(h+c,p+u,m+g,P+R).normalize();else if(t===il)r[5].setComponents(c,u,g,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);let t=vy.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Jc.x=r.normal.x>0?e.max.x:e.min.x,Jc.y=r.normal.y>0?e.max.y:e.min.y,Jc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},M0=new Ot,mh=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];M0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new ta),i[r].setFromProjectionMatrix(M0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ta),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ul=class extends Gn{constructor(e=[],t=Zr,i,r,s,a,l,c,h,f){super(e,t,i,r,s,a,l,c,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bs=class extends Gn{constructor(e,t,i,r,s,a,l,c,h){super(e,t,i,r,s,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xr=class extends Gn{constructor(e,t,i=hr,r,s,a,l=cn,c=cn,h,f=Mr,d=1){if(f!==Mr&&f!==Ir)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,r,s,a,l,c,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new lo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fl=class extends Xr{constructor(e,t=hr,i=Zr,r,s,a=cn,l=cn,c,h=Mr){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,r,s,a,l,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dl=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},po=class n extends mi{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],f=[],d=[],u=0,p=0;v("z","y","x",-1,-1,i,t,e,a,s,0),v("z","y","x",1,-1,i,t,-e,a,s,1),v("x","z","y",1,1,e,i,t,r,a,2),v("x","z","y",1,-1,e,i,-t,r,a,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new qi(h,3)),this.setAttribute("normal",new qi(f,3)),this.setAttribute("uv",new qi(d,2));function v(S,g,m,M,I,R,P,T,y,A,B){let k=R/y,O=P/A,J=R/2,z=P/2,q=T/2,K=y+1,ie=A+1,X=0,ae=0,$=new V;for(let oe=0;oe<ie;oe++){let Le=oe*O-z;for(let Fe=0;Fe<K;Fe++){let ht=Fe*k-J;$[S]=ht*M,$[g]=Le*I,$[m]=q,h.push($.x,$.y,$.z),$[S]=0,$[g]=0,$[m]=T>0?1:-1,f.push($.x,$.y,$.z),d.push(Fe/y),d.push(1-oe/A),X+=1}}for(let oe=0;oe<A;oe++)for(let Le=0;Le<y;Le++){let Fe=u+Le+K*oe,ht=u+Le+K*(oe+1),ne=u+(Le+1)+K*(oe+1),we=u+(Le+1)+K*oe;c.push(Fe,ht,we),c.push(ht,ne,we),ae+=6}l.addGroup(p,ae,B),p+=ae,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pl=class n extends mi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,l=Math.floor(i),c=Math.floor(r),h=l+1,f=c+1,d=e/l,u=t/c,p=[],v=[],S=[],g=[];for(let m=0;m<f;m++){let M=m*u-a;for(let I=0;I<h;I++){let R=I*d-s;v.push(R,-M,0),S.push(0,0,1),g.push(I/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<l;M++){let I=M+h*m,R=M+h*(m+1),P=M+1+h*(m+1),T=M+1+h*m;p.push(I,R,T),p.push(R,P,T)}this.setIndex(p),this.setAttribute("position",new qi(v,3)),this.setAttribute("normal",new qi(S,3)),this.setAttribute("uv",new qi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function aa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(T0(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(T0(r[0])){let s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=aa(n[t]);for(let r in i)e[r]=i[r]}return e}function T0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function xy(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var gg={clone:aa,merge:ei},yy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_y=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Er=class extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yy,this.fragmentShader=_y,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=xy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new jt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yr=class extends Er{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gh=class extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ng,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vh=class extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function to(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $c(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ws=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let l=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let l=t[1];e<l&&(i=2,s=l);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xh=class extends ws{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xd,endingEnd:xd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,l=r[s],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case yd:s=e,l=2*t-i;break;case _d:s=r.length-2,l=t+r[s]-r[s+1];break;default:s=e,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case yd:a=e,c=2*i-t;break;case _d:a=1,c=i+r[1]-r[0];break;default:a=e-1,c=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-l),this._weightNext=h/(c-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(i-t)/(r-t),S=v*v,g=S*v,m=-u*g+2*u*S-u*v,M=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*v+1,I=(-1-p)*g+(1.5+p)*S+.5*v,R=p*g-p*S;for(let P=0;P!==l;++P)s[P]=m*a[f+P]+M*a[h+P]+I*a[c+P]+R*a[d+P];return s}},yh=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,f=(i-t)/(r-t),d=1-f;for(let u=0;u!==l;++u)s[u]=a[h+u]*d+a[c+u]*f;return s}},_h=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bh=class extends ws{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,h=c-l,f=this.inTangents,d=this.outTangents;if(!f||!d){let v=(i-t)/(r-t),S=1-v;for(let g=0;g!==l;++g)s[g]=a[h+g]*S+a[c+g]*v;return s}let u=l*2,p=e-1;for(let v=0;v!==l;++v){let S=a[h+v],g=a[c+v],m=p*u+v*2,M=d[m],I=d[m+1],R=e*u+v*2,P=f[R],T=f[R+1],y=wy(i,t,M,P,r);s[v]=vg(y,S,I,T,g)}return s}};function vg(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function by(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function wy(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let l=vg(s,e,t,i,r)-n;if(Math.abs(l)<1e-10)break;let c=by(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}var Pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=to(t,this.TimeBufferType),this.values=to(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:to(e.times,Array),values:to(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),$c(e.settings)&&(i.settings={inTangents:to(e.settings.inTangents,Array),outTangents:to(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tl:t=this.InterpolantFactoryMethodDiscrete;break;case hh:t=this.InterpolantFactoryMethodLinear;break;case eh:t=this.InterpolantFactoryMethodSmooth;break;case vd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return nt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return hh;case this.InterpolantFactoryMethodSmooth:return eh;case this.InterpolantFactoryMethodBezier:return vd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;$c(this.settings)&&(A0(this.settings.inTangents,e),A0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;$c(this.settings)&&(E0(this.settings.inTangents,e),E0(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==s;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Ke("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){Ke("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(r!==void 0&&Jx(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){Ke("KeyframeTrack: Value is not a valid number.",this,l,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===eh,s=e.length-1,a=1;for(let l=1;l<s;++l){let c=!1,h=e[l],f=e[l+1];if(h!==f&&(l!==1||h!==e[0]))if(r)c=!0;else{let d=l*i,u=d-i,p=d+i;for(let v=0;v!==i;++v){let S=t[d+v];if(S!==t[u+v]||S!==t[p+v]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let d=l*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(s>0){e[a]=e[s];for(let l=s*i,c=a*i,h=0;h!==i;++h)t[c+h]=t[l+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,$c(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function A0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function E0(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=hh;var Ss=class extends Pi{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=tl;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Pi{constructor(e,t,i,r){super(e,t,i,r)}};wh.prototype.ValueTypeName="color";var Sh=class extends Pi{constructor(e,t,i,r){super(e,t,i,r)}};Sh.prototype.ValueTypeName="number";var Mh=class extends ws{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-t)/(r-t),h=e*l;for(let f=h+l;h!==f;h+=4)Kt.slerpFlat(s,0,a,h-l,a,h,c);return s}},ml=class extends Pi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};ml.prototype.ValueTypeName="quaternion";ml.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Pi{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=tl;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Th=class extends Pi{constructor(e,t,i,r){super(e,t,i,r)}};Th.prototype.ValueTypeName="vector";var Ah=class{constructor(e,t,i){let r=this,s=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){l++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,l),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=h.length;d<u;d+=2){let p=h[d],v=h[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xg=new Ah,Eh=class{constructor(e){this.manager=e!==void 0?e:xg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kc=new V,jc=new Kt,br=new V,gl=class extends Ar{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kc,jc,br),br.x===1&&br.y===1&&br.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,br.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Kc,jc,br),br.x===1&&br.y===1&&br.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,jc,br.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},xs=new V,R0=new Tt,C0=new Tt,si=class extends gl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=uh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return uh*2*Math.atan(Math.tan(Zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xs.x,xs.y).multiplyScalar(-e/xs.z),xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xs.x,xs.y).multiplyScalar(-e/xs.z)}getViewSize(e,t){return this.getViewBounds(e,R0,C0),t.subVectors(C0,R0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zf*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}let l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Rh=class extends gl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,l-=f*this.view.offsetY,c=l-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var no=-90,io=1,mo=class extends Ar{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new si(no,io,e,t);r.layers=this.layers,this.add(r);let s=new si(no,io,e,t);s.layers=this.layers,this.add(s);let a=new si(no,io,e,t);a.layers=this.layers,this.add(a);let l=new si(no,io,e,t);l.layers=this.layers,this.add(l);let c=new si(no,io,e,t);c.layers=this.layers,this.add(c);let h=new si(no,io,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,l,c]=t;for(let h of t)this.remove(h);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,h,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ch=class extends si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Qd="\\[\\]\\.:\\/",Sy=new RegExp("["+Qd+"]","g"),ep="[^"+Qd+"]",My="[^"+Qd.replace("\\.","")+"]",Ty=/((?:WC+[\/:])*)/.source.replace("WC",ep),Ay=/(WCOD+)?/.source.replace("WCOD",My),Ey=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ep),Ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ep),Cy=new RegExp("^"+Ty+Ay+Ey+Ry+"$"),Iy=["material","materials","bones","map"],Qc=["__proto__","constructor","prototype"],bd=class{constructor(e,t,i){let r=i||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},$t=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sy,"")}static parseTrackName(e){let t=Cy.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Iy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===t||l.uuid===t)return l;let c=i(l.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qc.includes(i)||Qc.includes(t.objectIndex)||Qc.includes(r)||Qc.includes(s)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[r];if(a===void 0){let h=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=bd;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f3=new Float32Array(1);var I0=new Ot,vl=class{constructor(e,t,i=0,r=1/0){this.ray=new hl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new co,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return I0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I0),this}intersectObject(e,t=!0,i=[]){return wd(e,this,i,t),i.sort(P0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)wd(e[r],this,i,t);return i.sort(P0),i}};function P0(n,e){return n.distance-e.distance}function wd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,l=s.length;a<l;a++)wd(s[a],e,t,!0)}}var ap=class ap{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};ap.prototype.isMatrix2=!0;var Sd=ap;function tp(n,e,t,i){let r=Py(i);switch(t){case Hd:return n*e;case qd:return n*e/r.components*r.byteLength;case kh:return n*e/r.components*r.byteLength;case Es:return n*e*2/r.components*r.byteLength;case Uh:return n*e*2/r.components*r.byteLength;case Wd:return n*e*3/r.components*r.byteLength;case Di:return n*e*4/r.components*r.byteLength;case Fh:return n*e*4/r.components*r.byteLength;case bl:case wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bh:case Vh:return Math.max(n,16)*Math.max(e,8)/4;case Oh:case zh:return Math.max(n,8)*Math.max(e,8)/2;case Gh:case Hh:case qh:case Xh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wh:case Tl:case Yh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case au:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ou:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case lu:case cu:case hu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case uu:case fu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Al:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Py(n){switch(n){case Li:case Bd:return{byteLength:1,components:1};case xo:case zd:case ur:return{byteLength:2,components:1};case Dh:case Nh:return{byteLength:2,components:4};case hr:case Lh:case Xi:return{byteLength:4,components:1};case Vd:case Gd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zg(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Dy(n){let e=new WeakMap;function t(c,h){let f=c.array,d=c.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,f,d),c.onUploadCallback();let v;if(f instanceof Float32Array)v=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)v=n.HALF_FLOAT;else if(f instanceof Uint16Array)v=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=n.SHORT;else if(f instanceof Uint32Array)v=n.UNSIGNED_INT;else if(f instanceof Int32Array)v=n.INT;else if(f instanceof Int8Array)v=n.BYTE;else if(f instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,h,f){let d=h.array,u=h.updateRanges;if(n.bindBuffer(f,c),u.length===0)n.bufferSubData(f,0,d);else{u.sort(r);let p=0;for(let v=1;v<u.length;v++){let S=u[p],g=u[v];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++p,u[p]=g)}u.length=p+1;for(let v=0,S=u.length;v<S;v++){let g=u[v];n.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function r(c,h){return c.start-h.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=e.get(c);h&&(n.deleteBuffer(h.buffer),e.delete(c))}function l(c,h){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let f=e.get(c);if(f===void 0)e.set(c,t(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,c,h),f.version=c.version}}return{get:s,remove:a,update:l}}var Ny=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ky=`#ifdef USE_ALPHAHASH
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
#endif`,Uy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Oy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,By=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zy=`#ifdef USE_AOMAP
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
#endif`,Vy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gy=`#ifdef USE_BATCHING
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
#endif`,Hy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yy=`#ifdef USE_IRIDESCENCE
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
#endif`,Zy=`#ifdef USE_BUMPMAP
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$y=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ky=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,n_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,i_=`#define PI 3.141592653589793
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
} // validated`,r_=`vec3 transformedNormal = objectNormal;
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
#endif`,s_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,l_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,c_="gl_FragColor = linearToOutputTexel( gl_FragColor );",h_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u_=`#ifdef USE_ENVMAP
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
#endif`,f_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,y_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,__=`#ifdef USE_GRADIENTMAP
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
}`,b_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,M_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T_=`#ifdef USE_ANISOTROPY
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
#endif`,A_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I_=`PhysicalMaterial material;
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
#endif`,P_=`uniform sampler2D dfgLUT;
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
}`,L_=`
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
#endif`,D_=`#if defined( RE_IndirectDiffuse )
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
#endif`,N_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,W_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y_=`#if defined( USE_MORPHCOLORS )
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
#endif`,Z_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,$_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nb=`#ifdef USE_NORMALMAP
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
#endif`,ib=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ab=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ob=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ub=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,db=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xb=`float getShadowMask() {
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
}`,yb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_b=`#ifdef USE_SKINNING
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
#endif`,bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,Sb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eb=`#ifdef USE_TRANSMISSION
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
#endif`,Rb=`#ifdef USE_TRANSMISSION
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
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Db=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Nb=`uniform sampler2D t2D;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ub=`uniform float backgroundBlurriness;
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
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ob=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bb=`#include <common>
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
}`,zb=`#if DEPTH_PACKING == 3200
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
}`,Vb=`#define DISTANCE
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
}`,Gb=`#define DISTANCE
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
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qb=`uniform float scale;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,Yb=`#include <common>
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Jb=`#define LAMBERT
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
}`,$b=`#define LAMBERT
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
}`,Kb=`#define MATCAP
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
}`,jb=`#define MATCAP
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
}`,Qb=`#define NORMAL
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
}`,ew=`#define NORMAL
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
}`,tw=`#define PHONG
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
}`,nw=`#define PHONG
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
}`,iw=`#define STANDARD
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
}`,rw=`#define STANDARD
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
}`,sw=`#define TOON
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
}`,aw=`#define TOON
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
}`,ow=`uniform float size;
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
}`,lw=`uniform vec3 diffuse;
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
}`,cw=`#include <common>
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
}`,hw=`uniform vec3 color;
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
}`,uw=`uniform float rotation;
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
}`,fw=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Ny,alphahash_pars_fragment:ky,alphamap_fragment:Uy,alphamap_pars_fragment:Fy,alphatest_fragment:Oy,alphatest_pars_fragment:By,aomap_fragment:zy,aomap_pars_fragment:Vy,batching_pars_vertex:Gy,batching_vertex:Hy,begin_vertex:Wy,beginnormal_vertex:qy,bsdfs:Xy,iridescence_fragment:Yy,bumpmap_pars_fragment:Zy,clipping_planes_fragment:Jy,clipping_planes_pars_fragment:$y,clipping_planes_pars_vertex:Ky,clipping_planes_vertex:jy,color_fragment:Qy,color_pars_fragment:e_,color_pars_vertex:t_,color_vertex:n_,common:i_,defaultnormal_vertex:r_,displacementmap_pars_vertex:s_,displacementmap_vertex:a_,emissivemap_fragment:o_,emissivemap_pars_fragment:l_,colorspace_fragment:c_,colorspace_pars_fragment:h_,envmap_fragment:u_,envmap_common_pars_fragment:f_,envmap_pars_fragment:d_,envmap_pars_vertex:p_,envmap_physical_pars_fragment:T_,envmap_vertex:m_,fog_vertex:g_,fog_pars_vertex:v_,fog_fragment:x_,fog_pars_fragment:y_,gradientmap_pars_fragment:__,lightmap_pars_fragment:b_,lights_lambert_fragment:w_,lights_lambert_pars_fragment:S_,lights_pars_begin:M_,lights_toon_fragment:A_,lights_toon_pars_fragment:E_,lights_phong_fragment:R_,lights_phong_pars_fragment:C_,lights_physical_fragment:I_,lights_physical_pars_fragment:P_,lights_fragment_begin:L_,lights_fragment_maps:D_,lights_fragment_end:N_,lightprobes_pars_fragment:k_,logdepthbuf_fragment:U_,logdepthbuf_pars_fragment:F_,logdepthbuf_pars_vertex:O_,logdepthbuf_vertex:B_,map_fragment:z_,map_pars_fragment:V_,map_particle_fragment:G_,map_particle_pars_fragment:H_,metalnessmap_fragment:W_,metalnessmap_pars_fragment:q_,morphinstance_vertex:X_,morphcolor_vertex:Y_,morphnormal_vertex:Z_,morphtarget_pars_vertex:J_,morphtarget_vertex:$_,normal_fragment_begin:K_,normal_fragment_maps:j_,normal_pars_fragment:Q_,normal_pars_vertex:eb,normal_vertex:tb,normalmap_pars_fragment:nb,clearcoat_normal_fragment_begin:ib,clearcoat_normal_fragment_maps:rb,clearcoat_pars_fragment:sb,iridescence_pars_fragment:ab,opaque_fragment:ob,packing:lb,premultiplied_alpha_fragment:cb,project_vertex:hb,dithering_fragment:ub,dithering_pars_fragment:fb,roughnessmap_fragment:db,roughnessmap_pars_fragment:pb,shadowmap_pars_fragment:mb,shadowmap_pars_vertex:gb,shadowmap_vertex:vb,shadowmask_pars_fragment:xb,skinbase_vertex:yb,skinning_pars_vertex:_b,skinning_vertex:bb,skinnormal_vertex:wb,specularmap_fragment:Sb,specularmap_pars_fragment:Mb,tonemapping_fragment:Tb,tonemapping_pars_fragment:Ab,transmission_fragment:Eb,transmission_pars_fragment:Rb,uv_pars_fragment:Cb,uv_pars_vertex:Ib,uv_vertex:Pb,worldpos_vertex:Lb,background_vert:Db,background_frag:Nb,backgroundCube_vert:kb,backgroundCube_frag:Ub,cube_vert:Fb,cube_frag:Ob,depth_vert:Bb,depth_frag:zb,distance_vert:Vb,distance_frag:Gb,equirect_vert:Hb,equirect_frag:Wb,linedashed_vert:qb,linedashed_frag:Xb,meshbasic_vert:Yb,meshbasic_frag:Zb,meshlambert_vert:Jb,meshlambert_frag:$b,meshmatcap_vert:Kb,meshmatcap_frag:jb,meshnormal_vert:Qb,meshnormal_frag:ew,meshphong_vert:tw,meshphong_frag:nw,meshphysical_vert:iw,meshphysical_frag:rw,meshtoon_vert:sw,meshtoon_frag:aw,points_vert:ow,points_frag:lw,shadow_vert:cw,shadow_frag:hw,sprite_vert:uw,sprite_frag:fw},Il=class extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ul(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new po(5,5,5),s=new Er({name:"CubemapFromEquirect",uniforms:aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:na});s.uniforms.tEquirect.value=t;let a=new rt(r,s),l=t.minFilter;return t.minFilter===Cr&&(t.minFilter=Vn),new mo(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},vu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new mo(1,10,null),this._boxMesh=new rt(new po(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Zr||e.mapping===As?(this._cubemapMaterial===null&&(this._cubemapMaterial=_g(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_g(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xu(n,e,t){return new Il(n,{minFilter:Cr,generateMipmaps:e,type:ur,colorSpace:js,depthBuffer:t})}function _o(n,e,t){return new Er({name:n,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:ai,blending:na,depthTest:!1,depthWrite:!1})}function yg(n){return _o(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _g(n){return _o(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dw=256,bg=256,pw=512,cp=class{constructor(e){this._cubeMapGenerator=new vu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(pu(6/s),16),dw),l=Math.min(2*a,bg),c=2/l,h=2/a,f=Math.max(Math.sqrt(Math.max(s*s-h*h/3-c*c/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=xu(a,!1,!1),i.texture.minFilter=Vn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mw());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*f/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Zr||e.mapping===As?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(pu(r),bg),pw);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xu(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mw(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pe={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Lr={basic:{uniforms:ei([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:ei([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:ei([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:ei([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:ei([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Nt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:ei([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:ei([Pe.points,Pe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:ei([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:ei([Pe.common,Pe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:ei([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:ei([Pe.sprite,Pe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:ei([Pe.common,Pe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:ei([Pe.lights,Pe.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Lr.physical={uniforms:ei([Lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var mu={r:0,b:0,g:0},gw=new Ot,Vg=new it;Vg.set(-1,0,0,0,1,0,0,0,1);function vw(n,e,t,i,r,s){let a=new Nt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null,p=new WeakMap,v=null;function S(P){let T=P.isScene===!0?P.background:null;if(T&&T.isTexture){let y=T.mapping;(y===Zr||y===As||y===yl||y===_l)&&P.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(P):T=e.get(T)}return T}function g(P){let T=P.background,y=p.get(P);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(P,y));let A=P.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==A){let B=T.image;if(!(B&&(T.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;v===null&&(v=new cp(n)),y.renderTarget=v.fromTexture(T,A,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=A}return y.renderTarget.texture}function m(P){let T=!1,y=S(P);y===null?I(a,l):y&&y.isColor&&(I(y,1),T=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(P,T){let y=S(T);y&&y.isCubeTexture?(h===void 0&&(h=new rt(new po(1,1,1),new Er({name:"BackgroundCubeMaterial",uniforms:aa(Lr.backgroundCube.uniforms),vertexShader:Lr.backgroundCube.vertexShader,fragmentShader:Lr.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,B,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gw.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Vg),h.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Vt,(f!==y||d!==y.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new rt(new pl(2,2),new Er({name:"BackgroundMaterial",uniforms:aa(Lr.background.uniforms),vertexShader:Lr.background.vertexShader,fragmentShader:Lr.background.fragmentShader,side:Ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null))}function I(P,T){P.getRGB(mu,jd(n)),t.buffers.color.setClear(mu.r,mu.g,mu.b,T,s)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(P,T=1){a.set(P),l=T,I(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,I(a,l)},render:m,addToRenderList:M,dispose:R}}function xw(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function l(O,J,z,q,K){let ie=!1,X=d(O,q,z,J);s!==X&&(s=X,h(s.object)),ie=p(O,q,z,K),ie&&v(O,q,z,K),K!==null&&e.update(K,n.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,R(O,J,z,q),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function c(){return n.createVertexArray()}function h(O){return n.bindVertexArray(O)}function f(O){return n.deleteVertexArray(O)}function d(O,J,z,q){let K=q.wireframe===!0,ie=i[J.id];ie===void 0&&(ie={},i[J.id]=ie);let X=O.isInstancedMesh===!0?O.id:0,ae=ie[X];ae===void 0&&(ae={},ie[X]=ae);let $=ae[z.id];$===void 0&&($={},ae[z.id]=$);let oe=$[K];return oe===void 0&&(oe=u(c()),$[K]=oe),oe}function u(O){let J=[],z=[],q=[];for(let K=0;K<t;K++)J[K]=0,z[K]=0,q[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:z,attributeDivisors:q,object:O,attributes:{},index:null}}function p(O,J,z,q){let K=s.attributes,ie=J.attributes,X=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Le=K[$],Fe=ie[$];if(Fe===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Fe=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Fe=O.instanceColor)),Le===void 0||Le.attribute!==Fe||Fe&&Le.data!==Fe.data)return!0;X++}return s.attributesNum!==X||s.index!==q}function v(O,J,z,q){let K={},ie=J.attributes,X=0,ae=z.getAttributes();for(let $ in ae)if(ae[$].location>=0){let Le=ie[$];Le===void 0&&($==="instanceMatrix"&&O.instanceMatrix&&(Le=O.instanceMatrix),$==="instanceColor"&&O.instanceColor&&(Le=O.instanceColor));let Fe={};Fe.attribute=Le,Le&&Le.data&&(Fe.data=Le.data),K[$]=Fe,X++}s.attributes=K,s.attributesNum=X,s.index=q}function S(){let O=s.newAttributes;for(let J=0,z=O.length;J<z;J++)O[J]=0}function g(O){m(O,0)}function m(O,J){let z=s.newAttributes,q=s.enabledAttributes,K=s.attributeDivisors;z[O]=1,q[O]===0&&(n.enableVertexAttribArray(O),q[O]=1),K[O]!==J&&(n.vertexAttribDivisor(O,J),K[O]=J)}function M(){let O=s.newAttributes,J=s.enabledAttributes;for(let z=0,q=J.length;z<q;z++)J[z]!==O[z]&&(n.disableVertexAttribArray(z),J[z]=0)}function I(O,J,z,q,K,ie,X){X===!0?n.vertexAttribIPointer(O,J,z,K,ie):n.vertexAttribPointer(O,J,z,q,K,ie)}function R(O,J,z,q){S();let K=q.attributes,ie=z.getAttributes(),X=J.defaultAttributeValues;for(let ae in ie){let $=ie[ae];if($.location>=0){let oe=K[ae];if(oe===void 0&&(ae==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),ae==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let Le=oe.normalized,Fe=oe.itemSize,ht=e.get(oe);if(ht===void 0)continue;let ne=ht.buffer,we=ht.type,Oe=ht.bytesPerElement,Ye=we===n.INT||we===n.UNSIGNED_INT||oe.gpuType===Lh;if(oe.isInterleavedBufferAttribute){let Ae=oe.data,at=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,dn=oe.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let $e=0;$e<$.locationSize;$e++)m($.location+$e,Ae.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let $e=0;$e<$.locationSize;$e++)g($.location+$e);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let $e=0;$e<$.locationSize;$e++)I($.location+$e,Fe/$.locationSize,we,Le,at*Oe,(dn+Fe/$.locationSize*$e)*Oe,Ye)}else{if(oe.isInstancedBufferAttribute){for(let Ae=0;Ae<$.locationSize;Ae++)m($.location+Ae,oe.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ae=0;Ae<$.locationSize;Ae++)g($.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Ae=0;Ae<$.locationSize;Ae++)I($.location+Ae,Fe/$.locationSize,we,Le,Fe*Oe,Fe/$.locationSize*Ae*Oe,Ye)}}else if(X!==void 0){let Le=X[ae];if(Le!==void 0)switch(Le.length){case 2:n.vertexAttrib2fv($.location,Le);break;case 3:n.vertexAttrib3fv($.location,Le);break;case 4:n.vertexAttrib4fv($.location,Le);break;default:n.vertexAttrib1fv($.location,Le)}}}}M()}function P(){B();for(let O in i){let J=i[O];for(let z in J){let q=J[z];for(let K in q){let ie=q[K];for(let X in ie)f(ie[X].object),delete ie[X];delete q[K]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let J=i[O.id];for(let z in J){let q=J[z];for(let K in q){let ie=q[K];for(let X in ie)f(ie[X].object),delete ie[X];delete q[K]}}delete i[O.id]}function y(O){for(let J in i){let z=i[J];for(let q in z){let K=z[q];if(K[O.id]===void 0)continue;let ie=K[O.id];for(let X in ie)f(ie[X].object),delete ie[X];delete K[O.id]}}}function A(O){for(let J in i){let z=i[J],q=O.isInstancedMesh===!0?O.id:0,K=z[q];if(K!==void 0){for(let ie in K){let X=K[ie];for(let ae in X)f(X[ae].object),delete X[ae];delete K[ie]}delete z[q],Object.keys(z).length===0&&delete i[J]}}}function B(){k(),a=!0,s!==r&&(s=r,h(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:B,resetDefaultState:k,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfObject:A,releaseStatesOfProgram:y,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function yw(n,e,t){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),t.update(h,i,f))}function l(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function _w(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Di&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let A=y===ur&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Li&&y!==Xi&&!A&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=c(h);f!==h&&(nt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:S,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:I,maxFragmentUniforms:R,maxSamples:P,samples:T}}function bw(n){let e=this,t=null,i=0,r=!1,s=!1,a=new cr,l=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||r;return r=u,i=d.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let v=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!r||v===null||v.length===0||s&&!g)s?f(null):h();else{let M=s?0:i,I=M*4,R=m.clippingState||null;c.value=R,R=f(v,u,I,p);for(let P=0;P!==I;++P)R[P]=t[P];m.clippingState=R,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,v){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=c.value,v!==!0||g===null){let m=p+S*4,M=u.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let I=0,R=p;I!==S;++I,R+=4)a.copy(d[I]).applyMatrix4(M,l),a.normal.toArray(g,R),g[R+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}var wg=256,ww=3,Sw=20,Gg=256,Hg=16,Mw=3,Tw=new V,Aw=new Nt,yu=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:l=Tw}=s,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(Aw));let g=new mo(i,r,f);return g.position.copy(l),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=v,e.background=S,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(wg,pu(e))}_fromTexture(e,t){e.mapping===Zr||e.mapping===As?this._setSize(e.image.length===0?wg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=xu(e,!1,!1),i=Math.log2(e)-ww;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ew(),this._integrationMaterial=Rw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Hg);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-Mw)s.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(Gg*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cw());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function Ew(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gg}u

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
	`)}function Rw(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hg}},`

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
	`)}function Cw(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sw}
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
	`)}function Iw(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===yl||p===_l)if(e.has(u)){let v=e.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let S=new Il(v.height);return S.fromEquirectangularTexture(n,u),e.set(u,S),u.addEventListener("dispose",h),l(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===yl||p===_l,S=p===Zr||p===As;if(v||S){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new yu(n)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return v&&M&&M.height>0||S&&M&&c(M)?(i===null&&(i=new yu(n)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",f),g.texture):null}}}return u}function l(u,p){return p===yl?u.mapping=Zr:p===_l&&(u.mapping=As),u}function c(u){let p=0,v=6;for(let S=0;S<v;S++)u[S]!==void 0&&p++;return p===v}function h(u){let p=u.target;p.removeEventListener("dispose",h);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Pw(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Sr("WebGLRenderer: "+i+" extension not supported."),r}}}function Lw(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(v=>delete r[v]);function l(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",l),delete r[v.id],a.unregister(v);let S=s.get(v);S&&(e.remove(S),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function h(v,S){return r[S.id]!==void 0||(S.addEventListener("dispose",l),r[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function f(v){let S=v.attributes;for(let g in S)e.update(S[g],n.ARRAY_BUFFER)}function d(v){let S=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let M=S!==null?S.count:g.count-1,I=g.count>=65535?cl:ll,R=new I(Math.ceil(M/3)*6,1),P=R.array;if(S!==null){let y=S.array;m=S.version;for(let A=0,B=0;A<M;A+=3){let k=y[A+0],O=y[A+1],J=y[A+2];P[B++]=k,P[B++]=O,P[B++]=O,P[B++]=J,P[B++]=J,P[B++]=k}}else{m=g.version;for(let y=0,A=0;y<M;y+=3){let B=y+0,k=y+1,O=y+2;P[A++]=B,P[A++]=k,P[A++]=k,P[A++]=O,P[A++]=O,P[A++]=B}}R.version=m;let T=s.get(v);T&&e.remove(T),s.set(v,R)}function u(v){let S=s.get(v);if(S){let g=v.index;g!==null&&S.version<g.version&&d(v)}else d(v);return s.get(v)}function p(){for(let v in r){let S=r[v].deref();S!==void 0&&c(S)}}return{get:h,update:f,getWireframeAttribute:u,dispose:p}}function Dw(n,e,t){let i;function r(d){i=d}let s,a;function l(d){s=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,s,d*a),t.update(u,i,1)}function h(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let S=0;for(let g=0;g<p;g++)S+=u[g];t.update(S,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=f}function Nw(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function kw(n,e,t){let i=new WeakMap,r=new jt;function s(a,l,c){let h=a.morphTargetInfluences,f=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(l);if(u===void 0||u.count!==d){let B=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",B)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],I=0;p===!0&&(I=1),v===!0&&(I=2),S===!0&&(I=3);let R=l.attributes.position.count*I,P=1;R>e.maxTextureSize&&(P=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let T=new Float32Array(R*P*4*d),y=new sl(T,R,P,d);y.type=Xi,y.needsUpdate=!0;let A=I*4;for(let k=0;k<d;k++){let O=g[k],J=m[k],z=M[k],q=R*P*4*k;for(let K=0;K<O.count;K++){let ie=K*A;p===!0&&(r.fromBufferAttribute(O,K),T[q+ie+0]=r.x,T[q+ie+1]=r.y,T[q+ie+2]=r.z,T[q+ie+3]=0),v===!0&&(r.fromBufferAttribute(J,K),T[q+ie+4]=r.x,T[q+ie+5]=r.y,T[q+ie+6]=r.z,T[q+ie+7]=0),S===!0&&(r.fromBufferAttribute(z,K),T[q+ie+8]=r.x,T[q+ie+9]=r.y,T[q+ie+10]=r.z,T[q+ie+11]=z.itemSize===4?r.w:1)}}u={count:d,texture:y,size:new Tt(R,P)},i.set(l,u),l.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let S=0;S<h.length;S++)p+=h[S];let v=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function Uw(n,e,t,i,r){let s=new WeakMap;function a(h){let f=r.render.frame,d=h.geometry,u=e.get(h,d);if(s.get(u)!==f&&(e.update(u),s.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,f))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==f&&(p.update(),s.set(p,f))}return u}function l(){s=new WeakMap}function c(h){let f=h.target;f.removeEventListener("dispose",c),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:l}}var Fw={[Id]:"LINEAR_TONE_MAPPING",[Pd]:"REINHARD_TONE_MAPPING",[Ld]:"CINEON_TONE_MAPPING",[Dd]:"ACES_FILMIC_TONE_MAPPING",[kd]:"AGX_TONE_MAPPING",[Ud]:"NEUTRAL_TONE_MAPPING",[Nd]:"CUSTOM_TONE_MAPPING"};function Ow(n,e,t,i,r,s){let a=new Ii(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,f=new mi;f.setAttribute("position",new qi([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new qi([0,2,0,0,2,0],2));let d=new Yr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new rt(f,d),p=new Rh(-1,1,1,-1,0,1),v=null,S=null,g=!1,m,M=null,I=[],R=!1,P=performance.now();this.setSize=function(T,y){a.setSize(T,y),l!==null&&l.setSize(T,y),c!==null&&c.setSize(T,y);for(let A=0;A<I.length;A++){let B=I[A];B.setSize&&B.setSize(T,y)}},this.setEffects=function(T){I=T,R=I.length>0&&I[0].isRenderPass===!0;let y=a.width,A=a.height;I.length>0&&l===null&&(l=new Ii(y,A,{type:ur,depthBuffer:!1,stencilBuffer:!1}),c=new Ii(y,A,{type:ur,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&I.some(k=>k.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&h===null&&(h=new Xr(y,A),s===!0&&(h.format=Ir,h.type=sa)),a.dispose(),a.depthTexture=B?h:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let k=0;k<I.length;k++){let O=I[k];O.setSize&&O.setSize(y,A),B&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(h)}},this.begin=function(T,y){if(g||T.toneMapping===Rr&&I.length===0)return!1;if(M=y,y!==null){let A=y.width,B=y.height;(a.width!==A||a.height!==B)&&this.setSize(A,B)}return R===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=Rr,!0},this.hasRenderPass=function(){return R},this.end=function(T){T.toneMapping=m,g=!0;let y=performance.now(),A=(y-P)/1e3;P=y;let B=a,k=l;for(let O=0;O<I.length;O++){let J=I[O];J.enabled!==!1&&(J.render(T,k,B,A),J.needsSwap!==!1&&(B=k,k=k===l?c:l))}if(v!==T.outputColorSpace||S!==T.toneMapping){v=T.outputColorSpace,S=T.toneMapping,d.defines={},Mt.getTransfer(v)===Vt&&(d.defines.SRGB_TRANSFER="");let O=Fw[S];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,T.setRenderTarget(M),T.render(u,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}var Wg=new Gn,qg=new Xr(1,1),Xg=new fl(1),Yg=new sl,Zg=new ph,Jg=new ul,Sg=[],Mg=[],Tg=new Float32Array(16),Ag=new Float32Array(9),Eg=new Float32Array(4);function bo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Sg[r];if(s===void 0&&(s=new Float32Array(r),Sg[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(s,l)}return s}function Cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function In(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bu(n,e){let t=Mg[e];t===void 0&&(t=new Int32Array(e),Mg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Bw(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2fv(this.addr,e),In(t,e)}}function Vw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;n.uniform3fv(this.addr,e),In(t,e)}}function Gw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4fv(this.addr,e),In(t,e)}}function Hw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;Eg.set(i),n.uniformMatrix2fv(this.addr,!1,Eg),In(t,i)}}function Ww(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;Ag.set(i),n.uniformMatrix3fv(this.addr,!1,Ag),In(t,i)}}function qw(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,i))return;Tg.set(i),n.uniformMatrix4fv(this.addr,!1,Tg),In(t,i)}}function Xw(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2iv(this.addr,e),In(t,e)}}function Zw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3iv(this.addr,e),In(t,e)}}function Jw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4iv(this.addr,e),In(t,e)}}function $w(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Kw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;n.uniform2uiv(this.addr,e),In(t,e)}}function jw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;n.uniform3uiv(this.addr,e),In(t,e)}}function Qw(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;n.uniform4uiv(this.addr,e),In(t,e)}}function wu(n){return n.version===0&&(n.compareFunction=Jd,n.needsUpdate=!0),n}function eS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=wu(qg):s=Wg,t.setTexture2D(e||s,r)}function tS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Zg,r)}function nS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=wu(Xg):s=Jg,t.setTextureCube(e||s,r)}function iS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Yg,r)}function rS(n){switch(n){case 5126:return Bw;case 35664:return zw;case 35665:return Vw;case 35666:return Gw;case 35674:return Hw;case 35675:return Ww;case 35676:return qw;case 5124:case 35670:return Xw;case 35667:case 35671:return Yw;case 35668:case 35672:return Zw;case 35669:case 35673:return Jw;case 5125:return $w;case 36294:return Kw;case 36295:return jw;case 36296:return Qw;case 35678:case 36198:case 36298:case 36306:case 35682:return eS;case 35679:case 36299:case 36307:return tS;case 35680:case 36300:case 36308:case 36293:return nS;case 36289:case 36303:case 36311:case 36292:return iS}}function sS(n,e){n.uniform1fv(this.addr,e)}function aS(n,e){let t=bo(e,this.size,2);n.uniform2fv(this.addr,t)}function oS(n,e){let t=bo(e,this.size,3);n.uniform3fv(this.addr,t)}function lS(n,e){let t=bo(e,this.size,4);n.uniform4fv(this.addr,t)}function cS(n,e){let t=bo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function hS(n,e){let t=bo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uS(n,e){let t=bo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fS(n,e){n.uniform1iv(this.addr,e)}function dS(n,e){n.uniform2iv(this.addr,e)}function pS(n,e){n.uniform3iv(this.addr,e)}function mS(n,e){n.uniform4iv(this.addr,e)}function gS(n,e){n.uniform1uiv(this.addr,e)}function vS(n,e){n.uniform2uiv(this.addr,e)}function xS(n,e){n.uniform3uiv(this.addr,e)}function yS(n,e){n.uniform4uiv(this.addr,e)}function _S(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=wu(qg):a=Wg;for(let l=0;l!==r;++l)t.setTexture2D(e[l]||a,s[l])}function bS(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Zg,s[a])}function wS(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wu(Xg):a=Jg;for(let l=0;l!==r;++l)t.setTextureCube(e[l]||a,s[l])}function SS(n,e,t){let i=this.cache,r=e.length,s=bu(t,r);Cn(i,s)||(n.uniform1iv(this.addr,s),In(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Yg,s[a])}function MS(n){switch(n){case 5126:return sS;case 35664:return aS;case 35665:return oS;case 35666:return lS;case 35674:return cS;case 35675:return hS;case 35676:return uS;case 5124:case 35670:return fS;case 35667:case 35671:return dS;case 35668:case 35672:return pS;case 35669:case 35673:return mS;case 5125:return gS;case 36294:return vS;case 36295:return xS;case 36296:return yS;case 35678:case 36198:case 36298:case 36306:case 35682:return _S;case 35679:case 36299:case 36307:return bS;case 35680:case 36300:case 36308:case 36293:return wS;case 36289:case 36303:case 36311:case 36292:return SS}}var hp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rS(t.type)}},up=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=MS(t.type)}},fp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(e,t[l.id],i)}}},op=/(\w+)(\])?(\[|\.)?/g;function Rg(n,e){n.seq.push(e),n.map[e.id]=e}function TS(n,e,t){let i=n.name,r=i.length;for(op.lastIndex=0;;){let s=op.exec(i),a=op.lastIndex,l=s[1],c=s[2]==="]",h=s[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){Rg(t,h===void 0?new hp(l,n,e):new up(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new fp(l),Rg(t,d)),t=d}}}var yo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);TS(l,c,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Cg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var AS=37297,ES=0;function RS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var Ig=new it;function CS(n){Mt._getMatrix(Ig,Mt.workingColorSpace,n);let e=`mat3( ${Ig.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(n)){case nl:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Pg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+RS(n.getShaderSource(e),l)}else return s}function IS(n,e){let t=CS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var PS={[Id]:"Linear",[Pd]:"Reinhard",[Ld]:"Cineon",[Dd]:"ACESFilmic",[kd]:"AgX",[Ud]:"Neutral",[Nd]:"Custom"};function LS(n,e){let t=PS[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gu=new V;function DS(){Mt.getLuminanceCoefficients(gu);let n=gu.x.toFixed(4),e=gu.y.toFixed(4),t=gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cl).join(`
`)}function kS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function US(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Cl(n){return n!==""}function Lg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var FS=/^[ \t]*#include +<([\w\d./]+)>/gm;function dp(n){return n.replace(FS,OS)}function OS(n,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return dp(t)}var BS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ng(n){return n.replace(BS,zS)}function zS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var VS={[xl]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function GS(n){return VS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HS={[As]:"ENVMAP_MODE_REFRACTION"};function WS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":HS[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qS={[Cd]:"ENVMAP_BLENDING_MULTIPLY",[Q0]:"ENVMAP_BLENDING_MIX",[eg]:"ENVMAP_BLENDING_ADD"};function XS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qS[n.combine]||"ENVMAP_BLENDING_NONE"}function YS(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,l=t.fragmentShader,c=GS(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=WS(t),d=XS(t),u=NS(t),p=kS(s),v=r.createProgram(),S,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cl).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Cl).join(`
`),g.length>0&&(g+=`
`)):(S=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cl).join(`
`),g=[kg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rr?"#define TONE_MAPPING":"",t.toneMapping!==Rr?_t.tonemapping_pars_fragment:"",t.toneMapping!==Rr?LS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,IS("linearToOutputTexel",t.outputColorSpace),DS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cl).join(`
`)),a=dp(a),a=Lg(a,t),a=Dg(a,t),l=dp(l),l=Lg(l,t),l=Dg(l,t),a=Ng(a),l=Ng(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",t.glslVersion===Rs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+S+a,I=m+g+l,R=Cg(r,r.VERTEX_SHADER,M),P=Cg(r,r.FRAGMENT_SHADER,I);r.attachShader(v,R),r.attachShader(v,P),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(k){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(v)||"",J=r.getShaderInfoLog(R)||"",z=r.getShaderInfoLog(P)||"",q=O.trim(),K=J.trim(),ie=z.trim(),X=!0,ae=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,P);else{let $=Pg(r,R,"vertex"),oe=Pg(r,P,"fragment");Ke("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+q+`
`+$+`
`+oe)}else q!==""?nt("WebGLProgram: Program Info Log:",q):(K===""||ie==="")&&(ae=!1);ae&&(k.diagnostics={runnable:X,programLog:q,vertexShader:{log:K,prefix:S},fragmentShader:{log:ie,prefix:g}})}r.deleteShader(R),r.deleteShader(P),y=new yo(r,v),A=US(r,v)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let A;this.getAttributes=function(){return A===void 0&&T(this),A};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(v,AS)),B},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ES++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=P,this}var ZS=0,pp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new mp(e),t.set(e,i)),i}},mp=class{constructor(e){this.id=ZS++,this.code=e,this.usedTimes=0}};function JS(n){return n===Es||n===Tl||n===Al}function $S(n,e,t,i,r,s){let a=new co,l=new pp,c=new Set,h=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function v(y,A,B,k,O,J){let z=k.fog,q=O.geometry,K=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,ie=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,X=e.get(y.envMap||K,ie),ae=u[y.type],$=i.precision;y.precision!==null&&($=i.getMaxPrecision(y.precision),$!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",$,"instead."));let oe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Le=oe!==void 0?oe.length:0,Fe=0;q.morphAttributes.position!==void 0&&(Fe=1),q.morphAttributes.normal!==void 0&&(Fe=2),q.morphAttributes.color!==void 0&&(Fe=3);let ht,ne,we,Oe;if(ae){let Ie=Lr[ae];ht=Ie.vertexShader,ne=Ie.fragmentShader}else{ht=y.vertexShader,ne=y.fragmentShader;let Ie=l.getVertexShaderStage(y),yt=l.getFragmentShaderStage(y);l.update(y,Ie,yt),we=Ie.id,Oe=yt.id}let Ye=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),at=O.isInstancedMesh===!0,dn=O.isBatchedMesh===!0,$e=!!y.map,Ut=!!y.matcap,Wt=!!X,Et=Wt&&X.isPMREMTexture===!0,Bn=!!y.aoMap,pn=!!y.lightMap,Bi=!!y.bumpMap&&y.wireframe===!1,en=!!y.normalMap,nr=!!y.displacementMap,zn=!!y.emissiveMap,Ai=!!y.metalnessMap,zi=!!y.roughnessMap,Vi=y.anisotropy>0,F=y.clearcoat>0,Gi=y.diffuseRoughness>0,tn=y.dispersion>0,nn=y.retroreflectivity>0,xe=y.iridescence>0,En=y.sheen>0,je=y.transmission>0,ot=Vi&&!!y.anisotropyMap,C=F&&!!y.clearcoatMap,b=F&&!!y.clearcoatNormalMap,G=F&&!!y.clearcoatRoughnessMap,ce=Gi&&!!y.diffuseRoughnessMap,re=xe&&!!y.iridescenceMap,ge=xe&&!!y.iridescenceThicknessMap,ye=En&&!!y.sheenColorMap,Q=En&&!!y.sheenRoughnessMap,te=!!y.specularMap,ve=!!y.specularColorMap,Be=!!y.specularIntensityMap,N=je&&!!y.transmissionMap,j=je&&!!y.thicknessMap,he=!!y.gradientMap,me=!!y.alphaMap,Me=y.alphaTest>0,Ce=!!y.alphaHash,Qe=!!y.extensions,ue=Rr;y.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(ue=n.toneMapping);let vt=Et?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Xe={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:ht,fragmentShader:ne,defines:y.defines,customVertexShaderID:we,customFragmentShaderID:Oe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:$,batching:dn,batchingColor:dn&&O._colorsTexture!==null,instancing:at,instancingColor:at&&O.instanceColor!==null,instancingMorph:at&&O.morphTexture!==null,outputColorSpace:Ye===null?n.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:$e,matcap:Ut,envMap:Wt,envMapMode:Wt&&X.mapping,envMapPMREM:Et,envMapMaxLod:Et?vt.length-1:null,envMapSize:Et?vt[0].width:null,aoMap:Bn,lightMap:pn,bumpMap:Bi,normalMap:en,displacementMap:nr,emissiveMap:zn,normalMapObjectSpace:en&&y.normalMapType===ig,normalMapTangentSpace:en&&y.normalMapType===Xd,packedNormalMap:en&&y.normalMapType===Xd&&JS(y.normalMap.format),metalnessMap:Ai,roughnessMap:zi,anisotropy:Vi,anisotropyMap:ot,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:G,diffuseRoughness:Gi,diffuseRoughnessMap:ce,dispersion:tn,retroreflection:nn,iridescence:xe,iridescenceMap:re,iridescenceThicknessMap:ge,sheen:En,sheenColorMap:ye,sheenRoughnessMap:Q,specularMap:te,specularColorMap:ve,specularIntensityMap:Be,transmission:je,transmissionMap:N,thicknessMap:j,gradientMap:he,opaque:y.transparent===!1&&y.blending===vo&&y.alphaToCoverage===!1,alphaMap:me,alphaTest:Me,alphaHash:Ce,combine:y.combine,mapUv:$e&&p(y.map.channel),aoMapUv:Bn&&p(y.aoMap.channel),lightMapUv:pn&&p(y.lightMap.channel),bumpMapUv:Bi&&p(y.bumpMap.channel),normalMapUv:en&&p(y.normalMap.channel),displacementMapUv:nr&&p(y.displacementMap.channel),emissiveMapUv:zn&&p(y.emissiveMap.channel),metalnessMapUv:Ai&&p(y.metalnessMap.channel),roughnessMapUv:zi&&p(y.roughnessMap.channel),anisotropyMapUv:ot&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:re&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(y.sheenRoughnessMap.channel),specularMapUv:te&&p(y.specularMap.channel),specularColorMapUv:ve&&p(y.specularColorMap.channel),specularIntensityMapUv:Be&&p(y.specularIntensityMap.channel),transmissionMapUv:N&&p(y.transmissionMap.channel),thicknessMapUv:j&&p(y.thicknessMap.channel),alphaMapUv:me&&p(y.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(en||Vi),vertexNormals:!!q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&($e||me),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||q.attributes.normal===void 0&&en===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:Fe,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ue,decodeVideoTexture:$e&&y.map.isVideoTexture===!0&&Mt.getTransfer(y.map.colorSpace)===Vt,decodeVideoTextureEmissive:zn&&y.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(y.emissiveMap.colorSpace)===Vt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===oi,flipSided:y.side===ai,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||dn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=c.has(1),Xe.vertexUv2s=c.has(2),Xe.vertexUv3s=c.has(3),c.clear(),Xe}function S(y){let A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)A.push(B),A.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(g(A,y),m(A,y)),A.push(y.customProgramCacheKey),A.join()}function g(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapPMREM),y.push(A.envMapMaxLod),y.push(A.envMapSize),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.diffuseRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.numSunLights),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numSunLightShadows),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbeGrids),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function m(y,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let A=u[y.type],B;if(A){let k=Lr[A];B=gg.clone(k.uniforms)}else B=y.uniforms;return B}function I(y,A){let B=f.get(A);return B!==void 0?++B.usedTimes:(B=new YS(n,A,y,r),h.push(B),f.set(A,B)),B}function R(y){if(--y.usedTimes===0){let A=h.indexOf(y);h[A]=h[h.length-1],h.pop(),f.delete(y.cacheKey),y.destroy()}}function P(y){l.remove(y)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:S,getUniforms:M,acquireProgram:I,releaseProgram:R,releaseShaderCache:P,programs:h,dispose:T}}function KS(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function r(a,l,c){n.get(a)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function jS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ug(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,v,S,g,m){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:m},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=v,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=g,M.group=m),e++,M}function c(u,p,v,S,g,m,M){M.reversedDepth===!0&&(g=-g);let I=l(u,p,v,S,g,m);v.transmission>0?i.push(I):v.transparent===!0?r.push(I):t.push(I)}function h(u,p,v,S,g,m){let M=l(u,p,v,S,g,m);v.transmission>0?i.unshift(M):v.transparent===!0?r.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||jS),i.length>1&&i.sort(p||Ug),r.length>1&&r.sort(p||Ug)}function d(){for(let u=e,p=n.length;u<p;u++){let v=n[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:h,finish:d,sort:f}}function QS(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new Fg,n.set(i,[a])):r>=s.length?(a=new Fg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function eM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Nt};break;case"SpotLight":t={position:new V,direction:new V,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":t={color:new Nt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function tM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var nM=0;function iM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rM(n){let e=new eM,t=tM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Ot,a=new Ot;function l(h){let f=0,d=0,u=0,p=0,v=0,S=0,g=0,m=0,M=0,I=0,R=0,P=0,T=0,y=0,A=0,B=0;h.sort(iM);for(let O=0,J=h.length;O<J;O++){let z=h[O],q=z.color,K=z.intensity,ie=z.distance,X=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Es?X=z.shadow.map.texture:X=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)f+=q.r*K,d+=q.g*K,u+=q.b*K;else if(z.isSunLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[v]=oe,i.sunShadowMap[v]=X;let Le=$.getViewportCount();for(let Fe=0;Fe<Le;Fe++)i.sunShadowMatrix[S+Fe]=$.getMatrix(Fe),i.sunShadowCascade[S+Fe]=$._cascadeData[Fe];S+=Le,v++}i.sun[p]=ae,p++}else if(z.isDirectionalLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.directionalShadow[g]=oe,i.directionalShadowMap[g]=X,i.directionalShadowMatrix[g]=z.shadow.matrix,P++}i.directional[g]=ae,g++}else if(z.isSpotLight){let ae=e.get(z);ae.position.setFromMatrixPosition(z.matrixWorld),ae.color.copy(q).multiplyScalar(K),ae.distance=ie,ae.coneCos=Math.cos(z.angle),ae.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),ae.decay=z.decay,i.spot[M]=ae;let $=z.shadow;if(z.map&&(i.spotLightMap[A]=z.map,A++,$.updateMatrices(z),z.castShadow&&B++),i.spotLightMatrix[M]=$.matrix,z.castShadow){let oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,i.spotShadow[M]=oe,i.spotShadowMap[M]=X,y++}M++}else if(z.isRectAreaLight){let ae=e.get(z);ae.color.copy(q).multiplyScalar(K),ae.halfWidth.set(z.width*.5,0,0),ae.halfHeight.set(0,z.height*.5,0),i.rectArea[I]=ae,I++}else if(z.isPointLight){let ae=e.get(z);if(ae.color.copy(z.color).multiplyScalar(z.intensity),ae.distance=z.distance,ae.decay=z.decay,z.castShadow){let $=z.shadow,oe=t.get(z);oe.shadowIntensity=$.intensity,oe.shadowBias=$.bias,oe.shadowNormalBias=$.normalBias,oe.shadowRadius=$.radius,oe.shadowMapSize=$.mapSize,oe.shadowCameraNear=$.camera.near,oe.shadowCameraFar=$.camera.far,i.pointShadow[m]=oe,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=z.shadow.matrix,T++}i.point[m]=ae,m++}else if(z.isHemisphereLight){let ae=e.get(z);ae.skyColor.copy(z.color).multiplyScalar(K),ae.groundColor.copy(z.groundColor).multiplyScalar(K),i.hemi[R]=ae,R++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let k=i.hash;(k.sunLength!==p||k.directionalLength!==g||k.pointLength!==m||k.spotLength!==M||k.rectAreaLength!==I||k.hemiLength!==R||k.numSunShadows!==v||k.numDirectionalShadows!==P||k.numPointShadows!==T||k.numSpotShadows!==y||k.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=g,i.spot.length=M,i.rectArea.length=I,i.point.length=m,i.hemi.length=R,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+A-B,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=B,k.sunLength=p,k.directionalLength=g,k.pointLength=m,k.spotLength=M,k.rectAreaLength=I,k.hemiLength=R,k.numSunShadows=v,k.numDirectionalShadows=P,k.numPointShadows=T,k.numSpotShadows=y,k.numSpotMaps=A,i.version=nM++)}function c(h,f){let d=0,u=0,p=0,v=0,S=0,g=0,m=f.matrixWorldInverse;for(let M=0,I=h.length;M<I;M++){let R=h[M];if(R.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),d++}else if(R.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),u++}else if(R.isSpotLight){let P=i.spot[v];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),v++}else if(R.isRectAreaLight){let P=i.rectArea[S];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),a.identity(),s.copy(R.matrixWorld),s.premultiply(m),a.extractRotation(s),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(R.isPointLight){let P=i.point[p];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),p++}else if(R.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:i}}function Og(n){let e=new rM(n),t=[],i=[],r=[];function s(d){f.camera=d,t.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):t.push(d)}function l(d){i.push(d)}function c(){e.setup(t),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function h(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:f,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function sM(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),l;return a===void 0?(l=new Og(n),e.set(r,[l])):s>=a.length?(l=new Og(n),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var aM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oM=`uniform sampler2D shadow_pass;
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
}`,lM=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],cM=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Bg=new Ot,Rl=new V,lp=new V;function hM(n,e,t){let i=new ta,r=new Tt,s=new Tt,a=new jt,l=new gh,c=new vh,h={},f=t.maxTextureSize,d={[Ts]:ai,[ai]:Ts,[oi]:oi},u=new Er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:aM,fragmentShader:oM}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new mi;v.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new rt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let m=this.type;this.render=function(T,y,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===N0&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xl);let B=n.getRenderTarget(),k=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),J=n.state;J.setBlending(na),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let z=m!==this.type;z&&y.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(K=>K.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,K=T.length;q<K;q++){let ie=T[q],X=ie.shadow;if(X===void 0){nt("WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ae=X.getFrameExtents();r.multiply(ae),s.copy(X.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/ae.x),r.x=s.x*ae.x,X.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/ae.y),r.y=s.y*ae.y,X.mapSize.y=s.y));let $=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=$,X.map===null||z===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===go){if(ie.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ii(r.x,r.y,{format:Es,type:ur,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),X.map.texture.name=ie.name+".shadowMap",X.map.depthTexture=new Xr(r.x,r.y,Xi),X.map.depthTexture.name=ie.name+".shadowMapDepth",X.map.depthTexture.format=Mr,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn}else ie.isPointLight?(X.map=new Il(r.x),X.map.depthTexture=new fl(r.x,hr)):(X.map=new Ii(r.x,r.y),X.map.depthTexture=new Xr(r.x,r.y,hr)),X.map.depthTexture.name=ie.name+".shadowMap",X.map.depthTexture.format=Mr,this.type===xl?(X.map.depthTexture.compareFunction=$?Zd:Yd,X.map.depthTexture.minFilter=Vn,X.map.depthTexture.magFilter=Vn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=cn,X.map.depthTexture.magFilter=cn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let oe=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ie.isPointLight!==!0&&X.updateMatrices(ie,A);let Le=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:A.layers;for(let Fe=0;Fe<oe;Fe++){let ht=X.getCamera(Fe);if(ie.isPointLight){let ne=X.camera,we=X.matrix,Oe=ie.distance||ne.far;Oe!==ne.far&&(ne.far=Oe,ne.updateProjectionMatrix()),Rl.setFromMatrixPosition(ie.matrixWorld),ne.position.copy(Rl),lp.copy(ne.position),lp.add(lM[Fe]),ne.up.copy(cM[Fe]),ne.lookAt(lp),ne.updateMatrixWorld(),we.makeTranslation(-Rl.x,-Rl.y,-Rl.z),Bg.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Bg,ne.coordinateSystem,ne.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Fe),n.clear();else{Fe===0&&(n.setRenderTarget(X.map),n.clear());let ne=X.getViewport(Fe);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),J.viewport(a)}i=X.getFrustum(Fe),R(y,A,ht,ie,Le,this.type)}X.isPointLightShadow!==!0&&this.type===go&&M(X,A),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(B,k,O)};function M(T,y){let A=e.update(S);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ii(r.x,r.y,{format:Es,type:ur}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,A,u,S,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,A,p,S,null)}function I(T,y,A,B){let k=null,O=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)k=O;else if(k=A.isPointLight===!0?c:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let J=k.uuid,z=y.uuid,q=h[J];q===void 0&&(q={},h[J]=q);let K=q[z];K===void 0&&(K=k.clone(),q[z]=K,y.addEventListener("dispose",P)),k=K}if(k.visible=y.visible,k.wireframe=y.wireframe,B===go?k.side=y.shadowSide!==null?y.shadowSide:y.side:k.side=y.shadowSide!==null?y.shadowSide:d[y.side],k.alphaMap=y.alphaMap,k.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,k.map=y.map,k.clipShadows=y.clipShadows,k.clippingPlanes=y.clippingPlanes,k.clipIntersection=y.clipIntersection,k.displacementMap=y.displacementMap,k.displacementScale=y.displacementScale,k.displacementBias=y.displacementBias,k.wireframeLinewidth=y.wireframeLinewidth,k.linewidth=y.linewidth,A.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let J=n.properties.get(k);J.light=A}return k}function R(T,y,A,B,k,O){if(T.visible===!1)return;if(T.layers.test(k)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===go)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let q=e.update(T),K=T.material;if(Array.isArray(K)){let ie=q.groups;for(let X=0,ae=ie.length;X<ae;X++){let $=ie[X],oe=K[$.materialIndex];if(oe&&oe.visible){let Le=I(T,oe,B,O);T.onBeforeShadow(n,T,y,A,q,Le,$),n.renderBufferDirect(A,null,q,Le,T,$),T.onAfterShadow(n,T,y,A,q,Le,$)}}}else if(K.visible){let ie=I(T,K,B,O);T.onBeforeShadow(n,T,y,A,q,ie,null),n.renderBufferDirect(A,null,q,ie,T,null),T.onAfterShadow(n,T,y,A,q,ie,null)}}let z=T.children;for(let q=0,K=z.length;q<K;q++)R(z[q],y,A,B,k,O)}function P(T){T.target.removeEventListener("dispose",P);for(let A in h){let B=h[A],k=T.target.uuid;k in B&&(B[k].dispose(),delete B[k])}}}function uM(n,e){function t(){let N=!1,j=new jt,he=null,me=new jt(0,0,0,0);return{setMask:function(Me){he!==Me&&!N&&(n.colorMask(Me,Me,Me,Me),he=Me)},setLocked:function(Me){N=Me},setClear:function(Me,Ce,Qe,ue,vt){vt===!0&&(Me*=ue,Ce*=ue,Qe*=ue),j.set(Me,Ce,Qe,ue),me.equals(j)===!1&&(n.clearColor(Me,Ce,Qe,ue),me.copy(j))},reset:function(){N=!1,he=null,me.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,he=null,me=null,Me=null;return{setReversed:function(Ce){if(j!==Ce){let Qe=e.get("EXT_clip_control");Ce?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),j=Ce;let ue=Me;Me=null,this.setClear(ue)}},getReversed:function(){return j},setTest:function(Ce){Ce?Ae(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(Ce){he!==Ce&&!N&&(n.depthMask(Ce),he=Ce)},setFunc:function(Ce){if(j&&(Ce=pg[Ce]),me!==Ce){switch(Ce){case nh:n.depthFunc(n.NEVER);break;case ih:n.depthFunc(n.ALWAYS);break;case rh:n.depthFunc(n.LESS);break;case so:n.depthFunc(n.LEQUAL);break;case sh:n.depthFunc(n.EQUAL);break;case ah:n.depthFunc(n.GEQUAL);break;case oh:n.depthFunc(n.GREATER);break;case lh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ce}},setLocked:function(Ce){N=Ce},setClear:function(Ce){Me!==Ce&&(Me=Ce,j&&(Ce=1-Ce),n.clearDepth(Ce))},reset:function(){N=!1,he=null,me=null,Me=null,j=!1}}}function r(){let N=!1,j=null,he=null,me=null,Me=null,Ce=null,Qe=null,ue=null,vt=null;return{setTest:function(Xe){N||(Xe?Ae(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(Xe){j!==Xe&&!N&&(n.stencilMask(Xe),j=Xe)},setFunc:function(Xe,Ie,yt){(he!==Xe||me!==Ie||Me!==yt)&&(n.stencilFunc(Xe,Ie,yt),he=Xe,me=Ie,Me=yt)},setOp:function(Xe,Ie,yt){(Ce!==Xe||Qe!==Ie||ue!==yt)&&(n.stencilOp(Xe,Ie,yt),Ce=Xe,Qe=Ie,ue=yt)},setLocked:function(Xe){N=Xe},setClear:function(Xe){vt!==Xe&&(n.clearStencil(Xe),vt=Xe)},reset:function(){N=!1,j=null,he=null,me=null,Me=null,Ce=null,Qe=null,ue=null,vt=null}}}let s=new t,a=new i,l=new r,c={},h=new WeakMap,f={},d={},u={},p=new WeakMap,v=[],S=null,g=!1,m=null,M=null,I=null,R=null,P=null,T=null,y=null,A=new Nt(0,0,0),B=0,k=!1,O=null,J=null,z=null,q=null,K=null,ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),X=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=ae>=2);let oe=null,Le={},Fe=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),ne=new jt().fromArray(Fe),we=new jt().fromArray(ht);function Oe(N,j,he,me){let Me=new Uint8Array(4),Ce=n.createTexture();n.bindTexture(N,Ce),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<he;Qe++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(j+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Ce}let Ye={};Ye[n.TEXTURE_2D]=Oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ye[n.TEXTURE_CUBE_MAP]=Oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[n.TEXTURE_2D_ARRAY]=Oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ye[n.TEXTURE_3D]=Oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ae(n.DEPTH_TEST),a.setFunc(so),en(!1),nr(Md),Ae(n.CULL_FACE),pn(na);function Ae(N){f[N]!==!0&&(n.enable(N),f[N]=!0)}function at(N){f[N]!==!1&&(n.disable(N),f[N]=!1)}function dn(N,j){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[N]===j?!1:(n.bindFramebuffer(N,j),u[N]=j,!0)}function $e(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function Ut(N,j){let he=v,me=!1;if(N){he=p.get(j),he===void 0&&(he=[],p.set(j,he));let Me=N.textures;if(he.length!==Me.length||he[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,Qe=Me.length;Ce<Qe;Ce++)he[Ce]=n.COLOR_ATTACHMENT0+Ce;he.length=Me.length,me=!0}}else he[0]!==n.BACK&&(he[0]=n.BACK,me=!0);me&&n.drawBuffers(he)}function Wt(N){return S!==N?(n.useProgram(N),S=N,!0):!1}let Et={[ra]:n.FUNC_ADD,[U0]:n.FUNC_SUBTRACT,[F0]:n.FUNC_REVERSE_SUBTRACT};Et[O0]=n.MIN,Et[B0]=n.MAX;let Bn={[z0]:n.ZERO,[V0]:n.ONE,[G0]:n.SRC_COLOR,[Ed]:n.SRC_ALPHA,[Z0]:n.SRC_ALPHA_SATURATE,[X0]:n.DST_COLOR,[W0]:n.DST_ALPHA,[H0]:n.ONE_MINUS_SRC_COLOR,[Rd]:n.ONE_MINUS_SRC_ALPHA,[Y0]:n.ONE_MINUS_DST_COLOR,[q0]:n.ONE_MINUS_DST_ALPHA,[J0]:n.CONSTANT_COLOR,[$0]:n.ONE_MINUS_CONSTANT_COLOR,[K0]:n.CONSTANT_ALPHA,[j0]:n.ONE_MINUS_CONSTANT_ALPHA};function pn(N,j,he,me,Me,Ce,Qe,ue,vt,Xe){if(N===na){g===!0&&(at(n.BLEND),g=!1);return}if(g===!1&&(Ae(n.BLEND),g=!0),N!==k0){if(N!==m||Xe!==k){if((M!==ra||P!==ra)&&(n.blendEquation(n.FUNC_ADD),M=ra,P=ra),Xe)switch(N){case vo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFunc(n.ONE,n.ONE);break;case Td:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Ke("WebGLState: Invalid blending: ",N);break}else switch(N){case vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Td:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",N);break}I=null,R=null,T=null,y=null,A.set(0,0,0),B=0,m=N,k=Xe}return}Me=Me||j,Ce=Ce||he,Qe=Qe||me,(j!==M||Me!==P)&&(n.blendEquationSeparate(Et[j],Et[Me]),M=j,P=Me),(he!==I||me!==R||Ce!==T||Qe!==y)&&(n.blendFuncSeparate(Bn[he],Bn[me],Bn[Ce],Bn[Qe]),I=he,R=me,T=Ce,y=Qe),(ue.equals(A)===!1||vt!==B)&&(n.blendColor(ue.r,ue.g,ue.b,vt),A.copy(ue),B=vt),m=N,k=!1}function Bi(N,j){N.side===oi?at(n.CULL_FACE):Ae(n.CULL_FACE);let he=N.side===ai;j&&(he=!he),en(he),N.blending===vo&&N.transparent===!1?pn(na):pn(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);let me=N.stencilWrite;l.setTest(me),me&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ai(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ae(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function en(N){O!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),O=N)}function nr(N){N!==L0?(Ae(n.CULL_FACE),N!==J&&(N===Md?n.cullFace(n.BACK):N===D0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),J=N}function zn(N){N!==z&&(X&&n.lineWidth(N),z=N)}function Ai(N,j,he){N?(Ae(n.POLYGON_OFFSET_FILL),(q!==j||K!==he)&&(q=j,K=he,a.getReversed()&&(j=-j,he=-he),n.polygonOffset(j,he))):at(n.POLYGON_OFFSET_FILL)}function zi(N){N?Ae(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function Vi(N){N===void 0&&(N=n.TEXTURE0+ie-1),oe!==N&&(n.activeTexture(N),oe=N)}function F(N,j,he){he===void 0&&(oe===null?he=n.TEXTURE0+ie-1:he=oe);let me=Le[he];me===void 0&&(me={type:void 0,texture:void 0},Le[he]=me),(me.type!==N||me.texture!==j)&&(oe!==he&&(n.activeTexture(he),oe=he),n.bindTexture(N,j||Ye[N]),me.type=N,me.texture=j)}function Gi(){let N=Le[oe];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tn(){try{n.compressedTexImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function nn(){try{n.compressedTexImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function xe(){try{n.texSubImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function En(){try{n.texSubImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function C(){try{n.texStorage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function b(){try{n.texStorage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function G(){try{n.texImage2D(...arguments)}catch(N){Ke("WebGLState:",N)}}function ce(){try{n.texImage3D(...arguments)}catch(N){Ke("WebGLState:",N)}}function re(N){return d[N]!==void 0?d[N]:n.getParameter(N)}function ge(N,j){d[N]!==j&&(n.pixelStorei(N,j),d[N]=j)}function ye(N){ne.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ne.copy(N))}function Q(N){we.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),we.copy(N))}function te(N,j){let he=h.get(j);he===void 0&&(he=new WeakMap,h.set(j,he));let me=he.get(N);me===void 0&&(me=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,me,me),he.set(N,me))}function ve(N,j,he){let Me=h.get(j).get(N);c[Me]!==he&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,he),c[Me]=he)}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},oe=null,Le={},u={},c={},p=new WeakMap,v=[],S=null,g=!1,m=null,M=null,I=null,R=null,P=null,T=null,y=null,A=new Nt(0,0,0),B=0,k=!1,O=null,J=null,z=null,q=null,K=null,ne.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Ae,disable:at,bindFramebuffer:dn,getBoundFramebuffer:$e,drawBuffers:Ut,useProgram:Wt,setBlending:pn,setMaterial:Bi,setFlipSided:en,setCullFace:nr,setLineWidth:zn,setPolygonOffset:Ai,setScissorTest:zi,activeTexture:Vi,bindTexture:F,unbindTexture:Gi,compressedTexImage2D:tn,compressedTexImage3D:nn,texImage2D:G,texImage3D:ce,pixelStorei:ge,getParameter:re,updateUBOMapping:te,uniformBlockBinding:ve,texStorage2D:C,texStorage3D:b,texSubImage2D:xe,texSubImage3D:En,compressedTexSubImage2D:je,compressedTexSubImage3D:ot,scissor:ye,viewport:Q,reset:Be}}function fM(n,e,t,i,r,s,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,f=new WeakMap,d=new Set,u,p=new WeakMap,v=new Set,S=new FinalizationRegistry(C=>v.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return g?new OffscreenCanvas(C,b):rl("canvas")}function M(C,b,G){let ce=1,re=ot(C);if((re.width>G||re.height>G)&&(ce=G/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ge=Math.floor(ce*re.width),ye=Math.floor(ce*re.height);u===void 0&&(u=m(ge,ye));let Q=b?m(ge,ye):u;return Q.width=ge,Q.height=ye,Q.getContext("2d").drawImage(C,0,0,ge,ye),nt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+ye+")."),Q}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),C;return C}function I(C){return C.type===Xi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function R(C){n.generateMipmap(C)}function P(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(C,b,G,ce,re,ge=!1){if(C!==null){if(n[C]!==void 0)return n[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ye;ce&&(ye=e.get("EXT_texture_norm16"),ye||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&ye&&(Q=ye.R16_EXT),G===n.SHORT&&ye&&(Q=ye.R16_SNORM_EXT)),b===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),b===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&ye&&(Q=ye.RG16_EXT),G===n.SHORT&&ye&&(Q=ye.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),b===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),b===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),b===n.RGB&&(G===n.UNSIGNED_SHORT&&ye&&(Q=ye.RGB16_EXT),G===n.SHORT&&ye&&(Q=ye.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),b===n.RGBA){let te=ge?nl:Mt.getTransfer(re);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=te===Vt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ye&&(Q=ye.RGBA16_EXT),G===n.SHORT&&ye&&(Q=ye.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(C,b){let G;return C?b===null||b===hr||b===sa?G=n.DEPTH24_STENCIL8:b===Xi?G=n.DEPTH32F_STENCIL8:b===xo&&(G=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===hr||b===sa?G=n.DEPTH_COMPONENT24:b===Xi?G=n.DEPTH_COMPONENT32F:b===xo&&(G=n.DEPTH_COMPONENT16),G}function A(C,b){return I(C)===!0||C.isFramebufferTexture&&C.minFilter!==cn&&C.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function B(C){let b=new WeakRef(C);i.get(C).__ref=b,v.add(b),S.register(C,b,b)}function k(C){let b=i.get(C).__ref;b!==void 0&&(v.delete(b),S.unregister(b))}function O(C){z(C.target)}function J(C){q(C.target)}function z(C){C.removeEventListener("dispose",O),k(C),ie(C),C.isVideoTexture&&f.delete(C),C.isHTMLTexture&&d.delete(C)}function q(C){C.removeEventListener("dispose",J),k(C),ae(C)}function K(){for(let C of v){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?q(b):z(b))}v.clear(),d.clear()}function ie(C){let b=i.get(C);if(b.__webglInit===void 0)return;let G=C.source,ce=p.get(G);if(ce){let re=ce[b.__cacheKey];re.usedTimes--,re.usedTimes===0&&X(C),Object.keys(ce).length===0&&p.delete(G)}i.remove(C)}function X(C){let b=i.get(C);n.deleteTexture(b.__webglTexture);let G=C.source,ce=p.get(G);delete ce[b.__cacheKey],a.memory.textures--}function ae(C){let b=i.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let G=C.depthTexture;if(G&&G.renderTarget===C&&z(G),C.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(b.__webglFramebuffer[re]))for(let ge=0;ge<b.__webglFramebuffer[re].length;ge++)n.deleteFramebuffer(b.__webglFramebuffer[re][ge]);else n.deleteFramebuffer(b.__webglFramebuffer[re]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[re])}else{if(Array.isArray(b.__webglFramebuffer))for(let re=0;re<b.__webglFramebuffer.length;re++)n.deleteFramebuffer(b.__webglFramebuffer[re]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let re=0;re<b.__webglColorRenderbuffer.length;re++)b.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[re]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ce=C.textures;for(let re=0,ge=ce.length;re<ge;re++){let ye=i.get(ce[re]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(ce[re])}i.remove(C)}let $=0;function oe(){$=0}function Le(){return $}function Fe(C){$=C}function ht(){let C=$;return C>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),$+=1,C}function ne(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function we(C,b){let G=i.get(C);if(C.isVideoTexture&&En(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&G.__version!==C.version){let ce=C.image;if(ce===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{pn(G,C,b);return}}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+b)}function Oe(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){pn(G,C,b);return}else C.isExternalTexture&&(G.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+b)}function Ye(C,b){let G=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&G.__version!==C.version){pn(G,C,b);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+b)}function Ae(C,b){let G=i.get(C);if(C.version>0&&G.__version!==C.version){Bi(G,C,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+b)}let at={[ao]:n.REPEAT,[wr]:n.CLAMP_TO_EDGE,[ch]:n.MIRRORED_REPEAT},dn={[cn]:n.NEAREST,[Ph]:n.NEAREST_MIPMAP_NEAREST,[Od]:n.NEAREST_MIPMAP_LINEAR,[Vn]:n.LINEAR,[tg]:n.LINEAR_MIPMAP_NEAREST,[Cr]:n.LINEAR_MIPMAP_LINEAR},$e={[sg]:n.NEVER,[Jd]:n.ALWAYS,[ag]:n.LESS,[Yd]:n.LEQUAL,[og]:n.EQUAL,[Zd]:n.GEQUAL,[lg]:n.GREATER,[cg]:n.NOTEQUAL};function Ut(C,b){let G=b.magFilter,ce=b.minFilter;if(b.type===Xi&&b.format!==Mr&&b.format!==Ir&&e.has("OES_texture_float_linear")===!1&&((G!==cn||ce!==cn&&ce!==Ph)&&Sr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=cn,ce=ce!==cn&&ce!==Vn&&b.mipmaps.length>0?Ph:cn),n.texParameteri(C,n.TEXTURE_WRAP_S,at[b.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,at[b.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,at[b.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,dn[G]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,dn[ce]),b.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,$e[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==Od&&b.minFilter!==Cr||b.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Wt(C,b){let G=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",O),B(b));let ce=b.source,re=p.get(ce);re===void 0&&(re={},p.set(ce,re));let ge=ne(b);if(ge!==C.__cacheKey){re[ge]===void 0&&(re[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),re[ge].usedTimes++;let ye=re[C.__cacheKey];ye!==void 0&&(re[C.__cacheKey].usedTimes--,ye.usedTimes===0&&X(b)),C.__cacheKey=ge,C.__webglTexture=re[ge].texture}return G}function Et(C,b,G){return Math.floor(Math.floor(C/G)/b)}function Bn(C,b,G,ce){let ge=C.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,G,ce,b.data);else{ge.sort((Be,N)=>Be.start-N.start);let ye=0;for(let Be=1;Be<ge.length;Be++){let N=ge[ye],j=ge[Be],he=N.start+N.count,me=Et(j.start,b.width,4),Me=Et(N.start,b.width,4);j.start<=he+1&&me===Me&&Et(j.start+j.count-1,b.width,4)===me?N.count=Math.max(N.count,j.start+j.count-N.start):(++ye,ge[ye]=j)}ge.length=ye+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let Be=0,N=ge.length;Be<N;Be++){let j=ge[Be],he=Math.floor(j.start/4),me=Math.ceil(j.count/4),Me=he%b.width,Ce=Math.floor(he/b.width),Qe=me,ue=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(n.TEXTURE_2D,0,Me,Ce,Qe,ue,G,ce,b.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function pn(C,b,G){let ce=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ce=n.TEXTURE_3D);let re=Wt(C,b),ge=b.source;t.bindTexture(ce,C.__webglTexture,n.TEXTURE0+G);let ye=i.get(ge);if(ge.version!==ye.__version||re===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ue=Mt.getPrimaries(Mt.workingColorSpace),vt=b.colorSpace===Yi?null:Mt.getPrimaries(b.colorSpace),Xe=b.colorSpace===Yi||ue===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let te=M(b.image,!1,r.maxTextureSize);te=je(b,te);let ve=s.convert(b.format,b.colorSpace),Be=s.convert(b.type),N=T(b.internalFormat,ve,Be,b.normalized,b.colorSpace,b.isVideoTexture);Ut(ce,b);let j,he=b.mipmaps,me=b.isVideoTexture!==!0,Me=ye.__version===void 0||re===!0,Ce=ge.dataReady,Qe=A(b,te);if(b.isDepthTexture)N=y(b.format===Ir,b.type),Me&&(me?t.texStorage2D(n.TEXTURE_2D,1,N,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,N,te.width,te.height,0,ve,Be,null));else if(b.isDataTexture)if(he.length>0){me&&Me&&t.texStorage2D(n.TEXTURE_2D,Qe,N,he[0].width,he[0].height);for(let ue=0,vt=he.length;ue<vt;ue++)j=he[ue],me?Ce&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,ve,Be,j.data):t.texImage2D(n.TEXTURE_2D,ue,N,j.width,j.height,0,ve,Be,j.data);b.generateMipmaps=!1}else me?(Me&&t.texStorage2D(n.TEXTURE_2D,Qe,N,te.width,te.height),Ce&&Bn(b,te,ve,Be)):t.texImage2D(n.TEXTURE_2D,0,N,te.width,te.height,0,ve,Be,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,N,he[0].width,he[0].height,te.depth);for(let ue=0,vt=he.length;ue<vt;ue++)if(j=he[ue],b.format!==Di)if(ve!==null)if(me){if(Ce)if(b.layerUpdates.size>0){let Xe=tp(j.width,j.height,b.format,b.type);for(let Ie of b.layerUpdates){let yt=j.data.subarray(Ie*Xe/j.data.BYTES_PER_ELEMENT,(Ie+1)*Xe/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ie,j.width,j.height,1,ve,yt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,ve,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,N,j.width,j.height,te.depth,0,j.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,j.width,j.height,te.depth,ve,Be,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,N,j.width,j.height,te.depth,0,ve,Be,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&Me&&t.texStorage2D(n.TEXTURE_2D,Qe,N,he[0].width,he[0].height);for(let ue=0,vt=he.length;ue<vt;ue++)j=he[ue],b.format!==Di?ve!==null?me?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,ve,j.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,N,j.width,j.height,0,j.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ce&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,j.width,j.height,ve,Be,j.data):t.texImage2D(n.TEXTURE_2D,ue,N,j.width,j.height,0,ve,Be,j.data)}else if(b.isDataArrayTexture)if(me){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,N,te.width,te.height,te.depth),Ce)if(b.layerUpdates.size>0){let ue=tp(te.width,te.height,b.format,b.type);for(let vt of b.layerUpdates){let Xe=te.data.subarray(vt*ue/te.data.BYTES_PER_ELEMENT,(vt+1)*ue/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,vt,te.width,te.height,1,ve,Be,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,Be,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,N,te.width,te.height,te.depth,0,ve,Be,te.data);else if(b.isData3DTexture)me?(Me&&t.texStorage3D(n.TEXTURE_3D,Qe,N,te.width,te.height,te.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,Be,te.data)):t.texImage3D(n.TEXTURE_3D,0,N,te.width,te.height,te.depth,0,ve,Be,te.data);else if(b.isFramebufferTexture){if(Me)if(me)t.texStorage2D(n.TEXTURE_2D,Qe,N,te.width,te.height);else{let ue=te.width,vt=te.height;for(let Xe=0;Xe<Qe;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,N,ue,vt,0,ve,Be,null),ue>>=1,vt>>=1}}else if(b.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ue=n.canvas;if(ue.getAttribute("content")!=="drawable"&&ue.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==ue){ue.appendChild(te),d.add(b),ue.onpaint=yt=>{let Mn=yt.changedElements;for(let ir of d)Mn.includes(ir.image)&&(ir.needsUpdate=!0)},ue.requestPaint();return}let vt;try{vt=ue.getElementImageDefaultSize(te)}catch(yt){if(yt.name!=="InvalidStateError")throw yt;ue.requestPaint();return}let Xe=Math.ceil(vt.width),Ie=Math.ceil(vt.height);if(Xe===0||Ie===0)return;(Me||C.__width!==Xe||C.__height!==Ie)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Xe,Ie,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Xe,C.__height=Ie),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Xe,height:Ie}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(he.length>0){if(me&&Me){let ue=ot(he[0]);t.texStorage2D(n.TEXTURE_2D,Qe,N,ue.width,ue.height)}for(let ue=0,vt=he.length;ue<vt;ue++)j=he[ue],me?Ce&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,ve,Be,j):t.texImage2D(n.TEXTURE_2D,ue,N,ve,Be,j);b.generateMipmaps=!1}else if(me){if(Me){let ue=ot(te);t.texStorage2D(n.TEXTURE_2D,Qe,N,ue.width,ue.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,Be,te)}else t.texImage2D(n.TEXTURE_2D,0,N,ve,Be,te);I(b)&&b.mipmapsAutoUpdate===!0&&R(ce),ye.__version=ge.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Bi(C,b,G){if(b.image.length!==6)return;let ce=Wt(C,b),re=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+G);let ge=i.get(re);if(re.version!==ge.__version||ce===!0){t.activeTexture(n.TEXTURE0+G);let ye=Mt.getPrimaries(Mt.workingColorSpace),Q=b.colorSpace===Yi?null:Mt.getPrimaries(b.colorSpace),te=b.colorSpace===Yi||ye===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,Be=b.image[0]&&b.image[0].isDataTexture,N=[];for(let Ie=0;Ie<6;Ie++)!ve&&!Be?N[Ie]=M(b.image[Ie],!0,r.maxCubemapSize):N[Ie]=Be?b.image[Ie].image:b.image[Ie],N[Ie]=je(b,N[Ie]);let j=N[0],he=s.convert(b.format,b.colorSpace),me=s.convert(b.type),Me=T(b.internalFormat,he,me,b.normalized,b.colorSpace),Ce=b.isVideoTexture!==!0,Qe=ge.__version===void 0||ce===!0,ue=re.dataReady,vt=A(b,j);Ut(n.TEXTURE_CUBE_MAP,b);let Xe;if(b.isDepthTexture){if(Me=y(b.format===Ir,b.type),Qe)if(Ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,j.width,j.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Me,j.width,j.height,0,he,me,null)}else if(ve){Ce&&Qe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Me,j.width,j.height);for(let Ie=0;Ie<6;Ie++){Xe=N[Ie].mipmaps;for(let yt=0;yt<Xe.length;yt++){let Mn=Xe[yt];b.format!==Di?he!==null?Ce?ue&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,0,0,Mn.width,Mn.height,he,Mn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,Me,Mn.width,Mn.height,0,Mn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,0,0,Mn.width,Mn.height,he,me,Mn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt,Me,Mn.width,Mn.height,0,he,me,Mn.data)}}}else{if(Xe=b.mipmaps,Ce&&Qe){Xe.length>0&&vt++;let Ie=ot(N[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Me,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Be){Ce?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,N[Ie].width,N[Ie].height,he,me,N[Ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Me,N[Ie].width,N[Ie].height,0,he,me,N[Ie].data);for(let yt=0;yt<Xe.length;yt++){let ir=Xe[yt].image[Ie].image;Ce?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,0,0,ir.width,ir.height,he,me,ir.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,Me,ir.width,ir.height,0,he,me,ir.data)}}else{Ce?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,he,me,N[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,Me,he,me,N[Ie]);for(let yt=0;yt<Xe.length;yt++){let Mn=Xe[yt];Ce?ue&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,0,0,he,me,Mn.image[Ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,yt+1,Me,he,me,Mn.image[Ie])}}}I(b)&&b.mipmapsAutoUpdate===!0&&R(n.TEXTURE_CUBE_MAP),ge.__version=re.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function en(C,b,G,ce,re,ge){let ye=s.convert(G.format,G.colorSpace),Q=s.convert(G.type),te=T(G.internalFormat,ye,Q,G.normalized,G.colorSpace),ve=i.get(b),Be=i.get(G);if(Be.__renderTarget=b,!ve.__hasExternalTextures){let N=Math.max(1,b.width>>ge),j=Math.max(1,b.height>>ge);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,te,N,j,b.depth,0,ye,Q,null):t.texImage2D(re,ge,te,N,j,0,ye,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),xe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,re,Be.__webglTexture,0,nn(b)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,re,Be.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nr(C,b,G){if(n.bindRenderbuffer(n.RENDERBUFFER,C),b.depthBuffer){let ce=b.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,ge=y(b.stencilBuffer,re),ye=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;xe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(b),ge,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(b),ge,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ge,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,C)}else{let ce=b.textures;for(let re=0;re<ce.length;re++){let ge=ce[re],ye=s.convert(ge.format,ge.colorSpace),Q=s.convert(ge.type),te=T(ge.internalFormat,ye,Q,ge.normalized,ge.colorSpace);xe(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nn(b),te,b.width,b.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,nn(b),te,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,te,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function zn(C,b,G){let ce=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(b.depthTexture);re.__renderTarget=b;let ge=ce?b.depthTexture.image[0]:b.depthTexture.image;(!re.__webglTexture||ge.width!==b.width||ge.height!==b.height)&&(ge.width=b.width,ge.height=b.height,b.depthTexture.needsUpdate=!0),ce?Ae(b.depthTexture,0):we(b.depthTexture,0);let ye=re.__webglTexture,Q=nn(b),te=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,ve=b.depthTexture.format===Ir?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Mr)xe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,te,ye,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,te,ye,0);else if(b.depthTexture.format===Ir)xe(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,te,ye,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ve,te,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ai(C){let b=i.get(C),G=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ce){let re=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),b.__depthDisposeCallback=re}b.__boundDepthTexture=ce}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(G)for(let ce=0;ce<6;ce++)zn(b.__webglFramebuffer[ce],C,ce);else C.texture.mipmaps.length>0?zn(b.__webglFramebuffer[0],C,0):zn(b.__webglFramebuffer,C,0);else if(G){b.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ce]),b.__webglDepthbuffer[ce]===void 0)b.__webglDepthbuffer[ce]=n.createRenderbuffer(),nr(b.__webglDepthbuffer[ce],C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),nr(b.__webglDepthbuffer,C,!1);else{let re=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zi(C,b,G){let ce=i.get(C);b!==void 0&&en(ce.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ai(C)}function Vi(C){let b=C.texture,G=i.get(C),ce=i.get(b);C.addEventListener("dispose",J),B(C);let re=C.textures,ge=C.isWebGLCubeRenderTarget===!0,ye=re.length>1;if(ye||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=b.version,a.memory.textures++),ge){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let te=0;te<b.mipmaps.length;te++)G.__webglFramebuffer[Q][te]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(b.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ye)for(let Q=0,te=re.length;Q<te;Q++){let ve=i.get(re[Q]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&xe(C)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<re.length;Q++){let te=re[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let ve=s.convert(te.format,te.colorSpace),Be=s.convert(te.type),N=T(te.internalFormat,ve,Be,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),j=nn(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),nr(G.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),Ut(n.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)en(G.__webglFramebuffer[Q][te],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else en(G.__webglFramebuffer[Q],C,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);I(b)?R(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let Q=0,te=re.length;Q<te;Q++){let ve=re[Q],Be=i.get(ve),N=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(N,Be.__webglTexture),Ut(N,ve),en(G.__webglFramebuffer,C,ve,n.COLOR_ATTACHMENT0+Q,N,0),I(ve)&&R(N)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,ce.__webglTexture),Ut(Q,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)en(G.__webglFramebuffer[te],C,b,n.COLOR_ATTACHMENT0,Q,te);else en(G.__webglFramebuffer,C,b,n.COLOR_ATTACHMENT0,Q,0);I(b)?R(Q):b.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Ai(C)}function F(C){let b=C.textures;for(let G=0,ce=b.length;G<ce;G++){let re=b[G];if(I(re)&&re.mipmapsAutoUpdate===!0){let ge=P(C),ye=i.get(re).__webglTexture;t.bindTexture(ge,ye),R(ge),t.unbindTexture()}}}let Gi=[];function tn(C){if(C.samples>0){if(xe(C)===!1){let b=C.textures,G=C.width,ce=C.height,re=n.COLOR_BUFFER_BIT,ge=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(C),Q=b.length>1;if(Q)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let Be=i.get(b[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Be,0)}n.blitFramebuffer(0,0,G,ce,0,0,G,ce,re,n.NEAREST),c===!0&&(Gi.length=0,Gi.push(n.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Gi.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let Be=i.get(b[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,Be,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function nn(C){return Math.min(r.maxSamples,C.samples)}function xe(C){let b=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function En(C){let b=a.render.frame;f.get(C)!==b&&(f.set(C,b),C.update())}function je(C,b){let G=C.colorSpace,ce=C.format,re=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||G!==js&&G!==Yi&&(Mt.getTransfer(G)===Vt?(ce!==Di||re!==Li)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",G)),b}function ot(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=ht,this.resetTextureUnits=oe,this.getTextureUnits=Le,this.setTextureUnits=Fe,this.setTexture2D=we,this.setTexture2DArray=Oe,this.setTexture3D=Ye,this.setTextureCube=Ae,this.rebindTextures=zi,this.setupRenderTarget=Vi,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Ai,this.setupFrameBufferTexture=en,this.useMultisampledRTT=xe,this.dispose=K}function dM(n,e){function t(i,r=Yi){let s,a=Mt.getTransfer(r);if(i===Li)return n.UNSIGNED_BYTE;if(i===Dh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bd)return n.BYTE;if(i===zd)return n.SHORT;if(i===xo)return n.UNSIGNED_SHORT;if(i===Lh)return n.INT;if(i===hr)return n.UNSIGNED_INT;if(i===Xi)return n.FLOAT;if(i===ur)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===Wd)return n.RGB;if(i===Di)return n.RGBA;if(i===Mr)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===qd)return n.RED;if(i===kh)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Uh)return n.RG_INTEGER;if(i===Fh)return n.RGBA_INTEGER;if(i===bl||i===wl||i===Sl||i===Ml)if(a===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===bl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===bl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oh||i===Bh||i===zh||i===Vh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Vh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Gh||i===Hh||i===Wh||i===qh||i===Xh||i===Tl||i===Yh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Gh||i===Hh)return a===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Wh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===qh)return s.COMPRESSED_R11_EAC;if(i===Xh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Tl)return s.COMPRESSED_RG11_EAC;if(i===Yh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Zh||i===Jh||i===$h||i===Kh||i===jh||i===Qh||i===eu||i===tu||i===nu||i===iu||i===ru||i===su||i===au||i===ou)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Zh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Jh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$h)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Qh)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===eu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===nu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===iu)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ru)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===su)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===au)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ou)return a===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===lu||i===cu||i===hu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===lu)return a===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===cu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===uu||i===fu||i===Al||i===du)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===uu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===fu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Al)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var pM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mM=`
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

}`,gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Er({vertexShader:pM,fragmentShader:mM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new pl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vp=class extends Tr{constructor(e,t){super();let i=this,r=null,s=1,a=null,l="local-floor",c=1,h=null,f=null,d=null,u=null,p=null,v=null,S=typeof XRWebGLBinding<"u",g=new gp,m={},M=t.getContextAttributes(),I=null,R=null,P=[],T=[],y=new Tt,A=null,B=null,k=new si;k.viewport=new jt;let O=new si;O.viewport=new jt;let J=[k,O],z=new Ch,q=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let we=P[ne];return we===void 0&&(we=new ho,P[ne]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ne){let we=P[ne];return we===void 0&&(we=new ho,P[ne]=we),we.getGripSpace()},this.getHand=function(ne){let we=P[ne];return we===void 0&&(we=new ho,P[ne]=we),we.getHandSpace()};function ie(ne){let we=T.indexOf(ne.inputSource);if(we===-1)return;let Oe=P[we];Oe!==void 0&&(Oe.update(ne.inputSource,ne.frame,h||a),Oe.dispatchEvent({type:ne.type,data:ne.inputSource}))}function X(){r.removeEventListener("select",ie),r.removeEventListener("selectstart",ie),r.removeEventListener("selectend",ie),r.removeEventListener("squeeze",ie),r.removeEventListener("squeezestart",ie),r.removeEventListener("squeezeend",ie),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",ae);for(let ne=0;ne<P.length;ne++){let we=T[ne];we!==null&&(T[ne]=null,P[ne].disconnect(we))}q=null,K=null,g.reset();for(let ne in m)delete m[ne];if(e.setRenderTarget(I),p=null,u=null,d=null,r=null,R=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(y.width,y.height,!1),B!==null){let ne=B.camera;ne.fov=B.fov,ne.zoom=B.zoom,ne.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){l=ne,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ne){h=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",ie),r.addEventListener("selectstart",ie),r.addEventListener("selectend",ie),r.addEventListener("squeeze",ie),r.addEventListener("squeezestart",ie),r.addEventListener("squeezeend",ie),r.addEventListener("end",X),r.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(y),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Ye=null,Ae=null;M.depth&&(Ae=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=M.stencil?Ir:Mr,Ye=M.stencil?sa:hr);let at={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(at),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new Ii(u.textureWidth,u.textureHeight,{format:Di,type:Li,depthTexture:new Xr(u.textureWidth,u.textureHeight,Ye,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Oe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Oe),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new Ii(p.framebufferWidth,p.framebufferHeight,{format:Di,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),ht.setContext(r),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(ne){for(let we=0;we<ne.removed.length;we++){let Oe=ne.removed[we],Ye=T.indexOf(Oe);Ye>=0&&(T[Ye]=null,P[Ye].disconnect(Oe))}for(let we=0;we<ne.added.length;we++){let Oe=ne.added[we],Ye=T.indexOf(Oe);if(Ye===-1){for(let at=0;at<P.length;at++)if(at>=T.length){T.push(Oe),Ye=at;break}else if(T[at]===null){T[at]=Oe,Ye=at;break}if(Ye===-1)break}let Ae=P[Ye];Ae&&Ae.connect(Oe)}}function $(ne,we){we===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(we.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let we=ne.near,Oe=ne.far;g.texture!==null&&(g.depthNear>0&&(we=g.depthNear),g.depthFar>0&&(Oe=g.depthFar)),z.near=O.near=k.near=we,z.far=O.far=k.far=Oe,(q!==z.near||K!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),q=z.near,K=z.far),z.layers.mask=ne.layers.mask|6,k.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;let Ye=ne.parent,Ae=z.cameras;$(z,Ye);for(let at=0;at<Ae.length;at++)$(Ae[at],Ye);z.projectionMatrix.copy(k.projectionMatrix),z.projectionMatrixInverse.copy(k.projectionMatrixInverse),B===null&&ne.isPerspectiveCamera&&(B={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,z,Ye)};function oe(ne,we,Oe){Oe===null?ne.matrix.copy(we.matrixWorld):(ne.matrix.copy(Oe.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(we.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(we.projectionMatrix),ne.projectionMatrixInverse.copy(we.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=uh*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(ne){c=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(ne){return m[ne]};let Le=null;function Fe(ne,we){if(f=we.getViewerPose(h||a),v=we,f!==null){let Oe=f.views;p!==null&&(e.setRenderTargetFramebuffer(R,p.framebuffer),e.setRenderTarget(R));let Ye=!1;Oe.length!==z.cameras.length&&(z.cameras.length=0,Ye=!0);for(let $e=0;$e<Oe.length;$e++){let Ut=Oe[$e],Wt=null;if(p!==null)Wt=p.getViewport(Ut);else{let Bn=d.getViewSubImage(u,Ut);Wt=Bn.viewport,$e===0&&(e.setRenderTargetTextures(R,Bn.colorTexture,Bn.depthStencilTexture),e.setRenderTarget(R))}let Et=J[$e];Et===void 0&&(Et=new si,Et.layers.enable($e),Et.viewport=new jt,J[$e]=Et),Et.matrix.fromArray(Ut.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Ut.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),$e===0&&(z.matrix.copy(Et.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ye===!0&&z.cameras.push(Et)}let Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let $e=d.getDepthInformation(Oe[0]);$e&&$e.isValid&&$e.texture&&g.init($e,r.renderState)}if(Ae&&Ae.includes("camera-access")&&S){e.state.unbindTexture(),d=i.getBinding();for(let $e=0;$e<Oe.length;$e++){let Ut=Oe[$e].camera;if(Ut){let Wt=m[Ut];Wt||(Wt=new dl,m[Ut]=Wt);let Et=d.getCameraImage(Ut);Wt.sourceTexture=Et}}}}for(let Oe=0;Oe<P.length;Oe++){let Ye=T[Oe],Ae=P[Oe];Ye!==null&&Ae!==void 0&&Ae.update(Ye,we,h||a)}Le&&Le(ne,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),v=null}let ht=new zg;ht.setAnimationLoop(Fe),this.setAnimationLoop=function(ne){Le=ne},this.dispose=function(){}}},gM=new Ot,$g=new it;$g.set(-1,0,0,0,1,0,0,0,1);function vM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,jd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function r(g,m,M,I,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(g,m):m.isMeshLambertMaterial?(s(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(g,m),d(g,m)):m.isMeshPhongMaterial?(s(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,R)):m.isMeshMatcapMaterial?(s(g,m),v(g,m)):m.isMeshDepthMaterial?s(g,m):m.isMeshDistanceMaterial?(s(g,m),S(g,m)):m.isMeshNormalMaterial?s(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,M,I):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ai&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ai&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),I=M.envMap,R=M.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(gM.makeRotationFromEuler(R)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply($g),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,M,I){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=I*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ai&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function S(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xM(n,e,t,i){let r={},s={};function a(M,I){let R=I.program;i.uniformBlockBinding(M,R,r[M.id])}function l(M,I){let R=r[M.id];R===void 0&&(v(M),R=c(M),r[M.id]=R,M.addEventListener("dispose",g));let P=I.program;i.updateUBOMapping(M,P);let T=e.render.frame;s[M.id]!==T&&(h(M),s[M.id]=T)}function c(M){let I=n.createBuffer(),R=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,R,P),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function h(M){let I=r[M.id],R=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,y=R.length;T<y;T++){let A=R[T];if(Array.isArray(A))for(let B=0,k=A.length;B<k;B++)f(A[B],T,B,P);else f(A,T,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,I,R,P){if(u(M,I,R,P)===!0){let T=M.__offset,y=M.value;if(Array.isArray(y)){let A=0;for(let B=0;B<y.length;B++){let k=y[B],O=S(k,!0);d(k,M.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function d(M,I,R){typeof M=="number"||typeof M=="boolean"?I[R]=M:M.isMatrix3?(I[R]=M.elements[0],I[R+1]=M.elements[1],I[R+2]=M.elements[2],I[R+3]=0,I[R+4]=M.elements[3],I[R+5]=M.elements[4],I[R+6]=M.elements[5],I[R+7]=0,I[R+8]=M.elements[6],I[R+9]=M.elements[7],I[R+10]=M.elements[8],I[R+11]=0):ArrayBuffer.isView(M)?I.set(M.subarray(0,I.length-R),R):M.toArray(I,R)}function u(M,I,R,P){let T=M.value,y=I+"_"+R;if(Array.isArray(T)){P[y]===void 0&&(P[y]=[]);let A=P[y],B=!1;for(let k=0;k<T.length;k++)p(T[k],A,k)===!0&&(B=!0);return B}return p(T,P,y)}function p(M,I,R){if(I[R]===void 0)return typeof M=="number"||typeof M=="boolean"?I[R]=M:ArrayBuffer.isView(M)?I[R]=M.slice():I[R]=M.clone(),!0;{let P=I[R];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return I[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function v(M){let I=M.uniforms,R=0,P=16;for(let y=0,A=I.length;y<A;y++){let B=Array.isArray(I[y])?I[y]:[I[y]];for(let k=0,O=B.length;k<O;k++){let J=B[k],z=Array.isArray(J.value)?J.value:[J.value],q=Array.isArray(I[y])||Array.isArray(J.value),K=R;for(let X=0,ae=z.length;X<ae;X++){let $=z[X],oe=S($,q),Le=R%P,Fe=Le%oe.boundary,ht=Le+Fe;R+=Fe,ht!==0&&P-ht<oe.storage&&(R+=P-ht),X===0&&(K=R),R+=oe.storage}let ie=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ie((R-K)/Float32Array.BYTES_PER_ELEMENT),J.__offset=K}}let T=R%P;return T>0&&(R+=P-T),M.__size=R,M.__cache={},this}function S(M,I){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",M),I===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function g(M){let I=M.target;I.removeEventListener("dispose",g),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let M in r)n.deleteBuffer(r[M]);r={},s={}}return{bind:a,update:l,dispose:m}}var yM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pr=null;function _M(){return Pr===null&&(Pr=new fo(yM,16,16,Es,ur),Pr.name="DFG_LUT",Pr.minFilter=Vn,Pr.magFilter=Vn,Pr.wrapS=wr,Pr.wrapT=wr,Pr.generateMipmaps=!1,Pr.needsUpdate=!0),Pr}var _u=class{constructor(e={}){let{canvas:t=ug(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Li}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let S=p,g=new Set([Fh,Uh,kh]),m=new Set([Li,hr,xo,sa,Dh,Nh]),M=new Uint32Array(4),I=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,T=null,y=[],A=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,O=!1,J=null,z=null,q=null,K=null;this._outputColorSpace=Ci;let ie=0,X=0,ae=null,$=-1,oe=null,Le=new jt,Fe=new jt,ht=null,ne=new Nt(0),we=0,Oe=t.width,Ye=t.height,Ae=1,at=null,dn=null,$e=new jt(0,0,Oe,Ye),Ut=new jt(0,0,Oe,Ye),Wt=!1,Et=new ta,Bn=new mh,pn=!1,Bi=!1,en=new Ot,nr=new V,zn=new jt,Ai={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zi=!1;function Vi(){return ae===null?Ae:1}let F=i;function Gi(w,U){return t.getContext(w,U)}let tn,nn,xe,En,je,ot,C,b,G,ce,re,ge,ye,Q,te,ve,Be,N,j,he,me,Me,Ce;try{let w={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",vt,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),F===null){let U="webgl2";if(F=Gi(U,w),F===null)throw Gi(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(w){throw t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),Ke("WebGLRenderer: "+w.message),w}function Qe(){tn=new Pw(F),tn.init(),me=new dM(F,tn),nn=new _w(F,tn,e,me),xe=new uM(F,tn),nn.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),z=F.createFramebuffer(),q=F.createFramebuffer(),K=F.createFramebuffer(),En=new Nw(F),je=new KS,ot=new fM(F,tn,xe,je,nn,me,En),C=new Iw(k),b=new Dy(F),Me=new xw(F,b),G=new Lw(F,b,En,Me),ce=new Uw(F,G,b,Me,En),N=new kw(F,nn,ot),te=new bw(je),re=new $S(k,C,tn,nn,Me,te),ge=new vM(k,je),ye=new QS,Q=new sM(tn),Be=new vw(k,C,xe,ce,v,c),ve=new hM(k,ce,nn),Ce=new xM(F,En,nn,xe),j=new yw(F,tn,En),he=new Dw(F,tn,En),En.programs=re.programs,k.capabilities=nn,k.extensions=tn,k.properties=je,k.renderLists=ye,k.shadowMap=ve,k.state=xe,k.info=En}S!==Li&&(B=new Ow(S,t.width,t.height,l,r,s));let ue=new vp(k,F);this.xr=ue,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=tn.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=tn.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(w){w===void 0||w===Ae||(Ae=w,this.setSize(Oe,Ye,!1))},this.getSize=function(w){return w.set(Oe,Ye)},this.setSize=function(w,U,Z=!0){if(ue.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=w,Ye=U,t.width=Math.floor(w*Ae),t.height=Math.floor(U*Ae),Z===!0&&(t.style.width=w+"px",t.style.height=U+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(Oe*Ae,Ye*Ae).floor()},this.setDrawingBufferSize=function(w,U,Z){Oe=w,Ye=U,Ae=Z,t.width=Math.floor(w*Z),t.height=Math.floor(U*Z),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,w,U)},this.setEffects=function(w){if(S===Li){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let U=0;U<w.length;U++)if(w[U].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Le)},this.getViewport=function(w){return w.copy($e)},this.setViewport=function(w,U,Z,H){w.isVector4?$e.set(w.x,w.y,w.z,w.w):$e.set(w,U,Z,H),xe.viewport(Le.copy($e).multiplyScalar(Vi()).round())},this.getScissor=function(w){return w.copy(Ut)},this.setScissor=function(w,U,Z,H){w.isVector4?Ut.set(w.x,w.y,w.z,w.w):Ut.set(w,U,Z,H),xe.scissor(Fe.copy(Ut).multiplyScalar(Vi()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){xe.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){at=w},this.setTransparentSort=function(w){dn=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(w=!0,U=!0,Z=!0){let H=0;if(w){let W=!1;if(ae!==null){let _e=ae.texture.format;W=g.has(_e)}if(W){let _e=ae.texture.type,Ve=m.has(_e),be=Be.getClearColor(),De=Be.getClearAlpha(),Je=be.r,tt=be.g,Rt=be.b;Ve?(M[0]=Je,M[1]=tt,M[2]=Rt,M[3]=De,F.clearBufferuiv(F.COLOR,0,M)):(I[0]=Je,I[1]=tt,I[2]=Rt,I[3]=De,F.clearBufferiv(F.COLOR,0,I))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),J=w},this.dispose=function(){t.removeEventListener("webglcontextlost",vt,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),B!==null&&B.dispose(),Be.dispose(),ye.dispose(),Q.dispose(),ot.dispose(),je.dispose(),C.dispose(),ce.dispose(),G.dispose(),Me.dispose(),Ce.dispose(),re.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",$m),ue.removeEventListener("sessionend",Km),Ws.stop()};function vt(w){w.preventDefault(),$d("WebGLRenderer: Context Lost."),O=!0}function Xe(){$d("WebGLRenderer: Context Restored."),O=!1;let w=En.autoReset,U=ve.enabled,Z=ve.autoUpdate,H=ve.needsUpdate,W=ve.type;Qe(),En.autoReset=w,ve.enabled=U,ve.autoUpdate=Z,ve.needsUpdate=H,ve.type=W}function Ie(w){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function yt(w){let U=w.target;U.removeEventListener("dispose",yt),Mn(U)}function Mn(w){ir(w),je.remove(w)}function ir(w){let U=je.get(w).programs;U!==void 0&&(U.forEach(function(Z){re.releaseProgram(Z)}),(w.isShaderMaterial||w.isNodeMaterial)&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,Z,H,W,_e){U===null&&(U=Ai);let Ve=W.isMesh&&W.matrixWorld.determinantAffine()<0,be=Hx(w,U,Z,H,W);xe.setMaterial(H,Ve);let De=Z.index,Je=1;if(H.wireframe===!0){if(De=G.getWireframeAttribute(Z),De===void 0)return;Je=2}let tt=Z.drawRange,Rt=Z.attributes.position,qe=tt.start*Je,St=(tt.start+tt.count)*Je;_e!==null&&(qe=Math.max(qe,_e.start*Je),St=Math.min(St,(_e.start+_e.count)*Je)),De!==null?(qe=Math.max(qe,0),St=Math.min(St,De.count)):Rt!=null&&(qe=Math.max(qe,0),St=Math.min(St,Rt.count));let mn=St-qe;if(mn<0||mn===1/0)return;Me.setup(W,H,be,Z,De);let Yt,qt=j;if(De!==null&&(Yt=b.get(De),qt=he,qt.setIndex(Yt)),W.isMesh)H.wireframe===!0?(xe.setLineWidth(H.wireframeLinewidth*Vi()),qt.setMode(F.LINES)):qt.setMode(F.TRIANGLES);else if(W.isLine){let $n=H.linewidth;$n===void 0&&($n=1),xe.setLineWidth($n*Vi()),W.isLineSegments?qt.setMode(F.LINES):W.isLineLoop?qt.setMode(F.LINE_LOOP):qt.setMode(F.LINE_STRIP)}else W.isPoints?qt.setMode(F.POINTS):W.isSprite&&qt.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(tn.get("WEBGL_multi_draw"))qt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let $n=W._multiDrawStarts,Ge=W._multiDrawCounts,ri=W._multiDrawCount,Ft=De?b.get(De).bytesPerElement:1,qs=je.get(H).currentProgram.getUniforms();for(let Kn=0;Kn<ri;Kn++)qs.setValue(F,"_gl_DrawID",Kn),qt.render($n[Kn]/Ft,Ge[Kn])}else if(W.isInstancedMesh)qt.renderInstances(qe,mn,W.count);else if(Z.isInstancedBufferGeometry){let $n=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ge=Math.min(Z.instanceCount,$n);qt.renderInstances(qe,mn,Ge)}else qt.render(qe,mn)};function Jm(w,U,Z,H){J!==null&&w.isNodeMaterial&&J.setObject(H,w),pn===!0&&te.setState(w,Z,!1),w.transparent===!0&&w.side===oi&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,$o(w,U,H),w.side=Ts,w.needsUpdate=!0,$o(w,U,H),w.side=oi):$o(w,U,H)}this.compile=function(w,U,Z=null){Z===null&&(Z=w),J!==null&&J.renderStart(w,U,Z),T=Q.get(Z),T.init(U),A.push(T),Z.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),w!==Z&&w.traverseVisible(function(W){W.isLight&&W.layers.test(U.layers)&&(T.pushLight(W),W.castShadow&&T.pushShadow(W))}),T.setupLights(),J!==null&&J.updateLights(T.state.lightsArray),Bi=this.localClippingEnabled,pn=te.init(this.clippingPlanes,Bi),pn===!0&&te.setGlobalState(this.clippingPlanes,U),J!==null&&ve.render(T.state.shadowsArray,Z,U);let H=new Set;return w.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let _e=W.material;if(_e)if(Array.isArray(_e))for(let Ve=0;Ve<_e.length;Ve++){let be=_e[Ve];Jm(be,Z,U,W),H.add(be)}else Jm(_e,Z,U,W),H.add(_e)}),T=A.pop(),J!==null&&J.renderEnd(),H},this.compileAsync=function(w,U,Z=null){let H=this.compile(w,U,Z);return new Promise(W=>{function _e(){if(H.forEach(function(Ve){let De=je.get(Ve).currentProgram;(De===void 0||De.isReady())&&H.delete(Ve)}),H.size===0){W(w);return}setTimeout(_e,10)}tn.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let qf=null;function Vx(w){qf&&qf(w)}function $m(){Ws.stop()}function Km(){Ws.start()}let Ws=new zg;Ws.setAnimationLoop(Vx),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(w){qf=w,ue.setAnimationLoop(w),w===null?Ws.stop():Ws.start()},ue.addEventListener("sessionstart",$m),ue.addEventListener("sessionend",Km),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;J!==null&&J.renderStart(w,U);let Z=ue.enabled===!0&&ue.isPresenting===!0,H=B!==null&&(ae===null||Z)&&B.begin(k,ae);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(U),U=ue.getCamera()),w.isScene===!0&&w.onBeforeRender(k,w,U,ae),T=Q.get(w,A.length),T.init(U),T.state.textureUnits=ot.getTextureUnits(),A.push(T),en.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Bn.setFromArrayCamera(U):Et.setFromProjectionMatrix(en,Wi,U.reversedDepth),Bi=this.localClippingEnabled,pn=te.init(this.clippingPlanes,Bi),P=ye.get(w,y.length),P.init(),y.push(P),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){let Ve=k.xr.getDepthSensingMesh();Ve!==null&&Xf(Ve,U,-1/0,k.sortObjects)}Xf(w,U,0,k.sortObjects),P.finish(),J!==null&&J.updateLights(T.state.lightsArray),k.sortObjects===!0&&P.sort(at,dn),zi=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,zi&&Be.addToRenderList(P,w),this.info.autoReset===!0&&this.info.reset(),pn===!0&&te.beginShadows();let W=T.state.shadowsArray;if(ve.render(W,w,U),pn===!0&&te.endShadows(),(H&&B.hasRenderPass())===!1){let Ve=P.opaque,be=P.transmissive;if(T.setupLights(),U.isArrayCamera){let De=U.cameras;if(be.length>0)for(let Je=0,tt=De.length;Je<tt;Je++){let Rt=De[Je];Qm(Ve,be,w,Rt)}zi&&Be.render(w);for(let Je=0,tt=De.length;Je<tt;Je++){let Rt=De[Je];jm(P,w,Rt,Rt.viewport)}}else be.length>0&&Qm(Ve,be,w,U),zi&&Be.render(w),jm(P,w,U)}ae!==null&&X===0&&(ot.updateMultisampleRenderTarget(ae),ot.updateRenderTargetMipmap(ae)),H&&B.end(k),w.isScene===!0&&w.onAfterRender(k,w,U),Me.resetDefaultState(),$=-1,oe=null,A.pop(),A.length>0?(T=A[A.length-1],ot.setTextureUnits(T.state.textureUnits),pn===!0&&te.setGlobalState(k.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?P=y[y.length-1]:P=null,J!==null&&J.renderEnd()};function Xf(w,U,Z,H){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)Z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let Ve=U.isArrayCamera?Bn:Et;if(!w.frustumCulled||w.intersectsFrustum(Ve)){H&&zn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(en);let be=ce.update(w),De=w.material;De.visible&&P.push(w,be,De,Z,zn.z,null,U)}}else if(w.isMesh||w.isLine||w.isPoints){let Ve=U.isArrayCamera?Bn:Et;if(!w.frustumCulled||w.intersectsFrustum(Ve)){let be=ce.update(w),De=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),zn.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),zn.copy(be.boundingSphere.center)),zn.applyMatrix4(w.matrixWorld).applyMatrix4(en)),Array.isArray(De)){let Je=be.groups;for(let tt=0,Rt=Je.length;tt<Rt;tt++){let qe=Je[tt],St=De[qe.materialIndex];St&&St.visible&&P.push(w,be,St,Z,zn.z,qe,U)}}else De.visible&&P.push(w,be,De,Z,zn.z,null,U)}}}let _e=w.children;for(let Ve=0,be=_e.length;Ve<be;Ve++)Xf(_e[Ve],U,Z,H)}function jm(w,U,Z,H){let{opaque:W,transmissive:_e,transparent:Ve}=w;T.setupLightsView(Z),pn===!0&&te.setGlobalState(k.clippingPlanes,Z),H&&xe.viewport(Le.copy(H)),W.length>0&&Ec(W,U,Z),_e.length>0&&Ec(_e,U,Z),Ve.length>0&&Ec(Ve,U,Z),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Qm(w,U,Z,H){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let qe=tn.has("EXT_color_buffer_half_float")||tn.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Ii(1,1,{generateMipmaps:!0,type:qe?ur:Li,minFilter:Cr,samples:Math.max(4,nn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let _e=T.state.transmissionRenderTarget[H.id],Ve=H.viewport||Le;_e.setSize(Ve.z*k.transmissionResolutionScale,Ve.w*k.transmissionResolutionScale);let be=k.getRenderTarget(),De=k.getActiveCubeFace(),Je=k.getActiveMipmapLevel();k.setRenderTarget(_e),k.getClearColor(ne),we=k.getClearAlpha(),we<1&&k.setClearColor(16777215,.5),k.clear(),zi&&Be.render(Z);let tt=k.toneMapping;k.toneMapping=Rr;let Rt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),T.setupLightsView(H),pn===!0&&te.setGlobalState(k.clippingPlanes,H),Ec(w,Z,H),ot.updateMultisampleRenderTarget(_e),ot.updateRenderTargetMipmap(_e),tn.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let St=0,mn=U.length;St<mn;St++){let Yt=U[St],{object:qt,geometry:$n,material:Ge,group:ri}=Yt;if(Ge.side===oi&&qt.layers.test(H.layers)){let Ft=Ge.side;Ge.side=ai,Ge.needsUpdate=!0,e0(qt,Z,H,$n,Ge,ri),Ge.side=Ft,Ge.needsUpdate=!0,qe=!0}}qe===!0&&(ot.updateMultisampleRenderTarget(_e),ot.updateRenderTargetMipmap(_e))}k.setRenderTarget(be,De,Je),k.setClearColor(ne,we),Rt!==void 0&&(H.viewport=Rt),k.toneMapping=tt}function Ec(w,U,Z){let H=U.isScene===!0?U.overrideMaterial:null;for(let W=0,_e=w.length;W<_e;W++){let Ve=w[W],{object:be,geometry:De,group:Je}=Ve,tt=Ve.material;tt.allowOverride===!0&&H!==null&&(tt=H),be.layers.test(Z.layers)&&e0(be,U,Z,De,tt,Je)}}function e0(w,U,Z,H,W,_e){J!==null&&W.isNodeMaterial&&J.setObject(w,W),w.onBeforeRender(k,U,Z,H,W,_e),w.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),W.onBeforeRender(k,U,Z,H,w,_e),W.transparent===!0&&W.side===oi&&W.forceSinglePass===!1?(W.side=ai,W.needsUpdate=!0,k.renderBufferDirect(Z,U,H,W,w,_e),W.side=Ts,W.needsUpdate=!0,k.renderBufferDirect(Z,U,H,W,w,_e),W.side=oi):k.renderBufferDirect(Z,U,H,W,w,_e),w.onAfterRender(k,U,Z,H,W,_e)}function t0(w){let U=0;for(let Z of w)Z.texture!==null&&U++;return U}function $o(w,U,Z){U.isScene!==!0&&(U=Ai);let H=je.get(w),W=T.state.lights,_e=T.state.shadowsArray,Ve=W.state.version,be=re.getParameters(w,W.state,_e,U,Z,T.state.lightProbeGridArray),De=re.getProgramCacheKey(be),Je=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?U.environment:null,H.fog=U.fog;let tt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=C.get(w.envMap||H.environment,tt),H.envMapRotation=H.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,Je===void 0&&(w.addEventListener("dispose",yt),Je=new Map,H.programs=Je,H.programVariants=new Map);let Rt=Je.get(De);if(Rt!==void 0){if(H.currentProgram===Rt&&H.lightsStateVersion===Ve)return i0(w,be),Rt}else be.uniforms=re.getUniforms(w),J!==null&&w.isNodeMaterial&&J.build(w,Z,be),w.onBeforeCompile(be,k),Rt=re.acquireProgram(be,De),Je.set(De,Rt),H.uniforms=be.uniforms;let qe=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qe.clippingPlanes=te.uniform),i0(w,be),H.needsLights=qx(w),H.lightsStateVersion=Ve,H.needsLights&&(qe.ambientLightColor.value=W.state.ambient,qe.sunLights.value=W.state.sun,qe.sunLightShadows.value=W.state.sunShadow,qe.directionalLights.value=W.state.directional,qe.directionalLightShadows.value=W.state.directionalShadow,qe.spotLights.value=W.state.spot,qe.spotLightShadows.value=W.state.spotShadow,qe.rectAreaLights.value=W.state.rectArea,qe.ltc_1.value=W.state.rectAreaLTC1,qe.ltc_2.value=W.state.rectAreaLTC2,qe.pointLights.value=W.state.point,qe.pointLightShadows.value=W.state.pointShadow,qe.hemisphereLights.value=W.state.hemi,qe.sunShadowMatrix.value=W.state.sunShadowMatrix,qe.sunShadowCascade.value=W.state.sunShadowCascade,qe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,qe.spotLightMatrix.value=W.state.spotLightMatrix,qe.spotLightMap.value=W.state.spotLightMap,qe.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=t0(T.state.lightProbeGridArray),H.currentProgram=Rt,H.uniformsList=null,Rt}function Gx(w,U,Z,H,W){let _e=je.get(w),Ve=_e.currentProgram.id+","+H+","+W,be=_e.programVariants.get(Ve);return be===void 0?(be=$o(w,U,Z),_e.programVariants.set(Ve,be)):(_e.currentProgram=be,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=W),be}function n0(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=yo.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function i0(w,U){let Z=je.get(w);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function Hx(w,U,Z,H,W){U.isScene!==!0&&(U=Ai),ot.resetTextureUnits();let _e=U.fog,Ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?U.environment:null,be=ae===null?k.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Mt.workingColorSpace,De=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Je=C.get(H.envMap||Ve,De),tt=H.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Rt=!!Z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),qe=!!Z.morphAttributes.position,St=!!Z.morphAttributes.normal,mn=!!Z.morphAttributes.color,Yt=Rr;H.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Yt=k.toneMapping);let qt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,$n=qt!==void 0?qt.length:0,Ge=je.get(H),ri=T.state.lights;if(pn===!0&&(Bi===!0||w!==oe)){let Jt=w===oe&&H.id===$;te.setState(H,w,Jt)}let Ft=!1,qs=!1;H.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==ri.state.version||W.isBatchedMesh&&Ge.batching===!1||!W.isBatchedMesh&&Ge.batching===!0||W.isBatchedMesh&&Ge.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ge.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ge.instancing===!1||!W.isInstancedMesh&&Ge.instancing===!0||W.isSkinnedMesh&&Ge.skinning===!1||!W.isSkinnedMesh&&Ge.skinning===!0||W.isInstancedMesh&&Ge.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ge.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ge.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ge.instancingMorph===!1&&W.morphTexture!==null||Ge.envMap!==Je||H.fog===!0&&Ge.fog!==_e||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==te.numPlanes||Ge.numIntersection!==te.numIntersection)||Ge.vertexAlphas!==tt||Ge.vertexTangents!==Rt||Ge.morphTargets!==qe||Ge.morphNormals!==St||Ge.morphColors!==mn||Ge.morphTargetsCount!==$n||Ge.numLightProbeGrids!==t0(T.state.lightProbeGridArray)?Ft=!0:(Ge.outputColorSpace!==be||Ge.toneMapping!==Yt)&&(qs=!0):(Ft=!0,Ge.__version=H.version);let Kn=Ge.currentProgram;(Ft===!0||qs===!0)&&(Kn=qs===!0?Gx(H,U,W,be,Yt):$o(H,U,W),J&&H.isNodeMaterial&&J.onUpdateProgram(H,Kn,Ge));let Rc=!1,ps=!1,Xs=!1,Dt=Kn.getUniforms(),kn=Ge.uniforms;if(xe.useProgram(Kn.program)&&(Rc=!0,ps=!0,Xs=!0),H.id!==$&&($=H.id,ps=!0),Rc||oe!==w){xe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Dt.setValue(F,"projectionMatrix",w.projectionMatrix),Dt.setValue(F,"viewMatrix",w.matrixWorldInverse);let Rn=Dt.map.cameraPosition;Rn!==void 0&&Rn.setValue(F,nr.setFromMatrixPosition(w.matrixWorld)),nn.logarithmicDepthBuffer&&Dt.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Dt.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),oe!==w&&(oe=w,ps=!0,Xs=!0)}if(Ge.needsLights&&(ri.state.sunShadowMap.length>0&&Dt.setValue(F,"sunShadowMap",ri.state.sunShadowMap,ot),ri.state.directionalShadowMap.length>0&&Dt.setValue(F,"directionalShadowMap",ri.state.directionalShadowMap,ot),ri.state.spotShadowMap.length>0&&Dt.setValue(F,"spotShadowMap",ri.state.spotShadowMap,ot),ri.state.pointShadowMap.length>0&&Dt.setValue(F,"pointShadowMap",ri.state.pointShadowMap,ot)),W.isSkinnedMesh){Dt.setOptional(F,W,"bindMatrix"),Dt.setOptional(F,W,"bindMatrixInverse");let Jt=W.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Dt.setValue(F,"boneTexture",Jt.boneTexture,ot))}W.isBatchedMesh&&(Dt.setOptional(F,W,"batchingTexture"),Dt.setValue(F,"batchingTexture",W._matricesTexture,ot),Dt.setOptional(F,W,"batchingIdTexture"),Dt.setValue(F,"batchingIdTexture",W._indirectTexture,ot),Dt.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&Dt.setValue(F,"batchingColorTexture",W._colorsTexture,ot));let rr=Z.morphAttributes;if((rr.position!==void 0||rr.normal!==void 0||rr.color!==void 0)&&N.update(W,Z,Kn),(ps||Ge.receiveShadow!==W.receiveShadow)&&(Ge.receiveShadow=W.receiveShadow,Dt.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&U.environment!==null&&(kn.envMapIntensity.value=U.environmentIntensity),kn.dfgLUT!==void 0&&(kn.dfgLUT.value=_M()),ps){if(Dt.setValue(F,"toneMappingExposure",k.toneMappingExposure),Ge.needsLights&&Wx(kn,Xs),_e&&H.fog===!0&&ge.refreshFogUniforms(kn,_e),ge.refreshMaterialUniforms(kn,H,Ae,Ye,T.state.transmissionRenderTarget[w.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Jt=R,Rn=0;for(let yr of T.state.lightProbeGridArray)yr.texture!==null&&(Jt.textures[Rn]=yr.texture,Jt.min[Rn]=yr.boundingBox.min,Jt.max[Rn]=yr.boundingBox.max,Jt.resolution[Rn]=yr.resolution,Jt.intensity[Rn]=yr.intensity,Rn++);for(let yr in Jt)Jt[yr].length=Rn;kn.probesSH.value=Jt.textures,kn.probesMin.value=Jt.min,kn.probesMax.value=Jt.max,kn.probesResolution.value=Jt.resolution,kn.probesIntensity.value=Jt.intensity}yo.upload(F,n0(Ge),kn,ot)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yo.upload(F,n0(Ge),kn,ot),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Dt.setValue(F,"center",W.center),Dt.setValue(F,"modelViewMatrix",W.modelViewMatrix),Dt.setValue(F,"normalMatrix",W.normalMatrix),Dt.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let Jt=H.uniformsGroups;for(let Rn=0,yr=Jt.length;Rn<yr;Rn++){let s0=Jt[Rn];Ce.update(s0,Kn),Ce.bind(s0,Kn)}}return Kn}function Wx(w,U){w.ambientLightColor.needsUpdate=U,w.sunLights.needsUpdate=U,w.sunLightShadows.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function qx(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(w,U,Z){let H=je.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),je.get(w.texture).__webglTexture=U,je.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,U){let Z=je.get(w);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,Z=0){ae=w,ie=U,X=Z;let H=null,W=!1,_e=!1;if(w){let be=je.get(w);if(be.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(F.FRAMEBUFFER,be.__webglFramebuffer),Le.copy(w.viewport),Fe.copy(w.scissor),ht=w.scissorTest,xe.viewport(Le),xe.scissor(Fe),xe.setScissorTest(ht),$=-1;return}else if(be.__webglFramebuffer===void 0)ot.setupRenderTarget(w);else if(be.__hasExternalTextures)ot.rebindTextures(w,je.get(w.texture).__webglTexture,je.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let tt=w.depthTexture;if(be.__boundDepthTexture!==tt){if(tt!==null&&je.has(tt)&&(w.width!==tt.image.width||w.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(w)}}let De=w.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(_e=!0);let Je=je.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[U])?H=Je[U][Z]:H=Je[U],W=!0):w.samples>0&&ot.useMultisampledRTT(w)===!1?H=je.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?H=Je[Z]:H=Je,Le.copy(w.viewport),Fe.copy(w.scissor),ht=w.scissorTest}else Le.copy($e).multiplyScalar(Ae).round(),Fe.copy(Ut).multiplyScalar(Ae).round(),ht=Wt;if(Z!==0&&(H=z),xe.bindFramebuffer(F.FRAMEBUFFER,H)&&xe.drawBuffers(w,H),xe.viewport(Le),xe.scissor(Fe),xe.setScissorTest(ht),W){let be=je.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,be.__webglTexture,Z)}else if(_e){let be=U;for(let De=0;De<w.textures.length;De++){let Je=je.get(w.textures[De]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+De,Je.__webglTexture,Z,be)}}else if(w!==null&&Z!==0){let be=je.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,be.__webglTexture,Z)}$=-1};function r0(w){let U=je.get(w);return(U.__readFormat!==w.format||U.__readType!==w.type)&&(U.__readFormat=w.format,U.__readType=w.type,U.__formatReadable=nn.textureFormatReadable(w.format),U.__typeReadable=nn.textureTypeReadable(w.type)),U}this.readRenderTargetPixels=function(w,U,Z,H,W,_e,Ve,be=0){if(!(w&&w.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(De=De[Ve]),Array.isArray(De)&&(De=De[0]),De){let Je=xe.getBoundFramebuffer(F.READ_FRAMEBUFFER);xe.bindFramebuffer(F.READ_FRAMEBUFFER,De);try{let tt=w.textures[be],Rt=tt.format,qe=tt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let St=r0(tt);if(St.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-H&&Z>=0&&Z<=w.height-W&&F.readPixels(U,Z,H,W,me.convert(Rt),me.convert(qe),_e)}finally{xe.bindFramebuffer(F.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(w,U,Z,H,W,_e,Ve,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(De=De[Ve]),Array.isArray(De)&&(De=De[0]),De)if(U>=0&&U<=w.width-H&&Z>=0&&Z<=w.height-W){let Je=xe.getBoundFramebuffer(F.READ_FRAMEBUFFER);xe.bindFramebuffer(F.READ_FRAMEBUFFER,De);let tt=w.textures[be],Rt=tt.format,qe=tt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+be);let St=r0(tt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,mn),F.bufferData(F.PIXEL_PACK_BUFFER,_e.byteLength,F.STREAM_READ),F.readPixels(U,Z,H,W,me.convert(Rt),me.convert(qe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(F.READ_FRAMEBUFFER,Je);let Yt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await dg(F,Yt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,mn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,_e),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(mn),F.deleteSync(Yt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,U=null,Z=0){let H=Math.pow(2,-Z),W=Math.floor(w.image.width*H),_e=Math.floor(w.image.height*H),Ve=U!==null?U.x:0,be=U!==null?U.y:0;ot.setTexture2D(w,0),xe.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Z,0,0,Ve,be,W,_e),xe.unbindTexture()},this.copyTextureToTexture=function(w,U,Z=null,H=null,W=0,_e=0){let Ve,be,De,Je,tt,Rt,qe,St,mn,Yt=w.isCompressedTexture?w.mipmaps[_e]:w.image;if(Z!==null)Ve=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,De=Z.isBox3?Z.max.z-Z.min.z:1,Je=Z.min.x,tt=Z.min.y,Rt=Z.isBox3?Z.min.z:0;else{let Dt=Math.pow(2,-W);Ve=Math.floor(w.width*Dt),be=Math.floor(w.height*Dt),w.isDataArrayTexture?De=Yt.depth:w.isData3DTexture?De=Math.floor(Yt.depth*Dt):De=1,Je=0,tt=0,Rt=0}H!==null?(qe=H.x,St=H.y,mn=H.z):(qe=0,St=0,mn=0);let qt=me.convert(U.format),$n=me.convert(U.type),Ge;U.isData3DTexture?(ot.setTexture3D(U,0),Ge=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ot.setTexture2DArray(U,0),Ge=F.TEXTURE_2D_ARRAY):(ot.setTexture2D(U,0),Ge=F.TEXTURE_2D),xe.activeTexture(F.TEXTURE0),xe.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),xe.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),xe.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let ri=xe.getParameter(F.UNPACK_ROW_LENGTH),Ft=xe.getParameter(F.UNPACK_IMAGE_HEIGHT),qs=xe.getParameter(F.UNPACK_SKIP_PIXELS),Kn=xe.getParameter(F.UNPACK_SKIP_ROWS),Rc=xe.getParameter(F.UNPACK_SKIP_IMAGES);xe.pixelStorei(F.UNPACK_ROW_LENGTH,Yt.width),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Yt.height),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,Je),xe.pixelStorei(F.UNPACK_SKIP_ROWS,tt),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Rt);let ps=w.isDataArrayTexture||w.isData3DTexture,Xs=U.isDataArrayTexture||U.isData3DTexture;if(w.isDepthTexture){let Dt=je.get(w),kn=je.get(U),rr=je.get(Dt.__renderTarget),Jt=je.get(kn.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,rr.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Rn=0;Rn<De;Rn++)ps&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(w).__webglTexture,W,Rt+Rn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,je.get(U).__webglTexture,_e,mn+Rn)),F.blitFramebuffer(Je,tt,Je+Ve,tt+be,qe,St,qe+Ve,St+be,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||w.isRenderTargetTexture||je.has(w)){let Dt=je.get(w),kn=je.get(U);xe.bindFramebuffer(F.READ_FRAMEBUFFER,q),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,K);for(let rr=0;rr<De;rr++)ps?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.__webglTexture,W,Rt+rr):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dt.__webglTexture,W),Xs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kn.__webglTexture,_e,mn+rr):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kn.__webglTexture,_e),W!==0?F.blitFramebuffer(Je,tt,Je+Ve,tt+be,qe,St,qe+Ve,St+be,F.COLOR_BUFFER_BIT,F.NEAREST):Xs?F.copyTexSubImage3D(Ge,_e,qe,St,mn+rr,Je,tt,Ve,be):F.copyTexSubImage2D(Ge,_e,qe,St,Je,tt,Ve,be);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Xs?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(Ge,_e,qe,St,mn,Ve,be,De,qt,$n,Yt.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Ge,_e,qe,St,mn,Yt.width,Yt.height,De,qt,Yt.data):F.texSubImage3D(Ge,_e,qe,St,mn,Ve,be,De,qt,$n,Yt):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,_e,qe,St,Ve,be,qt,$n,Yt.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,_e,qe,St,Yt.width,Yt.height,qt,Yt.data):F.texSubImage2D(F.TEXTURE_2D,_e,qe,St,Ve,be,qt,$n,Yt);xe.pixelStorei(F.UNPACK_ROW_LENGTH,ri),xe.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ft),xe.pixelStorei(F.UNPACK_SKIP_PIXELS,qs),xe.pixelStorei(F.UNPACK_SKIP_ROWS,Kn),xe.pixelStorei(F.UNPACK_SKIP_IMAGES,Rc),_e===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(Ge),xe.unbindTexture()},this.initRenderTarget=function(w){je.get(w).__webglFramebuffer===void 0&&ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ot.setTextureCube(w,0):w.isData3DTexture?ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ot.setTexture2DArray(w,0):ot.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){ie=0,X=0,ae=null,xe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var Ni=Uint8Array,wo=Uint16Array,bM=Int32Array,Kg=new Ni([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),jg=new Ni([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),wM=new Ni([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Qg=function(n,e){for(var t=new wo(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new bM(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},e1=Qg(Kg,2),t1=e1.b,SM=e1.r;t1[28]=258,SM[258]=28;var n1=Qg(jg,0),MM=n1.b,tC=n1.r,_p=new wo(32768);for(Bt=0;Bt<32768;++Bt)Jr=(Bt&43690)>>1|(Bt&21845)<<1,Jr=(Jr&52428)>>2|(Jr&13107)<<2,Jr=(Jr&61680)>>4|(Jr&3855)<<4,_p[Bt]=((Jr&65280)>>8|(Jr&255)<<8)>>1;var Jr,Bt,Pl=(function(n,e,t){for(var i=n.length,r=0,s=new wo(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new wo(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var l;if(t){l=new wo(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var h=r<<4|n[r],f=e-n[r],d=a[n[r]-1]++<<f,u=d|(1<<f)-1;d<=u;++d)l[_p[d]>>c]=h}else for(l=new wo(i),r=0;r<i;++r)n[r]&&(l[r]=_p[a[n[r]-1]++]>>15-n[r]);return l}),Ll=new Ni(288);for(Bt=0;Bt<144;++Bt)Ll[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)Ll[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)Ll[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)Ll[Bt]=8;var Bt,i1=new Ni(32);for(Bt=0;Bt<32;++Bt)i1[Bt]=5;var Bt;var TM=Pl(Ll,9,1);var AM=Pl(i1,5,1),xp=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},fr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},yp=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},EM=function(n){return(n+7)/8|0},RM=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ni(n.subarray(e,t))};var CM=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],dr=function(n,e,t){var i=new Error(e||CM[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,dr),!t)throw i;return i},IM=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new Ni(0);var a=!t,l=a||e.i!=2,c=e.i;a&&(t=new Ni(r*3));var h=function($e){var Ut=t.length;if($e>Ut){var Wt=new Ni(Math.max(Ut*2,$e));Wt.set(t),t=Wt}},f=e.f||0,d=e.p||0,u=e.b||0,p=e.l,v=e.d,S=e.m,g=e.n,m=r*8;do{if(!p){f=fr(n,d,1);var M=fr(n,d+1,3);if(d+=3,M)if(M==1)p=TM,v=AM,S=9,g=5;else if(M==2){var T=fr(n,d,31)+257,y=fr(n,d+10,15)+4,A=T+fr(n,d+5,31)+1;d+=14;for(var B=new Ni(A),k=new Ni(19),O=0;O<y;++O)k[wM[O]]=fr(n,d+O*3,7);d+=y*3;for(var J=xp(k),z=(1<<J)-1,q=Pl(k,J,1),O=0;O<A;){var K=q[fr(n,d,z)];d+=K&15;var I=K>>4;if(I<16)B[O++]=I;else{var ie=0,X=0;for(I==16?(X=3+fr(n,d,3),d+=2,ie=B[O-1]):I==17?(X=3+fr(n,d,7),d+=3):I==18&&(X=11+fr(n,d,127),d+=7);X--;)B[O++]=ie}}var ae=B.subarray(0,T),$=B.subarray(T);S=xp(ae),g=xp($),p=Pl(ae,S,1),v=Pl($,g,1)}else dr(1);else{var I=EM(d)+4,R=n[I-4]|n[I-3]<<8,P=I+R;if(P>r){c&&dr(0);break}l&&h(u+R),t.set(n.subarray(I,P),u),e.b=u+=R,e.p=d=P*8,e.f=f;continue}if(d>m){c&&dr(0);break}}l&&h(u+131072);for(var oe=(1<<S)-1,Le=(1<<g)-1,Fe=d;;Fe=d){var ie=p[yp(n,d)&oe],ht=ie>>4;if(d+=ie&15,d>m){c&&dr(0);break}if(ie||dr(2),ht<256)t[u++]=ht;else if(ht==256){Fe=d,p=null;break}else{var ne=ht-254;if(ht>264){var O=ht-257,we=Kg[O];ne=fr(n,d,(1<<we)-1)+t1[O],d+=we}var Oe=v[yp(n,d)&Le],Ye=Oe>>4;Oe||dr(3),d+=Oe&15;var $=MM[Ye];if(Ye>3){var we=jg[Ye];$+=yp(n,d)&(1<<we)-1,d+=we}if(d>m){c&&dr(0);break}l&&h(u+131072);var Ae=u+ne;if(u<$){var at=s-$,dn=Math.min($,Ae);for(at+u<0&&dr(3);u<dn;++u)t[u]=i[at+u]}for(;u<Ae;++u)t[u]=t[u-$]}}e.l=p,e.p=Fe,e.b=u,e.f=f,p&&(f=1,e.m=S,e.d=v,e.n=g)}while(!f);return u!=t.length&&a?RM(t,0,u):t.subarray(0,u)};var PM=new Ni(0);var LM=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&dr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},DM=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function Su(n,e){var t=LM(n);return t+8>n.length&&dr(6,"invalid gzip data"),IM(n.subarray(t,-8),{i:2},e&&e.out||new Ni(DM(n)),e&&e.dictionary)}var NM=typeof TextDecoder<"u"&&new TextDecoder,kM=0;try{NM.decode(PM,{stream:!0}),kM=1}catch{}async function pr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let h=await a.blob();return clearTimeout(r),h}let l=[],c=a.body.getReader();for(;;){let{done:h,value:f}=await c.read();if(h)break;s(),l.push(f)}return clearTimeout(r),new Blob(l,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(l=>setTimeout(l,500*t))}}}function Mu(n){let e=document.querySelector("#load");e.classList.remove("gone"),e.innerHTML=`<p>${n}</p>`,e.style.pointerEvents="auto",e.onclick=()=>location.reload()}Mt.enabled=!1;var Kr=document.querySelector("canvas"),Hn=(()=>{try{return new _u({canvas:Kr,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw Mu("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Hn.outputColorSpace=js;var pt=new al,pe=new si(66,.5,.012,60);pe.rotation.order="YXZ";pt.add(pe);var ki=(n=0,e=0,t=0)=>new V(n,e,t),Ne={lamp:{value:ki()},corr:{value:ki()},moon:{value:ki()},tube:{value:ki()},spill:{value:ki()},amb:{value:ki()},lampAt:{value:ki(1.162,1.07,.292)},torchAt:{value:ki()},torchTo:{value:ki(0,0,-1)},torch:{value:0},time:{value:0},eye:{value:ki()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:ki(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},dawn:{value:0},away:{value:ki(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},Au=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare;
`,Eu=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.22,.86,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.052-.03*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,Ru=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,UM=Au+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Eu+`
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
  o=vec4(grade(col*gain),1.);}`,FM=Au+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Eu+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,OM=Au+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+Eu+`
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
  o=vec4(grade(c),1.);}`,Cu=n=>{let e={};for(let t in Ne)e[t]=Ne[t];return Object.assign(e,n)};function An({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:l,out:c=n==="C",hut:h=n==="D"||n==="Q",gain:f=1,probe:d=[.1,.1,.3]}){let u={};i&&(u.FLOOR=1),r&&(u.FIG=1),s&&(u.VCOL=1),a&&(u.PIC=1),l&&(u.MORPH=1),c&&(u.OUT=1),h&&(u.HUT=1),n==="Q"&&(u.HFIG=1);let p=n?Tu[n]:{};return new Yr({glslVersion:Rs,vertexShader:Ru,fragmentShader:UM,defines:u,side:oi,uniforms:Cu({tCol:{value:e||p.col||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:f},pic:{value:0},blend:{value:0},probe:{value:ki(...d)}})})}var BM=()=>new Yr({glslVersion:Rs,vertexShader:Ru,fragmentShader:FM,side:oi,uniforms:Cu({})}),Dl=n=>new Yr({glslVersion:Rs,vertexShader:Ru,fragmentShader:OM,side:oi,uniforms:Cu({side:{value:n}})}),$r=(n,e={},t={})=>new Yr({glslVersion:Rs,vertexShader:Ru,fragmentShader:Au+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+Eu+n,side:oi,uniforms:Cu(e),...t}),Tu={};function Nl(n,e){return pr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Gn(t);return i.flipY=!1,i.colorSpace=Yi,i.anisotropy=4,i.needsUpdate=!0,i})}function s1(n){let e=new bs(n);return e.colorSpace=Yi,e.anisotropy=8,e.minFilter=Cr,e}function zM(){let e=new Uint8Array(1048576),t=(()=>{let f=7;return()=>(f=Math.imul(f,1664525)+1013904223>>>0)/4294967296})(),i=f=>{let d=Float32Array.from({length:f*f},t);return(u,p,v=f)=>{u*=f,p*=v;let S=Math.floor(u),g=Math.floor(p),m=u-S,M=p-g;m=m*m*(3-2*m),M=M*M*(3-2*M);let I=(R,P)=>d[(R%f+f)%f+(P%v+v)%v*f];return(I(S,g)*(1-m)+I(S+1,g)*m)*(1-M)+(I(S,g+1)*(1-m)+I(S+1,g+1)*m)*M}},r=i(8),s=i(31),a=i(97),l=i(211),c=i(256);for(let f=0,d=0;f<512;f++)for(let u=0;u<512;u++,d+=4){let p=u/512,v=f/512,S=s(p,v)*.16+a(p,v)*.4+l(p,v)*.44;e[d]=255*Math.min(1,Math.max(0,.5+(S-.5)*1.5+(r(p,v)-.5)*.1));let g=Math.sin(u*Math.PI/2+(f>>1)%2*1.57)*.22+Math.sin(f*Math.PI/2)*.22;e[d+1]=255*Math.min(1,Math.max(0,.5+g+(a(p,v)-.5)*.5+(s(p,v)-.5)*.3)),e[d+2]=255*Math.min(1,Math.max(0,.5+(l(p,v)-.5)*.5+(c(p,v,16)-.5)*.4+(a(p,v)>.84?.3:0))),e[d+3]=255*Math.min(1,Math.max(0,.5+(c(p,v,8)-.5)*.9+(l(p,v,13)-.5)*.5))}let h=new fo(e,512,512,Di);return h.wrapS=h.wrapT=ao,h.minFilter=Cr,h.magFilter=Vn,h.generateMipmaps=!0,h.needsUpdate=!0,h}var se={},jr={};function gi(n,e,t,i,r){let s=new mi;return s.setAttribute("position",new Zt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Zt(e,4,!0):new Zt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Zt(t,2,!0):new Zt(t,2)),i&&s.setAttribute("prop",new Zt(i,4,!0)),s.setIndex(new Zt(r,1)),s}var bp=n=>n[0]===31&&n[1]===139?Su(n):n;function wp(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let l=new Uint16Array(t,s+a.pos,a.nv*4),c=new Float32Array(a.nv*3);for(let d=0;d<a.nv;d++)for(let u=0;u<3;u++)c[d*3+u]=a.min[u]+l[d*4+u]/65535*a.ext[u];let h=gi(c,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni)),f=new rt(h,e(a));f.name=a.name,f.position.set(...a.pivot),f.matrixAutoUpdate=!0,pt.add(f),se[a.name]=f}return r}async function a1(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([pr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp"].map(r=>Nl(n+r,e))]);return Tu.D={col:i[0],l1:i[1],l2:i[2]},Tu.Q={col:i[3]},wp(bp(new Uint8Array(t)),r=>An({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}async function o1(){let n=bp(new Uint8Array(await(await pr("assets/men.bin.gz")).arrayBuffer())),e={};return wp(n,()=>{let t=An({vcol:!0,live:1,probe:[.1,.1,.42]});return t.defines.MAN=1,t}).meshes.forEach(({name:t})=>{let i=t.slice(4);e[i]=se[t],pt.remove(se[t]),delete se[t]}),e}var r1={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function l1(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Ne.tDet.value=zM();let s=pr(r+"bunk.bin.gz").then(c=>c.arrayBuffer()).then(c=>(i(),bp(new Uint8Array(c)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([c,h,f])=>{let d=await Nl(r+f,i);(Tu[c]||={})[h]=d}));let l=wp(await s,c=>c.name in r1?$r(`void main(){o=vec4(grade(${r1[c.name]}*2.6+vec3(.01)),1.);}`):c.atlas==="N"?c.name==="bulb"?$r("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):BM():An({atlas:c.atlas,live:c.atlas==="P"?1:0,fig:c.atlas==="P",floor:c.name==="staticA"}));for(let c in l.pics)jr[c]=l.pics[c]}function bn(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),l=new Float32Array(r*2),c=new Uint8Array(r*4).fill(255),h=[];for(let f=0,d=0;f<=i;f++)for(let u=0;u<=t;u++,d++)s.set([(u/t-.5)*n,(.5-f/i)*e,0],d*3),a.set([0,0,1],d*3),l.set([u/t,1-f/i],d*2),f<i&&u<t&&h.push(d,d+t+1,d+1,d+1,d+t+1,d+t+2);return gi(s,a,l,c,new Uint16Array(h))}function c1(n,e){let t=e.rot,i=new Ot().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var ut={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function So(){let n=innerWidth,e=innerHeight;Hn.setPixelRatio(ut.scale),Hn.setSize(n,e,!1),pe.aspect=n/e,pe.userData.wide=n>e,Ne.res.value.set(Hn.domElement.width,Hn.domElement.height,1),pe.updateProjectionMatrix()}function h1(n){if(n>.2||ut.lock)return;ut.ms+=(n*1e3-ut.ms)*.06,ut.fps=1e3/ut.ms;let e=ut.half?36:21.5,t=Math.abs(ut.ms-33.3)<1.6;if(ut.ms>e){if(ut.good=0,++ut.bad<46)return;if(ut.bad=0,t&&ut.step?.at30){ut.scale=ut.step.scale,ut.half=!0,ut.step=null,So();return}ut.scale>.95?(ut.step={scale:ut.scale,at30:t},ut.scale=Math.max(.9,ut.scale*.84),So()):ut.half||(ut.half=!0,ut.ms=33)}else ut.bad=0,!ut.half&&ut.ms<17.4&&ut.scale<ut.max&&++ut.good>600&&(ut.good=0,ut.scale=Math.min(ut.max,ut.scale*1.1),So())}function u1(){Object.assign(ut,{half:!1,bad:0,good:0,ms:16,step:null})}var{sin:Dr,cos:uC,PI:mr,abs:Sp,min:f1,max:kl,exp:Qr,hypot:Tp,atan2:d1,asin:p1,sqrt:fC}=Math,xt=(n,e=0,t=1)=>kl(e,f1(t,n)),gt=n=>(n=xt(n),n*n*(3-2*n)),Zi=(n,e,t)=>n+(e-n)*t,lt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18]},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[.5,.5,.5],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},Ap=n=>d1(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),Ep=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return p1(e[1]/Tp(...e))},_={at:"cover",p:new V(...lt.cover.p),yaw:Ap(lt.cover),pitch:Ep(lt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0},m1=(n,e)=>{let t=(n-e)%(2*mr);return e+(t>mr?t-2*mr:t<-mr?t+2*mr:t)};function st(n,e){if(_.at===n&&_.t>=1)return _.ox*=.999,Promise.resolve(!0);_.glance=null;let t=lt[n],i=_.p.clone(),r=new V(...t.p),s=Tp(i.x-r.x,i.z-r.z),a=_.yaw+_.ox,l=m1(Ap(t),a);if(_.from={a:i,b:r,yaw:a,pitch:_.pitch+_.oy,y1:l,p1:Ep(t),mid:null,d:s,fov:_.fov,f1:t.fov||0},t.hut)t.mid&&(_.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)_.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let c=i.clone().lerp(r,.5);c.x=Zi(c.x,.1,kl(i.z,r.z)>1.9?.9:.25),c.y=kl(i.y,r.y,1.5),_.from.mid=c}return _.dur=e||xt(.55+s*.62,.6,t.out?3.6:3),_.t=0,_.at=n,_.ox=_.oy=_.vx=_.vy=0,_.stepped=0,_.onArrive?.(!1),new Promise(c=>_.onArrive=c)}function Rp(n,e){let t=1.62/Math.max(480,innerHeight);_.ox+=n*t,_.oy+=e*t*.8,_.vx=xt(n*t,-.039,.039),_.glance=null}function It(n,e,t,i=1){let[r,s,a]=lt[_.at].look,l=r<5,c=m1(d1(-(n-_.p.x),-(t-_.p.z)),_.yaw+_.ox)-_.yaw,h=p1(xt((e-_.p.y)/Tp(n-_.p.x,e-_.p.y,t-_.p.z),-1,1))-_.pitch;l&&(c=xt(c,-r*.8,r*.8),h=xt(h,-a*.8,s*.8)),_.glance={yaw:c,pitch:h,k:i,t:l?1.2:3}}var Mp=()=>pe.aspect>1?60:xt(66+(.46-pe.aspect)*60,60,74);function g1(n){let e=lt[_.at];if(_.phase+=n,_.t<1){let I=_.from;_.t=f1(1,_.t+n/_.dur);let R=gt(_.t);if(I.mid){let T=1-R;_.p.set(0,0,0).addScaledVector(I.a,T*T).addScaledVector(I.mid,2*T*R).addScaledVector(I.b,R*R)}else _.p.lerpVectors(I.a,I.b,R);let P=gt(_.t*(I.mid?1.05:1.25));if(_.yaw=Zi(I.yaw,I.y1,P),_.pitch=Zi(I.pitch,I.p1,gt(_.t*1.1-.1))-(I.d>1?.1*Dr(mr*_.t):0),_.fov=R===1?I.f1:I.fov||I.f1?Zi(I.fov||Mp(),I.f1||Mp(),R):0,I.d>.8){let T=kl(1,Math.round(I.d/.68)),y=_.t*T;_.bob=Dr(mr*(y%1))*.026*Dr(mr*xt(_.t*1.15)),Math.floor(y)>_.stepped&&(_.stepped=Math.floor(y),_.onStep?.())}if(_.t===1){let T=_.onArrive;_.onArrive=null,_.bob=0,T?.(!0)}}if(_.glance&&(_.glance.t-=n)<0&&(_.glance=null),_.glance&&!_.grab){let I=_.glance,R=1-Qr(-n*2.6*I.k);_.ox+=(I.yaw-_.ox)*R,_.oy+=(I.pitch-_.oy)*R,Sp(I.yaw-_.ox)<.03&&(_.glance=null)}_.grab&&(_.glance=null),_.vx*=Qr(-n*12);let[t,i,r]=e.look,s=1-Qr(-n*9),a=_.t<1?_.from.p1:_.pitch,l=t<5?-r:-r-a,c=t<5?i:i-a;if(t<5&&Sp(_.ox)>t&&(_.ox=Zi(_.ox,Math.sign(_.ox)*t,s)),_.oy>c&&(_.oy=Zi(_.oy,c,s)),_.oy<l&&(_.oy=Zi(_.oy,l,s)),t<5){let I=Qr(-n*(_.grab?0:.9));_.ox*=I,_.oy*=I}let h=_.at==="upper"?0:_.breath,f=_.phase,d=Dr(f*1.45)*h,u=Dr(f*.61+1)*.6+Dr(f*.37)*.4;_.shake*=Qr(-n*4.2),_.jolt*=Qr(-n*7),_.roll+=(_.rollTo-_.roll)*(1-Qr(-n*3));let p=_.shake,v=_.yaw+_.ox+.0065*u+p*.02*Dr(f*47),S=_.pitch+_.oy+.0042*d+p*.024*Dr(f*53)-_.jolt*.03;pe.position.copy(_.p).add(_.extra),pe.position.y+=.0042*d-_.bob+p*.006*Dr(f*61),pe.position.x+=.004*u+Dr(mr*_.stepped)*_.bob,pe.rotation.set(S,v,_.roll+.004*u-_.vx*.22,"YXZ");let g=(_.fov||Mp())*(pe.aspect>1?.8:1),m=_.at==="draw"&&!_.drawn?gt((_.t-.23)/.69):0;_.drawZoom=Zi(_.drawZoom||0,m,1-Qr(-n*8)),g=Zi(g,xt(360/mr*Math.atan(innerHeight*335e-6),15,46),_.drawZoom),_.scanZoom=(_.scanZoom||0)+((_.at==="field"||_.at==="choice"?1:0)-(_.scanZoom||0))*(1-Qr(-n*5));let M=360/mr*Math.atan(.405/pe.aspect);g+=kl(0,M-g)*_.scanZoom,Sp(pe.fov-g)>.01&&(pe.fov=g,pe.updateProjectionMatrix()),pe.updateMatrixWorld(),Ne.eye.value.copy(pe.position)}function vi(n){let e=lt[n];_.at=n,_.t=1,_.p.set(...e.p),_.yaw=Ap(e),_.pitch=Ep(e),_.ox=_.oy=_.vx=_.vy=_.bob=0,_.drawn=!1,_.drawZoom=_.scanZoom=0,_.grab=!1,_.fov=e.fov||0,_.roll=_.rollTo=0,_.glance=null,_.onArrive=null,_.extra.set(0,0,0)}var At={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new Kt,tips:{},tap:0},Ji,es,Cs;async function b1(){let n=new Uint8Array(await(await pr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=Su(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);Cs=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=Cs.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(Cs.poses.length*i*6/4)*4+i*4,Cs.tri*3),Ji={},es={},Cs.poses.forEach((c,h)=>{let f=new Int16Array(e,s+h*i*6,i*3),d=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)d[p]=f[p]/32767*Cs.scale;for(let p=0;p<r.length;p+=3){let v=r[p]*3,S=r[p+1]*3,g=r[p+2]*3,m=d[S]-d[v],M=d[S+1]-d[v+1],I=d[S+2]-d[v+2],R=d[g]-d[v],P=d[g+1]-d[v+1],T=d[g+2]-d[v+2],y=M*T-I*P,A=I*R-m*T,B=m*P-M*R;for(let k of[v,S,g])u[k]+=y,u[k+1]+=A,u[k+2]+=B}for(let p=0;p<i*3;p+=3){let v=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=v,u[p+1]/=v,u[p+2]/=v}Ji[c]=d,es[c]=u});let a=new Uint8Array(e,s+Math.ceil(Cs.poses.length*i*6/4)*4,i*4);[a,r]=VM(a,r),i=a.length/4;let l=gi(Ji.relax.slice(),es.relax.slice(),new Float32Array(i*2),a,r);At.mesh=new rt(l,An({vcol:!0,live:1,probe:[.12,.08,.3]})),At.mesh.frustumCulled=!1,At.mesh.visible=!1,At.tips=Cs.tips,pt.add(At.mesh)}function VM(n,e){let t=n.length/4,i=Ji.relax,r=new Map,s=new Int32Array(t),a=new Map,l=[];for(let m=0;m<t;m++){let M=[0,1,2].map(I=>Math.round(i[m*3+I]*2e4)).join();r.has(M)||r.set(M,m),s[m]=r.get(M)}for(let m=0;m<e.length;m+=3)for(let M=0;M<3;M++){let I=e[m+M],R=e[m+(M+1)%3],P=s[I]<s[R]?s[I]+"_"+s[R]:s[R]+"_"+s[I];a.has(P)?a.set(P,null):a.set(P,[I,R])}let c=[...a.values()].filter(Boolean),h=Math.max(...c.map(([m])=>i[m*3+2]));c=c.filter(([m,M])=>i[m*3+2]>h-.065&&i[M*3+2]>h-.065);let f=[...new Set(c.flat())],d=new Map(f.map((m,M)=>[m,M])),u=At.ring=f.length,p=[[.1,1.12],[.62,1.7]],v=t+u*p.length,S=[...e];c.forEach(([m,M])=>{let I=[m,M],R=P=>P;p.forEach((P,T)=>{let y=k=>t+T*u+d.get(k),A=T?t+(T-1)*u+d.get(m):m,B=T?t+(T-1)*u+d.get(M):M;S.push(B,A,y(m),B,y(m),y(M))})});for(let m in Ji){let M=new Float32Array(v*3),I=new Float32Array(v*3),R=[0,0,0];M.set(Ji[m]),I.set(es[m]);for(let P of f)for(let T=0;T<3;T++)R[T]+=Ji[m][P*3+T]/u;p.forEach(([P,T],y)=>f.forEach((A,B)=>{let k=(t+y*u+B)*3;for(let O=0;O<3;O++)M[k+O]=R[O]+(Ji[m][A*3+O]-R[O])*(O<2?T:0)+(O===2?P:0),I[k+O]=es[m][A*3+O]})),Ji[m]=M,es[m]=I}let g=new Uint8Array(v*4);return g.set(n),p.forEach((m,M)=>f.forEach((I,R)=>g.set(n.subarray(I*4,I*4+4),(t+M*u+R)*4))),[g,new Uint16Array(S)]}var v1=new V,Ul=new V,Is=new V,x1=new Ot,oa=new V,y1=new V,Iu=new Kt,_1=new V;function gn(n,e,t="i"){At.mesh&&(At.pose!==e&&(GM(),At.pose=e,At.blend=0),At.target=n,At.tip=t,!At.on&&At.k<.02&&(At.k=0,At.fresh=!0),At.on=!0)}At.gripPose=()=>({p:Ji.grip,n:es.grip});At.poses=()=>({P:Ji,N:es});var li=()=>{At.on=!1},Pu,Cp;function GM(){let n=At.mesh.geometry;Pu=n.attributes.position.array.slice(),Cp=n.attributes.normal.array.slice()}function w1(n){let e=At;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Pu){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,l=a.attributes.position.array,c=a.attributes.normal.array,h=Ji[e.pose],f=es[e.pose],d=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<l.length;u++)l[u]=Pu[u]+(h[u]-Pu[u])*d,c[u]=Cp[u]+(f[u]-Cp[u])*d;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();oa.copy(t.at),_1.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(pe.matrixWorld),t.arm?Is.copy(t.arm):Is.copy(_1).sub(oa),Is.normalize(),Ul.copy(t.up||pe.up),Ul.addScaledVector(Is,-Ul.dot(Is)).normalize(),v1.crossVectors(Ul,Is),x1.makeBasis(v1,Ul,Is),Iu.setFromRotationMatrix(x1);let i=e.tips[e.pose][e.tip];y1.set(i[0],i[1],i[2]).applyQuaternion(Iu),oa.sub(y1);let r=1-e.k;oa.addScaledVector(Is,r*.34+e.tap*.035),oa.y-=r*.16,e.fresh&&(e.pos.copy(oa),e.q.copy(Iu),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(oa,s),e.q.slerp(Iu,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var HM={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},M1=[],T1=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{M1[e]=await createImageBitmap(await pr(`assets/${n}.jpg`))})),A1=()=>Promise.all(Object.entries(HM).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),S1=11,Qt=()=>(S1=Math.imul(S1,1664525)+1013904223>>>0)/4294967296,Uu="#1b2450";var Nu="#8c2420";function Mo(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let l=0;l<46*i;l++){let c=Qt()*n,h=Qt()*e,f=(.05+Qt()*.3)*n,d=s.createRadialGradient(c,h,0,c,h,f);d.addColorStop(0,`rgba(${Qt()<.5?"96,70,36":"225,215,185"},${.05*i})`),d.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=d,s.fillRect(0,0,n,e)}for(let l=0;l<90*i;l++)s.fillStyle=`rgba(80,55,30,${Qt()*.22})`,s.beginPath(),s.arc(Qt()*n,Qt()*e,Qt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function et(n,e,t,i,r,s="lee",a=Uu,l=0){if(n.save(),n.translate(t,i),n.rotate(l+(s==="form"?0:(Qt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let c=0;for(let h of e.split(" "))n.globalAlpha=.82+Qt()*.18,n.fillText(h,c,(Qt()-.5)*r*.07),c+=n.measureText(h+" ").width}n.restore()}var $i=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function ku(n,e,t,i,r=Uu,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(Qt()+.3)+(a/9%s-s/2)*2);n.stroke()}function To(n,e,t,i=1,r=Uu,s=1){n.save(),n.translate(e,t),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let a=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*a,-2+20*a),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}var Wn=768,Fl=1040,Pp=[Wn,Fl],WM=["CHIN K. S.","GOH B. H.","HAFIZ B. RAHMAN","LEE W. M.","LIM T. K.","RAVI S/O CHANDRAN","TAN J. W.","WEE C. H."],ts=n=>330+n*62;function Ol(n,e,t=!0){let[i,r]=Mo(Wn,Fl);if(t)for(let s of[Wn*.3,Wn*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return et(r,n,56,122,40,"form","#22262c"),et(r,e,56,164,25,"form","#3b3f45"),$i(r,50,182,Wn-50,182,4),[i,r]}function E1(n=[],e=!1){let[t,i]=Ol("STRENGTH STATE","BUNK 44    A COY    INF TRG DEPOT, P. TEKONG");return et(i,"DATE",56,232,24,"form","#3b3f45"),et(i,e?"29 Aug 96":"28 Aug 96",134,232,36),et(i,e?"FIRST PARADE":"LAST PARADE",400,232,24,"form","#3b3f45"),et(i,e?"0600 h":"2230 h",582,232,36),et(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),et(i,"PRESENT",596,282,23,"form","#3b3f45"),WM.forEach((r,s)=>{$i(i,50,ts(s)+18,Wn-50,ts(s)+18,1.5,"rgba(40,50,60,.35)"),et(i,s+1+"",66,ts(s),29,"form","#22262c"),et(i,"REC "+r,126,ts(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,ts(s)-32,40,40)}),$i(i,50,840,Wn-50,840,4),et(i,"STRENGTH",56,898,28,"form","#22262c"),et(i,"PRESENT",300,898,28,"form","#22262c"),et(i,"ABSENT",540,898,28,"form","#22262c"),et(i,"8",212,902,50),et(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),$i(i,250,984,Wn-60,984,1.5),et(i,"Lee W. M.",270,974,42),n.forEach((r,s)=>r&&To(i,650,ts(s)-12)),t}var Lp=(n,e,t,i,r,s,a)=>e.forEach(l=>{if(l){let[c,...h]=Array.isArray(l)?l:[l];if(et(n,c,60,t,r,i,a),h[0]==="x"){n.font=`${r}px b${i}`;let f=n.measureText(c).width;ku(n,56,t-r*.28,f,a),ku(n,60,t-r*.18,f-10,a,3)}}t+=s});function R1(n=!1){let[e,t]=Ol("OCCURRENCES","28 AUG 96    DUTY RECRUIT: LEE W. M.");for(let i=0;i<12;i++)$i(t,50,250+i*62,Wn-50,250+i*62,1.2,"rgba(60,80,110,.3)");return Lp(t,["2230  Last parade. 8 present.","2240  Lights out.",...n?["2245  Reported Ravi missing.","2245  No jeep. Roll says 8.","2246  Voice from his bed."]:[["2245  Call for stretcher.","x"],"2245  Guardroom. No report.","2246  Ravi back in bed."]],244,"lee",37,62,Uu),e}function C1(){let[n,e]=Ol("OCCURRENCES","19 NOV 94    DUTY RECRUIT: YEO H. L.");for(let t=0;t<12;t++)$i(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");Lp(e,["0205  Knocking. Third door only.","0206  Said he is Ahmad.","0207  Opened for him."],244,"yeo",27,62,"#1c1c28");for(let t=0;t<6;t++)et(e,"0600  Strength 8. Present 8.",60,244+62*(4+t),44,"faizal","#1c1c28",0);return et(e,"Ahmad was warded that night. \u2014 Sgt",120,950,40,"ravi",Nu,-.05),n}function I1(){let[n,e]=Ol("OCCURRENCES","03 MAR 87    DUTY RECRUIT: FAIZAL B. OSMAN");for(let t=0;t<12;t++)$i(e,50,250+t*62,Wn-50,250+t*62,1.2,"rgba(60,80,110,.3)");return Lp(e,["0150  Phone. My buddy\u2019s voice.","0210  Knocking. The same voice.","0215  It only says what it has","          heard somebody say.","0230  Book 8, beds 7. I marked","          him present. He was not.","0235  Somebody answered","          to my name.","0240  Rubbed out the tick.","0240  Knocking stopped.","","Whoever reads this, count."],244,"faizal",50,62,"#22222c"),n}function Bl(n="OCCURRENCES",e="29 AUG 96    BUNK 44"){let[t,i]=Ol(n,e);for(let r=0;r<12;r++)$i(i,50,250+r*62,Wn-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function P1(){let[n,e]=Mo(Wn,Fl,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Qt()*Wn,Qt()*Fl,1+Qt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),et(e,"STRENGTH BOOK",208,630,44,"form","#22262c"),et(e,"A COY",160,700,27,"form","#3b3f45"),et(e,"P. TEKONG",430,700,27,"form","#3b3f45"),et(e,"From  Jan 87",160,768,40),et(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Wn/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Wn/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Qt()*.7})`,e.beginPath(),e.ellipse(Qt()*Wn,Qt()*Fl*.5,Qt()*9,Qt()*3,Qt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var gr=(n,e,t,i,r=1)=>{let[s,a]=Mo(n,e,t,r);return i(a,n,e),s},qn={p_orders:n=>gr(512,708,"#d2ccb8",(e,t)=>{et(e,"STANDING ORDERS",60,70,43,"form","#20242a"),et(e,"DUTY RECRUIT",130,112,34,"form","#20242a"),$i(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Third door stays bolted","   after lights out.","3. Answer the phone by","   the third ring.","4. No names through a","   closed door.",n?"5. THE BEDS MUST AGREE":"5. THE BOOK MUST AGREE",n?"   WITH THE BOOK.":"   WITH THE BEDS."])et(e,r,36,i,31,"form","#262a30"),i+=53;$i(e,86,i-40,470,i-40,4,Nu)}),p_card:()=>gr(512,711,"#d8d2bd",(n,e)=>{et(n,"TELEPHONE",120,84,50,"form",Nu),$i(n,30,112,e-30,112,4),[["COY OFFICE",2],["MEDICAL",4],["RANGE HUT",5],["GUARDROOM",9]].forEach(([t,i],r)=>{et(n,t,40,220+r*118,47,"form","#22262c"),et(n,i+"",418,226+r*118,72,"form","#22262c"),$i(n,30,250+r*118,e-30,250+r*118,2)})}),p_calendar:n=>gr(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"28",t/2,350),e.font="44px bform",e.fillText(n?"FRIDAY":"WEDNESDAY",t/2,430),e.fillStyle=Nu,e.font="38px serif",n||(e.fillText("\u4E03\u6708\u5341\u4E94",t/2,500),e.fillText("\u4E2D\u5143\u7BC0",t/2,552)),e.textAlign="left"}),p_nameRavi:()=>Du("REC RAVI"),p_nameLee:()=>Du("REC LEE W M"),p_bunk1:()=>Du("LEE"),p_bunk2:()=>Du("RAVI"),p_torch:()=>gr(384,82,"#b9ae8c",n=>et(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>gr(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Lu(44),p_out42:()=>Lu(42),p_out43:()=>Lu(43),p_out44:()=>Lu(44),p_str42:()=>Ip(42,"7","1"),p_str43:()=>Ip(43,"8","-"),p_str44:()=>Ip(44,"8","-"),p_note:()=>gr(512,512,"#d9cf6f",(n,e)=>{["Lee","If I\u2019m late on Sat,","pick up the cake.","Receipt in my wallet.","Don\u2019t let Amma pay","you back!"].forEach((t,i)=>et(n,t,40,78+i*74,i?53:62,"ravi","#1c2a5c")),et(n,"Ravi",350,494,46,"ravi","#1c2a5c")},.5),p_birthday:n=>gr(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),et(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),et(e,"Amma",128,396,64,"ravi","#5b1f2c"),et(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?et(e,"Lee",236,488,46,"lee","#1b2450"):et(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>gr(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Lu=n=>gr(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),Ip=(n,e,t)=>gr(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["STRENGTH","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],l)=>{let c=168+l*104;i.fillStyle="#b8b296",i.fillText(s,34,c),i.fillRect(34,c+26,r-68,2),et(i,a,262,c+8,78,"lee","#e9e6da")}),t==="1"&&et(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(Qt()*r,100+Qt()*340),i.rotate(-.4+Qt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Du=n=>gr(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function L1(){let[n,e]=Mo(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}function D1(){let[n,e]=Mo(512,512,"#141312",.3);e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.fillStyle="#17120e",e.textAlign="center",e.textBaseline="middle",e.font="58px bform";for(let t=0;t<10;t++){let i=Ps(t);e.fillText((t+1)%10,Math.cos(i)*172,-Math.sin(i)*172+4)}return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}var Ps=n=>(62+n*29.5)*Math.PI/180;function N1(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=Ps(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=Ps(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Nr=n=>s1(n);function k1(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function U1(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Qt()*.3})`,e.fillRect(0,t,64,1);return n}function Fu(n){let[e,t]=Mo(360,522,"#e4dfd0",.4),i=M1[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),et(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var Op={};Yf(Op,{V:()=>fe,W:()=>x,book:()=>He,build:()=>kp,closeBook:()=>ZM,dialAt:()=>Xl,dialPoint:()=>Fp,fig:()=>kt,flip:()=>ss,hitBox:()=>Ui,holdPencil:()=>ma,onPlane:()=>ga,pagePoint:()=>rs,pages:()=>pa,pic:()=>hn,rayAt:()=>hi,screen:()=>Ro,track:()=>Xu,update:()=>Up});var{sin:rn,cos:yi,PI:_i,abs:ql,min:Ao,max:is,exp:ti,atan2:qM,hypot:z1}=Math,fe=(n,e,t)=>new V(n,e,t),x={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},hn={},Vl={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},He={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Xn(n,e,t,i=1,r=!1){let s=jr[n],a=new rt(bn(s.w,s.h),An({tex:Nr(e),pic:!0,live:i,probe:t,out:r}));return c1(a,s),n==="p_dial"&&a.translateZ(.0032),pt.add(a),hn[n]=a,a}var qu=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Nr(e),this.mesh=new rt(bn(He.w*(i?1.04:1),He.h*(i?1.03:1),1,r),An({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(He.x,He.y+.013-t*.0012,He.z-He.h/2),this.mesh.frustumCulled=!1,pt.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=He.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,l=He.w/2*(this.stiff?1.04:1),c=this.stiff?0:.012*(this.l||0);for(let h=0;h<=s;h++){let f=h/s,d=this.stiff?this.f*_i*.985:_i*.985*gt(xt(this.f*1.7-.7*(1-f)))+c*f*f*3;for(let u=0;u<2;u++)e.position.setXYZ(h*2+u,u?l:-l,i+this.f*(this.i*.0024),r),e.normal.setXYZ(h*2+u,0,yi(d),-rn(d));i+=rn(d)*a,r+=yi(d)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&He.top===this.i?1:0;t!==(this.l||0)&&(this.l=ql(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-ti(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-ti(-e*30)):ql(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-ti(-e*7.5)),this.bend())}},rs=(n,e,t=.002)=>fe(He.x+(n-.5)*He.w,He.y+.013+t,He.z-He.h/2+e*He.h),Wu,da,V1,G1,ha,Ls,Ou,Np,ua;function XM(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,l,c,h=0)=>{e.beginPath(),e.ellipse(s,a,l,c,h,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,l=s?-1:1;r(a+3*l,76,31,50,.06*l),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,l])=>r(s,a,l,l*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Xu(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,l,c,h=.3],f)=>{let d=s===3?.2:.125,u=yi(c),p=rn(c);for(let[v,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let g=v*d,m=S*h;e.push(a-g*u+m*p,.003+f*2e-5,l+g*p+m*u),t.push(0,1,0),i.push((s+.5+v*.98)/4,.5+S)}r.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}),ua.geometry.dispose(),ua.geometry=gi(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),ua.visible=n.length>0}function YM(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,l)=>{let c=e.createRadialGradient(r,s,0,r,s,a);c.addColorStop(0,`rgba(0,0,0,${l})`),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new rt(bn(.78,1.05),new ea({map:new bs(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-_i/2,i.visible=!1,pt.add(i),i}function kp(){let n=new rt(bn(34,14),Dl(1));n.position.set(0,3,13),n.rotation.y=_i,pt.add(n);let e=new rt(bn(150,40),Dl(-1));e.position.set(0,3,-7),pt.add(e),Xn("p_orders",qn.p_orders(),[.35,.08,.4]),Xn("p_card",qn.p_card(),[.25,.05,.4]),Xn("p_calendar",qn.p_calendar(),[.3,.1,.4]),Xn("p_44",qn.p_44(),[.05,.15,.4]),Xn("p_nameRavi",qn.p_nameRavi(),[.12,.2,.4]),Xn("p_nameLee",qn.p_nameLee(),[.12,.2,.4]),Xn("p_bunk1",qn.p_bunk1(),[.05,.25,.4]),Xn("p_bunk2",qn.p_bunk2(),[.05,.25,.4]),Xn("p_torch",qn.p_torch(),[.2,.05,.4]),Xn("p_cig",qn.p_cig(),[.02,.1,.2]),Xn("p_clock",L1(),[.6,.2,.5]),Xn("p_note",qn.p_note(),[.1,.1,.2]),Xn("p_birthday",qn.p_birthday(),[.02,.08,.15]),Xn("p_photo",Fu(),[.1,.1,.2]),jr.p_bag&&(Xn("p_bag",qn.p_bag(),[.05,.15,.5]),se.kitbag.attach(hn.p_bag),hn.p_bag.rotateZ(_i),x.bagY=se.kitbag.position.y);let t=(u,p,v)=>{let S=bn(u,p);S.translate(0,p*.42,0);let g=new rt(S,$r("void main(){o=vec4(grade(vec3(.004)),1.);}"));return g.position.set(.2,2.79,.0445+v),pt.add(g),g};V1=t(.01,.058,0),G1=t(.007,.086,6e-4);let i=(u,p,v,S)=>{se[p].attach(u),u.position.set(v,S,-.0112),u.rotation.set(0,_i,0)};i(hn.p_note,"lockRavi",-.155,.47),i(hn.p_photo,"lockRavi",-.125,.28),se.lockRavi.attach(hn.p_nameRavi),se.lockLee.attach(hn.p_nameLee),hn.p_nameRavi.position.set(-.138,.63,.0092),hn.p_nameLee.position.set(-.138,.63,.0092),se.door.attach(se.bolt),se.door.attach(se.handle),se.door.attach(hn.p_44),se.torch.attach(hn.p_torch),x.boltX=se.bolt.position.x;let r=Xn("p_dial",D1(),[.2,.04,.4]);Wu=new rt(bn(.114,.114),An({tex:Nr(N1()),pic:!0,live:1,probe:[.2,.04,.4]})),Wu.position.z=.0022,r.add(Wu),Ou=new rt(bn(.03,.006),An({tex:Nr(k1()),pic:!0,live:1})),Ou.position.set(yi(-.24)*.048,rn(-.24)*.048,.0034),Ou.rotation.z=-.24,r.add(Ou),da=new rt(KM(),$r("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),da.frustumCulled=!1,pt.add(da);let s=new rt(JM(He.w*1.04,.012,He.h*1.03),An({tex:Nr(U1()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(He.x,He.y+2e-4,He.z),pt.add(s),He.board=s,ha=new Wr;let a=new rt($M(),An({vcol:!0,live:1}));ha.add(a),ha.visible=!1,pt.add(ha);let l=At.mesh.geometry.clone(),c=At.gripPose(),h=l.attributes.position.array,f=l.attributes.normal.array;for(let u=0;u<h.length;u+=3)h[u]=-c.p[u],h[u+1]=c.p[u+1],h[u+2]=c.p[u+2],f[u]=-c.n[u],f[u+1]=c.n[u+1],f[u+2]=c.n[u+2];let d=l.index.array;for(let u=0;u<d.length;u+=3){let p=d[u];d[u]=d[u+1],d[u+1]=p}Ls=new rt(l,An({vcol:!0,live:1,probe:[.11,.07,.24]})),Ls.frustumCulled=!1,Ls.visible=!1,pt.add(Ls);for(let u of[42,43,44])for(let p of["p_out","p_str"]){let v=Xn(p+u,qn[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&se.door.attach(v)}ua=new rt(bn(.01,.01),new ea({map:new bs(XM()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),ua.frustumCulled=!1,ua.visible=!1,pt.add(ua),se.strayboot.visible=!1,x.home={recv:{p:se.receiver.position.clone(),q:se.receiver.quaternion.clone()},torch:{p:se.torch.position.clone(),q:se.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])se[u].visible=!1;Np=YM()}function pa(n){for(let e of He.sheets)pt.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();He.top=0,He.sheets=[new qu(P1(),0,!0),...n.map((e,t)=>new qu(e,t+1))],He.top=0}function ss(n){let e=He,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function ZM(){for(let n of He.sheets)n.to=0;He.top=0}function JM(n,e,t){let i=bn(1,1),r=[],s=[],a=[],l=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([h,f,d,u],p)=>{for(let[v,S]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(h[0]+f[0]*v+d[0]*S,h[1]+f[1]*v+d[1]*S,h[2]+f[2]*v+d[2]*S),s.push(...u),a.push(v+.5,S+.5);l.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),gi(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(l))}function $M(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,l,c],h)=>{for(let f=0;f<s;f++){let d=f/s*2*_i;if(e.push(a*yi(d),l,a*rn(d)),t.push(yi(d),0,rn(d)),i.push(...c.map(u=>(u/255)**2*255),255),h){let u=(h-1)*s+f,p=(h-1)*s+(f+1)%s;r.push(u,u+s,p,p,u+s,p+s)}}}),gi(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var ca=300,ci=5;function KM(){let n=[];for(let e=0;e<ca-1;e++)for(let t=0;t<ci;t++){let i=e*ci+t,r=e*ci+(t+1)%ci;n.push(i,i+ci,r,r,i+ci,r+ci)}return gi(new Float32Array(ca*ci*3),new Float32Array(ca*ci*3),new Float32Array(ca*ci*2),new Uint8Array(ca*ci*4),new Uint16Array(n))}var Bu=fe(),zu=fe(),Gl=fe(),Vu=fe(),F1=fe(),Hl=fe(),Gu=fe(),Hu=fe(),Dp=fe(),la=fe();function jM(){Bu.set(1.625+.235*gt(x.recv),.778,.19+.05*x.recv),zu.set(-.098,-.03,0).applyQuaternion(se.receiver.quaternion).add(se.receiver.position);let n=Bu.distanceTo(zu);Gl.addVectors(Bu,zu).multiplyScalar(.5),Gl.y-=is(.02,.42-n*.5),Gl.z-=.02,Gl.x-=.16-.26*x.recv;let e=da.geometry.attributes.position,t=da.geometry.attributes.normal,i=(a,l)=>l.set(0,0,0).addScaledVector(Bu,(1-a)*(1-a)).addScaledVector(Gl,2*a*(1-a)).addScaledVector(zu,a*a),r=.0068,s=40;for(let a=0;a<ca;a++){let l=a/(ca-1);i(l,Vu),i(Ao(1,l+.01),F1),Gu.subVectors(F1,i(is(0,l-.01),Hl)).normalize(),Hu.set(0,0,1).cross(Gu).normalize(),Dp.crossVectors(Gu,Hu);let c=l*s*2*_i,h=r*gt(l*14)*gt((1-l)*14);Vu.y=is(Vu.y,.7725),Hl.copy(Vu).addScaledVector(Hu,yi(c)*h).addScaledVector(Dp,rn(c)*h);for(let f=0;f<ci;f++){let d=f/ci*2*_i;la.set(0,0,0).addScaledVector(Hu,yi(c)*yi(d)).addScaledVector(Dp,rn(c)*yi(d)).addScaledVector(Gu,rn(d)),e.setXYZ(a*ci+f,Hl.x+la.x*.0021,Hl.y+la.y*.0021,Hl.z+la.z*.0021),t.setXYZ(a*ci+f,la.x,la.y,la.z)}}e.needsUpdate=t.needsUpdate=!0}var Wl=new Kt,ns=fe(),H1=new Ot,kr=fe(),fa=fe(),Eo=fe(),QM=(n,e,t,i)=>(kr.copy(e).normalize(),fa.copy(t).addScaledVector(kr,-t.dot(kr)).normalize(),Eo.crossVectors(kr,fa),n.setFromRotationMatrix(H1.makeBasis(kr,fa,Eo))),kt={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},xi=0;function Up(n,e){xi+=n,Ne.time.value=xi;for(let y in x.L)x.L[y]+=(x.T[y]-x.L[y])*(1-ti(-n*(y==="spill"?9:5)));let t=x.L,i=1-.05*(rn(xi*31)>.93?1:0)-.02*rn(xi*7.3),r=x.flicker>0?rn(xi*43)+rn(xi*71)>.1?1:.12:1;x.flicker=is(0,x.flicker-n),Ne.lamp.value.set(...Vl.lamp).multiplyScalar(t.lamp*(1+.012*rn(xi*13))*r),Ne.corr.value.set(...Vl.corr).lerp(ns.set(1,.8,.58),x.dawn).multiplyScalar(t.corr*i*(x.corrF??1)*(x.dip>0?.03:1)),x.dip=is(0,(x.dip||0)-n);let s=Ne.flash.value;Ne.moon.value.set(...Vl.moon).lerp(ns.set(1,.93,.82),x.dawn).multiplyScalar(t.moon+s*(x.hut?.25:5)),Ne.tube.value.set(...Vl.tube).multiplyScalar(t.tube*(x.tubeF??1)),Ne.spill.value.set(...Vl.spill).multiplyScalar(t.spill*i),Ne.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Ne.moon.value,.012),Ne.dawn.value=x.dawn,Ne.away.value.set(is(0,t.corr)*i*(x.midF??1)*(x.dip>0?.03:1),is(0,t.corr)*i*(x.farF??1)*(x.dip>0?.03:1),gt(ql(x.door)/1.2)),Ne.gap.value=t.corr*.95*i*(1-gt(x.door*3)),Ne.flash.value*=ti(-n*7);let a=-rn(pe.rotation.y)*yi(pe.rotation.x),l=-yi(pe.rotation.y)*yi(pe.rotation.x),c=1.35-pe.position.x,h=.25-pe.position.z,f=z1(c,h),d=gt(((a*c+l*h)/f-.35)/.5)*gt((3.2-f)/2)*Ao(1,t.lamp);d=is(d,gt(-pe.rotation.x*1.4-.5)*(f<1?1:0),Ao(1,t.tube),Ao(1,t.spill*1.4)*(_.at==="open"?.85:.7),x.torch&&x.torchOn?.55:0),pe.position.z<-.1&&(d=.3+.55*Ao(1,pe.position.x>-3.6?x.corrF??1:pe.position.x>-9?x.midF??1:x.farF??1));let u=x.hut?x.hut*x.expo:x.expo*Zi(4.1,1,d)*(!x.torch&&["lockRavi","lockLee","low"].includes(_.at)?1.7:1);Ne.expo.value+=(u-Ne.expo.value)*(1-ti(-n*(u<Ne.expo.value?4:1.3))),x.door+=(x.doorTo-x.door)*(1-ti(-n*3.4)),x.rattle*=ti(-n*7),se.door.material?.uniforms&&(se.door.material.uniforms.gain.value=Zi(1,.26,gt(ql(x.door)/1.2))),se.door.rotation.y=x.door+x.rattle*.012*rn(xi*58),se.bolt.position.x=x.boltX+x.bolt*.083+x.rattle*.002*rn(xi*77),se.bolt.rotation.x=-x.boltTurn||0,se.handle.rotation.z=-x.handle*.62-x.rattle*.03*rn(xi*49);for(let y of["lockRavi","lockLee"])x[y]+=(x[y+"To"]-x[y])*(1-ti(-n*5)),se[y].rotation.y=x[y];x.fanV+=(x.fan-x.fanV)*(1-ti(-n*.7)),x.fanA=(x.fanA||0)+n*4.4*x.fanV,se.fan0.rotation.y=x.fanA,se.fan1.rotation.y=-x.fanA*.93+1;let p=x.home.recv,v=se.receiver;x.recv+=((x.held?1:0)-x.recv)*(1-ti(-n*7));let S=gt(x.recv),g=pe.aspect>1,m=_.at==="dial"?.022:0;ns.set((g?.125:.07)+m,-.047-m,-.128).applyMatrix4(pe.matrixWorld),QM(Wl,kr.set(-.2,-.62,-.74).transformDirection(pe.matrixWorld).clone(),fa.set(.85,-.42,.1).transformDirection(pe.matrixWorld).clone()),v.position.lerpVectors(p.p,ns,S),v.position.y+=rn(S*_i)*.05,v.quaternion.slerpQuaternions(p.q,Wl,S),x.ring&&!x.held&&(v.position.y+=ql(rn(xi*95))*.0016*x.ring,v.rotation.z+=rn(xi*88)*.006*x.ring),v.material.uniforms.live.value=S,v.material.uniforms.probe.value.set(.15,.08,.3),(S>.002||x.ring||!da.done)&&(jM(),da.done=S<=.002&&!x.ring),hn.p_dial.material.uniforms.live.value=1,Wu.rotation.z=-x.dial;for(let y of He.sheets)y.step(n);G1.rotation.z=-x.minutes/60*2*_i,V1.rotation.z=-x.minutes/720*2*_i;let M=se.torch,I=x.home.torch;x.torchK=(x.torchK||0)+((x.torch?1:0)-(x.torchK||0))*(1-ti(-n*6));let R=gt(x.torchK);x.low=(x.low||0)+((["desk","book","dial","gap"].includes(_.at)||x.stow?1:0)-(x.low||0))*(1-ti(-n*5)),ns.set((g?-.21:-.098)-.06*x.low,-.158-.17*x.low+.01*rn(xi*1.4),-.335).applyMatrix4(pe.matrixWorld);let P=fa.set(.02,.1,-1).transformDirection(pe.matrixWorld).clone();if(x.aim||=P.clone(),x.aim.lerp(P,1-ti(-n*9)).normalize(),Eo.copy(x.aim),kr.set(0,1,0).cross(Eo).normalize(),fa.crossVectors(Eo,kr),Wl.setFromRotationMatrix(H1.makeBasis(kr,fa,Eo)),R>.001){let y=x.torchFix||=t2();Wl.multiply(y),M.position.lerpVectors(I.p,ns,R),M.quaternion.slerpQuaternions(I.q,Wl,R)}M.material.uniforms.live.value=R,M.material.uniforms.probe.value.set(.04,.03,.12),Ne.torch.value+=((x.torch&&x.torchOn?1.25*(1-.75*x.low):0)*(x.torchF??1)-Ne.torch.value)*(1-ti(-n*22)),x.torchSelf&&!x.torch?(Ne.torch.value+=(.9*(x.torchF??1)-Ne.torch.value)*(1-ti(-n*30)),Ne.torchAt.value.set(1.93,.83,.6),Ne.torchTo.value.set(-.02,-.015,1).normalize()):(Ne.torchTo.value.copy(x.aim),Ne.torchAt.value.copy(ns.set(-.1,-.09,-.34).applyMatrix4(pe.matrixWorld))),Ls.visible=R>.5,Ls.visible&&(Ls.position.set((g?-.245:-.128)-.06*x.low,-.222-.17*x.low+.01*rn(xi*1.4),-.215).applyMatrix4(pe.matrixWorld),Ls.quaternion.copy(pe.quaternion).multiply(e2));let T=kt.it.on?kt.it:kt.ravi.on?kt.ravi:null;Np.visible=!!T&&T.z>-2,T&&Np.position.set(T.x,.006,T.z+.27);for(let y in kt){let A=kt[y],B=se["fig_"+y];B.visible=A.on,A.on&&(B.position.set(A.x,A.y||0,A.z),B.rotation.set(A.rx||0,A.yaw,A.rz||0),B.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),B.material.uniforms.gain.value=y==="it"?.07:.5)}}var e2=new Kt().setFromAxisAngle(fe(1,0,0),.38).multiply(new Kt().setFromAxisAngle(fe(0,0,1),.95)).multiply(new Kt().setFromAxisAngle(fe(0,1,0),-.22));function t2(){return new Kt().setFromAxisAngle(fe(0,1,0),34*_i/180).multiply(new Kt().setFromAxisAngle(fe(1,0,0),_i/2)).invert()}function ma(n,e,t=!0){ha.visible=t,n&&(ha.position.copy(n),ha.quaternion.setFromUnitVectors(ns.set(0,1,0),kr.copy(e).normalize()))}var O1=new vl,B1=new Tt,CC=fe();function hi(n,e){return B1.set(n/innerWidth*2-1,1-e/innerHeight*2),O1.setFromCamera(B1,pe),O1.ray}function ga(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,fe()):null}function Ui(n,[e,t,i,r,s,a]){let l=0,c=99;for(let[h,f,d,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(f||1e-9),v=(d-u/2-h)*p,S=(d+u/2-h)*p;if(v>S&&([v,S]=[S,v]),l=is(l,v),c=Ao(c,S),l>c)return null}return l}function Ro(n){let e=n.clone().project(pe);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}function Xl(n,e,t=hi(n,e)){let i=hn.p_dial,r=fe(0,0,1).applyQuaternion(i.quaternion),s=ns.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,fe()),l=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:qM(l.y,l.x),r:z1(l.x,l.y),p:a}}var Fp=(n,e)=>{let t=Ps(n)-e;return fe(yi(t)*.0383,rn(t)*.0383,.004).applyQuaternion(hn.p_dial.quaternion).add(hn.p_dial.position)};var Co=[],ee={now:0},E=n=>new Promise(e=>Co.push({at:ee.now+n,ok:e})),Te=(n,e=1/0)=>new Promise(t=>Co.push({test:n,at:ee.now+e,ok:t}));function W1(n){ee.now+=n;let e=Co;Co=[];for(let t of e)t.test?.()?t.ok(!0):ee.now>=t.at?t.ok(!1):Co.push(t)}var Bp=()=>{Co=[]};var X1=["present","wrong","nobody","two","seven"],Y1=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",zp=2,Z1=()=>{try{return JSON.parse(localStorage.getItem(Y1))||{}}catch{return{}}},Yu=()=>({nights:0,found:[],resume:null,met:!1}),Yl=new URLSearchParams(location.search),Vp=Yl.has("range")||Yl.has("bunk")||Yl.has("roll"),va=Vp,Gp=Z1();va&&Object.assign(Gp,Yu(),{rhythm:null});var Ue=Object.assign({captions:2,bright:1,sound:1,sway:1},Yu(),Gp,Gp.edition===zp?null:Yu(),{edition:zp});Yl.has("bunk")?Ue.resume={real:"range"}:Yl.has("roll")&&(Ue.atRoll=!0);var q1=JSON.stringify(Ue);function J1(n){if(n)va=!0,Object.assign(Ue,Yu(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{real:"range"}:null});else{va=Vp;let e=Vp?JSON.parse(q1):Z1();for(let t of Object.keys(Ue))delete Ue[t];Object.assign(Ue,JSON.parse(q1),e.edition===zp?e:{})}}var vr=()=>{try{va||localStorage.setItem(Y1,JSON.stringify(Ue))}catch{}};function Zl(){let n=Ue.rhythm;return Array.isArray(n)&&n.length===2&&n.every(e=>Number.isFinite(e)&&e>=.06&&e<=.96)?n:null}var o={};function Hp(n){for(let e in o)delete o[e];Object.assign(o,{real:n,phase:"title",rub:0,corrected:!1,opened:!1,ended:!1,found:new Set,read:new Set,knocks:[],ringing:!1,pressing:!1,bolting:!1,bare:!1,shape:!1,looks:0,listened:0,busy:!1,lifted:null,allowBolt:!1,match:""})}Hp("range");var $1={smoke:[0,.1,4.64],couldnt:[0,4.9,.74],promised:[0,5.8,1.94],scared:[0,7.9,6.1],present:[0,14.16,1.16],nobody:[0,15.48,1.64],twoam:[0,17.28,1],first:[0,18.44,1.56],second:[0,20.16,.9],ours:[0,21.22,1.52],wasravi:[0,22.9,.9],pulled:[0,23.96,2.44],secondlater:[0,26.56,2.76],truth:[0,29.48,1.64],found:[0,31.28,1.52],beside:[0,32.96,3.76],morning:[0,36.88,4.96],dawn:[0,42,3.4],knuckles:[0,45.56,1.14],cold:[0,46.86,1.14],slidback:[0,48.16,2.16],myown:[0,50.48,2.66],d_cold:[0,53.3,3.064],d_hear:[0,56.524,1.882],d_kept:[0,58.567,.603],d_lah:[0,59.329,3.972],d_leave:[0,63.461,2.34],d_sunday:[0,65.961,2.417],e_long:[0,68.538,2.518],e_why:[0,71.217,1.992],g_1:[0,73.368,.921],g_again:[0,74.449,.916],g_book:[0,75.524,4.096],g_go:[0,79.781,5.609],g_seven:[0,85.55,1.825],h_ans:[0,87.535,3.479],h_can:[0,91.174,.784],h_come:[0,92.117,2.789],h_cook:[0,95.067,2.83],h_dont:[0,98.057,1.642],h_go:[0,99.859,3.33],h_knock:[0,103.35,6.431],h_last:[0,109.94,2.138],h_lee:[0,112.238,1.689],h_leg:[0,114.087,2.356],h_light:[0,116.603,1.594],h_paint:[0,118.357,5.105],h_prank:[0,123.622,7.576],h_prom:[0,131.358,1.105],h_rain:[0,132.624,2.336],h_run:[0,135.119,1.547],h_see:[0,136.827,1.39],h_smile:[0,138.377,2.089],h_sunday:[0,140.625,4.424],h_thank:[0,145.21,.659],h_try:[0,146.029,.965],h_who:[0,147.154,2.802],m_back:[0,150.116,1.595],m_bed:[0,151.872,1.591],m_who:[0,153.623,1.158],p_crawl:[0,154.94,2.836],p_follow:[0,157.936,3.892],p_hut:[0,161.988,4.312],p_lee:[0,166.46,2.09],p_nine:[0,168.71,3.209],p_notme:[0,172.079,3.253],p_said:[0,175.492,2.09],p_still:[0,177.742,1.835],p_who:[0,179.737,3.256],r_chin:[0,183.153,1.136],r_goh:[0,184.449,1.082],r_hafiz:[0,185.691,1.07],r_lim:[0,186.922,.883],r_ravi:[0,187.965,1.76],r_tan:[0,189.885,.861],r_wee:[0,190.906,1.255],s_chin:[0,192.322,.49],s_goh:[0,192.972,.458],s_hafiz:[0,193.59,.745],s_lee:[0,194.494,.545],s_lim:[0,195.199,.51],s_mud:[0,195.869,1.262],s_out:[0,197.291,2.039],s_ravi:[0,199.489,.518],s_ravi2:[0,200.168,.665],s_seven:[0,200.993,.675],s_tan:[0,201.828,.419],s_wee:[0,202.407,.446],s_wet:[0,203.012,1.332],s_who:[0,204.504,.803],t_answered:[0,205.467,3.469],t_loud:[0,209.096,2.829],t_never:[0,212.085,2.513],x_go:[0,214.758,2.119],x_gone:[0,217.038,1.775],x_hell:[0,218.973,2.353],x_here:[0,221.486,2.313],x_lee:[0,223.959,.632],x_open:[0,224.751,1.246],x_who:[0,226.157,1.018],y_come:[0,227.335,1.702],y_count:[0,229.197,3.361],y_door:[0,232.717,1.728],y_hello:[0,234.605,1.848],y_hold:[0,236.613,1.737],y_itsme:[0,238.51,2.244],y_missing:[0,240.914,4.102],y_name:[0,245.176,4.908],y_nobody:[0,250.244,.697],y_ravi:[0,251.101,.662],y_toilet:[0,251.922,1.898],y_what:[0,253.98,.988],y_where:[0,255.128,1.545],y_wrong:[0,256.834,.784],y_yes:[0,257.777,1.707],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6]};var ze,as,Kl,$l,Yp,Ds,ba,Io,Wp,wa={},Ju={},Zu=new Set,Un={ready:!1,vol:1,muffle:0,inside:0},qp={},K1=["voice","fx","rain","air","night","fan","dread","zinc"],n2={rain(){xa("rain",.19,{at:[0,2,9]}),xa("rain",.11,{via:Yp,at:[0,1.5,-2.4],rate:.93})},night(){xa("night",.1,{at:[0,1.5,10]})},zinc(){xa("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){xa("air",.1,{})},fan(){xa("fan",.07,{at:[0,2.7,2.6]})},dread(){xa("dread",0,{},"dread")}},j1=n=>Promise.all(K1.map(e=>pr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{qp[e]=t,n?.(),Q1(e)}).catch(()=>{Un.missing=!0})));async function Q1(n){let e=qp[n];!ze||!e||(qp[n]=null,await new Promise(t=>{ze.decodeAudioData(e,r=>{wa[n]=r,t()},t)?.catch?.(t)}),wa[n]&&n2[n]?.())}async function $u(){if(ze){ze.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}ze=new(window.AudioContext||window.webkitAudioContext),Un.ctx=ze,ze.resume();let n=ze.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,as=ze.createGain(),as.gain.value=0,as.gain.linearRampToValueAtTime(1,ze.currentTime+1.2),as.connect(n);let e=ze.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(ze.destination),Un.out=n,Kl=ze.createGain(),Kl.connect(as),$l=ze.createConvolver(),$l.buffer=i2(1.25,3.1,3600);let t=ze.createGain();t.gain.value=.55,$l.connect(t),t.connect(as),Ds=ze.createBiquadFilter(),Ds.type="lowpass",Ds.frequency.value=900,Ds.Q.value=.3,ba=ze.createGain(),ba.gain.value=.8,Yp=Ds,Ds.connect(ba),ba.connect(Kl);let i=ze.createGain();i.gain.value=.5,ba.connect(i),i.connect($l),Io=ze.createBiquadFilter(),Io.type="highpass",Io.frequency.value=420;let r=ze.createBiquadFilter();r.type="lowpass",r.frequency.value=2900;let s=ze.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=7;let a=ze.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,h)=>Math.tanh((h/512-1)*2.6)*.7),Wp=ze.createGain();let l=ze.createStereoPanner?ze.createStereoPanner():ze.createGain();l.pan&&(l.pan.value=.72),Io.connect(r),r.connect(s),s.connect(a),a.connect(Wp),Wp.connect(l),l.connect(as),K1.forEach(Q1),Un.ready=!0}function i2(n,e,t){let i=ze.sampleRate*n|0,r=ze.createBuffer(2,i,ze.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),l=0;for(let c=0;c<i;c++){let h=c/i,f=Math.exp(-2*Math.PI*(t*(1-.75*h))/ze.sampleRate);l=l*f+(Math.random()*2-1)*(1-f),a[c]=l*Math.pow(1-h,e)*(c<300?c/300:1)*2.4}for(let c of[.011,.019,.027,.036])a[c*(1+s*.13)*ze.sampleRate|0]+=.22}return r}function ev(n,e=1.1,t=1.15){let i=ze.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,tv(i,n),i}var tv=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function D(n,e={}){let t=$1[n],i=t?t[2]/(e.rate||1):0,r={len:i,stop(){},move(){},gain(){}};if(!ze||!t||!wa[t[0]?"fx":"voice"])return r;let s=ze.createBufferSource(),a=ze.createGain(),l=a,c,h=ze.currentTime+(e.delay||0)+.003;if(s.buffer=wa[t[0]?"fx":"voice"],s.playbackRate.value=e.rate||1,a.gain.value=e.g??1,s.connect(a),e.lp){let d=ze.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,a.connect(d),l=d}if(e.at&&(c=ev(e.at,e.ref,e.roll),l.connect(c),l=c),e.via==="phone")l.connect(Io);else if(e.via==="out")l.connect(Yp);else{l.connect(Kl);let d=e.wet??(e.via==="head"?0:.5);if(d){let u=ze.createGain();u.gain.value=d,(e.at?c:l).connect(u),u.connect($l)}}s.start(h,t[1],t[2]+.03);let f={len:i,stop(d=.08){try{a.gain.setTargetAtTime(0,ze.currentTime,d/3),s.stop(ze.currentTime+d)}catch{}},move(d){c&&tv(c,d)},gain(d,u=.1){a.gain.setTargetAtTime(d,ze.currentTime,u)}};if(e.face&&s.buffer.copyFromChannel){let d=new Float32Array(960),u=s.buffer;f.energy=()=>{let p=ze.currentTime-h;if(p<0||p>=i||!Zu.has(f))return 0;let v=Math.floor((t[1]+p)*u.sampleRate);if(v+d.length>u.length)return 0;u.copyFromChannel(d,0,v);let S=0;for(let g=0;g<d.length;g+=4)S+=d[g]**2;return Math.min(1,Math.sqrt(S/(d.length/4))*7)}}return Zu.add(f),s.onended=()=>{Zu.delete(f),s.disconnect(),a.disconnect(),c?.disconnect()},f}function xa(n,e,t,i){if(!wa[n])return;let r=ze.createBufferSource(),s=ze.createGain(),a=s;if(r.buffer=wa[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let c=ev(t.at,3,.8);s.connect(c),a=c}a.connect(t.via||Kl),r.start(0,Math.random()*wa[n].duration);let l=i||n+(t.via?"Out":"");Xp[l]!=null&&(s.gain.value=e*Xp[l]),Ju[l]={v:s,g:e,s:r}}var Xp={zinc:0},mt=(n,e,t=.8)=>{Xp[n]=e;let i=Ju[n];i&&i.v.gain.setTargetAtTime(e*i.g,ze.currentTime,t)},Pt=(n,e=1.6)=>{let t=Ju.dread;t&&t.v.gain.setTargetAtTime(n,ze.currentTime,e)};function Xt(n=0,e=.25,t=0){if(!ze)return;let i=ze.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Ju[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Jl;function zt(n){if(!ze)return;if(Jl){let h=Jl;Jl=null,h.g.gain.setTargetAtTime(0,ze.currentTime,.01),setTimeout(()=>{h.o.stop(),h.n?.stop()},90)}if(!n)return;let e=ze.createGain(),t=ze.createOscillator();t.frequency.value=425;let i=ze.currentTime,r=ze.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Io),n==="ring"){r.gain.setValueAtTime(0,i);for(let h=0;h<12;h++)for(let[f,d]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+h*3+f),r.gain.setValueAtTime(0,i+.5+h*3+d)}if(n==="busy")for(let h=0;h<40;h++)r.gain.setValueAtTime(.055,i+h*1.5),r.gain.setValueAtTime(0,i+h*1.5+.75);t.start(),Jl={g:e,o:t};let s=ze.createBufferSource(),a=ze.sampleRate*2,l=ze.createBuffer(1,a,ze.sampleRate),c=l.getChannelData(0);for(let h=0;h<a;h++)c[h]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=l,s.loop=!0,s.connect(e),s.start(),Jl.n=s}var ya=new V,_a=new V;function nv(n){if(!ze)return;let e=ze.listener,t=pe.position;ya.set(0,0,-1).applyQuaternion(pe.quaternion),_a.set(0,1,0).applyQuaternion(pe.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=ya.x,e.forwardY.value=ya.y,e.forwardZ.value=ya.z,e.upX.value=_a.x,e.upY.value=_a.y,e.upZ.value=_a.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(ya.x,ya.y,ya.z,_a.x,_a.y,_a.z));let i=850+1700*Un.muffle+9e3*Un.inside,r=1-Math.exp(-n*8);Ds.frequency.value+=(i-Ds.frequency.value)*r,ba.gain.value+=(.8+.55*Un.muffle+.3*Un.inside-ba.gain.value)*r}var Ku=n=>{ze&&(n?ze.suspend():ze.resume())},Zp=()=>{for(let n of Zu)n.stop(.05);zt(null)},ju=n=>{Un.vol=n,as&&as.gain.setTargetAtTime(n,ze.currentTime,.1)};var ui=n=>document.querySelector(n),Ns=ui("#cap"),Lo=ui("#hint"),jl=ui("#card"),Sa=ui("#mark"),Do=ui("#form"),rv=0,Kp=0;function le(n,e="",t=2.6,i=1){if(Ue.captions<i)return;if(Ns.innerHTML="",e){let s=document.createElement("b");s.textContent=e,Ns.append(s)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Ns.append(r),Ns.className="on",rv=ee.now+t}async function Ee(n,e=4){le(n,"",e-.25,0),await E(e)}function Ze(n,e=6){Lo.textContent=n,Lo.className="on",Kp=ee.now+e}var ft=()=>{Kp=0,Lo.className=""};async function Fi(n,e,t=4.2){jl.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,jl.append(s)}jl.className="on",await E(t),jl.className="",await E(1.1)}var bi=null;function bt(n,e=1.2){return bi={a:Ne.shut.value,b:n,t:0,d:e},E(e)}function Po(n){let e=_.at==="cradle"||_.at==="dial";e!==Po.facingPhone&&(Po.facingPhone=e,Lo.toggleAttribute("data-phone",e));let t=innerHeight<510&&innerWidth>innerHeight&&(_.at==="book"||_.at==="orders");if(t!==Po.reading&&(Po.reading=t,Ns.style.top=t?"env(safe-area-inset-top, 0px)":"",Ns.style.bottom=t?"auto":""),ee.now>rv&&(Ns.className=""),ee.now>Kp&&(Lo.className=""),bi){bi.t=Math.min(1,bi.t+n/bi.d);let i=bi.t*bi.t*(3-2*bi.t);Ne.shut.value=bi.a+(bi.b-bi.a)*i,bi.t===1&&(bi=null)}}var sv=()=>{ui("#glint").hidden=!0,Ns.className=Lo.className=jl.className="",bi=null},iv=0,av=n=>{clearTimeout(iv),Sa.classList.remove("rest"),iv=setTimeout(()=>Sa.classList.add("rest"),n)},os=n=>{Sa.hidden=!n,n&&(ui("#chapters").hidden=!0,av(9e3))};addEventListener("pointerdown",n=>{!Sa.hidden&&n.clientY<innerHeight*.16&&av(4e3)},!0);var Ma={on:!1},ks={again(){}},r2=[["Captions",()=>["off","voices","voices and sounds"][Ue.captions],()=>{Ue.captions=(Ue.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((Ue.bright-.75)/.25)]||"normal",()=>{Ue.bright=Ue.bright>=1.5?.75:Ue.bright+.25}],["Sound",()=>["off","half","full"][Math.round(Ue.sound*2)],()=>{Ue.sound=Ue.sound>=1?0:Ue.sound+.5,ju(Ue.sound)}],["Head movement",()=>Ue.sway?"natural":"steady",()=>{Ue.sway=Ue.sway?0:1}]];function ov(){ui("#task").textContent=ks.task?.()||"Listen to Ravi.";let n=Do.querySelector("ul");n.innerHTML="";for(let[e,t,i]of r2){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),vr(),ov()},r.append(s),n.append(r)}ui("#leaveChapter").hidden=!va,ui("#found").textContent=(va?"Chapter replay \xB7 ":"Nights on record \xB7 ")+Ue.found.length+" of "+X1.length}function Aa(n){Ma.on!==n&&(Ma.on=n,Do.hidden=!n,Ku(n),n&&ov())}var Ta=ui("#contents"),$p=ui("#chapters");function Qu(n){Ta.hidden=!n,$p.hidden=n,n?Ta.querySelector("button").focus():$p.focus()}$p.onclick=()=>Qu(!0);ui("#closeContents").onclick=()=>Qu(!1);Ta.onclick=n=>{n.target===Ta&&Qu(!1)};for(let n of Ta.querySelectorAll("[data-start]"))n.onclick=()=>{Ta.hidden=!0,ks.chapter(n.dataset.start)};ui("#leaveChapter").onclick=()=>{Aa(!1),ks.chapter(null)};Sa.onclick=()=>Aa(!0);Do.querySelector("#back").onclick=()=>Aa(!1);Do.querySelector("#again").onclick=()=>{Aa(!1),ks.again()};Do.addEventListener("click",n=>{n.target===Do&&Aa(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!Sa.hidden?Aa(!0):document.hidden?Ku(!0):Ma.on||Ku(!1)});addEventListener("keydown",n=>{n.key==="Escape"&&(Ta.hidden?Sa.hidden||Aa(!Ma.on):Qu(!1))});var Jp=/[?&]fps/.test(location.search)?ui("#fps"):null;Jp&&(Jp.hidden=!1,setInterval(()=>{Jp.textContent=`${Math.round(ut.fps)} fps  ${ut.ms.toFixed(1)} ms  x${ut.scale.toFixed(2)}${ut.half?"  steady 30":""}`},400));var mm={};Yf(mm,{FOOT:()=>am,SLEEPERS:()=>Vs,addTargets:()=>cm,bookPoint:()=>Ca,boxAt:()=>Ki,buzz:()=>Re,cancel:()=>df,coverAt:()=>ls,down:()=>hm,drawRoll:()=>ni,hangUp:()=>Ln,holeMax:()=>ac,inspect:()=>rc,lift:()=>ic,move:()=>um,newRoll:()=>Vo,on:()=>Se,pen:()=>ke,penHold:()=>Bs,penRest:()=>Mi,pencilAt:()=>wv,pick:()=>Rv,putBack:()=>Pa,resetTouch:()=>pm,rollPage:()=>Dn,stepTouch:()=>dm,touch:()=>Pn,up:()=>fm,walk:()=>Jn,writeTick:()=>zs});var{PI:fv,cos:ec,sin:ko,exp:s2}=Math,Us=(n,e,t)=>new V(n,e,t);function lv([n,e],t,i){let r=[],s=[],a=[],l=[],c=6;for(let[h,f]of[[n[1],0],[e[1],c]])for(let d=0;d<c;d++){let u=d/c*2*fv;if(r.push(ec(u)*t,h,ko(u)*t),s.push(ec(u),0,ko(u)),a.push(...i.map(p=>(p/255)**2*255),255),!f){let p=(d+1)%c;l.push(d,d+c,p,p,d+c,p+c)}}return new rt(gi(new Float32Array(r),new Float32Array(s),new Float32Array(r.length/3*2),new Uint8Array(a),new Uint16Array(l)),An({vcol:!0,live:1}))}var rf=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function tf(){let n=lv([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=lv([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var jp=n=>(n.layers.enable(1),n.frustumCulled=!1,n),We={on:!1,at:Us(0,0,0),arm:Us(0,0,-1),up:Us(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1},Yn,nm,Ea,im,ef,dv,Ql=[],tc=[];function a2(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([l,c,h],f)=>{for(let d=0;d<s;d++){let u=d*2*fv/s,p=ec(u),v=ko(u),S=ko(5*u+14*l)*.003+ec(8*u-6*l)*.001;e.push(.009+.16*(l-.09)+p*(c+S),-.007-.06*(l-.09)+v*(c+S),l+.003*ko(3*u)),t.push(p,v,f<2?-.9:0);let g=h*(.94+S*40);if(i.push(20*g,24*g,14*g,255),f){let m=f*s+d,M=f*s+(d+1)%s;r.push(m-s,M-s,m,M-s,M,m)}}});let a=gi(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new rt(a,An({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function pv(){let{P:n,N:e}=At.poses(),t=At.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let l=0;l<i.length;l+=4)i[l]*=Qp[0],i[l+1]*=Qp[1],i[l+2]*=Qp[2];for(let l=0;l<r.length;l+=3){let c=r[l];r[l]=r[l+1],r[l+1]=c}let s=(l,c)=>{l=l.slice();let h=0,f=0,d=0;if(c)for(let u=0;u<l.length;u+=3)Math.abs(l[u+2]-em+.006)<.006&&(h-=l[u],f+=l[u+1],d++);for(let u=0;u<l.length;u+=3)if(l[u]=-l[u],c&&l[u+2]>em){let p=l[u]-h/d,v=l[u+1]-f/d,S=Math.min(1,.02/Math.hypot(p,v));l[u+2]=em,l[u]=h/d+p*S,l[u+1]=f/d+v*S}return l},a=l=>{l=s(l);let c=At.ring*3;return l.copyWithin(l.length-c,l.length-2*c,l.length-c),l};Ea=[s(n.fist,!0),s(e.fist),a(n.fist)],im=[s(n.relax,!0),s(e.relax),a(n.relax)],t.attributes.position.array.set(Ea[0]),t.attributes.normal.array.set(Ea[1]),dv=An({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),ef=An({vcol:!0,live:1}),rf(ef),Yn=jp(new rt(t,ef)),Yn.visible=!1,pt.add(Yn),nm=a2(),Yn.add(nm);for(let l=0;l<2;l++){let c=jp(tf());jp(c.head),c.visible=!1,pt.add(c),Ql.push(c)}for(let l=0;l<2;l++){let c=tf();c.visible=!1,c.frustumCulled=!1,pt.add(c),tc.push(c)}}var cv=-1,Qp=[.4,.47,.58],em=.045,hv=Us(),tm=Us(),No=Us(),uv=new Ot,Ra=Us(),nf=Us(0,1,0),o2=[[.04,-.026,-.047],[.04,-.012,-.05]],l2=[.018,-.033,-.062];function mv(n){nm.visible=!!We.bare,Yn.visible=We.on||We.k>.02,We.k+=((We.on?1:0)-We.k)*(1-s2(-n*5));for(let e of Ql)e.visible=!1;if(Yn.visible){Yn.material=Ne.bare.value?ef:dv;for(let e of Ql)e.material=e.head.material=Yn.material;if(We.hold?.(),We.open+(We.bare?2:0)!==cv){cv=We.open+(We.bare?2:0);let e=We.bare?2:0,t=Yn.geometry.attributes.position,i=Yn.geometry.attributes.normal,r=We.open*We.open*(3-2*We.open);for(let s=0;s<t.array.length;s++)t.array[s]=Ea[e][s]+(im[e][s]-Ea[e][s])*r,i.array[s]=Ea[1][s]+(im[1][s]-Ea[1][s])*r;t.needsUpdate=i.needsUpdate=!0}No.copy(We.arm).normalize(),tm.copy(We.up).addScaledVector(No,-We.up.dot(No)).normalize(),hv.crossVectors(tm,No),uv.makeBasis(hv,tm,No),Yn.quaternion.setFromRotationMatrix(uv),Yn.position.copy(We.at).addScaledVector(No,We.hold?0:(1-We.k)*.3),Yn.updateMatrixWorld(),Ql.forEach((e,t)=>{if(!We.show[t])return;if(e.visible=!0,We.open>.5){e.position.copy(Ra.set(...l2)).applyMatrix4(Yn.matrixWorld),e.quaternion.setFromUnitVectors(nf,Ra.set(-.9,0,-.42).normalize().transformDirection(Yn.matrixWorld));return}let i=Ra.set(1,(We.hold?.48:.1)*(t?1:-1),-.12).normalize().transformDirection(Yn.matrixWorld).clone();e.quaternion.setFromUnitVectors(nf,i),e.position.copy(Ra.set(...o2[t])).applyMatrix4(Yn.matrixWorld).addScaledVector(i,-.03+.016+(We.hold&&!t?.009:0)+.034*We.pull[t])})}}var sf=n=>Ql[n].head.localToWorld(Ra.set(0,.042,0)).clone(),Uo=[1.585,.7735,.545],gv=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(nf,Ra.set(ko(r),0,ec(r)))};function xr(n){for(let e of tc)e.visible=!1;n==="desk"&&gv(tc[0],...Uo,2.2)}function vv(n,e){let t=tc[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(nf,Ra.copy(e).normalize())}function Fs(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=tc[s];a.visible=s<n,s<n&&gv(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Gt,min:Os,max:Ia,exp:Oo,hypot:zo,PI:hf,floor:s5}=Math,Se={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},Re=n=>{try{navigator.vibrate?.(n)}catch{}},om=fe(0,1,0),lm={sx:.2,sy:-.42,sz:-.3},fi=0;function Pn(n,e,t,i=.55,r=om){gn(()=>({at:n,up:r}),e,t),fi=ee.now+i}var Si=(n=.12)=>{fi=ee.now+n};async function Jn(n){o.hunt&&n==="d42"&&_.at!=="d43"&&(n="d43");let e=lt[_.at].out,t=lt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(_.at)&&!await Jn("d44")||n!=="open"&&!await Jn("open"))||t&&!e&&!["door","open"].includes(_.at)&&!await Jn("open"))return!1;x.held&&!["desk","dial"].includes(n)&&Ln(),o.lifted&&Pa(),_.at!==n&&((lt[n].stand||lt[_.at].stand)&&D("cloth",{g:.25}),li(),Se.look(n));let i=await st(n);return i&&e&&n==="open"&&_.at==="open"&&o.phase==="night"&&Se.returned(),i&&n==="book"&&_.at==="book"&&o.phase==="night"&&Se.page(He.top),i}var c2=n=>!n.at||n.at.includes(_.at)&&_.t>.8;function ic(){x.held||(x.held=!0,x.ring=0,D("pick",{at:[1.72,.9,.25],g:.8}),Re(12),gn(()=>({at:fe(.012,.012,.022).applyQuaternion(se.receiver.quaternion).add(se.receiver.position),up:fe(1,.3,.55).transformDirection(pe.matrixWorld)}),"grip","m"),fi=1/0,Se.lift())}function Ln(){x.held&&(x.held=!1,zt(null),D("clack",{at:[1.72,.85,.25],g:.7}),Si(.4),Se.hang())}var Fr=null,ac=n=>Ps(n)+.24;function h2(n,e){return Fr={i:n,turn:0,full:!1,back:!1,last:0},fi=1/0,gn(()=>({at:Fp(n,x.dial),up:fe(0,1,.3),...lm}),"point","i"),{move(t,i){let{a:r,r:s}=Xl(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));bv(xt(Fr.turn+a,0,ac(n)))}e=r},up(t){if(t.cancelled)Fr.full=!1;else if(!t.moved){Fr.auto=!0;return}Fr.back=!0,Si(.2)}}}function bv(n){let e=Fr;e.turn=n,x.dial=n,Gt(n-e.last)>.13&&(e.last=n,D("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>ac(e.i)-.07&&(e.full=!0,D("tap",{at:[1.71,.85,.33],g:.9}),Re(10))}function u2(n){let e=Fr;if(e&&(e.auto&&(bv(Os(ac(e.i),e.turn+n*7)),e.full&&e.turn>=ac(e.i)-.001&&(e.auto=!1,e.back=!0,Si(.1))),e.back&&(e.turn=Ia(0,e.turn-n*5.6),x.dial=e.turn,Gt(e.turn-e.last)>.24&&(e.last=e.turn,D("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Fr=null,e.full&&Se.digit(t)}}var uf=Pp[0],Bo=Pp[1],Ki=n=>({x:650,y:ts(n)-12}),Ca=n=>{let e=ga(n,1,He.y+.015);return e&&{u:(e.x-He.x)/He.w+.5,v:(e.z-He.z)/He.h+.5,p:e}},Dn={base:null,page:null,ticks:[],smudge:0,seven:0},f2=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Vo(n,e=!1){let t=Dn;return t.base=E1([],e),t.total=n.every(i=>i),t.page=f2(t.base),t.ticks=n.slice(),t.smudge=t.seven=0,ni(),t.page}function ni(n=-1,e=1){let t=Dn,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(o.deciding||o.paradeChoice)&&(i.save(),i.fillStyle="rgba(172,65,20,.15)",i.fillRect(102,599,400,56),i.strokeStyle="#872f1b",i.lineWidth=4,i.strokeRect(617,600,66,55),i.restore()),o.secondMark&&To(i,578,Ki(5).y,o.secondMark,"#342b26"),o.phase==="roll"&&o.verdict==="missing"&&et(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let l=Ki(a);To(i,l.x,l.y,a===n?e:1)}}),t.smudge&&!t.ticks[5]){let s=Ki(5);To(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&To(i,s.x,s.y)}t.total&&(et(i,"8",440,904,54,"lee","#1b2450"),t.seven||et(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&ku(i,432,886,44,"#3a3836",5),et(i,"7",486,904,54,"lee","#3a3836"),et(i,"1",658,904,50,"lee","#3a3836"));let r=He.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var lf=fe(.8,.46,.6).normalize();function wv(n,e,t=.002,i=!1){let r=rs(n,e,t);return i?ma(r.clone().addScaledVector(lf,.1695),lf.clone().negate()):ma(r,lf),r}var ke={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function Bs(n=!0){ke.on=n,n?(ke.lay=!1,gn(()=>({at:ke.p.clone().addScaledVector(lf,ke.rub?.07:.06),up:fe(-.45,1,.25),...lm}),"pinch","i"),fi=1/0):Si(0)}function Mi(){ke.on=!1,ke.lay=!0,Si(0)}var sc=null;function d2(){let n=o.phase==="night"&&!o.busy&&!o.corrected&&_.at==="book"&&_.t>=1&&He.top===1&&He.sheets[1]?.f<.05&&(o.reveal||o.read.has("faizal"))&&!wi?.h&&!Zn;if(n&&!ke.on){let e=Ki(5);ke.offer=ke.rub=!0,ke.tu=e.x/uf+.02,ke.tv=e.y/Bo+.03,ke.tup=.012,Bs()}else!n&&ke.offer&&(ke.offer=!1,wi?.h?o.rubbing||(ke.on=ke.rub=!1,ke.lay=!0):(ke.rub=!1,Mi()))}function zs(n){sc={i:n,k:0},D("tick",{at:[1.46,.78,.45],g:.8})}function p2(n){Zn?.alone&&(_.at==="book"&&He.top===1?Mv(n):ff()),d2();let e=1-Oo(-n*13);if(ke.u+=(ke.tu-ke.u)*e,ke.v+=(ke.tv-ke.v)*e,ke.up+=(ke.tup-ke.up)*e,sc){let t=sc;t.k=Os(1,t.k+n*2.6);let i=Ki(t.i),r=Os(1,t.k*2.6),s=Ia(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),l=i.y-2+20*r-46*s;ke.u=ke.tu=a/uf,ke.v=ke.tv=l/Bo,ke.up=6e-4,ke.tup=6e-4,ni(t.i,t.k),t.k===1&&(Dn.ticks[t.i]=1,ni(),sc=null,ke.tup=.018)}if(ke.on)ke.p=wv(ke.u,ke.v,ke.up,ke.rub);else if(ke.lay){let t=He.sheets[He.top];t&&t.canvas===Dn.page&&t.f<.05?ma(rs(.93,.86,.005),fe(-.04,.012,-1)):ma(rs(1.1,.86,-.012),fe(.06,.01,-1))}else ma(null,om,!1)}var Zn=null;function m2(n){let e=n.x0,t=n.y0,i=ee.now,r=0,s=null,a=Ki(5),l={u:a.x/uf,v:a.y/Bo};return ke.offer=!1,Zn={at:{...l},home:l,begun:!1,sound:0,alone:!1},o.rubbing=ke.rub=!0,Bs(),ke.tup=.001,ke.tu=l.u,ke.tv=l.v,{step(c){!s&&(Zn?.begun||ee.now-i>.4)&&Mv(c)},move(c,h){if(s)return s.move(c,h);if(!Zn)return;let f=Ca(hi(c,h)),d=zo(c-e,h-t);if(e=c,t=h,r+=d,!f)return;let u=Gt(f.u-l.u)>.15||Gt(f.v-l.v)>.075;if(u&&!Zn.begun)return Zn=null,o.rubbing=ke.rub=!1,Mi(),s=Tv(n),s.move(c,h);Zn.at.u=xt(f.u,l.u-.05,l.u+.05),Zn.at.v=xt(f.v,l.v-.03,l.v+.03),!u&&(Zn.begun||r+(o.scrubs||0)>(Gt(c-n.x0)>Gt(h-n.y0)?12:42))&&Sv(Os(d,40)/700)},up(c){if(s)return s.up(c);Zn&&(Zn.begun||(o.scrubs=(o.scrubs||0)+r,D("tap",{at:[1.46,.78,.47],g:.3}),Se.dab()),o.rub>.5&&!o.corrected&&!c?.cancelled?Zn.alone=!0:ff())}}}function ff(){Zn=null,o.rubbing=ke.rub=!1,o.corrected||Mi()}function Sv(n){if(o.corrected||o.busy||o.phase!=="night")return;let e=Zn;e.begun||(e.begun=!0,Se.pull("rub")),o.rub=Os(o.rubMax??1,o.rub+n),Dn.ticks[5]=0,Dn.smudge=Ia(.1,o.rub),ni(),ee.now>e.sound&&(e.sound=ee.now+.17,D("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),o.rub>=1&&(o.corrected=!0,ff(),Se.rubbed())}function Mv(n){let e=Zn;if(!e)return;if(o.busy||o.phase!=="night"){ff();return}let t=ee.now*15;ke.tu=e.at.u+.03*Math.sin(t),ke.tv=e.at.v+.012*Math.sin(t+.5),Sv(n*(e.alone?.36:.27))}function Tv(n){let e=He,t=e.sheets.length-1,i=0,r=null;return{move(s,a){let l=(n.y0-a)/(innerHeight*.34);if(!i&&Gt(l)>.03){if(i=l>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,D("page",{at:[1.4,.78,.45],g:.55,rate:.95}),gn(()=>({at:rs(.8,xt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(hf*xt(r.f))),up:fe(-.2,1,.2),...lm}),"pinch","i"),fi=1/0}r&&(r.to=i>0?xt(l):xt(1+l))},up(s){if(r){r.held=!1;let a=i>0?r.to:1-r.to;!s.cancelled&&a>.22?(ss(i),Se.page(e.top)):r.to=i>0?0:1,Si(.1)}else if(!s.cancelled&&!s.moved&&!i){let a=Ca(hi(s.x,s.y));a&&a.v>.55&&e.top<t?(ss(1),D("page",{at:[1.4,.78,.45],g:.55}),Se.page(e.top)):a&&a.v<.2&&e.top>1&&(ss(-1),D("page",{at:[1.4,.78,.45],g:.55}),Se.page(e.top))}}}}var ct=null,sm=new V,xv=new Kt;function rc(n){let e=hn[n];if(ct)return;ct={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},pt.attach(e),ct.p1=e.position.clone(),ct.q1=e.quaternion.clone(),o.lifted=n,D("page",{g:.35,rate:1.25});let t=jr[n].w,i=jr[n].h,r=Math.tan(pe.fov*hf/360);ct.d=Ia(t/(2*r*pe.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),gn(()=>({at:fe(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:fe(.5,.45,.7).transformDirection(pe.matrixWorld)}),"pinch","t"),fi=1/0,Se.find(n)}function Pa(){!ct||!ct.to||(ct.to=0,Si(.05),D("page",{g:.25,rate:1.1}))}function g2(n){if(!ct)return;ct.k+=(ct.to-ct.k)*(1-Oo(-n*8));let e=gt(ct.k),t=ct.m;sm.set(0,.012+.002*Math.sin(ee.now*1.3),-ct.d).applyMatrix4(pe.matrixWorld),xv.copy(pe.quaternion),ct.to||(ct.parent.updateWorldMatrix(!0,!1),ct.p1.copy(ct.p0).applyMatrix4(ct.parent.matrixWorld),ct.parent.getWorldQuaternion(ct.q1),ct.q1.multiply(ct.q0)),t.position.lerpVectors(ct.p1,sm,e),t.quaternion.slerpQuaternions(ct.q1,xv,e),!ct.to&&ct.k<.02&&(ct.parent.add(t),t.position.copy(ct.p0),t.quaternion.copy(ct.q0),t.material.uniforms.probe.value.copy(ct.pr),ct=null,o.lifted=null)}var v2=(n,e)=>{let t=ga(hi(n,e),2,.006);return t?fe(xt(t.x,-.4,.42),xt(t.y,.5,1.95),.004):fe(0,1.3,.004)};function x2(n){let e=v2(n.x0,n.y0),t=ee.now,i=!1,r=!1;return gn(()=>({at:e,up:om,sx:.22,sy:-.34}),"fist","k"),fi=1/0,{step(){if(!i&&!r&&ee.now-t>.34){i=!0,o.pressing=!0,lt.press.p[0]=xt(e.x+.14,-.26,.3),lt.press.at[0]=xt(e.x-.12,-.45,.3);let s=fe(xt(e.x,-.36,.3),xt(e.y,1.12,1.42),.032);gn(()=>({at:s,up:fe(0,.25,1),arm:fe(.42,-.75,.55)}),"palm","p"),D("cloth",{g:.3}),st("press",.7),Se.press(!0)}},move(s,a,l,c){if(i)Rp(l*.5,c*.5);else if(zo(s-n.x0,a-n.y0)>22&&ee.now-t<.3)return r=!0,li(),"look"},up(s){r=!0,i?(o.pressing=!1,Se.press(!1),Si(.05),_.at==="press"&&(o.choiceReady&&!o.opened&&!o.corrected?st("choice",1.35):st("door",.6))):_.at==="door"&&!s.cancelled&&(At.tap=1,D("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),x.rattle=Ia(x.rattle,.12),Re(14),Si(.5),Se.knock(ee.now))}}}var y2=()=>fe(-.385+x.bolt*.083,1.15,.058),Fo={at:[-.38,1.15,.05]};function _2(n){let e=ga(hi(n.x0,n.y0),2,.05)?.x??0,t=x.bolt,i=x.bolt,r=x.bolt,s=0,a=x.bolt,l=ee.now;o.bolting=!0,gn(()=>({at:y2(),up:fe(.1,1,.25)}),"pinch","i"),fi=1/0,D("bolt_move",{...Fo,g:.35,rate:1.2});let c=f=>{let d=x.bolt;x.bolt=f,Gt(f-r)>.16&&(r=f,D("bolt_move",{...Fo,g:.7,rate:.92+Math.random()*.16}),Re(8)),(f===0&&d>0||f===1&&d<1)&&(D("bolt_clack",{...Fo,g:1}),Re(22))},h=!1;return{step(f){if(h||!o.siege||!x.bolt||i>.97||ee.now-l<.15)return;let d=Ia(0,x.bolt-.42*f);t-=x.bolt-d,c(d),a=d},move(f){Gt(f-n.x0)>6&&(h=!0);let d=ga(hi(f,n.y0),2,.05);if(!d||!h)return;let u=t+(d.x-e)/.083*.82;!o.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=xt(u,0,o.allowBolt?1:Ia(.46,i)),s*(u-a)>0?a=u:Gt(u-a)>.07&&(s=Math.sign(u-a),a=u),c(u)},up(f){if(o.bolting=!1,Si(.15),!h&&!f?.cancelled&&o.checkDoor&&!o.doorKnows&&!o.reveal&&ee.now-l<.34){D("knock_me",{...Fo,g:1}),Re(14),x.rattle=.12,Se.knock(ee.now);return}!o.allowBolt&&h&&x.bolt>i&&!f?.cancelled&&(D("rattle",{...Fo,g:.6}),Se.locked("bolt"));let d=x.bolt,u=!o.allowBolt||f?.cancelled?d>.95&&o.allowBolt?1:0:d>.97?1:d<.1||s<=0?0:d>.4?1:0;u!==d&&(D("bolt_clack",{...Fo,g:.9}),Re(18)),x.bolt=u,u||(x.creep=0),u===1&&i<.97&&Se.unbolt()}}}function b2(n){let e=0,t=!1,i=()=>{t||(t=!0,Si(.25),Re(10),Se.push())},r=()=>{Fs(1,.3,.16,e)};return r(),gn(()=>({at:fe(-.022,.012,.335-.14*e),up:fe(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),fi=1/0,D("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=xt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function w2(){let n=ee.now,e=x.bolt>.9&&o.allowBolt,t=!1,i=0;gn(()=>({at:fe(-.33,.995-.03*x.handle,.05),up:fe(0,.5,1)}),"grip","m"),fi=1/0;let r=()=>{t||(t=!0,Se.open())};return{step(){t||(x.handle=Os(1,x.handle+.2),e?ee.now-n>.3&&r():ee.now>i&&(i=ee.now+1.1,x.rattle=.7,D("rattle",{at:[-.35,1,.04],g:.7}),Re([10,40,10]),Se.locked()))},move(){},up(s){Si(.3),e&&!s.cancelled&&r()}}}var Ur=null,am=.98;function ls(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=am+(t-am)*n.scale.x,n.scale.y=1+.1*Math.sin(e*hf),n===se.ravicover&&S2(n.visible,e)}function S2(n,e){let t=se.kitbag;t.position.y=x.bagY-(n?.1*(1-gt(xt(e*1.3))):0),n&&(t.visible=e>.08)}function M2(n){Ur=null;let e=se.ravishape.visible?se.ravishape:se.ravicover,t=0,i=!1;gn(()=>({at:fe(2.38-1.2*t,.9-.12*t,2.42),up:fe(0,1,0)}),"grip","m"),fi=1/0;let r=0,s=Os(170,innerHeight*.24);function a(){i=!0,Si(.1),ls(e,0),Se.pull(e===se.ravishape?"shape":"cover")}return{move(l,c){i||(t=xt(zo(l-n.x0,c-n.y0)/s),Gt(t-r)>.3&&(r=t,D("blanket",{at:[1.7,.8,2.5],g:.6})),ls(e,gt(t)*.9),t>=1&&a())},up(l){if(!i){if(!l?.cancelled&&t>=.6)return a();l?.cancelled||(Se.tug?.(),t<.3&&(t=.45,D("blanket",{at:[1.7,.8,2.5],g:.55}),ls(e,gt(t)*.9),Re(9))),Si(.1),Ur={o:e,k:gt(t)*.9}}}}}var vn=(...n)=>e=>Ui(e,n),rm=new Kt,af=new V,of=new V,nc=(n,e=.012)=>t=>{let i=hn[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(rm).invert(),af.copy(t.origin).sub(sm.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(rm),of.copy(t.direction).applyQuaternion(rm);let r=-af.z/of.z;if(!(r>0))return null;let s=af.x+of.x*r,a=af.y+of.y*r;return Gt(s)>=jr[n].w/2+e||Gt(a)>=jr[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},Vs=[["L",2.55,0,"chin"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),T2=()=>o.phase!=="hut"&&o.phase!=="title"&&o.phase!=="roll"&&o.phase!=="last"&&o.phase!=="end",wt=()=>T2()&&!o.busy,Av=()=>wt()&&x.door<.15,yv=()=>Av()||o.morning===1&&x.door<.15,Ev=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function A2(n,e,t){let i=n>=4,r="padlock"+n;if(lt[r]||(lt[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await Jn(r)||!wt())return;Pn(fe(e,.99,t),"pinch","i",.54),D("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Re(14),Se.find("padlock"+n);let s=o.triedLocks||=new Set;if(s.add(n),s.size!==2||o.lockEcho||(o.lockEcho=!0,await E(1.3),!wt()||_.at!==r||o.ringing||o.siege))return;let[a,l]=Ev[[...s][0]];D("rattle",{at:[a,1,l],g:1.4,ref:3,rate:.87}),le("(The first padlock rattles again.)","",2.5,2)}async function E2(){if(!(!await Jn("drawer")||!wt())&&(Pn(fe(1.72,.655,.69),"grip","m",.6),D("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Re([15,65,18]),Se.find("drawer"),_.shake=.12,le("(The drawer sticks.)","",1.6,2),await E(.82),!(!wt()||_.at!=="drawer"||o.ringing||o.siege)&&!o.drawerEcho)){o.drawerEcho=!0;for(let n=0;n<2;n++)D("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await E(.4);le("(Two knocks from inside the drawer.)","",2.8,2)}}function R2(n){if(o.watch!=="drop")return null;let e=!1;return{move(){},step(){if(o.watch!=="drop"||n.moved||o.reported)return;let t=ee.now-n.t0;t>.32&&!e&&(e=!0,Re(9),Ze("Keep holding to report Ravi missing",1/0)),t>=.85&&(o.reported=!0,Re(24))},up(){o.watch!=="drop"||o.reported||(n.cancelled||n.moved||ee.now-n.t0>.32?Se.retryCall():Ln())}}}var cf=[{id:"drawer",when:wt,hit:vn(1.72,.65,.675,.43,.13,.055),tap:E2},...Ev.map(([n,e],t)=>({id:"padlock"+t,when:wt,hit:vn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>A2(t,n,e)})),{id:"checkHand",when:()=>o.checkHand,hit:()=>.001,grab:()=>(o.openingHand=!0,{move(){},up(){o.openingHand=!1}})},{id:"answerLee",when:()=>o.answerNow,hit:()=>0,tap:()=>{o.triedAnswer=!0,o.answerNow=!1,Re(12)}},{id:"watchPhone",when:()=>o.watch==="lift"||o.watch==="drop",hit:vn(1.72,.87,.26,.36,.28,.34),grab:R2,tap:()=>{o.watch==="lift"&&ic()}},{id:"tapping",when:()=>o.tapping&&x.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&o.tapping&&o.taps.length<3&&x.held&&ee.now-n.t0>=.8&&(e=!0,Re(18),Ln())},up(t){e||t.cancelled||t.moved||!o.tapping||!x.held||o.taps.length>=3||(At.tap=.8,D("tap",{via:"phone",g:1.6,rate:.8}),Re(12),Se.tapped(ee.now),Ze(["","Two more taps","One more tap","Listen"][o.taps.length],1/0))}}}},{id:"match",when:()=>wt()&&o.phase==="night"&&o.match==="desk"&&(o.tested||["desk","book","dial"].includes(_.at)),hit:n=>Ui(n,[Uo[0],Uo[1],Uo[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(_.at)&&!await Jn("desk")||o.opened||o.reveal||o.match!=="desk"||(Pn(fe(...Uo),"pinch","i",.5,fe(.3,1,.2)),Se.take())}},{id:"push",when:()=>wt()&&o.match==="pocket",at:["gap"],hit:()=>.001,grab:b2},{id:"title",when:()=>o.phase==="title",hit:()=>0,tap:()=>Se.title()},{id:"putback",when:()=>ct&&ct.to,hit:()=>0,tap:Pa},{id:"decision",when:()=>o.deciding&&!o.verdict||o.paradeChoice&&!o.morningAnswer,at:["book"],hit:n=>{let e=Ca(n);return e&&Math.abs(e.v*Bo-628)<49&&e.u>0&&e.u<=1?.001:null},tap:n=>{let e=Ca(hi(n.x0,n.y0));e&&(o.paradeChoice?o.morningAnswer=e.u<.68?"ask":"tick":o.verdict=e.u<.68?"missing":"present",Re(18))}},{id:"tick",when:()=>o.phase==="roll"||o.phase==="last"&&_.at==="book",at:["book"],hit:n=>{let e=Ca(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*Bo+12-ts(0))/62);return t<0||t>7||e.v<.26?null:(cf.row=t,.01)},tap:()=>Se.tick(cf.row)},{id:"rub",when:()=>o.phase==="night"&&wt()&&!o.corrected&&He.sheets[He.top]?.canvas===Dn.page&&He.sheets[He.top].f<.05,at:["book"],hit:n=>{let e=Ca(n),t=Ki(5);return e&&Gt(e.u-t.x/uf)<.12&&Gt(e.v-t.y/Bo)<.052?.01:null},grab:m2},{id:"page",when:()=>wt()&&o.phase!=="last",at:["book"],hit:vn(1.4,.78,.475,.26,.04,.36),grab:Tv},{id:"book",when:()=>wt()&&_.at!=="book",hit:n=>_.at==="choice"?Ui(n,[1.39,.78,.48,.62,.36,.52]):Ui(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(wt()||o.watch==="dial")&&!Fr&&!(o.ringing&&!x.held),at:["dial"],hit:n=>{let{r:e}=Xl(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Xl(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Gt(e.a-Ps(r));s=Os(s,Gt(s-2*hf)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(x.held||ic(),h2(t,e.a))}},{id:"phone",when:wt,hit:vn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(x.held){Ln();return}if(_.at==="dial"||o.ringing&&_.at==="desk")ic();else{let n=o.ringing;await Jn(n?"desk":"dial")&&(n||o.ringing)&&ic()}}},{id:"torch",when:()=>wt()&&!x.torch,hit:vn(1.94,.77,.48,.17,.12,.22),tap:async()=>{_.at!=="desk"&&_.at!=="dial"&&!await Jn("desk")||(x.torch=!0,x.torchOn=!0,D("torch",{g:.7}),D("cloth",{g:.3}),Re(12),Se.find("torch"))}},{id:"leaf",when:()=>wt()&&x.doorTo>.5&&x.door>.7,at:["open","door"],hit:vn(.43,1.03,.45,.12,2.02,.92),tap:()=>{Pn(fe(.4,1,.8),"palm","p",.5),Se.shut()}},{id:"follow",at:["hall"],when:()=>wt()&&o.hunt?.state==="lure",hit:n=>Ui(n,[o.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>wt()&&x.door>.7,at:["open","door"],hit:vn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>wt()&&x.door>.7&&lt[_.at].out,hit:vn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:wt,at:["d"+n],hit:nc("p_str"+n,.02),tap:()=>{let e=hn["p_str"+n].position;Pn(fe(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),D("tap",{at:[e.x,e.y,e.z],g:.4}),Se.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>wt()&&lt[_.at].out,hit:vn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(_.at!=="d"+n){Jn("d"+n);return}let e=lt[_.at].at[0]+.5;Pn(fe(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)D("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});Se.other(n)}})),{id:"bolt",when:yv,at:["door"],hit:n=>{let e=Ui(n,[-.385+x.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:_2},{id:"handle",when:yv,at:["door"],hit:n=>{let e=Ui(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:w2},{id:"switch",when:wt,at:["door","lockRavi","orders"],hit:vn(-.66,1.32,.02,.13,.17,.06),tap:()=>{Pn(fe(-.65,1.32,.035),"point","i",.5),D("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),Se.switch()}},{id:"gap",when:Av,at:["door"],hit:vn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:wt,at:["door"],hit:n=>x.door<.1?Ui(n,[0,1.15,0,.92,1.8,.03]):null,grab:x2},{id:"knockout",when:()=>o.shutOut,hit:n=>Ui(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=fe(xt(hi(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);Pn(e,"fist","k",.5),D("knock_me",{at:[e.x,1.3,-.1],g:1}),x.rattle=.12,Re(14),Se.knock(ee.now)}},{id:"door",when:()=>wt()&&_.at!=="door"&&!lt[_.at].out&&x.door<.7,hit:vn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>wt()&&!["door","open"].includes(_.at)&&!lt[_.at].out&&x.door>.7,hit:vn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>wt()&&!x.held,at:["desk","dial"],hit:nc("p_card",.012),tap:()=>rc("p_card")},{id:"lever",when:wt,at:["desk","dial"],hit:vn(1.575,1.66,.02,.12,.26,.08),tap:()=>{D("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Re(8),Se.lever()}},{id:"orders",when:wt,hit:vn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_note","p_photo"].map(n=>({id:n,when:()=>wt()&&Gt(x.lockRavi)>1,at:["lockRavi"],hit:nc(n,.026),tap:()=>rc(n)})),{id:"p_birthday",when:()=>wt()&&Gt(x.lockRavi)>1,at:["lockRavi"],hit:nc("p_birthday",.03),tap:()=>rc("p_birthday")},{id:"p_cig",when:()=>wt()&&Gt(x.lockLee)>1,at:["lockLee"],hit:nc("p_cig",.03),tap:()=>rc("p_cig")},{id:"boots",when:()=>wt()&&Gt(x.lockLee)>1,at:["lockLee","low"],hit:vn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{_.at!=="low"&&!await Jn("low")||(Pn(fe(-1.52,.2,.46),"point","i",.9),D("drip",{at:[-1.5,.2,.4],g:.8}),Se.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:wt,hit:vn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(_.at!==n){let t=!["lockRavi","lockLee","low"].includes(_.at);if(!await Jn(n))return;if(Gt(x[n+"To"])>1||t&&o.found.size<1){n==="lockRavi"&&Gt(x.lockRaviTo)>1&&It(-.76,1.27,.5,.9);return}}Gt(x[n+"To"])<1?C2(n,e):n==="lockRavi"&&(D("page",{g:.25}),It(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>wt()&&!o.bare,at:["bed"],hit:vn(1.95,.68,2.55,1.95,.6,1),grab:M2},{id:"bedRavi",when:wt,hit:vn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...Vs.map(n=>({id:"sleep",when:wt,hit:vn(...n.box),tap:async()=>{zo(pe.position.x-n.at[0],pe.position.z-n.at[2])>2.9?await Jn(n.at[2]>4?"aisle":"bed")&&It(...n.at):Se.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:wt,hit:vn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],cm=n=>cf.unshift(...n);function C2(n,e){let t=Gt(x[n+"To"])<1;x[n+"To"]=t?2.6*(x.lockSign||1):0,Pn(fe(e+.22,1.15,.56),"pinch","i",.5),D(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),Re(12),t&&(Se.find(n),n==="lockRavi"&&It(-.76,1.27,.5,.9))}var I2=["door","lockRavi","lockLee","bed","aisle","window","desk"];function P2(n,e){let t=ga(hi(n,e),1,0);if(t&&lt[_.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Gt(t.x)>2.9)return null;let i=null,r=9;for(let s of I2){let a=zo(lt[s].p[0]-t.x,lt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var L2=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function Rv(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let l=hi(n+r,e+s);for(let c of cf){if(o.phase==="night"&&lt[_.at].out&&!L2.has(c.id)||c.when&&!c.when()||c.at&&!c2(c))continue;let h=c.hit(l);h==null||h!==h||h+a<i&&(i=h+a,t=c)}if(t&&!r&&!s)break}return t}function _v(n){x.held&&Ln(),Jn(n)}var wi=null;function hm(n,e,t,i){if(Se.any(),wi){if(!i)return;df(wi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:ee.now,moved:!1,h:null,target:null};if(wi=r,x.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(_.at)){r.target={tap(){x.torchOn=!x.torchOn,D("torch",{g:.6,rate:x.torchOn?1:.92}),Re(8)}};return}r.target=Rv(e,t),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function um(n,e,t){let i=wi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,zo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&o.phase!=="title"&&(_.grab=!0,Rp(r,s))}function fm(n){let e=wi;if(!e||e.id!==n)return;if(wi=null,_.grab=!1,!e.moved&&!e.h&&!o.opened&&["d42","d43"].includes(_.at)&&(o.hunt?.calls||o.hunt?.state==="retreat"||ee.now<o.backBy)&&!e.target?.id?.startsWith("count")){Jn("open");return}if(e.h){e.h.up(e);return}if(e.moved){let i=lt[_.at].up;i&&_.t>=1&&wt()&&Gt(e.x-e.x0)>innerWidth*.3&&Gt(e.x-e.x0)>Gt(e.y-e.y0)*1.3&&_v(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==_.at&&Jn(t.go);else if(wt()){let i=P2(e.x,e.y),r=lt[_.at].up;r?_v(r):x.held?Ln():i&&i!==_.at&&Jn(i)}}}var df=n=>{if(wi&&(n==null||n===wi.id)){let e=wi;wi=null,_.grab=!1,e.cancelled=!0,e.h?.up(e)}};function dm(n){wi?.h?.step?.(n),u2(n),p2(n),g2(n),x.handle>.01&&(x.handle*=Oo(-n*5)),Ur&&(Ur.k*=Oo(-n*7),ls(Ur.o,Ur.k),Ur.k<.01&&(ls(Ur.o,0),Ur=null)),x.boltTurn=(x.boltTurn||0)+((o.bolting?.5:0)-(x.boltTurn||0))*(1-Oo(-n*12)),Un.muffle+=((o.pressing?1:_.at==="gap"?.7:_.at==="door"?.25:0)-Un.muffle)*(1-Oo(-n*6)),Un.inside=gt(Gt(x.door)/1.2),ee.now>fi&&(li(),fi=1/0)}function pm(){wi=null,Fr=null,sc=null,Ur=null,fi=0,xr(""),ke.on=ke.lay=ke.rub=ke.offer=!1,Zn=null,x.dial=0,ct&&(ct.m.material.uniforms.probe.value.copy(ct.pr),ct.parent.add(ct.m),ct.m.position.copy(ct.p0),ct.m.quaternion.copy(ct.q0),ct=null),o.lifted=null,li(),x.held=!1}var{abs:La,sign:Cv,max:D2,min:N2,exp:Iv,random:k2,sin:U2}=Math,de={on:!1,kind:"it",x:-14,tx:-14,speed:1.05,stride:0,foot:0,down:0,away:!1,near:0},Go=()=>de.kind==="ravi",Pv={it:.7,ravi:.46};function Da(n,e){Object.assign(de,{on:!0,kind:n,x:e,tx:e,stride:0,foot:0,down:0,away:!1,near:0,face:void 0,z:void 0,inside:!1}),de.speed=n==="it"?1.12:.52}var ji=()=>{de.on=!1,kt.it.on=kt.ravi.on=!1,Ne.sil.value.y=0,Ne.feet.value.z=0},gm=async(n,e)=>{de.tx=n,e&&(de.speed=e),await Te(()=>La(de.x-de.tx)<.02)};function F2(){let n=[de.x,.1,-1],e=de.quiet?.35:.9;Go()?de.foot++%2?D("drag",{at:n,via:"out",g:e*.8,rate:.95+k2()*.1}):D("boot"+de.foot%3,{at:n,via:"out",g:e*.7,rate:.92}):D("boot"+de.foot++%3,{at:n,via:"out",g:e,rate:1})}function Lv(n){let e=de,t=Ne.sil.value,i=Ne.feet.value;if(e.on){let r=e.tx-e.x;if(La(r)>(o.hunt?1e-4:.02)){let d=N2(La(r),e.speed*n);e.x+=Cv(r)*d,e.stride+=d,e.stride>Pv[e.kind]&&(e.stride=0,F2())}else e.x=e.tx;let s=La(r)>(o.hunt?1e-4:.02),a=Go()?U2(e.stride/Pv.ravi*6.28)*.05:0;t.set(e.x+a,(e.down?0:.92)*gt((9-La(e.x))/4),.16);let l=s?.06:0,c=e.down?.26:.11;i.set(e.x-c+l,e.x+c-l,La(e.x)<1.3?1:0);let h=kt[e.kind],f=kt[e.kind==="it"?"ravi":"it"];if(f.on=!1,h.lit=e.kind==="it"&&lt[_.at].out?.4:void 0,h.on=La(e.x)<(lt[_.at].out?15:2)&&!e.inside&&!(e.down&&e.kind==="ravi"&&_.at!=="gap"),lt[_.at].out&&!Go()&&s&&!o.hunt){let d=Math.floor(e.x/.8)*.8;d!==e.q&&(e.q=d,x.dip=.13)}else e.q=e.x;h.x=e.q+.02,h.z=e.z??(lt[_.at].out?-1.15:-.78)-(e.back||0)-(Go()&&_.at==="gap"?.16:0),h.yaw=s?Cv(r)*1.57:e.face??(e.away?3.14:0),h.y=Go()?-.03:0,h.rz=Go()?_.at==="gap"?.28:.12:0}else t.y*=Iv(-n*6),i.z*=Iv(-n*8)}async function cs(n=[.55,.55],e={}){let t=n.length+1;e.silent||le(e.text||["","(One knock.)","(Two knocks.)","(Three knocks.)","(Four knocks.)"][t]||`(${t} knocks.)`,"",2.4,2);for(let i=0;i<t;i++)D(e.sound||"knock"+i%3,{at:[de.x+.05,e.low?.5:1.32,-.12],via:"out",g:e.g??1,rate:e.rate||1}),x.rattle=D2(x.rattle,.22*(e.g??1)),Re(_.at==="press"||_.at==="door"?18:0),i<t-1&&await E(n[i])}function pf(n=1){D("thump",{at:[de.x,1.1,-.1],via:"out",g:n}),x.rattle=1.3*n,_.shake=_.at==="press"?.8*n:_.at==="door"?.4*n:.12,Re([30,30,40])}var xn=(...n)=>new V(...n),mf={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},gf={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function ym([n,e,t,i]){let r=xn(...t).normalize(),s=xn(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:xn(...n),pivot:xn(...e),axes:new it().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var di=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function O2(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=c=>{for(;i[c]!==c;)c=i[c]=i[i[c]];return c};for(let c=0;c<e.count;c++){let h=Math.round(e.getX(c)*1e4)+","+Math.round(e.getY(c)*1e4)+","+Math.round(e.getZ(c)*1e4);r.has(h)||r.set(h,c),i[c]=r.get(h)}for(let c=0;c<t.length;c+=3){let h=s(t[c]);i[s(t[c+1])]=h,i[s(t[c+2])]=h}let a=new Map;for(let c=0;c<e.count;c++){let h=s(c);a.has(h)||a.set(h,{count:0,at:xn()});let f=a.get(h);f.count++,f.at.add(xn().fromBufferAttribute(e,c))}for(let c of a.values())c.at.divideScalar(c.count);let l=[...a.values()].sort((c,h)=>h.count-c.count);return{at:c=>a.get(s(c)),cloth:l[0],head:l[1]}}var Dv={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},vm=xn(0,1,0);function B2(n,e){let[t,i,r]=Dv[e],s=xn(...t),a=i*Math.PI/180,l=v=>v.clone().sub(s).applyAxisAngle(vm,-a);if(e==="slump")return l;let c=[],h=[],f=[],d=[];for(let v of[-1,1]){let S=c.length/3;for(let g=0;g<=6;g++)for(let m=0;m<=6;m++){let M=g/6,I=m/6,R=v*(.01+.049*M+I*(.052-.018*M)),P=.032*M-.062*I*(1-M)-.018*I*M,T=r-.076*M*M+.011*Math.sin(I*Math.PI)-.014*I*M+.002,y=xn(R,P,T).applyAxisAngle(vm,a).add(s);if(c.push(...y.toArray()),h.push(I,M),d.push(R,P,T,4),g&&m){let A=S+g*7+m;f.push(A-8,A-7,A,A-8,A,A-1)}}}let u=new mi;u.setAttribute("position",new Zt(new Float32Array(c),3)),u.setAttribute("uv",new Zt(new Float32Array(h),2)),u.setAttribute("prop",new Zt(new Float32Array(c.length/3*4),4)),u.setAttribute("anatomy",new Zt(new Float32Array(d),4)),u.setIndex(f),u.computeVertexNormals();let p=new rt(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),l}var z2=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:xn(...n),x:xn(...e),y:xn(...t),z:xn(...e).cross(xn(...t)).normalize()}));function V2(n,e,t){let{c:i,x:r,y:s,z:a}=z2[e],l=n.clone().sub(i),c=l.dot(s),h=di(-.006,.075,l.dot(r)),f=t*h*(e?1:.16+.84*di(.012,.043,c));n.addScaledVector(a,-.034*f).addScaledVector(r,-.021*f).addScaledVector(s,-.26*c*h);let d=(1-di(-.061,-.034,c))*(1-di(-.01,.013,l.dot(r)));n.addScaledVector(s,.023*d*t).addScaledVector(r,.012*d*t)}var xm=new WeakMap;function _m(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(xm.has(r))throw Error("Use makeRecruit for a second character");xm.set(r,{pose:e,positions:a.array.slice()});let{origin:l,axes:c}=ym(gf[e]),h=c.clone().transpose(),f=B2(n,e),d=O2(r),u=new Float32Array(a.count*4),p=xn(),v=xn(),S=xn();for(let g=0;g<a.count;g++){p.fromBufferAttribute(a,g),v.copy(p).sub(l).applyMatrix3(h);let{x:m,y:M,z:I}=v,R=Math.abs(m),P=d.at(g),T=0;if(P===d.head){T=1;let y=di(.04,.096,-M),A=di(-.068,.008,I),B=1-di(.009,.023,R),k=y*(1-di(.012,.048,R)),O=(t.jaw-1)*y+(t.cheek-1)*(1-di(.015,.062,Math.abs(M+.033)));S.set(m*O,-t.chin*k,t.chin*k+(t.nose-1)*Math.max(0,I-.018)*B*(1-di(.03,.05,Math.abs(M+.032)))+t.brow*(1-di(.006,.021,Math.abs(M-.02)))),p.addScaledVector(S.applyMatrix3(c),A*di(-.142,-.112,M))}else if(P===d.cloth){T=2,v.copy(f(p));let y=(1-di(.12,.22,Math.abs(v.y+.09)))*(1-di(.16,.25,Math.abs(v.x)))*(1-di(.13,.21,v.z)),A=.0028*Math.sin(162*v.y+19*v.x+1.5*Math.sin(44*v.x));S.set(v.x*(t.build-1),0,A),p.addScaledVector(S.applyAxisAngle(vm,Dv[e][1]*Math.PI/180),y)}else e==="sit"&&P.count>550&&P.at.z>.32?(T=5,V2(p,P.at.y<.3?1:0,t.fingerCurl)):P.count>500&&P.count<1300&&e!=="slump"?T=5:P.count<100&&Math.abs(M)<.042&&R<.068&&I>-.02&&(T=3);a.setXYZ(g,p.x,p.y,p.z),u.set([v.x,v.y,v.z,T],4*g)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Zt(u,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:xn(...t.eyes)},mouthMap:{value:xn(...t.mouth)},complexion:{value:xn(...t.skin)},crop:{value:xn(...t.hair)},hairline:{value:t.hairline},fabric:{value:xn(...t.shirt)}}),s.needsUpdate=!0}function Nv(n,e={},t=n.material.uniforms.portrait?.value){let i=xm.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let c of["gaze","gesture","focus","expression","offer"])a.uniforms[c]&&(a.uniforms[c]={value:new Float32Array(a.uniforms[c].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let l=new rt(r,a);return l.layers.mask=n.layers.mask,l.position.copy(n.position),l.quaternion.copy(n.quaternion),_m(l,i.pose,{...mf,...e},t),l}var{sin:Fn,cos:G2,exp:Na,random:vf,max:C5,min:I5,PI:xf,abs:P5}=Math,ii=(n,e,t)=>new V(n,e,t),kv=["lean","sit","fallen","slump"],L={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ii(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ii(4.42,-1.22,-1.46),beamAim:ii(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0},oc={lean:ii(),sit:ii()},yn={},_f=[];async function zv(n,e={}){if(!gf[n])throw Error("Unknown recruit pose");if(!await ka())throw Error("Character assets unavailable");let t=se[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Nl(e.texture,()=>{}):void 0;return Nv(t,e,i)}var ka=()=>L.ready||=Promise.all([a1(),Nl(mf.texture,()=>{}).catch(()=>null)]).then(([n,e])=>(_f=n,H2(e),L.ok=!0,!0)).catch(n=>(console.warn("hut",n),L.ready=null,!1));function hs(n,e){return n.layers.set(1),n.frustumCulled=!1,pt.add(n),yn[e]=n,n}var Ho=(n,e)=>$r(n,e,{transparent:!0,depthWrite:!1,blending:ia});function H2(n){for(let l of _f)se[l].layers.set(1),se[l].visible=!0;At.mesh.layers.enable(1);for(let[l,c,h]of[[0,-26,0],[24,0,-xf/2],[-24,0,xf/2]]){let f=new rt(bn(90,40),Dl(-1));f.position.set(l,6,c),f.rotation.y=h,hs(f,"sky"+h)}let e="uniform float dense;float h(float p){return fract(sin(p*127.1)*43758.5);}void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.6,x=P.x*(26.+13.*float(i))+P.z*9.,c=floor(x),y=P.y*(.9/k)+time*(5.5+float(i)*1.3)+h(c+float(i)*31.)*7.,r=floor(y);a+=step(dense,h(c*1.7+r*13.+float(i)*5.))*smoothstep(.5,.05,abs(fract(x)-.5))*smoothstep(0.,.25,fract(y))*smoothstep(1.,.7,fract(y))*.6;}vec3 c=(moon*.16+vec3(1.,.82,.56)*tube.g*.05+vec3(1.,.58,.25)*spill.g*.07+lamp*.004+vec3(.6,.7,1.)*flash*.03)*a;o=vec4(c*expo*.55,1.);}";for(let[l,c,h]of[[-1.92,.62,5],[-3.4,.72,16],[-6.2,.7,26]]){let f=new rt(bn(h,7),Ho(l<-3?e.replace("i<3","i<2"):e,{dense:{value:c}}));f.position.set(0,2.6,l),hs(f,"rain"+l)}let t=new rt(bn(9,7),Ho(e.replace("i<3","i<2"),{dense:{value:.72}}));t.rotation.y=xf/2,t.position.set(7.5,2.4,-2),hs(t,"rainside");let i=tf();rf(i.material),rf(i.head.material),hs(i,"stick"),i.head.layers.set(1),hs(new rt(bn(.13,.17),Ho("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),hs(new rt(bn(.05,.05),Ho("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new rt(Y2(.053,.015,.036),An({tex:Nr(X2()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,hs(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[l,c,h,f]of s){let d=new rt(bn(2.6*f,2.6*f),Ho("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));d.position.set(l,c,h),hs(d,"camp"+l).face=!0}let a=new rt(bn(.07,.07),Ho("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-xf/2,hs(a,"lens");for(let l of["lean","sit"]){let c=se["ravi_"+l];c.userData.q=c.quaternion.clone(),c.userData.y=c.position.y}se.extra.userData.far=se.extra.position.clone(),se.extra.material.defines.RANGE_VISITOR=1;for(let[l,c]of Object.entries(gf)){let h=se[l==="door"?"fig_ravi":"ravi_"+l];if(n&&_m(h,l,mf,n),l==="slump"||l==="door")continue;let f=h.material;f.defines.RAVI=f.defines["RAVI_"+l.toUpperCase()]=1;let{origin:d,pivot:u,axes:p}=ym(c);Object.assign(f.uniforms,{eyeMid:{value:d},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}W2(se.ravi_sit.geometry,Uv(se.ravi_sit.geometry,[.432,.15,.44])),Uv(se.ravi_slump.geometry,[-.346,-.048,-.21]),oc.lean.set(...Ov.lean),oc.sit.set(...Ov.sit)}var Vv={sit:!0,lean:!0,fallen:!0};function Uv(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,l=[];for(let p=0;p<r;p++){let v=[0,1,2].map(S=>Math.round(t[p*3+S]*2e3)).join();a.has(v)||(a.set(v,l.length),l.push(l.length)),s[p]=a.get(v)}let c=p=>{for(;l[p]!==p;)p=l[p]=l[l[p]];return p};for(let p=0;p<i.length;p+=3){let v=c(s[i[p]]);l[c(s[i[p+1]])]=v,l[c(s[i[p+2]])]=v}let h=1,f=0;for(let p=0;p<r;p++){let v=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);v<h&&(h=v,f=c(s[p]))}let d=[],u=[];for(let p=0;p<i.length;p+=3)(c(s[i[p]])===f?u:d).push(i[p],i[p+1],i[p+2]);return i.set([...d,...u]),n.index.needsUpdate=!0,n.parts=[i.length,d.length],{p:t,n:r,id:s,par:l,rest:d}}function W2(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],l=new Map,c=new Float32Array(r.length).fill(9);for(let v=0;v<t;v++)a[i[v]]=ii(e[v*3],e[v*3+1],e[v*3+2]);let h=new Map;for(let v=0;v<s.length;v+=3)for(let S=0;S<3;S++){let g=i[s[v+S]],m=i[s[v+(S+1)%3]],M=Math.min(g,m)*65536+Math.max(g,m);h.set(M,(h.get(M)||0)+1),l.has(g)||l.set(g,[]),l.has(m)||l.set(m,[]),l.get(g).push(m),l.get(m).push(g)}let f=[],d=ii(.43,.24,.305);for(let[v,S]of h)if(S===1)for(let g of[v%65536,v/65536|0])a[g].distanceTo(d)<.075&&c[g]&&(c[g]=0,f.push(g));for(;f.length;){let v=f.shift();for(let S of l.get(v)){let g=c[v]+a[v].distanceTo(a[S]);g<c[S]-1e-6&&g<.34&&(c[S]=g,f.push(S))}}let u=n.attributes.prop,p=u.array;for(let v=0;v<t;v++)p[v*4+3]=255*gt((.3-c[i[v]])/.14);u.needsUpdate=!0,n.cuffs=c.filter(v=>!v).length}var q2=ii(.35,.32,.07),bm=ii(.314,-.275,.909),Gv=ii(.32,.585,.74).normalize(),yf=bm.clone().cross(Gv).normalize(),Fv=Math.acos(bm.clone().normalize().dot(Gv)),bf=(n,e)=>{let t=se["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])};function wf(n,e){let t=se.ravi_sit,i=t.material.uniforms.offer.value;i[0]=yf.x,i[1]=yf.y,i[2]=yf.z,i[3]=Fv*n,bf("sit",e);let r=bm.clone().normalize().applyAxisAngle(yf,Fv*n);return t.updateMatrixWorld(),{at:q2.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var Ov={lean:[.31,.895,.23],sit:[.3,.99,.31]};function X2(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function Y2(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],l=[];return i.forEach(([c,h,f,d,u,p,v,S,g],m)=>{let M=ii(d,u,p).cross(ii(v,S,g)).normalize(),I=m===2||m===3;for(let[R,P]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c+d*R+v*P,h+u*R+S*P,f+p*R+g*P),s.push(M.x,M.y,M.z),a.push(I?R+.5:.5+R*.02,I?P+.5:.06);l.push(m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3)}),gi(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(l))}function Ua(n){L.on=n,x.hut=n?L.expo:0,pe.layers.set(n?1:0),pe.far=60,Ne.bare.value=n?1:0,Ne.lampAt.value.set(1.162,1.07,.292),At.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(kt.it.on=kt.ravi.on=!1,Ne.gap.value=0)}function Qi(n){if(L.pose=n,L.voice=null,L.glance=L.nod=L.tilt=L.brow=L.smile=L.clasp=0,L.arm=-.12,L.blinkAt=sn+1.35,L.shiftAt=sn+.6,L.eyeX=L.eyeY=0,Vv[n]){let e=se["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&wf(0)}}function Z2(n){let e=se["ravi_"+L.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=L.pose==="fallen",l=L.pose==="sit",c=sn-L.blinkAt;i[0]=gt(c/.065)*(1-gt((c-.075)/.115)),c>.19&&(L.blinkAt=sn+(a?1.2:2.4)+vf()*2.6),sn>=L.shiftAt&&(L.shiftAt=sn+.55+vf()*1.8,L.eyeX=(vf()-.5)*.003,L.eyeY=(vf()-.7)*.002);let h=1-Na(-n*4.6),f=1-Na(-n*21),d=L.voice?.energy?.()||0;if(i[1]+=(d-i[1])*(1-Na(-n*(d>i[1]?32:16))),i[2]+=(L.brow+.32*d-i[2])*h,i[3]+=(L.smile-i[3])*h,s[0]+=(L.eyeX+xt(L.glance-t[0],-.4,.4)*.007-s[0])*f,s[1]+=(L.eyeY-.008*L.nod-s[1])*f,t[0]+=(L.glance+.02*Fn(sn*1.6)-t[0])*h,t[1]+=(L.nod+.017*Fn(sn*2.3)+.044*i[1]-t[1])*h,r[0]+=(L.arm+.035*Fn(sn*1.9)-r[0])*(1-Na(-n*3.2)),r[1]+=((L.clasp?.05:.52+.27*Fn(sn*4.3))-r[1])*h,r[2]+=(L.tilt+(a?.013:.009)*Fn(sn*1.23)-r[2])*h,l){let u=G2(r[0]),p=Fn(r[0]);oc.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),oc.sit.applyQuaternion(se.ravi_sit.quaternion).add(se.ravi_sit.position)}}var J2=ii(0,1,0),Hv=ii(),Bv=ii(),$2=new Kt,sn=0,Fa=(n,e,t)=>Hv.set(n,e,t).applyMatrix4(pe.matrixWorld).clone();function Wv(n){if(!L.on)return;sn+=n;for(let i of kv){let r=se["ravi_"+i];if(r.visible=L.pose===i,r.visible&&r.userData.q){let s=.006*Fn(sn*1.3)+.003*Fn(sn*.53);r.rotation.set(s,0,.5*s),r.position.y=r.userData.y+.002*Fn(sn*1.3)}if(i==="fallen"&&r.visible){let s=.01*Fn(sn*2.1)+.006*Fn(sn*5.3);r.rotation.set(s,.5*s,s)}}Vv[L.pose]&&Z2(n),L.near?se.extra.position.set(-.18,-.12,-5.4):se.extra.position.copy(se.extra.userData.far),se.extra.visible=L.extra,se.hutphone.visible=L.handset,se.morningphone.visible=!L.handset,se.huttorch.visible=L.torch,yn.lens.visible=L.torch;for(let i in yn)i.startsWith("rain")&&(yn[i].visible=L.rain>.02);for(let i in yn)yn[i].face&&(yn[i].quaternion.copy(pe.quaternion),yn[i].visible=!L.morning);L.flame+=(L.flameTo-L.flame)*(1-Na(-n*(L.flameTo>L.flame?16:9)));let e=L.flame*(.9+.07*Fn(sn*19)+.05*Fn(sn*31+1)+.03*Fn(sn*47));x.L.lamp=x.T.lamp=0,Ne.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Ne.lampAt.value.copy(L.at).add(Hv.set(.002*Fn(sn*23),.022,.002*Fn(sn*17))),yn.stick.visible=L.stick>0,yn.stick.visible&&(yn.stick.position.copy(L.base||=ii(1,1,.5)),yn.stick.quaternion.setFromUnitVectors(J2,Bv.copy(L.at).sub(L.base).normalize())),yn.flame.visible=L.flame>.02,yn.flame.position.copy(L.at).y+=.021,yn.flame.quaternion.copy(pe.quaternion),yn.box.visible=L.box,L.box&&(yn.box.position.copy(Fa(-.068,-.145-.2*(1-gt(L.boxK??1)),-.44)),yn.box.quaternion.copy(pe.quaternion).multiply($2.setFromAxisAngle(Bv.set(1,.25,.1).normalize(),.75)));let t=oc[L.pose];L.ember+=(L.emberTo-L.ember)*(1-Na(-n*2.4)),yn.ember.visible=!!t&&L.ember>.02,t&&(yn.ember.position.copy(t),yn.ember.quaternion.copy(pe.quaternion),yn.ember.material.uniforms.k.value=L.ember*(.8+.2*Fn(sn*9))),L.beam+=(L.beamTo-L.beam)*(1-Na(-n*6)),Ne.torch.value=(L.pose==="fallen"?.52:1)*L.beam*(.94+.06*Fn(sn*27)),Ne.torchAt.value.copy(L.beamAt),Ne.torchTo.value.copy(L.beamAim).sub(L.beamAt).normalize();for(let i of kv)se["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Ne.amb.value.multiplyScalar(1.4),x.hut=L.expo,Ne.gap.value=0}var Sf=()=>{let n=pe.layers.mask,e={};pe.layers.set(1);for(let t of _f)e[t]=se[t].visible,se[t].visible=!0;Hn.compile(pt,pe),Hn.render(pt,pe);for(let t of _f)se[t].visible=e[t];pe.layers.mask=n};var{random:Tm,hypot:K2,min:qv,max:Am,PI:j2,sin:Q2}=Math,Xv=fe(0,1,0),Wo=[.2,1,.15],Mf=[.8,.45,-.06],Sm=[11,1.5,-6],Y={},cc;Y.hold=()=>Jv();var Zv=n=>{cc=n};async function wn(n,e=.5,t={}){let i=await cc(n,"Ravi",{at:Y.voice||Wo,g:2.1,wet:.15,ref:1.2,face:!!L.pose,...t},e);return L.voice=i,await E(i.len+e),L.voice=null,!0}var qo=async(n,e=.4)=>{let t=await cc(n,"You",{via:"head",g:1},e);await E(t.len+e)},Mm=(n,e=!0)=>{Ne.flash.value=n,E(.1).then(()=>{Ne.flash.value=n*.75}),E(.22).then(()=>{Ne.flash.value=Am(Ne.flash.value,n*.9)}),e&&D("thunder"+(Tm()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},eT=n=>{Object.assign(x.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},wm=()=>Fa(-.068+.03*Y.k,-.132+.007*Y.k,-.43);function Jv(){let n=()=>(Y.lit?fe(-.42,.9,-.05):fe(-.92,.34,-.12)).normalize().transformDirection(pe.matrixWorld);L.stick=1,gn(()=>{let e=L.at.clone().addScaledVector(n(),-.046);return L.base=e,{at:e,up:Y.lit?fe(.75,.55,.35).transformDirection(pe.matrixWorld):fe(-.3,1,.2),sx:Y.lit?.44:.3,sy:Y.lit?-.56:-.46,sz:Y.lit?-.12:-.02}},"pinch","i")}var tT=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!Y.strike||(i=Am(i,Math.hypot(s-n.x0,a-n.y0)/e),Y.k=.8-1.65*xt(i),!r&&i>.18&&(r=!0,D("strike",{at:[.95,.95,.45],g:1,rate:.95+Tm()*.1}),Re(10)),i>=1&&(t=!0,Y.struck=!0))},up(s){t||!Y.strike||(Y.k=.8,!(s?.cancelled||!r)&&(Y.tries++,L.flame=.95,Re(12),Ze("Swipe farther across the box",1/0)))}}};function Yv(n,e){if(!Y.scan)return;let t=hi(n,e);L.beamAt.copy(t.origin),t.at(12,L.beamAim),Y.aimed||(Y.aimed=!0,ft(),Re(9))}function Tf(n){Y.scan=n,n?(Y.aimed=!1,L.beamAt.copy(_.p),L.beamAim.set(-5,1,-9),L.beamTo=3.5,D("torch",{via:"head",g:.44}),st("field",.88)):(ft(),st("talk",.86),L.beam=L.beamTo=0,L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78))}cm([{id:"hutLine",when:()=>L.on&&Y.prank&&!Y.checked,hit:n=>{let e=se.hutphone.position;return Ui(n,[e.x,e.y,e.z,.44,.56,.35])},tap:()=>{Y.checked=!0;let n=se.hutphone.position.clone();Pn(n,"grip","m",.58),Re(12),D("pick",{at:n.toArray(),g:.6}),D("ring",{via:"phone",delay:.22,g:.3}),D("clack",{at:n.toArray(),delay:.74,g:.5})}},{id:"sweep",when:()=>L.on&&Y.scan,hit:()=>.001,grab:n=>(Yv(n.x0,n.y0),{move:Yv,up(){}})},{id:"strike",when:()=>L.on&&Y.strike,hit:()=>.001,grab:tT},{id:"crate",when:()=>L.on&&Y.knock,hit:()=>.001,tap:n=>{if(Y.taps.length>=3)return;Y.taps.push(ee.now),Ze(["","Two more","One more","Listen"][Y.taps.length],1/0);let e=hi(n.x0,n.y0),t=(Mf[1]-e.origin.y)/e.direction.y,i=t>0?e.at(t,fe()):fe(...Mf);Pn(fe(xt(i.x,.62,.98),Mf[1],xt(i.z,-.16,.08)),"fist","k",.5),D("knock1",{at:Mf,g:1.2,rate:1.15}),Re(14)}},{id:"draw",when:()=>L.on&&Y.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=sf(s),l=Ro(a);return Math.hypot(l.x-n.x0,l.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(Y.pick>=0||t[i]>86)return Y.pick<0&&Ze("Touch either red match head",1/0),{move(){},up(){}};Y.pick=i,sT(i),Re(8),ft();let r=s=>{Y.pulled=Am(Y.pulled,s),We.pull[i]=Y.pulled};return Y.pulled=0,We.pull[1-i]=0,{move(s,a){Y.draw&&r(xt(K2(s-n.x0,a-n.y0)/qv(96,innerHeight*.13),0,.98))},async up(s){if(Y.draw){if(s.cancelled){We.pull[i]=Y.pulled=0,Y.pick=-1,li(),Ze("Touch either red match head",1/0);return}for(;Y.draw&&Y.pulled<1;)r(qv(1,Y.pulled+.08)),await E(.03)}}}}},{id:"signal",when:()=>L.on&&Y.signal,hit:()=>.001,tap:()=>{Y.count>=3||(Y.count++,Re(15),Pn(fe(4.48,.06,-2.15),"fist","k",.24),D("knock_me",{via:"head",g:.92}),Ze(["","Two more knocks","One more knock","Listen"][Y.count],90))}},{id:"run",when:()=>L.on&&Y.run,hit:()=>.001,tap:()=>{Y.gone=!0}},{id:"hold",when:()=>L.on&&Y.reach,hit:()=>.001,grab:()=>(Y.holding=!0,D("grip",{at:[4.4,-.4,-1.8],g:1}),Re([18,30,18]),{move(){},up(){Y.holding=!1}})},{id:"receiver",when:()=>L.on&&Y.receiver,hit:()=>.001,tap:()=>{Y.lifted=!0}}]);async function Ef(){for(let l in Y)delete Y[l];Object.assign(Y,{k:.8,tries:0,taps:[]}),o.phase="hut";let n=ka(),e=!1;if(await Fi("2150","Pulau Tekong \xB7 Firing range. I\u2019m Lee. My buddy Ravi and I had sneaked out for a smoke.",3.6),n.then(l=>{e=l?"yes":"no"}),await Te(()=>e,14),e!=="yes")return;Sf(),Ua(!0),Object.assign(L,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Qi("lean"),eT({moon:.3,spill:.22}),Object.assign(x.L,x.T),vi("hut"),mt("fan",0,.1),mt("zinc",1,1.2),mt("rain",.7,1),mt("rainOut",0,.1),mt("night",.8,1),_.onStep=()=>L.on&&D("mud"+(Y.step=((Y.step||0)+1)%3),{at:[_.p.x,.05,_.p.z],g:.9}),await bt(0,1.8),await E(.5),await wn("h_lee",.5),Mm(.22),await E(.5),await wn("h_light",.3),L.box=!0;for(let l=0;l<=12;l++)L.boxK=l/12,await E(.03);L.at.copy(wm()),Y.lit=!1,Jv(),Y.strike=!0;let t=ee.now,i=!1;for(;!Y.struck;)L.at.copy(wm()),!i&&ee.now-t>1.6&&!Y.tries&&(i=!0,Ze("Swipe across the box",1/0)),await Te(()=>Y.struck,.001);Y.strike=!1,ft(),D("flare",{at:[.9,1,.45],g:1.1}),Re([10,20,30]),L.flame=1.6,L.flameTo=1,Y.lit=!0,L.expo=2;let r=wm(),s=fe(.375,.925,.285);await E(.45);for(let l=1;l<=40;l++)L.at.lerpVectors(r,s,gt(l/40)).y+=.05*Q2(l/40*j2),l===8&&(L.box=!1),await E(.028);await E(.35),L.emberTo=1,D("puff",{at:Wo,g:.5,rate:1.5}),await E(1.1),L.emberTo=.5;let a=fe(.6,1,.33);for(let l=1;l<=24;l++)L.at.lerpVectors(s,a,gt(l/24)),await E(.03);D("puff",{at:Wo,g:.8}),await wn("h_last",.9),L.flameTo=.55,await E(.7),L.flame=0,L.flameTo=0,D("fizz",{at:[.6,1,.3],g:.8}),L.stick=0,li(),await E(.35),Qi(""),await E(.75),Qi("sit"),L.expo=2.5,D("torch",{at:[-.3,.6,.5],g:.9});for(let l of[.8,.1,.6,0])x.tubeF=l,x.L.tube=x.T.tube=1,await E(.07);D("tap",{at:[-.3,.6,.5],g:.9}),await E(.4),x.tubeF=1,await E(1),oT(),L.smile=.35,L.tilt=.035,L.arm=-.22,L.brow=.5,L.glance=-.3,Tf(!0),Ze("Drag to aim the torch",3.5),await wn("h_paint",.35),L.glance=0,await qo("y_what",.25),Tf(!1),L.smile=1,L.brow=.95,L.arm=-.6,L.tilt=-.07,await wn("h_smile",.8),L.arm=-.12,L.emberTo=1,D("puff",{at:Wo,g:.5}),await E(1.1),L.emberTo=.45,L.arm=-.5,L.brow=0,L.glance=.38,L.smile=.8,_.grab||It(...se.hutphone.position.toArray(),1.3),Y.prank=!0,await wn("h_prank",.7),Y.prank=!1,L.glance=0,Af(),await E(.3),L.smile=.55,L.tilt=-.05,L.arm=-.4,await wn("h_sunday",.5),L.arm=-.68,L.smile=.95,L.brow=.5,await wn("h_cook",.3),await qo("y_come",.5),o.sawTin=!0,await Ee("First week here, I got a parcel from his mum. Six pineapple tarts in a Milo tin.",4.6),L.smile=.65,L.glance=-.24,await Ee("I\u2019d never met her. Ravi had told her I never got any mail.",3.8),L.glance=0,await nT(),await iT(),L.brow=.6,L.tilt=.045,L.smile=.2,await wn("h_ans",.5),await qo("h_can",.4),L.smile=.8,L.nod=.12,await wn("h_thank",1),L.nod=0,await Ee("I\u2019d have to let him in after lights out. \u201CHow do I know it\u2019s you?\u201D",4),L.tilt=-.08,L.brow=-.35,L.arm=-.36,await wn("h_knock",.3),It(.62,.55,0,.9),await E(.3),await wn("h_try",.1),L.nod=.2,L.arm=-.67,await lT(),L.nod=0,L.smile=.75,L.tilt=.055,Af(),await wn("h_see",1.1),await cT()}async function nT(){Y.listening=!0,L.smile=0,L.arm=-.12,L.tilt=0,L.glance=.17,mt("zinc",.3,.5),mt("rain",.25,.5),mt("night",.2,.4),await E(1.7),L.brow=.8,await wn("h_who",.9),L.glance=0,await qo("y_nobody",.6),L.glance=-.42,L.brow=-.3,Tf(!0),await E(1.3);let n=se.extra.userData.far.clone().add(fe(0,1.03,0)),e=fe(),t=fe(),i=()=>Y.aimed&&e.subVectors(L.beamAim,L.beamAt).normalize().dot(t.subVectors(n,L.beamAt).normalize())>.994;L.extra=!0,Mm(1),await E(.6),Y.sawExtra=await Te(i,4.2),Y.sawExtra&&await E(.45),L.extra=!1,L.beamTo=0,D("torch",{via:"head",g:.35}),await E(.38),L.near=Y.sawExtra;let r=L.near?[-.18,0,-5.4]:n.toArray();D("mud1",{at:r,ref:5,g:1.35}),le(L.near?"(A wet step. Much closer.)":"(A footstep at the end of the row.)","",2,2),Y.aimed||L.beamAim.copy(n),await E(.33),L.extra=!0,L.beamTo=2.4,Mm(.85,!1),L.near&&Re(22),await E(L.near?.82:1.3),L.extra=L.near=!1,await E(.62),Tf(!1),await E(.55),L.glance=0,L.brow=.2,Af(),mt("zinc",1,.8),mt("rain",.7,.8),mt("night",.8,.8),await wn("h_rain",.5),L.smile=.3,Y.listening=!1,await E(.5)}async function iT(){Y.listening=!0,L.smile=0,L.arm=-.7,L.brow=-.8,L.glance=.65,D("mud0",{at:[6,0,-4],g:1.4,ref:4}),le("(Boots in the mud.)","",2,2),await E(.65),D("torch",{at:[-.3,.6,.5],g:.8}),x.tubeF=.025,L.emberTo=.03,_.grab||It(4,1.1,-5,1.3),x.T.spill=1,await Ee("Sergeant. Ten metres away. Neither of us said a word.",3.4),x.T.spill=.22,await rT();for(let n=0;n<5;n++)D("mud"+n%3,{at:[6+n,0,-4-n],g:1.4-.22*n,ref:4}),await E(.5);Af(),L.glance=0,x.tubeF=.7,L.emberTo=.45,Y.listening=!1,await E(.7)}async function rT(){let n=fe(.62,.84,.16),e=0;L.glance=0,L.brow=.2,x.tubeF=.42,_.drawn=!1,st("draw",1.5),Object.assign(We,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),We.hold=()=>{let s=wf(e,!0);We.at.copy(s.at).addScaledVector(s.arm,-.018),We.arm.copy(s.arm),We.up.copy(s.arm).cross(Xv).normalize().lerp(Xv,1-e)},D("cloth",{at:Wo,g:.5});for(let s=1;s<=24;s++)e=gt(s/24),await E(.03);await E(.4),Y.draw=!0,Y.pick=-1,Y.pulled=0,Ee("We couldn\u2019t risk being seen together. Long match goes first. Short one waits.",4),E(4.6).then(()=>{Y.draw&&Y.pick<0&&Ze("Draw either match from his fist",1/0)}),await Te(()=>Y.pulled>=1),Y.draw=!1,ft(),_.drawn=!0;let t=Y.pick,i=sf(t);We.show[t]=!1,Re(16),D("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Fa(.015,-.024,-.38);L.at.copy(i),L.base=null,aT();for(let s=1;s<=20;s++)L.at.lerpVectors(i,r,gt(s/20)),await E(.03);We.pull[1-t]=-.9,await E(.5),D("cloth",{at:Wo,g:.4});for(let s=23;s>=0;s--)e=gt(s/24),await E(.03);await Ee("Long. He closed his hand. I never saw his.",3.8);for(let s=1;s<=14;s++)L.at.lerpVectors(r,Fa(.12,-.42,-.3),gt(s/14)),await E(.03);L.stick=0,li(),D("cloth",{via:"head",g:.3}),We.show=[!1,!1],We.on=!1,We.k=0,We.hold=null,wf(0),await st("hut",1.2)}var sT=n=>gn(()=>({at:sf(n).add(fe(0,.001,0)),up:fe(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),aT=()=>{L.stick=1,gn(()=>{let n=fe(-.3,.95,.05).normalize().transformDirection(pe.matrixWorld);return L.base=L.at.clone().addScaledVector(n,-.046),{at:L.base,up:fe(1,.25,.35).transformDirection(pe.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},Af=()=>{_.grab||It(.19,.99,.2,1.25)};async function oT(){for(;L.on&&L.pose==="sit"&&x.T.tube&&(await E(5+Tm()*6),!!x.T.tube);)Y.listening||(x.tubeF=.25,await E(.07),x.tubeF=1,await E(.09),x.tubeF=.5,await E(.05),x.tubeF=1)}async function lT(){Y.taps=[],Y.knock=!0,await Te(()=>Y.taps.length,2.2)||Ze("Tap the crate three times",1/0),await Te(()=>Y.taps.length===3),Y.knock=!1,await E(.6),ft(),Ue.rhythm=Y.taps.length===3?[Y.taps[1]-Y.taps[0],Y.taps[2]-Y.taps[1]]:null,await E(.25);for(let n=0;n<2;n++)D("knock2",{at:[.1,.4,.1],g:1.1,rate:1.05}),await E(.36);le("(Ravi knocks twice.)","",2,2),await E(.7)}async function cT(){D("whistle",{at:Sm,g:1.3,ref:4}),le("(A whistle.)","",2,2),await E(.6);let n=cc("s_who","Sergeant",{at:Sm,g:2.6,ref:4,wet:.5},.1);x.T.spill=1,_.grab||It(4,1.1,-5,1.6),await n,await E(.7),x.T.tube=0,x.tubeF=0,D("torch",{at:[-.3,.6,.5],g:.9}),L.emberTo=L.ember=0,L.torch=!1,Qi(""),Y.run=!0,wn("h_run",.1,{at:[1.2,1.4,-1.4]}),Ze("Tap to run",6),await Te(()=>Y.gone,5),Y.run=!1,ft();for(let e=0;e<8;++e)D("mud"+e%3,{at:[-1+e*.58,.1,1-e*.34],delay:.2+e*.31,g:.45+e*.09,ref:2.1,rate:.82});Pt(.25,.5),_.breath=3,L.expo=3,await st("hutout",.95),mt("zinc",.35,.6),mt("rain",1.6,.4),Re(10),await st("plank",1.25),D("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),st("across",.9),await E(.35),le("(The plank. Something heavy, behind you.)","",2.6,2),_.shake=.5,Re([30,40,60]),await Te(()=>_.t>=1,2),await E(.5),Qi("fallen"),L.brow=-.9,L.tilt=-.12,Y.voice=[4.1,-.8,-1.8],await qo("y_ravi",.1),L.beamTo=1.5,x.T.spill=.5,await st("edge",1.7),Pt(0,1),await E(.4),await wn("h_leg",.6),await hT()}async function hT(){let n=ee.now,e=!1;Y.reach=!0;let t=0,i=0,r=!1,s=ee.now,a=[()=>wn("h_go",.5),()=>wn("h_come",.4),()=>qo("h_prom",.9)],l=!1,c=!1,h=()=>gn(()=>({at:fe(...lc),up:fe(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),f=()=>gn(()=>({at:fe(lc[0]+.17,lc[1]+.17,lc[2]+.03),up:fe(0,1,0),sx:.18,sy:-.16,sz:-.1}),"palm","p");for(E(.9).then(()=>{Y.reach&&!Y.holding&&f()});;){await E(.05);let p=ee.now-n;if(!r&&!Y.holding&&t&&!l&&i<3&&p>2&&!e&&(e=!0,Ze("Hold on until he finishes",1/0),Re([12,70,12])),!!Y.holding!==r)if(r=!!Y.holding,L.clasp=r,L.tilt=r?-.035:-.12,L.brow=r?.65:-.9,r)e=!1,ft(),t++,_.shake=.12,h();else{if(i>=3&&!l)break;n=ee.now,e=!1,f(),l||(l=!0,wn("h_dont",.3).then(()=>{l=!1}))}if(!r&&!l&&!t&&ee.now-s>2.6&&!c&&(c=!0,Ze("Hold his hand",1/0)),r&&!l&&i<3&&(l=!0,a[i++]().then(()=>{l=!1})),i>=3&&!l){if(!r)break;Y.whistled?ee.now-Y.whistled>3.4&&!Y.tipped&&(Y.tipped=!0,Ze("Let go",1/0)):(Y.whistled=ee.now,D("whistle",{at:Sm,g:.8,ref:4}),le("(Last parade.)","",2.4,2))}}Y.reach=!1,ft(),li(),Re(24),D("grip",{at:[4.4,-.4,-1.8],g:.5,rate:.8}),await E(.5),D("torch",{at:[4.6,-.6,-1.7],g:.6}),L.beamTo=0,_.oy+=.1,await E(.7),await st("across",1.1),await wn("h_dont",.2,{g:1.6}),mt("rain",.16,.35),mt("night",.05,.35),await E(.7);let d=[7,1.5,-6];D("mud1",{at:d,g:1.2,ref:5}),_.grab||It(...d,1.2),await E(.88);let u=await cc("h_lee","Ahead, in the trees",{at:d,g:2,ref:6},.2);await E(u.len+.45),await st("edge",1.15),L.brow=.9,L.glance=-.55,L.beamTo=.95,await Ee("Ravi was still below me. He was staring at the same trees.",4),L.beamTo=0,L.glance=0,await bt(1,.9);for(let p=0;p<6;p++)D("mud"+p%3,{via:"head",g:.7-p*.07}),await E(.27);Rf(),await E(.5),await Fi("2230","Bunk 44 \xB7 Roll call. I made it back alone. I was the one keeping count.",4.8),await Ee("Ravi was still in the drain. I had to get him help.",3.4)}var lc=[4.39,-.36,-1.67];async function $v(){Y.reach=!0,Y.holding=!1,Y.rescuing=!0;let n=()=>gn(()=>({at:fe(...lc),up:fe(.2,1,.2),sx:.16,sy:-.1,sz:-.12}),"grip","m"),e=()=>Ze("Hold Ravi\u2019s hand while they slide the stretcher under him",9999);e();let t=0,i=ee.now,r=!1,s=!1;for(;t<5;){await E(.04);let a=ee.now;Y.holding?(L.clasp||(L.clasp=!0,n(),ft()),t+=a-i,!s&&t>.6&&(s=!0,D("drag",{at:[4.35,-.5,-1.6],g:1.3}),le("(The stretcher scrapes against the concrete.)","",2.5,2)),!r&&t>2&&(r=!0,L.glance=-.6,Re([25,80,30]),_.shake=.14,D("h_dont",{at:[6,1,-3],ref:4,g:1.9}),le("Don\u2019t leave me here!","Behind you, in Ravi\u2019s voice",2.7,0))):L.clasp&&(L.clasp=!1,li(),e()),i=a}Y.reach=Y.rescuing=!1,L.clasp=!1,L.glance=0,ft(),li()}var Kv=()=>{L.on&&Rf()};function Rf(){We.hold=null,We.on=!1,We.k=0,Ua(!1),_.onStep=null,_.breath=1,zt(null),li(),L.stick=0,L.box=!1,L.beam=L.beamTo=0,x.tubeF=1,Qi(""),mt("zinc",0,.4),mt("rain",1,.6),mt("rainOut",1,.4),mt("night",1,.6),mt("fan",1,.6),Object.assign(x.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(x.L,x.T)}var Em={h_lee:"Lee. Hey, Lee.",h_light:"You got light or not?",h_last:"Last two sticks. One for you.",h_sunday:"This Sunday I\u2019m going home. My mother\u2019s birthday. I promised already.",h_knock:"Next time you\u2019re not sure who is outside, knock three times. I\u2019ll knock back two. If there\u2019s no two, it\u2019s not me.",h_try:"Go on, try.",h_see:"See? That\u2019s me.",h_ans:"If I\u2019m late for the count, you say present for me. Can?",h_can:"Can.",s_who:"Who is there?",h_run:"Run! Run!",h_leg:"My leg. Lee, my leg!",h_go:"Just go. Take the torch. They\u2019re counting soon.",h_come:"But you must come back for me. Promise.",h_prom:"I\u2019ll come back.",h_dont:"Don\u2019t leave me here!",y_hello:"Hello? Bunk 44.",p_lee:"Lee? Lee, is that you?",y_where:"Ravi? Where are you?",p_hut:"At the range hut. I crawled to the phone. Lee, I can\u2019t walk.",p_said:"You said you would come back.",y_count:"I said present for you. The book says eight.",p_who:"Eight? But I\u2019m here. So who is number eight?",p_follow:"Lee. Something was here just now. It went your way.",y_door:"Then who is at the door?",p_still:"Lee? You still there?",p_nine:"Dial nine. Tell them the truth. Please.",d_sunday:"Sunday, Lee. I promised her.",d_hear:"Did you hear me knocking?",d_leave:"Please don\u2019t leave me outside again.",d_cold:"Lee, I\u2019m so cold. I can\u2019t stand already.",y_name:"Ravi. He fell at the range. He is in the hut. He can\u2019t walk.",y_hold:"I\u2019m holding the door shut.",y_ravi:"Ravi?",smoke:"Ravi and I sneaked out for a smoke. He fell by the firing range.",couldnt:"Couldn\u2019t walk.",promised:"I promised I\u2019d get help.",scared:"But at roll call I was scared we\u2019d both get charged. So when Sergeant called Ravi\u2019s name\u2026",present:"Present, Sergeant.",nobody:"Nobody went looking.",twoam:"At two in the morning\u2026",first:"Someone tried the first door.",second:"Then the second.",ours:"Ours was the third.",wasravi:"It was Ravi.",pulled:"I pulled him inside. He started crying.",secondlater:"A second later\u2026 so did the phone.",truth:"This time, I told the truth.",found:"They found Ravi at the range.",beside:"He was beside me when the knocking started again.",morning:"At morning roll call, the thing I let in\u2026 answered for me.",dawn:"At dawn, I found Ravi sitting against the door.",knuckles:"His knuckles were split.",cold:"His hand was cold.",s_lee:"Lee!",s_lim:"Lim!",s_ravi:"Ravi!",s_ravi2:"Ravi?",s_tan:"Tan!",s_wee:"Wee!",s_chin:"Chin!",s_goh:"Goh!",s_hafiz:"Hafiz!",s_out:"Eight. All present. Lights out.",s_seven:"Seven.",r_chin:"Present, Sergeant!",r_goh:"Present, Sergeant!",r_hafiz:"Present, Sergeant!",r_lim:"Present, Sergeant!",r_tan:"Present, Sergeant.",r_wee:"Present, Sergeant!",g_1:"Guardroom.",g_book:"Bunk 44? Your book says eight, all present. Go back to sleep.",g_again:"Say again?",g_seven:"Seven? Who is missing?",g_go:"Range hut. Okay. We are sending a party now. Stay inside. Don\u2019t open that door.",h_paint:"Sergeant made me paint all seven targets today. Then he made me paint them again.",y_what:"What did you do?",h_smile:"Nothing! I smiled only.",h_prank:"You see that phone? It rings in our bunk. Last week I called at three in the morning. Hafiz stood at attention to answer.",h_cook:"You\u2019re coming, right? She\u2019s cooking for you also.",y_come:"Of course I\u2019m coming.",h_who:"Eh, Lee. Who came with you just now?",y_nobody:"Nobody.",h_rain:"Okay. Maybe it\u2019s the rain.",h_thank:"Thank you, Lee.",s_wet:"Lee. Why are you all wet?",y_toilet:"The toilet, Sergeant.",s_mud:"The toilet got mud?",m_back:"Why did you bring him back?",m_bed:"Lee? You are already in bed.",m_who:"Lee. Who called?",y_wrong:"Wrong number.",p_crawl:"If nobody comes, I\u2019ll crawl back myself.",p_notme:"Who is that? Lee, that\u2019s not me! Don\u2019t open!",d_lah:"Lee. Open the door, lah. I crawled all the way back.",d_kept:"You kept it.",y_missing:"Sergeant, Ravi wasn\u2019t at roll call. He fell at the range.",x_lee:"Lee?",y_yes:"Yes, Sergeant.",x_hell:"Then who the hell is standing in front of me?",x_open:"Lee! Open this door!",x_gone:"Lee? He was just beside me.",x_who:"Who is missing?",x_go:"Range hut. Okay. Everybody up!",x_here:"Ravi is out here! Lee, open the door!",t_loud:"Three, then two. He taught me out loud.",t_never:"There was one thing we never said.",t_answered:"I answered for him. So it answered for me.",y_itsme:"It\u2019s Lee. I\u2019m at the range.",r_ravi:"Present, Sergeant.",e_long:"Both also long. You never check.",e_why:"Then you would have waited."};var Ht=[1.95,.75,2.55],pi=[1.72,.88,.24],hc=0,un=()=>ee.now>=hc,Cf=()=>{hc=0};async function _n(n,e,t,i=.3){for(;!un();)await Te(un);let r=D(n,t),s=r.len||1.5;return hc=ee.now+s+i,le(Em[n],e,s+.7),r}var Sn=async(n,e=.3)=>{let t=await _n(n,"",{via:"head",g:.95},e);await E(t.len+e)},On=async(n,e=.3)=>{let t=await _n(n,"You",{via:"head",g:1,wet:.35},e);await E(t.len+e)},fn=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await _n(n,"Sergeant",{at:e,g:2.3,wet:.8,...i},t);await E(r.len+t)};async function an(n,e=.5,t={}){if(!x.held)return!1;let i=await _n(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!x.held)return i.stop(),!1;let r=await Te(()=>!x.held,i.len+e);return r&&(i.stop(),hc=ee.now),!r}var Oa=async(n,e=.4)=>x.held?(await On(n,e),x.held):!1;async function Ba(n,e=.4,t={}){for(;!un();)await Te(un);let i=D(n,x.held?{via:"phone",g:1.15}:{at:pi,g:1.5,lp:2300,wet:.5}),r=i.len||1.5;hc=ee.now+r+e,le(Em[n],t.who||"Phone",r+.7),await E(r+e)}var us=async(n=.8,e=.6)=>{D("crackle",x.held?{via:"phone",g:e}:{at:pi,g:e}),await E(n)},za=()=>{x.held&&zt("tone")};async function uc(n,e,t){for(await E(Math.random()*3);;)if(t()){let i=D("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});o.breaths.push(i),await E(i.len+.3+Math.random()*1.4)}else await E(.4)}var Gs=()=>{for(let n of o.breaths)n.stop(.25);o.breaths=[]},on=async(n,e)=>{await E(n),e()};function jv(){return{x:-9.8,target:-13.7,speed:.74,state:"lure",age:0,calls:0,listen:0,quiet:0}}function Rm(n,e,t=!1){!n||n.state==="gone"||n.state==="caught"||n.state==="lure"&&!t&&e>-3.4||(t&&!n.calls&&(n.calls++,n.state="turn",n.event="turn",n.listen=2.8),n.target=e,n.quiet=0,n.state!=="rush"&&n.state!=="turn"&&(n.state="turn",n.listen=2.15,n.event="turn"))}function Qv(n,e,t,i){if(n.age+=e,n.quiet+=e,!(n.state==="gone"||n.state==="caught")){if(i&&n.state!=="retreat"&&Rm(n,t),n.state==="turn"){if(n.listen-=e,n.listen>0)return;n.state="rush",n.event="rush"}if(n.state==="rush"){if(Math.abs(n.x-t)<1.1&&(i||n.calls>0&&n.quiet<6)){n.state="caught",n.event="caught";return}(!n.calls||n.quiet>6)&&n.quiet>1.1&&Math.abs(n.x-n.target)<2.1&&(n.state="listen",n.listen=3.6,n.event="listen")}if(n.state==="listen"){if(n.listen-=e,n.listen>0)return;n.target=-16,n.state="retreat",n.event="safe"}n.speed=n.state==="rush"?Math.min(3.4,2.02+.6*n.calls):n.state==="retreat"?1.95:.74,n.state==="lure"&&n.age>11&&(n.target=-16,n.state="retreat"),n.x+=Math.sign(n.target-n.x)*Math.min(Math.abs(n.target-n.x),e*n.speed),n.state==="retreat"&&n.x<=-15.8&&(n.state="gone",n.event="gone")}}var{PI:uT,random:fT}=Math,Va={42:-12.5,43:-6.4,44:0},ln=()=>!!lt[_.at].out,Or=()=>x.doorTo>.5,fc=uT/2;function dT(n,e){let t=[],i=0;for(let r=n+.5;r<e-.35;r+=.36)t.push([i%2,r,-1.16+(i++%2?.1:-.1),fc+(i%3-1)*.05]);return[...t,[0,e-.13,-.56,.05],[1,e-.34,-.54,-.06]]}function pT(n,e){let t=[];for(let i=n+.4,r=0;i<e-.3;i+=.46,r++)t.push([0,i,-.86+.05*(r%2),fc+.12]),t.push([3,i+.16,-.62-.04*(r%3),fc-.06,.56]),r%3===1&&t.push([2,i+.3,-.66,fc-.5]);return[...t,[3,e,-.46,fc,.5],[0,e-.2,-.52,.5]]}var mT=()=>{let n=[],e=[.02,.34],t=[.98,2.42],i=0;for(let r=0;r<=1;r+=.135){let s=e[0]+(t[0]-e[0])*r*r,a=e[1]+(t[1]-e[1])*r,l=Math.atan2(2*r*(t[0]-e[0]),t[1]-e[1]);n.push([i%2,s+(i%2?.1:-.1)*Math.cos(l),a-(i++%2?.1:-.1)*Math.sin(l),l])}return n},dc=[null,0,!1];function Ga(n,e,t=dc[2]){dc=[n,e,t];let i=n==="it"?dT:pT,r=[-15.4,Va[42],Va[43],Va[44]],s=t?mT():[];for(let a=0;a<e;a++)s.push(...i(r[a],r[a+1]));Xu(s),se.strayboot.visible=n==="ravi"&&e>1}async function Ha(n,e=0){for(let t of[.2,1,.1,.7,.05,.5])x[n]=t,await E(.05+fT()*.11);x[n]=e,Math.abs(_.p.z)>0&&D("buzz",{at:[n==="farF"?-12:-6.9,2.7,-1.7],via:"out",g:.7,ref:3})}var ex=()=>Ga(dc[0]||"it",dc[1],!0);function tx(){dc=[null,0,!1],x.farF=x.midF=1,x.dip=0,Xu([]),se.strayboot.visible=!1}async function nx(n){await E(1),D("sleep"+(n===42?0:2),{at:[Va[n],1,.6],g:1.1,lp:900}),await E(.5),D("sleep1",{at:[Va[n]+1,1,1.2],g:.8,lp:800}),le(n===42?"(Breathing. Seven men, asleep.)":"(Breathing. Eight men, asleep.)","",3.4,2)}var{atan2:gT,PI:Cm,sin:vT}=Math,pc=null,Xo=!1;function xT(){let n=se.staticB,e=n.geometry,t=e.attributes.position.array,i=e.index.array,r=[],s=[],a=h=>{let f=t[h*3],d=t[h*3+1],u=t[h*3+2],p=Math.abs(f),v=Math.abs(u-5.55)<.56,S=Math.abs(u-2.55)<.56&&f<0;return(v||S)&&p>1.085&&p<2.94&&(d>.522&&d<1.02||d>1.452&&d<2.05)};for(let h=0;h<i.length;h+=3)(a(i[h])&&a(i[h+1])&&a(i[h+2])?s:r).push(i[h],i[h+1],i[h+2]);let l=h=>{let f=new mi;for(let d in e.attributes)f.setAttribute(d,e.attributes[d]);return f.setIndex(new Zt(new i.constructor(h),1)),f},c=new rt(l(s),n.material);c.position.copy(n.position),n.geometry=l(r),pt.add(c),se.sleepers=c}var ix=()=>o1().then(n=>{xT(),pc=Vs.map(({n:e,i:t,at:i})=>{let r=i[1]>1,s=Math.sign(i[0]),a=n[r?"sit":t%4?"stb":"sta"].clone();return a.position.set(s*(r?2:.84),r?1.52:0,i[2]+(r?.02:t*.03-.05)),a.visible=!1,a.userData={n:e,top:r,side:s},pt.add(a),a})}).catch(n=>console.warn("men",n));function fs(n){if(Xo=n&&!!pc,!!pc){se.sleepers.visible=!Xo;for(let e of pc){if(e.visible=Xo,!Xo)continue;let{top:t,side:i}=e.userData,r=gT(pe.position.x-e.position.x,pe.position.z-e.position.z),s=-i*Cm/2,a=r-s;a-=Math.round(a/(2*Cm))*2*Cm,e.rotation.y=t?s+Math.max(-.42,Math.min(.42,a)):r}}}var rx=()=>Xo;function sx(n){if(Xo)for(let e of pc)e.rotation.z=.006*vT(n*.9+e.position.z)}var Um={};Yf(Um,{allPresent:()=>mc,nobodyLooked:()=>Lm,rescueMorning:()=>If,setTitle:()=>km,strengthSeven:()=>Nm,twoOfUs:()=>Dm,wrongRavi:()=>Pm});var{random:ax,max:LI,PI:yT}=Math;function _T(){x.dawn=1,Object.assign(x.T,{lamp:0,corr:2.1,moon:2.3,tube:.1,spill:0,amb:2}),Object.assign(x.L,x.T),x.doorTo=x.door=0,x.fan=1,x.bolt=0,x.corrF=1,x.minutes=360,x.creep=0,o.still=!1,o.siege=!1,o.ringing=!1,Ne.hut.value=0,x.torch=!1,Nn.on=!1,fs(!1),ji(),Xt(.35,1),mt("night",.3),Pt(0)}async function ox(n,e,t){if(!L.ok&&!await Promise.race([ka(),E(8)]))return!1;for(let r in Y)typeof Y[r]!="function"&&delete Y[r];let i=o.phase;return o.phase="hut",bT(),Sf(),Ua(!0),Object.assign(L,{extra:!1,near:!1,box:!1,flame:0,flameTo:0,stick:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:e?1:0,handset:!!e,torch:!1,morning:!e,expo:e?3.4:2.2}),Qi(t),x.dawn=e?0:1,x.tubeF=1,Object.assign(x.T,e?{lamp:0,corr:0,moon:.8,tube:0,spill:.5,amb:1.6}:{lamp:0,corr:0,moon:1.5,tube:0,spill:0,amb:2}),Object.assign(x.L,x.T),vi(n),_.onStep=()=>L.on&&D("mud"+(Y.step=((Y.step||0)+1)%3),{at:[_.p.x,.05,_.p.z],g:.5}),()=>{Rf(),o.phase=i}}var bT=()=>{mt("fan",0,.1),mt("rain",.08,.4),mt("rainOut",0,.1),mt("zinc",0,.1),mt("night",.5,.5)};async function lx(n,e,t){let i=fe(...n),r=fe(...e).normalize(),s=fe(0,1,0);s.addScaledVector(r,-s.dot(r)).normalize();let a=c=>{We.arm.copy(r),We.at.copy(i).addScaledVector(r,-.018),We.up.copy(s).applyAxisAngle(r,c)};Object.assign(We,{on:!0,k:1,open:0,bare:t,hold:null,pull:[-.9,-.9],show:[!1,!1]}),a(0),await E(1.4),D("cloth",{at:n,g:.5});for(let c=1;c<=26;c++)a(yT*.94*gt(c/26)),await E(.03);await E(.35),We.show=[!0,!1],o.checkHand=!0,o.openingHand=!1,Ze("Hold his fist to see what he kept",1/0);let l=ee.now;for(;We.open<1;){await E(.025);let c=ee.now-l;if(l=ee.now,o.openingHand){let h=We.open;We.open=Math.min(1,h+c*.65),h<.5&&We.open>=.5&&(Re(14),D("cloth",{at:n,g:.65}))}}o.checkHand=o.openingHand=!1,ft(),await E(.8)}async function mc(n){if(n!=="caught"){if(o.opened)return;vc(),x.corrF=.5,st("open",1.2),await E(n==="early"?1.4:.4),x.doorTo=1.5,D("door_open",{at:[0,1,0],g:.9}),Object.assign(Nn,{on:!0,x:.34,y:1.44,z:-.62}),x.T.spill=1.6,Xt(.2,.2),Re(24),await E(1.7),kt.it.on=!0,Object.assign(kt.it,{x:-.2,z:-.86,yaw:0,lit:.9}),await On("y_yes",.5);for(let i=0;i<=50;i++)Nn.x=.34-.72*gt(i/50),x.T.spill=1.6-.5*gt(i/50),await E(.03);le("(The torch goes over you. It does not stop.)","",3,2),await E(2.4),Nn.on=!1,x.T.spill=.2,await E(.7),bt(1,1.1),await E(.5),kt.it.on=!1,await Fm("(Boots. Past you, and on.)","(Your bed takes a weight.)"),D("door_open",{at:[0,1,0],g:.7,rate:1.2}),await E(1.2)}await E(.45),x.doorTo=0,x.T.spill=0,x.T.lamp=.7;let e=n==="caught";o.lockedOutside=e,e?await bt(0,1):(fx(),x.T.tube=.22,x.tubeF=1,await bt(0,1.1),await st("turn",1.45),It(1.95,1.6,2.55,1.4)),await Ee(e?"I pounded on the door until my hands hurt. Inside, Sergeant started counting.":"Sergeant stepped past me. He opened my book and started calling names.",4.1);let t=[2.24,1.66,2.55];e||(D("blanket",{at:t,g:1,ref:2}),await st("upper",1.6),await Ee("I held my breath. My blanket kept moving.",3.1)),await fn("s_lee",[.2,1.6,.65],.2),o.answerNow=!0,Ze(e?"Tap to call out to Sergeant":"Tap to answer your name",5),await Te(()=>o.triedAnswer,5),o.answerNow=!1,ft(),o.stolenAt=ee.now,D("bed2",{at:t,g:1.2}),await E(.28),D("present",{at:t,g:1.8,ref:2,wet:.45}),le("Present, Sergeant.",e?"Your voice, inside Bunk 44":"Your voice, from the top bunk",2.6,0),Re([18,60,20]),await E(2.8),o.triedAnswer&&await On("y_yes",.35),await fn("s_lim",[.2,1.6,.65],.2),D("r_lim",{at:[-1.95,1.5,5.55],g:1.6,ref:3}),le("Present, Sergeant.","Lim",2),await E(2.4),D("tick",{at:[1.46,.78,.45],g:1.3,ref:3}),await Ee(o.triedAnswer?"I shouted until my throat hurt. He\u2019d already moved on to Lim.":"I never opened my mouth. He ticked my name anyway.",4),await bt(1,1.2),gc("present")}async function Pm(){Ne.shut.value<.9&&await bt(1,1),await cx(!0),gc("wrong")}async function cx(n){await Ee(n?"At dawn I checked the bed. The uniform was there. Nobody in it.":"At dawn I let Sergeant in. I showed him where the count was wrong.",4.5),await Ee(n?"I told Sergeant about the drain. He sent me to lead the search.":"Sergeant gave me a stretcher and told me to show him the way.",4);for(let t=0;t<5;t++)D("mud"+t%3,{via:"head",delay:t*.39,g:.5});await Fi("0640","Firing range \xB7 Search party. We followed the drag marks from the drain to the hut.",4.6);let e=await ox("back",!1,"slump");if(!e){await Ee("We found Ravi under the field phone. We were too late.",4);return}if(D("koel",{at:[6,5,-14],g:.5,ref:5}),await bt(0,2.4),await E(1.2),await st("found",3.2),await E(1),Y.receiver=!0,Y.lifted=!1,D("crackle",{at:[.45,.2,1],g:.5}),on(4,()=>{Y.receiver&&!Y.lifted&&Ze("Tap the receiver in Ravi\u2019s hand",8)}),await Te(()=>Y.lifted,12),Y.receiver=!1,ft(),Pn(fe(.47,.24,.98),"grip","m",2.8,fe(0,1,.3)),D("cloth",{g:.4}),await E(.9),D("crackle",{via:"phone",g:.35}),await Ee("The line was still open. I could hear our fan turning in Bunk 44.",4.2),await Ee("The medic checked Ravi\u2019s wrist. Then he took off his beret.",4.3),o.found.has("p_birthday")&&await Ee("I kept seeing that line in his card. Home on Sunday. I promise.",4.4),n){bf("slump",!0);let t=lx([.117,.112,1.107],[.62,.42,.62]);st("otherhand",1.6),await Ee("His other hand was shut.",2.6),await t,await Ee("His match was as long as mine. He\u2019d made sure I got away first.",4.8),await Ee("I\u2019d let something else sleep in his bed.",3.8)}await bt(1,1.8),We.on=!1,We.k=0,bf("slump",!1),e()}async function Lm(){o.opened||o.ended||(o.opened=o.busy=!0,o.ringing=!1,x.held&&Ln(),await bt(1,2),await E(.8),await cx(!1),await Ee("I\u2019d spent the night keeping something out. Ravi had spent it waiting for me.",4.6),gc("nobody"))}async function Dm(){Ne.shut.value<.9&&await bt(1,1),await Fi("0600","Bunk 44 \xB7 First parade. I\u2019d got Ravi into bed. His tick was still in the book.",4.3),await hx(),await fn("s_lee",Im),await On("present",.6),await fn("s_ravi",Im,.3);let n=(e,t)=>D("r_ravi",{at:e,g:t,wet:.5,ref:1.4});if(n(Ht,1.5),le("Present, Sergeant.","Ravi",2.2),await E(1.5),n([-.1,1.5,.5],1.7),le("Present, Sergeant.","Ravi, behind you",2.4),Re([16,60,16]),Pt(.3,.3),await E(1.2),_.grab||It(.9,.9,1.6,.9),await E(1.4),o.paradeChoice=!0,os(!0),ni(),Ze("Tap Ravi\u2019s name to call him again, or tick his box",1/0),await Te(()=>o.morningAnswer),o.paradeChoice=!1,ft(),ni(),o.morningAnswer==="ask")await Ee("\u201CSergeant. Call him again.\u201D",2.2),await fn("s_ravi",Im,.3),It(1.72,.87,.26,1.1),await E(.75),D("r_ravi",{at:[1.72,.87,.26],g:1.4,ref:1.6}),le("Present, Sergeant.","From the phone on its cradle",2.8,0),await E(3.05),await Ee("Sergeant counted our heads instead. Eight.",3.3);else{Bs(),Lf(5),await E(.5),zs(5),await E(.65),Mi(),await E(.65),D("tick",{at:[1.46,.78,.45],g:1.1,rate:.81});for(let e=1;e<=11;e++)o.secondMark=e/11,ni(),await E(.035);Re([16,90,16]),await Ee("I\u2019d only ticked the box once.",3.6)}await Ee("Ravi was back. Last night\u2019s false tick was still in the book.",4.5),o.ringing=!0,await E(5.2),await bt(1,1.8),o.ringing=!1,x.ring=0,gc("two")}var Im=[.3,1.65,3.6];async function hx(){_T(),o.phase="last",o.done=o.expect=-1,o.bare=!0,Yo("shape"),o.shape=!1,o.breath=!0,uc(Ht,1,()=>o.phase==="last"),pa([Vo([1,1,1,1,1,0,1,1],!0),Bl()[0]]),Pf(),Mi(),vi("book"),D("koel",{at:[2,4,14],g:.5,ref:5}),await E(1),await bt(0,2.4),await E(1)}async function Nm(){if(o.opened)return;let n=o.real==="range";vc(),["door","open"].includes(_.at)?st("open",.9):await st("open",1.4),x.corrF=.8,x.doorTo=1.5,Object.assign(Nn,{on:!0,x:.16,y:1.46,z:-.66}),x.T.spill=1.7,Xt(.6,.3),await E(1.4);let e=[.2,1.6,-.4];n?(await fn("s_seven",e,.5),await fn("x_who",e,.6),await Sn("truth",.4),await On("y_name",.7),await fn("x_go",e,.3)):(kt.ravi.on=!0,Object.assign(kt.ravi,{x:-.24,z:-.62,yaw:0,y:-.42,rz:.2,warm:.34}),It(-.24,.62,-.62,1.2),await E(1.2),await On("y_ravi",.7),await fn("s_seven",e,.5),await Sn("truth",.5)),D("buzz",{at:[0,3,3.7],g:.6}),x.T.tube=.95;for(let t of[.3,1,.2])x.tubeF=t,await E(.09);x.tubeF=1,Nn.on=!1;for(let t=0;t<8;t++)D("boot"+t%3,{at:[-1+ax()*2,.1,2+ax()*3],g:.7,delay:.3+t*.17});return await E(1.4),await bt(1,1.5),kt.ravi.on=!1,x.T.tube=0,x.doorTo=x.door=0,If()}async function wT(){await Fi("2255","Firing range \xB7 I rode back with the medic. Sergeant had heard Ravi in the trees. He was searching the wrong side.",4.8);let n=await ox("across",!0,"");if(!n){await Ee("Sergeant found Ravi at the broken plank. The medic took over.",4);return}mt("rain",.8,.7),mt("fan",0,.2),L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78);let e=[7,1.5,-6];await bt(0,1.5);let t=await _n("h_lee","In the trees",{at:e,ref:5,g:2},.3);await E(t.len+.3),await Ee("I knew that voice. It had called to me from those trees before. I tried our signal.",4),L.beamAt.set(5.22,1.35,-2.42),L.beamAim.set(4.4,.07,-2.21),L.beamTo=.84,await st("signal",1.4),Y.count=0,Y.signal=!0,Ze("Tap three times on the plank to signal Ravi",9999),await Te(()=>Y.count===3),Y.signal=!1,ft(),await E(.9);for(let r of[e,[4.1,-.55,-1.8]]){for(let s=0;s<2;s++)D("knock2",{at:r,g:1.4,ref:6}),await E(.39);le(r===e?"Two knocks from the trees.":"Two more. Under my knees.","",2.2,0),r!==e&&(Re([22,130,22]),_.shake=.16),await E(2)}await bt(1,.19),Qi("fallen"),L.brow=-.8,L.tilt=-.1,L.beamAt.set(4.42,-1.22,-1.46),L.beamAim.set(4.02,-.6,-1.78),L.beamTo=1.6,bt(0,.4),await st("edge",1.6),await On("y_ravi",.4),await $v(),D("clack",{at:[4,-.3,-1.7],g:.75}),await Ee("Ravi squeezed my hand. His mouth hadn\u2019t moved.",3.4),await bt(1,1);for(let r=0;r<5;r++)D("mud"+r%3,{via:"head",delay:.42*r,g:.55});await Ee("We carried him to the jeep. Halfway there, we heard a third voice.",4);let i=await _n("h_prom","At the drain, in my voice",{at:[4,-.5,-1.78],g:1.7,ref:3},.4);await E(i.len+1.2),n()}async function If(n){n==="honest"&&await wT(),o.rescue=n,await Fi("0600",n==="honest"?"Bunk 44 \xB7 After the medic dressed his leg, Ravi asked to see my match.":n==="evidence"?"Bunk 44 \xB7 The search party found Ravi on the track from the range.":o.real==="range"?"Bunk 44 \xB7 The search party brought Ravi back in the jeep.":"Bunk 44 \xB7 The medic dressed Ravi\u2019s leg. He slept in his own bed.",3.2),await hx(),o.phase="epilogue",vi("bed"),_.pitch+=.04,await E(.6),st("bedside",2.4),await lx([1.417,.915,2.61],[.82,-.37,.28],!0);let e=await _n("e_long","Ravi",{at:Ht,g:1.7,wet:.35,ref:1.3},.3);await E(e.len+1.1),await Ee("I asked him why he\u2019d let me go first.",3.2),e=await _n("e_why","Ravi",{at:Ht,g:1.7,wet:.35,ref:1.3},.3),await E(e.len+1.6),Xt(.05,.1),o.breath=!1,de.x=0,await Ee("Sergeant made me read both entries out loud.",4.2),await Ee("Seven at last parade. Eight only when Ravi came back.",4.3),await bt(1,1.4),We.on=We.bare=!1,We.k=0,gc("seven")}var ST={present:["All present","The book still said eight. When Sergeant called my name, the voice in my bed answered first.","On Sunday I stood outside Ravi\u2019s flat. His mum called my name. From inside, I heard myself answer."],wrong:["The wrong Ravi","I opened the door for the voice I knew. The real Ravi died waiting for help at the range.","On Sunday his mum rang to thank me for bringing him home. Behind her I heard it again. \u201CThank you, Lee.\u201D"],nobody:["Nobody went looking","I kept the door shut. I never corrected the count. The search began at first light, too late for Ravi.","I took his birthday card to his mum. She asked if he\u2019d been alone. That was the last time I lied for him."],two:["Two of us","I brought my buddy inside. I left the false tick in the book. At parade, two voices answered to his name.","On Sunday the phone rang halfway through lunch. When his mum reached for it, we both grabbed her wrist."],seven:["Strength seven","I crossed out the lie. Sergeant accounted for seven men and sent help for the eighth. Ravi and I got two weeks\u2019 confinement.","His mum brought cake to the camp gate. Ravi lit the candle with his match. She\u2019d brought me another Milo tin."]},ux=()=>{},km=n=>{ux=n};async function gc(n){if(o.ended)return;o.ended=o.busy=!0,o.phase="end",Ue.resume=null,Ue.nights++,Ue.found.includes(n)||Ue.found.push(n),vr(),os(!1),document.querySelector("#glint").hidden=!0,ft(),Ne.shut.value<.9&&await bt(1,1),Gs(),o.breath=o.ringing=!1,Xt(0,.65),zt(null);let e=document.querySelector("#outcome"),[t,i,r]=ST[n];if(e.querySelector("#archive").textContent="BUNK 44   /   ENDING   \xB7   "+Ue.found.length+" OF 5 FOUND",e.querySelector("h1").textContent=t,e.querySelector("p").textContent=n==="present"&&o.lockedOutside?"I was locked outside. When Sergeant called my name, someone inside answered in my voice.":n==="seven"&&o.real==="door"?"I corrected the count and told Sergeant what happened. He found Ravi against our door and called the medic. Two weeks\u2019 confinement for both of us.":i,n==="two"&&o.morningAnswer==="ask"&&(e.querySelector("p").textContent="I asked Sergeant to call Ravi again. The third answer came from the phone. Last night\u2019s roll still said eight."),n==="wrong"&&o.slid){let l=o.slid==="ajar"?"I left the door open.":o.slid==="unlocked"?"I shut the door but left it unlocked.":"I watched the bolt slide back on its own.";e.querySelector("p").textContent=l+" It walked in. The real Ravi died waiting for help at the range."}o.rescue&&(e.querySelector("p").textContent=o.rescue==="honest"?"I left Ravi\u2019s box empty. Sergeant got to him before he had to crawl out. We both got two weeks\u2019 confinement.":o.byReport?"The guardroom believed the book. I changed eight to seven. The jeep found Ravi on the track. Two weeks\u2019 confinement each.":o.byCount?"Eight listed on the door. Seven in the room. I corrected the roll and sent the jeep for Ravi. We both lost book-out.":"Faizal\u2019s entry showed me how to stop it. I corrected the count and called for help. We both got two weeks\u2019 confinement."),e.querySelector("#retry").textContent=o.rescue==="honest"?"What if I\u2019d covered for Ravi? \xB7 22:58":"Replay from 22:58 \xB7 Bunk 44",e.querySelector("aside").textContent=n==="seven"&&!o.sawTin?"His mum brought cake to the camp gate. Ravi lit the candle with his match. I\u2019ve still got mine.":r;let s=e.querySelector("#againDoor");s.hidden=!o.result;let a=(l,c=!1)=>{o.turnable&&(o.turnable=!1,e.hidden=!0,Ue.resume=l?null:c?{real:o.real,atDoor:!0,sawTin:o.sawTin,readOld:o.read.has("faizal"),askedForHelp:o.askedForHelp,reported:o.reported,told:o.told,minutes:o.testMinutes}:{real:o.rescue==="honest"?"range":o.real==="range"?"door":"range"},Ue.met=!l,vr(),ux(),Ne.shut.value=0,Se.title())};s.onclick=()=>a(!1,!0),e.querySelector("#retry").onclick=()=>a(!1),e.querySelector("#full").onclick=()=>a(!0),o.turnable=!0,e.hidden=!1,e.scrollTop=0}async function ds(n){o.reveal||o.opened||o.ended||(o.reveal=!0,o.ringing=!1,o.call=o.recall=null,x.creep=0,o.tapping=!1,ft(),o.siege||(o.siege=o.still=!0,Gs(),o.breath=!1,x.fan=0,mt("fan",0,1)),o.real==="range"&&de.on&&(Xt(.4,.6),ji()),n==="dial"?(zt("ring"),le("(It rings.)","",2.4,2),await Te(()=>!x.held,3.2)):(await E(2.2),le(o.real==="range"?"(Nothing outside. Not even boots.)":"","",2.2,2),await E(1.4),o.ringing=!0,on(5,()=>{o.ringing&&!x.held&&Ze("Lift the receiver",8)}),await Te(()=>x.held,17),o.ringing=!1,ft()),x.held&&zt("open"),o.busy=!0,await us(.6),x.held||(D("pick",{at:[1.72,.9,.25],g:.9}),le("(The receiver lifts off by itself.)","",2.2,2),await E(1.6)),await Ba("g_1",.4,{who:"Guardroom"}),o.told?await Ee("\u201CI called about Ravi. Lee, Bunk 44. Has anyone gone to look for him?\u201D",4):(await On("y_missing",.35),await Ee("I gave him my name. Lee. Duty recruit, Bunk 44.",3.2)),mt("rain",.2,.6),mt("night",0,.4),await Ba("x_lee",1.1,{who:"Sergeant"}),await On("y_yes",1.2),await Ba("x_hell",.1,{who:"Sergeant"}),Xt(.04,.12),Re([20,50,20]),o.lifted&&Pa(),await E(1),await us(1.7,.45),await Ba("present",.5,{who:"On the line, in your voice"}),x.held&&Ln(),await MT(),await Sn("t_answered",.3),await st("choice",2.05),_.at!=="book"&&Nf(1),await Ee("Sergeant was bringing the other Lee upstairs for a head count.",4),await Ee(o.read.has("faizal")?"Faizal\u2019s last entry. He rubbed out the false tick. The knocking stopped.":"I could keep that door shut. Or I could cross out Ravi\u2019s tick and tell the truth.",4.5),o.busy=!1,o.choiceReady=!0,TT())}async function MT(){await E(.5);let n=!lt[_.at].out;n&&st("turn",1.7),await E(1.5),x.T.lamp=.25,Xt(0,.2),D("buzz",{at:[0,3,3.7],g:.8}),fs(!0),x.T.tube=x.L.tube=.95;for(let[e,t]of[[.5,.06],[0,.22],[.8,.05],[0,.34],[.35,.07],[1.05,.1]])x.tubeF=e,await E(t);x.tubeF=1,Pt(.9,.08),Re([30,30,90]),_.shake=.25,await E(1.2),_.grab||It(-1.5,1.35,3.3,.8),await E(1.5),_.grab||It(.7,1.45,5.5,.8),await E(1.3),n&&(_.grab||It(2.05,1.55,2.55,1.5),await E(.8),await Ee("The top bunk above Ravi\u2019s was mine. Still empty.",3.3));for(let e of[.2,1,.1])x.tubeF=e,await E(.05);x.tubeF=0,x.T.tube=x.L.tube=0,D("ping",{at:[0,3,3.7],g:.5}),fs(!1),Pt(.1,.5),await E(1.1),x.T.lamp=1.5,Xt(.6,1),await E(.6)}async function TT(){o.allowBolt=!0,o.atDoor=!0,x.corrF=.7,le("(Boots on the stairs. Two pairs.)","",3.4,2);let n=44,e=-17;on(5,()=>{!o.corrected&&!o.confessing&&_.at!=="book"&&Ze(_.at==="door"?"Hold the wood to keep them out":"Tap the door to brace it or the book to correct the count",6)});for(let t=0;t<n&&!o.corrected&&!o.opened;t++){let i=e+(0-e)*t/n;for(let r of[0,1])D("boot"+(t+r)%3,{at:[i-r*.7,.1,-1.05],via:"out",g:.75+.5*t/n,delay:r*.045});await Te(()=>o.corrected||o.opened,.6)}if(!(o.corrected||o.opened)&&(o.arrived=!0,await xc(o.real==="range"?"x_open":"x_here"),!Hs())){await Om(),Df(15),o.waiting=!0,on(3,()=>{!Hs()&&!o.confessing&&_.at!=="book"&&Ze("Hold it shut, or put it right",7)});for(let t=0;t<7&&!Hs();t++){if(await Te(()=>Hs()||o.heldOut>8,6.5),Hs())return;if(o.heldOut>8){if(o.waiting=!1,o.real==="range"){AT();return}x.creep=0,D("thump",{at:[0,1.1,-.1],via:"out",g:1.4}),yc(!0);return}if(!o.confessing){if(t%2?await xc("x_open"):await Om(),Hs())return;!x.creep&&!o.pressing&&Df(11)}}Hs()||yc(!0)}}var Hs=()=>o.corrected||o.opened||o.ended,xc=async n=>{for(;!un();)await Te(un);if(Hs()&&!o.corrected)return;let e=await _n(n,"Sergeant",{at:[.1,1.6,-.3],via:"out",g:2.8},.2);await Te(()=>o.opened,e.len+.3)};async function Om(){for(let n=0;n<4;n++)D("thump",{at:[.05,1.4,-.1],via:"out",g:.9}),x.rattle=1,Re(_.at==="press"?40:20),await E(.34)}var yc=async()=>{o.opened||o.corrected||o.ended||mc(o.arrived?"door":"early")};async function AT(){x.creep=0,await xc("s_out");for(let n=0;n<10;n++){for(let e of[0,1])D("boot"+(n+e)%3,{at:[-n*1.1-e*.6,.1,-1.05],via:"out",g:1-n*.08,delay:e*.045});n===2&&le("(The boots go away. Two pairs.)","",3,2),await E(.58)}o.corrected||o.opened||(await E(1.5),Lm())}async function dx(){if(o.confessing)return;o.confessing=!0;let n=ee.now;Te(()=>(o.rubMax=xt(.45+(ee.now-n)/9,0,.96),o.rubMax>=.96)),await Sn("scared",.25),await Sn("present",.3),o.rubMax=1}Se.rubbed=async()=>{if(o.early)return gx();if(o.corrected=!0,x.creep=0,o.waiting=!1,ft(),ke.rub=!1,Wa("p_orders",0),Xt(0,.05),Pt(0,.2),x.corrF=1,le("(Everything stops.)","",2.4,2),await E(.3),D("write",{at:[1.44,.78,.52],g:.9}),ke.tu=502/768,ke.tv=890/1040,ke.tup=.001,await E(.45),Dn.seven=1,ni(),Re(18),await E(.6),Mi(),await E(1.3),Xt(1,1.4),x.fan=1,mt("fan",1,1),o.still=!1,o.breath=!0,!o.arrived){le("(Boots. One pair, running.)","",2.6,2);for(let e=0;e<9;e++)D("boot"+e%3,{at:[-8+e*.95,.1,-1.05],via:"out",g:1+e*.06}),await E(.3)}await xc(o.real==="range"?"x_gone":"x_here"),o.allowBolt=!0,on(2.5,()=>{o.letIn||Ze("Open the door",9)});let n=0;for(;!await Te(()=>o.letIn,9)&&n++<2;)await Om(),await xc("x_open");Nm()};var Nn={on:!1,x:.1,y:1.45,z:-.7,k:0},er;function px(n){er||(er=new rt(bn(3.4,3.4),$r("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:ia})),er.frustumCulled=!1,er.visible=!1,pt.add(er)),Nn.k+=((Nn.on?1:0)-Nn.k)*(1-Math.exp(-n*9)),er.visible=Nn.k>.01,er.visible&&(er.position.set(Nn.x,Nn.y,Nn.z),er.quaternion.copy(pe.quaternion),er.material.uniforms.k.value=Nn.k*(.93+.07*Math.sin(ee.now*23)))}var mx=()=>{Nn.on=!1,Nn.k=0,er&&(er.visible=!1)};var{random:kf,abs:Zo,max:Uf,min:_c,sin:Ff}=Math,Ti=Symbol("cut"),dt=()=>o.phase!=="night"||o.opened||o.ended||o.reveal;async function Lt(n){if(await Te(dt,n)||dt())throw Ti}async function Oi(n,e=1,t=.3){if(dt())throw Ti;let i=await _n(n,"Door",{at:[de.x,de.down?.6:1.5,-.22],via:"out",g:2.1*e},t);if(await Te(dt,i.len+t))throw i.stop(.05),Ti}var ET=n=>(...e)=>n(...e).catch(t=>{if(t!==Ti)throw t}),Bm=ET(async()=>{if(o.siege||o.reveal)return;o.siege=!0,o.allowBolt=!1;let n=o.real==="range";if(o.breath=!1,Gs(),x.fan=0,mt("fan",0,1.2),mt("night",.1,.8),mt("rain",.55,1),Pt(.18,3),o.still=!0,await Lt(o.hurry?.8:2.2),o.doorReplay)return x.farF=x.midF=0,Da(n?"it":"ravi",n?-.02:.03),de.down=n?0:1,Ga(n?"it":"ravi",3),Wa("p_orders",1),o.allowBolt=o.atDoor=!0,await cs([.45],{low:!n}),zm(n);let e=ln()||Or();if(e){(!ln()||!n)&&Ha("farF"),le(n?"(Boots on the stairs.)":"(Something on the stairs. Dragging.)","",3,2);for(let t=0;t<5;t++)D(n||t%2?"boot"+t%3:"drag",{at:[-16.4+t*.2,-.5,-1.1],via:"out",g:.7+t*.12}),await Lt(n?.62:.9);(!ln()||!n)&&Ha("midF"),await Lt(.6),e=ln()||Or()}else x.farF=x.midF=0;if(Da(n?"it":"ravi",e?n?-13.6:-7.6:n?o.hurry?-4.4:-7:-4.2),le(n?"(Boots in the corridor.)":"(One boot. Something dragging.)","",3,2),Ga(n?"it":"ravi",2),await gm(n&&!o.hurry&&!e?3.4:n?-.02:.03,n&&(o.hurry||e)?1.35:0),dt())throw Ti;if(Ga(n?"it":"ravi",3),Or()&&(o.atDoor=!0,await Lt(.5),Or())){n?Of("ajar"):bc();return}if(n&&de.x>.5&&(o.hurry||await Lt(1.6),le("(The boots come back.)","",2.4,2),await gm(-.02,o.hurry?1.5:.95)),n&&x.bolt>.5&&(await Lt(1.4),x.handle=1,D("rattle",{at:[-.35,1,-.05],via:"out",g:.9}),le("(The handle. The bolt is open.)","",3,2),await Lt(o.hurry?4.5:3.2),x.bolt>.5)){x.bolt=1,Of("unlocked");return}return RT(),_.at!=="orders"&&Wa("p_orders",1),await Lt(o.hurry?.5:1.4),o.allowBolt=!0,o.atDoor=!0,n?IT():LT()});async function RT(){for(let n=0;n<7;n++)x.corrF=.25+kf()*.6,await E(.05+kf()*.09);x.corrF=.82}var CT=n=>{x.held?o.recall=()=>on(1.6,()=>{dt()||o.busy||(o.ringing=!0,o.call=n)}):(o.ringing=!0,o.call=n)};async function bx(n,e=26){let t=!1;CT(async()=>{await n(),t=!0}),Ue.nights||on(9,()=>{o.ringing&&!x.held&&Ze("Lift the receiver",7)});let i=ee.now;if(await Te(()=>dt()||t||o.talking||!o.recall&&ee.now-i>e,90),dt())throw Ti;if(!t&&!o.talking)return o.ringing=!1,o.call=null,!1;if(await Te(()=>dt()||t,90),o.tapping&&await Te(()=>dt()||t),dt())throw Ti;return!0}function Df(n,e=1){if(o.pressing){pf(.7);return}let t=Uf(.3,1-x.bolt);x.creep=t/n,x.creepCap=Uf(e,x.bolt),x.creepWarn=1-t*.4,le("(The bolt is sliding open.)","",3.4,2)}async function IT(){let n=Zl();if(n?await cs(n,{sound:"knock1",rate:1.15,text:"(The same three knocks I made on the crate.)"}):await cs([.62,.62]),await Lt(1.8),await Sn("ours"),await Lt(.6),await Oi("h_lee"),await Lt(2.4),o.hurry){await Oi("h_dont",1.1),await Lt(2.4),ds("ring");return}return await Oi("h_come"),await Lt(4),await bx(PT),await Lt(2.5),zm(!0)}async function zm(n){if(o.doorReplay?await Sx(!1):await kT(),!n)return DT();await Lt(o.result?4:1.5),await Oi("h_dont",1.05),await Lt(3),Df(12,.86),await Lt(o.result?13:10),pf(.9),await Lt(2.5),!o.result&&o.tested&&await Mx(18),ds("ring")}async function PT(){if(zt("open"),await E(.6),!(!await an("p_still",.4)||!await an("p_follow",.5)||!await Oa("y_door",.4))&&!(de.on&&!dt()&&(await Oi("h_dont",1.1,.1).catch(()=>0),!await an("p_notme",.6)))&&await wx()){if(de.on&&!dt()&&x.held){let n=await _n("y_door","Outside, in your voice",{at:[0,1.45,-.2],via:"out",g:2.2},.2);if(await Te(dt,n.len+.75)){n.stop(.05);return}}await an("p_nine",.4)&&(o.askedForHelp=!0,await us(.7),za())}}async function LT(){if(await cs([.9,1.15],{g:.7,low:!0}),await Lt(2),await Sn("ours"),await Oi("d_lah",.95),await Lt(4),o.hurry){await Oi("d_cold",.85),await Lt(2.4),ds("ring");return}return await cs([.95,1.2],{g:.6,low:!0}),await Lt(2.4),await Oi("d_cold",.85),de.down=1,D("thump",{at:[0,.4,-.1],via:"out",g:.5}),x.rattle=.5,le("(Something slides down the door.)","",3,2),await Lt(4),await bx(Vm)&&(x.held&&(Ze("Put the receiver down",5),await Te(()=>!x.held||dt(),6),ft()),!dt()&&!x.held&&await NT()),o.found.has("p_birthday")&&(await Oi("d_sunday"),await Lt(1.4)),await Lt(1.5),await Oi("d_hear",.8),await Lt(2.5),zm(!1)}async function DT(){await Lt(5),await cs([1,1.35],{g:.5,low:!0}),await Lt(5),await Oi("d_leave",.75),await Lt(o.result?16:11),!o.result&&o.tested&&await Mx(18),ds("ring")}async function Vm(){zt("open"),await E(.6);let n=o.heardRange?["p_lee","p_hut"]:["h_lee","h_come"];!await an(n[0],.35)||!await an(n[1],.5)||!await Oa("y_door",.9)||await an("y_door",.9,{who:"Phone, in your voice"})&&(Xt(.25,.1,4),await wx()&&await an("h_dont",.3)&&(await us(.8,.8),za()))}async function NT(){await Lt(1.6);let n=Zl();if(n&&!x.held){le("(My three knocks. Inside the receiver.)","",2.4,2);for(let e of[...n,1.2]){if(x.held)return;D("knock1",{at:pi,g:1.1,rate:1.15}),Re(12),await Lt(e)}}x.held||(D("crackle",{at:pi,g:.6}),le("(The phone is on its cradle.)","",2.4,2),await Lt(1.3),!x.held&&(await Ba("h_come",.3,{who:"Phone, hung up"}),Pt(.35,.4),on(3,()=>dt()||Pt(.15))))}async function wx(){if(o.taps=[],o.tapping=!0,Ze("Tap three times to signal. Hold to hang up.",1/0),await Te(()=>!x.held||dt()||o.taps.length===3),!x.held||dt())return o.tapping=!1,ft(),!1;await E(.75),ft();for(let n=0;n<2;n++){if(!x.held||dt())return o.tapping=!1,!1;D("knock2",{via:"phone",g:.9}),n||le("(Two knocks, on the line.)","",2.4,2),await E(.4)}return o.tapping=!1,o.phoneKnows=!0,await E(1.1),x.held}var vx=0;Se.knock=async n=>{if(o.shutOut){o.outs=(o.outs||0)+1;return}o.knocks.push(n),o.touchedDoor=!0;let e=++vx;if(await E(1),e!==vx)return;let t=o.knocks;if(o.knocks=[],!de.on||!o.atDoor||dt()||Zo(de.x)>.6)return;un()||await Te(un);let i=o.real==="door";await E(i?.4:.15),t.length===3?(await cs([.42],{low:i,g:i?.75:1,text:"(Two knocks back.)"}),o.doorKnows=!0):await cs([],{low:i,g:.6,text:"(One knock. Then he waits.)"})};async function kT(){if(o.askedForHelp&&(await Ee("Nine would get Sergeant. But if I walked away and that was Ravi outside\u2026",4),dt()))throw Ti;o.checkDoor=!0;let n=Ue.nights<2;if(!o.doorKnows&&(_.at==="desk"&&It(0,1.25,0,.9),await Te(()=>dt()||o.doorKnows,6),dt()||!o.doorKnows&&(Ze(["door","press"].includes(_.at)?"Knock three times":"Knock on the door, three times",9),await Te(()=>dt()||o.doorKnows,15),ft(),dt()))||(o.checkDoor=!1,await Lt(.9),o.doorKnows&&o.phoneKnows?(await Ee("Two back from the phone. Two back from the door.",3.2),await Sn("t_loud",.8)):(o.doorKnows||o.phoneKnows)&&await Ee("Anyone listening at the range would know the answer.",3.3),dt())||(await Sn("t_never",.3),!o.result&&o.match!=="under"&&await Ee("The match. Ravi kept the other one. We\u2019d never said a word about it.",4.6),dt()))throw Ti;return Sx(n)}async function Sx(n){if(o.testMinutes=x.minutes,o.tested=!0,o.match==="desk"&&(x.flicker=.5),await Te(()=>dt()||o.result,o.match==="under"?8:n?48:36),dt())throw Ti;o.result&&await Lt(4)}async function Mx(n){if(o.match==="pocket"||o.match==="under"){if(await Te(()=>dt()||o.result,n),dt())throw Ti;await Lt(8)}}Se.push=async()=>{o.match="under",D("drag",{at:[0,.02,.2],g:.22,rate:2.2});for(let t=0;t<=1;t+=.09)Fs(1,.16,-.34,t,.3),await E(.03);if(xr(""),o.touchedDoor=!0,await E(2.2),!(de.on&&o.atDoor&&!dt()&&Zo(de.x)<.6)){le("(Nobody takes it.)","",2.4,2),await E(.8);for(let t=0;t<=1;t+=.12)Fs(1,-.2,.2,t),await E(.03);o.match="pocket",await E(.6),xr("");return}let e=o.real==="door";D("cloth",{at:[de.x,.2,-.3],via:"out",g:1.2}),await E(1.5),D("drag",{at:[0,.02,0],g:.2,rate:2.4});for(let t=0;t<=1;t+=.07)Fs(e?2:1,-.32,.19,t,.5),await E(.035);Re(e?[12,80,12]:12),o.match="back",le(e?"(Two matches.)":"(One match.)","",2.6,2),await E(1.5),o.result=e?"two":"one",!dt()&&(e?(Oi("d_kept",.9).catch(()=>0),await E(2.4),dt()||await Ee("I\u2019d sent one. He\u2019d added his. Ravi was outside.",3)):(Pt(.4,.3),await Ee("Just mine. Whatever was outside didn\u2019t have Ravi\u2019s match.",3.8),dt()||Pt(.18,2)))};Se.press=n=>{o.touchedDoor=!0,n&&(o.ear=ee.now,!de.on&&!o.reveal&&o.phase==="night"&&!(ee.now<o.earSaid)&&on(.9,()=>{o.pressing&&!de.on&&un()&&(o.earSaid=ee.now+9,le(xx[_c(o.ears=(o.ears||0)+1,xx.length)-1],"",3,2))}),o.siege&&!dt()&&UT())};var xx=["(Rain on the parade square. Nobody at our door yet.)","(Rain in the monsoon drain.)","(Your own breath on the wood.)"];async function UT(){let n=++o.listened;if(await E(1.5),!o.pressing||dt()||n!==o.listened||(o.atDoor||(await Te(()=>!o.pressing||dt()||o.atDoor),await E(2)),!o.pressing||dt()||n!==o.listened))return;let e=o.real==="range",t=[de.x,de.down?.6:1.42,-.1],i;e?(i=D("sleep1",{at:t,via:"out",g:1.5,rate:.8}),le("(Slow breathing, right against the wood.)","",3,2)):(i=D("gasp",{at:t,via:"out",g:1.2}),le("(Short, shaking breaths.)","",3,2)),await Te(()=>!o.pressing||dt(),4.2),i.stop(.2),!(!o.pressing||dt()||!e)&&(await E(1.4),o.pressing&&!dt()&&un()&&Oi("h_lee",.8).catch(()=>0))}function Tx(){if(!o.opened){if(o.corrected){o.letIn=!0;return}if(o.reveal){o.busy||yc(!0);return}if(!o.siege||!o.atDoor){FT();return}o.real==="range"?Of():bc()}}Se.unbolt=async()=>{if(o.corrected||!o.atDoor||o.reveal){o.corrected&&(o.letIn=!0);return}Re(30),o.real==="door"&&(x.handle=1,D("drag",{at:[0,.5,-.2],via:"out",g:.9}),le("(He pulls himself up by the handle.)","",2.6,2)),await E(o.real==="range"?1.3:2.6),x.bolt>.9&&!dt()&&Tx()};Se.open=()=>{if(o.morning){o.morning=2;return}Tx()};async function FT(){Or()||o.busy||(x.held&&Ln(),D("latch",{at:[-.3,1,0],g:.8}),D("door_open",{at:[0,1,0],g:.8}),x.doorTo=1.5,x.T.spill=.9,st("open",1),await E(1.7),Or()&&!de.on&&le("(Rain. Nobody.)","",2.4,2))}Se.shut=async()=>{Or()&&(x.doorTo=0,x.T.spill=0,D("door_open",{at:[0,1,0],g:.6,rate:1.25}),await E(.75),D("latch",{at:[0,1,0],g:1}),Re(18),!ln()&&!o.opened&&_.at==="open"&&st("door",.7),await E(2.2),x.bolt>.5&&!Or()&&!o.opened&&!o.boltTold&&(o.boltTold=!0,le("(The bolt is still back.)","",2.6,2)))};Se.locked=n=>{if(n==="bolt"){o.talking||le(o.siege?"(Footsteps outside. I hold the bolt shut.)":"(Not yet.)","",2);return}le(x.bolt>.5?"(Your hand will not turn it.)":"(The bolt is across.)","",2,2)};function vc(){o.opened=!0,os(!1),o.lifted&&Pa(),o.busy=!0,o.ringing=!1,x.creep=0,ft(),x.held&&Ln(),Or()||(D("latch",{at:[-.3,1,0],g:1}),D("door_open",{at:[0,1,0],g:1})),Xt(.25,.2)}var OT=()=>{_.at==="low"?st("lockLee",.6).then(()=>It(0,1.4,-.5,1.6)):["door","open"].includes(_.at)?It(0,1.4,-.5,1.6):st("away",1.5)};async function Of(n){o.opened||o.busy||(vc(),o.slid=n,n?(x.corrF=.03,await E(.2),OT()):["door","open"].includes(_.at)||st("open",1.1),await E(.35),de.inside=!0,x.doorTo=1.5,x.T.spill=n?.06:.7,x.T.lamp=.35,x.corrF=n?.5:.7,Pt(.4,.8),await E(1.5),D("drip",{at:[0,.1,-.6],g:.8}),le("(Nobody.)","",1.6,2),await E(1.7),await BT(),await E(.9),D("h_thank",{at:[0,1.5,-.5],g:1.7,wet:.5}),le("Thank you, Lee.","Ravi",2.6),await E(1.7),await VT(),Pm())}async function BT(){D("buzz",{at:[0,2.7,-1.7],g:.7}),x.corrF=.02,x.T.spill=.1,x.torch&&(x.torchF=0),await E(.32),de.away=de.inside=!1,de.back=0,de.on=!0,de.kind="it",de.x=de.tx=-.02,x.T.spill=.5,Pt(.8,.1),Re([20,30,60]),zT()}async function zT(){let n=-1.02;de.z=n;for(let e=0;e<26&&o.phase!=="end";e++)e%6===5&&(x.corrF=.02,D("buzz",{at:[0,2.7,-1.7],g:.5}),await E(.13),de.z=n=_c(-.4,n+.16),await E(.09)),x.corrF=.5+kf()*.12,await E(.1+kf()*.12)}async function VT(){x.corrF=.2;for(let n=0;n<2;n++)D("boot"+n,{at:[0,.1,-.4+n*.5],g:1.2}),await E(.5);bt(1,.75);for(let n=0,e=de.z??-.6;n<40;n++)de.z=e+n*.03,await E(.02);de.z=void 0,ji(),x.corrF=1,x.torchF=1,await Fm("(Boots. Past you, and on.)","(Ravi\u2019s bed takes a weight.)")}async function Fm(n,e){le(n,"",2,2);for(let t=0;t<4;t++)D("boot"+t%3,{at:[.2+t*.32,.1,.6+t*.55],g:1.1-t*.1}),await E(.52);D("bed",{at:Ht,g:1}),le(e,"",1.9,2),await E(1.7),D("sleep1",{at:Ht,g:.9}),await E(1.5)}async function bc(){if(o.opened||o.busy)return;vc();let n=ln();!n&&!["door","open"].includes(_.at)&&st("open",1.1),await E(.4),de.down=0,kt.ravi.warm=.34,x.corrF=.5,x.doorTo=1.5,x.T.spill=.6,n&&(de.tx=de.x,de.face=1.4,Zo(_.p.x-de.x)>3&&(st("d44",xt(Zo(_.p.x)*.28,1,3.4)),await Te(()=>_.t>=1,4)),de.face=_.p.x>de.x?1.4:-1.4);let e=n&&Zo(_.p.x-de.x)<1.3,[t,i]=n?[de.x,-1.15]:[0,-.72];await E(.7),It(t-.12,.42,e?i+.2:i,1.7),await E(1.5),It(t+(n?0:.1),e?1.42:1.32,e?i+.26:i,1.5),await E(.8),await Sn("wasravi",.1),(n||_.at!=="open")&&await st("open",1.3),Da("ravi",0),de.face=0;let r=fe(.08,1.04,0);x.T.spill=.32,x.corrF=.28,It(0,1.28,0,1.4),D("drag",{at:[0,.1,-.3],g:.8});for(let s=0;s<=48;s++){let a=s/48;de.z=-.72+1.47*(a*a*(3-2*a)),de.x=de.tx=.06*Ff(a*6.28),r.set(de.x+.08,1.08+.04*Ff(a*6.28),de.z+.14),s===25&&(D("blanket",{at:[0,1,.2],g:.8}),Pn(r,"grip","m",1.25),Re(20)),s===30&&(Sn("pulled",.5),_.shake=.17),s===40&&bt(1,.55),await E(.045)}await E(.22),de.z=void 0,D("door_open",{at:[0,1,0],g:.7,rate:1.2}),ji(),x.doorTo=0,x.T.spill=0,await E(1.8),D("bolt_clack",{at:[-.38,1.1,.05],g:1}),x.bolt=0,x.T.lamp=1.5,await E(1),D("ring",{at:pi,g:.6}),await Sn("secondlater",.6),Dm()}async function Bf(){if(o.opened||o.busy)return;o.opened=o.busy=o.siege=!0,os(!1),ft(),x.creep=0,o.ringing=!1,x.held&&Ln();let n=de.x;D("buzz",{at:[n,2.7,-1.7],g:.9}),x.corrF=x.midF=x.farF=.02,de.inside=!0,Xt(.3,.1),Re([20,30,60]),Pt(.7,.2),_.shake=.5,await E(.5),le("(Boots. Past you, and in.)","",2.4,2);for(let i=0,r=_c(n,_.p.x-.6);i<5;i++)D("boot"+i%3,{at:[r+(0-r)*i/4,.1,i<4?-.95:.5],g:1.15}),await E(.5);x.doorTo=0,x.T.spill=0,D("door_open",{at:[0,1,-.1],g:1,rate:1.3}),await E(.55),D("latch",{at:[0,1,-.1],g:1.3}),_.shake=.4,ji(),st("shut",Uf(1,_c(3.2,Zo(_.p.x)*.3))),await E(.7),D("bolt_move",{at:[-.38,1.15,0],via:"out",g:1.6}),await E(.35),D("bolt_clack",{at:[-.38,1.15,0],via:"out",g:2}),le("(The bolt, from the inside.)","",2.8,2),x.bolt=0,Re(30),Pt(.15,1),await Te(()=>_.t>=1,4);for(let i of[.3,.05,.5,.1,.62])x.corrF=i,await E(.09);Xt(1,2),o.knocks=[],o.shutOut=!0;let e=async i=>{let r=o.outs||0;if(await Te(()=>(o.outs||0)>r,i),(o.outs||0)===r){le("(Your hand does it anyway.)","",2.2,2);for(let s=0;s<3;s++)D("knock_me",{at:[0,1.3,-.1],g:1}),x.rattle=.12,Re(14),await E(.42)}await E(1.5)},t=async(i,r,s="Inside")=>{let a=await _n(i,s,{at:[.1,1.5,r],via:"out",g:2.1},.3);await E(a.len+.4)};await e(7),await t("y_nobody",.4,"Your voice, inside"),await e(6),await t("present",.5,"Your voice, inside"),await E(.9);for(let i=0;i<4;i++)D("boot"+i%3,{at:[.4+i*.4,.1,.8+i*.5],via:"out",g:1.2}),await E(.5);D("bed",{at:Ht,via:"out",g:2}),le("(Somebody gets into your bed.)","",2.6,2),await E(2.2),x.corrF=.05,await E(.1),x.corrF=.4,await E(.12),o.shutOut=!1,await bt(1,.5),x.corrF=1,mc("caught")}var yx=0,_x=!1;function Ax(n){if(x.creep&&!o.opened)if(o.bolting)x.bolt<.02&&(x.creep=0);else if(o.pressing)o.held=(o.held||0)+n,o.held>2.4&&(o.held=0,x.creep=0,pf(.9));else{let t=Ff(ee.now*5.1)+Ff(ee.now*8.3)>-.5?1.45:.1;["book","gap"].includes(_.at)&&(t*=.5),x.bolt=_c(x.creepCap,x.bolt+x.creep*t*n),x.bolt>x.creepWarn&&(x.creepWarn=2,le("(The bolt is nearly out.)","",3,2),D("bolt_clack",{at:[-.38,1.15,.02],g:.7,rate:.8,ref:1.8}),Re(20)),ee.now>yx&&(yx=ee.now+1.6,D("bolt_creep",{at:[-.38,1.15,.02],g:1.1,ref:1.8})),x.creepCap<1&&x.bolt>=x.creepCap&&(x.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:.8,ref:1.8})),x.bolt>=1&&(x.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:1.2,ref:2}),o.reveal?yc(!0):Of(!0))}o.siege&&o.pressing&&!o.bolting&&!o.opened&&x.bolt>0&&x.bolt<1&&(x.bolt=Uf(0,x.bolt-.15*n),x.bolt||(x.creep=0,D("bolt_clack",{at:[-.38,1.15,.02],g:.9,ref:1.8}),Re(22))),o.waiting&&(o.pressing||o.bolting)&&(o.heldOut=(o.heldOut||0)+n);let e=ln()&&_.t>.5;e!==_x&&(_x=e,mt("rainOut",e?3:1,.5)),e&&de.on&&o.siege&&!o.opened&&!o.busy&&!o.reveal&&de.x>_.p.x-(o.real==="range"?1.1:1.6)&&de.x<_.p.x+1.2&&(o.real==="range"?Bf():bc()),de.on&&o.siege&&o.real==="range"&&!o.busy&&!o.reveal&&(de.x>-10.4&&de.x<-6&&x.farF>.9&&Ha("farF"),de.x>-5&&de.x<0&&x.midF>.9&&Ha("midF")),o.phase==="night"&&(x.T.amb=["low","lockLee","lockRavi"].includes(_.at)?_.at==="low"?3.4:2.2:1),_.breath+=((o.pressing?.35:o.siege?1.9:1)*(Ue.sway?1:.15)-_.breath)*.02}var{random:tr,abs:wc,max:I4,min:P4,sin:GT,floor:L4,PI:HT}=Math;Zv(_n);async function WT(){let n=0;for(;;){if(!o.ringing||x.held){n=0,x.ring=0,await E(.15);continue}let e=o.call===Zm&&!o.siege;++n;let t=e&&n>=6&&n%3===0;if(o.hunt&&!["retreat","lure"].includes(o.hunt.state)){await E(.5);continue}D("ring",{at:pi,g:.85,wet:.6}),t&&D("ring",{at:Ht,g:.78,ref:2,lp:950,delay:.33}),le(t?"(A second ring, from Ravi\u2019s bed.)":"(The duty phone.)","",2,2),x.ring=1;let i=()=>x.held||!o.ringing;await Te(i,1.65),x.ring=0,e&&n===4&&!i()&&D("bed2",{at:Ht,g:1}),await Te(i,e&&n>=9?.55:1.2)}}async function qT(){for(;;)await E(7),o.phase!=="title"&&o.phase!=="roll"&&(x.minutes++,o.breaths.length>20&&o.breaths.splice(0,10))}async function XT(){for(;;)await E(24+tr()*38),o.phase==="night"&&!o.still&&Tc(tr()<.5?.5:.9)}function Tc(n=1){Ne.flash.value=n,on(.11,()=>{Ne.flash.value=n*.8}),D("thunder"+(tr()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6})}var Ex={},Wa=(n,e)=>{Ex[n]||=[hn[n].material.uniforms.tCol.value,Nr(n==="p_photo"?Fu(!0):qn[n](!0))],hn[n].material.uniforms.tCol.value=Ex[n][e]};function YT(){Kv(),Zp(),Bp(),sv(),pm(),ji(),Cf(),fs(!1),mx(),Object.assign(x,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0}),tx(),Object.assign(x.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(de,{z:void 0,back:0,quiet:!1,inside:!1}),kt.ravi.warm=0,se.leeCover&&(se.leeCover.visible=!1),Yo("cover"),Ne.sat.value=1,Ne.shut.value=0;for(let n of["p_photo","p_orders","p_birthday","p_calendar"])Wa(n,0);o.breaths=[],Pt(0),Xt(1,.5)}function Yo(n){se.ravicover.visible=n==="cover",se.ravioff.visible=n==="bare",se.kitbag.visible=n!=="shape",se.ravishape.visible=n==="shape",ls(se.ravicover,0),ls(se.ravishape,0)}function Jo(){YT();let n=Ue.resume;Hp(n?.real||(Ue.nights===0?"range":Ue.nights===1?"door":tr()<.5?"range":"door")),o.breaths=[],o.phase="title",os(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,pa([Px(),Bl()[0]]),vi("cover"),ke.on=ke.lay=!1,Ze(Ue.atRoll?"Tap to begin \xB7 Roll call, 2230":Ue.resume?"Tap to resume \xB7 Bunk 44, 2258":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),(async()=>{for(;o.phase==="title";)await E(4+tr()*5),o.phase==="title"&&(x.flicker=.12+tr()*.3)})()}km(Jo);var Px=()=>Vo(Ue.resume?[1,1,1,1,1,0,1,1]:[1,1,0,0,0,0,0,0]),Pf=()=>{let n=He.sheets[0];n.f=n.to=1,n.bend(),He.top=1},Lx=async()=>{},Dx=n=>{Lx=n};Se.title=async()=>{if(!(o.phase!=="title"||o.opening)){if(o.opening=!0,ft(),Lx(),Te(()=>Un.missing,40).then(n=>n&&Ze("Some sounds could not load. Captions are on.",6)),D("cover",{at:[1.4,.78,.5],g:.9}),Re(14),ss(1),os(!0),WT(),qT(),XT(),Ue.resume?.atDoor){await bt(1,.7),await Fi("Bunk 44","The voice on the phone and the one outside both knew our knock. Only Ravi has the other match.",4.5),Hm(Ue.resume);return}if(Ue.resume){await E(.75),await bt(1,.75),await Fi("2258",Ue.resume.reported?"Bunk 44 \xB7 The guardroom refused to send help. My book still said eight.":"Bunk 44 \xB7 I marked Ravi present while he was still at the range. Then I heard him climb into bed.",5.5),Hm();return}o.eve=!0,await E(1.1),await bt(1,.9),Ue.atRoll?(delete Ue.atRoll,await Fi("2230","Bunk 44 \xB7 Ravi broke his leg at the range. I promised to bring help.",4.3),await Ee("Before he fell, he\u2019d asked me to cover for him. It was his mum\u2019s birthday on Sunday.",4.8)):await Ef(),o.phase="roll",pa([Px(),Bl()[0]]),Pf(),vi("cover"),bt(0,1.6),ZT()}};ks.chapter=n=>{J1(n),Jo(),n&&Se.title()};ks.again=()=>{Ue.resume=null,Ue.met=!1,vr(),Jo()};ks.task=()=>o.checkHand?"Hold his fist to see what he kept.":o.watch?{lift:"Tap the receiver to call for help.",dial:"Dial 9 for the guardroom or 4 for Medical.",drop:Ym,line:"Listen to the duty phone and the bunk behind you."}[o.watch]:o.phase==="hut"?Y.signal?"At the drain \xB7 Tap the plank three times and listen.":Y.rescuing?"Hold Ravi\u2019s hand until the stretcher is in place.":Y.receiver?"Search party \xB7 Tap the receiver in Ravi\u2019s hand.":Y.reach?Y.whistled?"Let go. Go back for help.":"Hold Ravi\u2019s hand until he finishes speaking.":Y.run?"Tap to run from the patrol.":Y.knock?"Tap the crate three times. Listen to his reply.":Y.draw?"Pull one match. The long one goes back first.":Y.scan?"Drag the torch across the seven targets.":Y.strike?"Swipe across the matchbox to light a match.":"Firing range \xB7 You\u2019re Lee. Stay quiet and listen to your buddy Ravi.":o.paradeChoice?"Two voices answered. Tap Ravi\u2019s name to call him again, or tick his box.":o.deciding?"Tap Ravi\u2019s name to report him missing. Tap his box to cover for him.":o.phase==="roll"&&o.verdict&&o.expect<0?"Listen for Sergeant. Ravi still needs help.":o.phase==="roll"||o.phase==="last"?"Roll call \xB7 Tap the row when Sergeant calls a name.":o.tapping?"Tap three times and listen. Hold to hang up.":o.corrected?qm()?.[0]||"You reported seven. Listen for Sergeant.":o.confessing?"Keep holding Ravi\u2019s tick until the count changes to seven.":o.reveal&&!o.choiceReady?o.ringing?"Answer the guardroom phone on the desk.":"Listen to Sergeant. Who is he speaking to?":o.talking?o.siege?"Listen to the call. Is the same voice outside?":"Listen to the call. Find out where Ravi is.":o.opened?"Watch what happens to the count.":qm()?.[0]||(o.siege?"Listen at the door. Check who is outside before you let him in.":"Find Ravi. The range is extension 5. The guardroom is 9.");var Lf=n=>{let e=Ki(n);ke.tu=(e.x+4)/768,ke.tv=(e.y+2)/1040,ke.tup=.016};async function zf(n,e){o.expect=n,Lf(n);let t=0;for(;!Dn.ticks[n]&&t<e&&!await Te(()=>o.done===n,1.7);)t+=1.7,ke.up=.001,D("tap",{at:[1.46,.78,.45],g:.3,rate:1.7});o.expect=-1,o.done!==n&&zs(n),await Te(()=>Dn.ticks[n]),o.done=-1}Se.tick=n=>{o.deciding||(o.expect>=0&&wc(n-o.expect)<=1?(o.done=o.expect,o.expect=-1,zs(o.done),Re(10)):ke.on&&(ke.up=.001,D("tap",{at:[1.46,.78,.45],g:.25,rate:1.5})))};async function ZT(){x.minutes=1350,o.phase="roll",o.expect=o.done=-1,st("book",1.7),D("buzz",{at:[0,3,3.7],g:.4}),x.tubeF=.3,x.T.tube=.95,await E(.18),x.tubeF=1.1,await E(.09),x.tubeF=.2,await E(.16),x.tubeF=1;let n=!!o.eve||!Ue.nights;if(n||o.eve){for(let i=0;i<3;i++)D("drip",{at:[1.3,.1,.9],g:.7,delay:.4+i*.8});await E(.9),await fn("s_wet",void 0,.35),await On("y_toilet",.5),await fn("s_mud",void 0,.9)}await E(n?.4:1),Lf(2),ke.u=.95,ke.v=.7,Bs(),await E(.25);let e=i=>_n(i,"",{at:Vs.find(r=>r.n===i.slice(2)).at.map((r,s)=>s===1?1.5:s===0?r*.5:r),g:2,wet:.7},.05);n&&(fn("s_hafiz"),await E(.75),await e("r_hafiz"),await E(.25),zs(2),await E(1),fn("s_lee"),await E(.65),On("present",.05),on(1.6,()=>{Dn.ticks[3]||Ze("Tick the box",5)}),await E(.5),await zf(3,14),ft(),await E(.35),fn("s_lim"),await E(.6),await e("r_lim"),await zf(4,9)),await Ee("Report him and we\u2019d lose Sunday. Cover for him and I could still call the medic once Sergeant left.",5.8),await fn("s_ravi"),mt("fan",.3,.6),Mi(),o.deciding=!0,o.expect=5,ni(),Ze("Tap Ravi\u2019s name to report him missing, or tick his box to cover for him",9999);let t=()=>!!o.verdict;if(!await Te(t,4)){for(let i=0;i<3&&!t();i++)D("boot"+i,{at:[.35,.1,4-i*.7],g:.8}),await Te(t,.62);t()||await fn("s_ravi2",[.4,1.65,2.2])}if(await Te(t),o.deciding=!1,o.expect=-1,ft(),ni(),mt("fan",1),o.verdict==="missing")return await On("y_missing",.4),await Ee("I told him where to look. In the drain under the broken plank.",3.4),Dn.seven=1,Dn.ticks[6]=Dn.ticks[7]=1,ni(),await fn("s_seven"),await fn("x_go"),await bt(1,1),x.T.tube=0,Gm("honest");Bs(),zs(5),await Te(()=>Dn.ticks[5]),await E(.55),await On("present",.5),Tc(.25),await E(.8),n&&(fn("s_tan"),await E(.55),await e("r_tan"),await zf(6,9),await E(.25),fn("s_wee"),await E(.55),await e("r_wee"),await zf(7,9)),await E(.4),Mi(),await fn("s_out"),D("clack",{at:[-.6,1.3,.1],g:1}),x.T.tube=0,x.tubeF=0;for(let i=n?0:2;i<4;i++)D("boot"+i%3,{at:[.2,.1,1.5-i*.8],g:.7-i*.12}),await E(.55);D("door_open",{at:[0,1,0],g:.5,rate:1.15}),await E(.5),await bt(1,n?1.6:.9),D("latch",{at:[0,1,0],g:.6}),Xt(.25,.8),await E(.6),await Gm(),await Fi("2258",o.reported?"Bunk 44 \xB7 Nobody came. I went to check the bed myself.":"Bunk 44 \xB7 I could hear him breathing.",3.5),Hm()}var Ym="Tap the phone to hang up. Hold to report Ravi missing.";Se.retryCall=()=>Ze(Ym,1/0);async function JT(n){o.watch="lift",await Te(()=>x.held,1.6)||(Ze("Tap the receiver to call for help",1/0),await Te(()=>x.held)),ft(),o.dialled=null,o.watch="dial",await st("dial",.85);let e=()=>o.dialled===9||o.dialled===4;if(await Te(e,1.3)||(o.dialled==null&&Ze("Dial 9 for the guardroom or 4 for Medical",1/0),await Te(e)),ft(),o.watch="line",zt("ring"),o.dialled===4){if(await E(1.1),zt("open"),D("pick",{via:"phone",g:.7}),n){await Ee("The duty medic picked up on the first ring.",2.5);return}await Ee("The medic put the guardroom on. We needed their jeep.",3),D("clack",{via:"phone",g:.7})}else le("(It rings.)","",1.65,2),await E(1.7),zt("open");await an("g_1",.25,{who:"Guardroom"})}async function Gm(n){if(n!=="evidence"&&(x.minutes=1365),vi("cradle"),Xt(.85,1),await bt(0,.95),n==="honest"?le("Sergeant ran for the drain. I had to get a stretcher.","",3.3,0):n?le("Seven present. I could send the jeep for Ravi now.","",3.2,0):le("Sergeant was gone. I\u2019d promised Ravi a medic.","",3.2,0),await JT(n),n){if(n==="honest"){await Ee("\u201CBunk 44. Seven present. Send a stretcher to the broken plank.\u201D",3.9),D("blanket",{at:Ht,g:.95}),await st("behind",1.35);let r=await _n("present","My voice, from Ravi\u2019s bed",{at:Ht,g:1.7,ref:2},.2);await E(r.len+.45),o.dialled===4?await Ee("The medic asked who else was in the room with me.",2.9):await an("g_again",.25,{who:"Guardroom"}),await Ee(o.dialled===4?"\u201CThey\u2019re all asleep. I said seven.\u201D":"\u201CI said seven.\u201D",2.1)}else await Ee("\u201CBunk 44. Seven here. Ravi rang from the range hut. He can\u2019t walk.\u201D",4.2),o.dialled===4?(D("clack",{via:"phone",g:.6}),await Ee("He set the phone down. I heard him call for the jeep.",3)):await an("g_go",.3,{who:"Guardroom"});return Ln(),o.watch="",await Ee(n==="honest"?"I met the medic downstairs. He needed a guide.":"I kept my thumb over the empty box until I heard the jeep.",3.3),await bt(1,.8),If(n)}D("latch",{at:[0,1,0],g:.9}),le("(A latch lifts behind me.)","",2,2),st("behind",2.1);for(let r=0;r<4;r++)D("boot"+r%3,{at:[.5*r,.1,.75*r],g:.65}),await E(.55);D("bed2",{at:Ht,g:1.2}),o.bedBreath=!0,await Ee("I knew that squeak. Ravi\u2019s bed.",2.35),Xt(.12,.8);let e=Zl();if(e&&o.eve){le("(My three knocks. From Ravi\u2019s bed.)","",2.2,2);for(let r of[...e,1.05])D("knock1",{at:Ht,g:1.5,rate:1.15,ref:2}),Re(14),await E(r)}let t=await _n("h_thank","Ravi\u2019s bed",{at:Ht,g:1.5,wet:.5,ref:1.6},.2);Re([14,60,14]),await E(t.len+.55),await st("cradle",1.45),o.watch="drop",Ze(Ym,1/0);let i=()=>!x.held||o.reported;if(!await Te(i,5)){let r=await _n("g_again","Guardroom",{via:"phone",g:.9},.15);await Te(i,r.len)?(r.stop(.1),Cf()):await Te(i)}ft(),o.watch="line",o.reported&&(await On("y_missing",.3),o.told=!0,await an("g_book",.3,{who:"Guardroom"}),o.dialled===4&&await Ee("The medic stayed on. \u201CCheck his bed, Lee. I heard him too.\u201D",3.5),Ln()),o.watch="",D("ping",{at:[1.16,1.07,.29],g:.5}),x.T.lamp=0,x.flicker=.25,Pt(.6,.15),await E(.8),await bt(1,.5),Pt(0,1.5),x.T.lamp=1.5,Xt(.25,.6),o.eve&&(Ue.met=!0,vr())}async function Hm(n){o.phase="night",o.reported=!!(o.reported||Ue.resume?.reported),o.told=o.reported,Ue.resume={real:o.real,reported:o.reported,sawTin:!!(o.sawTin||Ue.resume?.sawTin)},o.sawTin=Ue.resume.sawTin,vr(),x.minutes=1378,x.tubeF=1,Ne.sat.value=.9,Ne.hut.value=o.real==="range"?1:0,Ne.hutman.value=o.real==="range"?.6:0,x.T.lamp=1.5,pa([Vo([1,1,1,1,1,1,1,1]),R1(o.reported),I1(),C1()]),Pf();for(let t of He.sheets)t.bend();if(Mi(),vi("desk"),_.oy=-.06,o.match="desk",xr("desk"),Xt(1,1.6),Vs.forEach((t,i)=>{i!==1&&i!==4&&uc(t.at,i%3,()=>o.breath)}),uc(Ht,1,()=>o.breath&&o.bedBreath),o.breath=o.bedBreath=!0,n?.atDoor){Object.assign(o,{doorReplay:!0,sawTin:n.sawTin,told:n.told,askedForHelp:n.askedForHelp,rang:!0,answered:!0,match:"pocket",bare:!0,bedBreath:!1,lastTouch:ee.now,t0:ee.now}),n.readOld&&o.read.add("faizal"),x.minutes=n.minutes??x.minutes,Yo("bare"),xr(""),vi("door"),Fx(),Bm(),await bt(0,1);return}let e=!Ue.nights;await E(e?.4:.3),await bt(0,e?2:1.2),t3()}var Nx=async n=>{o.talking=!0,await n(),o.talking=o.out=!1;let e=o.wish;o.wish=null,e!=null&&x.held&&Se.digit(e)};Se.lift=()=>{if(o.dialDone=!1,ft(),o.ringing){o.ringing=!1;let n=o.call;o.call=null,n&&Nx(n)}else o.reveal||zt("tone")};Se.hang=()=>{if(o.recall){let n=o.recall;o.recall=null,n()}};async function Zm(n=!1){o.rang=!0,zt("open"),await E(.6);let e=(n||await Oa("y_hello",.4))&&await an("p_lee",.35)&&await Oa("y_where",.3)&&await an("p_hut",.5);o.heardRange=e,e&&o.bare&&!ln()&&!o.siege&&!Mc(...Ht,1.5)&&!o.returnedShape&&(Wm.bed.do(),await E(1.65)),e&&await an("p_said",.8)&&await Oa("y_count",.8)&&await an("p_who",1)&&await an("p_crawl",.3),x.held&&(await us(.9,.5),za(),await Te(()=>!x.held,3.5),x.held&&Ln()),_.at==="dial"&&!_.grab&&!x.held&&!o.siege&&await st("desk",.9),$T(),!e&&!o.siege?(D("ring",{at:pi,g:.85}),await E(1.8),D("pick",{at:pi,g:.8}),await Ee("They rang back. Hafiz took it. \u201CLee, it\u2019s Ravi. He\u2019s still at the range.\u201D",4.6),o.message=!0):!o.siege&&o.shape&&!ln()?(!_.grab&&_.at==="desk"&&It(...Ht,1.3),D("bed2",{at:Ht,g:1.15}),Re(18),await Ee("I\u2019d pulled that blanket off. Someone had tucked it back in.",3.8)):o.siege||await Ee(o.found.has("bed")?"I\u2019d pulled that blanket back myself. Nobody there. So who had thanked me?":"If Ravi was calling from the range, who had climbed into his bed?",4.6),o.answered=!0}async function $T(){if(!(x.torch||x.torchSelf)){x.torchSelf=!0,D("torch",{at:[1.9,.8,.48],g:.5});for(let n=0;n<9;n++)x.torchF=tr()<.5?.15:1,await E(.05+tr()*.12);for(x.torchF=.85;!x.torch&&(await E(4+tr()*5),!x.torch);)x.torchF=.1,await E(.08),x.torchF=.85;x.torchSelf=!1,x.torchF=1}}var KT={boots:async()=>{await E(.6),!o.remembered&&(o.remembered=!0,o.eve||(await Sn("smoke"),await Sn("couldnt",.5),await Sn("promised",.4),await Ee("The guardroom had a jeep. One call and they could bring him back.",4)),await Sn("nobody",.5))},p_birthday:()=>{if(!o.siege)return Ee("He\u2019d borrowed my blue pen for that last line.",3.6)}};Se.find=async n=>{let e=!o.found.has(n);if(o.found.add(n),o.foundAt=ee.now,o.changed?.has(n)){o.changed.delete(n),await E(.7),o.lifted===n&&(Pt(.3,.4),await Ee(n==="p_photo"?"There were two of us on that jetty.":"That\u2019s my handwriting.",3.4),Pt(0,2));return}e&&KT[n]?.()};Se.pull=n=>{if(n==="rub"){jT();return}ft(),o.bare=!0,o.shape=!1,o.bareAt=ee.now,Yo("bare"),D("blanket",{at:[1.7,.7,2.5],g:.9}),o.found.add("bed"),o.bedBreath=!1,Gs(),n==="cover"&&!o.siege&&!o.talking&&!o.ringing&&(o.bedCheckedAt=ee.now,on(1.3,()=>{!o.siege&&!o.talking&&!o.ringing&&un()&&le("Just his kitbag. I\u2019d heard someone thank me from under there.","",3.8,0)})),n==="cover"&&(o.breath=!1,Xt(.35,.1,3),le("(The breathing stops.)","",3,2),Pt(.35,.4),on(5,()=>{o.breath=!o.still,Pt(.1)})),n==="shape"&&(o.checkedTwice=!0,!o.talking&&!o.siege&&(D("h_thank",{at:[1.95,1.6,2.55],g:1.5,ref:2}),le("Thank you, Lee.","Above me, in my bunk",2.8,0),on(.45,()=>{_.at==="bed"&&!_.grab&&!o.siege&&It(2,1.65,2.55,1.6)})),Xt(.2,.08,3),_.shake=.5,Re([20,30,60]),Pt(.8,.1),on(2.5,()=>Pt(.1)))};var Sc=()=>o.found.has("bed")&&o.found.has("count44"),Hf=()=>o.told&&o.found.has("bed"),Gf=()=>!o.siege&&!o.reveal&&(o.answered||o.message)&&(o.read.has("faizal")||Sc()||Hf());async function gx(){return Bp(),Zp(),Cf(),ft(),Mi(),document.querySelector("#glint").hidden=!0,Object.assign(o,{phase:"roll",siege:!1,ringing:!1,talking:!1,busy:!1,watch:"",expect:-1,call:null,recall:null,breath:!1}),Dn.seven=1,ni(),await Ee("The tick came off. The breathing stopped.",3.2),await bt(1,.8),Gm("evidence")}function jT(){if(o.early=Gf(),o.early&&(o.byCount=Sc()&&!o.read.has("faizal"),o.byReport=!o.byCount&&!o.read.has("faizal")&&Hf()),o.early){o.rubMax=1;return}if(o.reveal&&o.choiceReady){dx();return}o.rubMax=.3,!o.smeared&&(o.smeared=!0,on(1.4,()=>{!o.corrected&&!o.reveal&&!o.talking&&le(o.answered||o.message?"The mark kept coming back. I needed to check the old entries.":"The tick smeared. I needed proof. Was Ravi still out at the range?","",4.4,0)}))}var QT=["m_bed","m_back"];async function kx(n){let e=QT.find(t=>!o["said_"+t]);return!e||o.siege?!1:(o["said_"+e]=!0,D("blanket",{at:n.at,g:.3}),await E(.4),await _n(e,"Asleep",{at:n.at,g:1.3,ref:1.4,wet:.35},.2),!0)}Se.murmur=async n=>{(n.t||0)>ee.now||(n.t=ee.now+7,!(un()&&await kx(n))&&(D("blanket",{at:n.at,g:.3}),await E(.5),D("r_"+n.n,{at:n.at,g:.42,lp:1300,rate:.88}),le("Present, Sergeant\u2026","Asleep",2.2)))};Se.switch=async()=>{x.T.tube=.35,x.tubeF=1,D("buzz",{at:[0,3,3.7],g:.5}),await E(.12),x.tubeF=.1,await E(.2),x.tubeF=1.2,await E(.1),x.tubeF=0,x.T.tube=0,D("ping",{at:[0,3,3.7],g:.3})};async function Ux(){let n=He.sheets[2];if(!n||o.relief||!o.answered&&!o.message||o.siege)return;o.relief=!0;let e=n.canvas.getContext("2d");for(let[t,i]of["2258   Handed over by     Lee W. M.","2258   Taken over by       Lee W. M."].entries()){_.at==="book"&&He.top===2&&D("write",{at:[1.4,.78,.45],g:1.1});let r=document.createElement("canvas");r.width=768,r.height=70,et(r.getContext("2d"),i,55,52,37,"lee","#1b2450");for(let s=0;s<24;s++)e.drawImage(r,32*s,0,32,70,32*s,564+76*t,32,70),n.tex.needsUpdate=!0,await E(.04);await E(.35)}_.at==="book"&&He.top===2&&!o.siege&&!o.talking&&!o.ringing&&(Re([14,90,14]),await Ee("I\u2019d handed duty over to myself.",3.3))}Se.page=n=>{n===2&&Ux();let e=["","roll","tonight","faizal","yeo"][n];e&&(o.read.add(e),e!=="roll"&&(o.found.add(e),o.foundAt=ee.now))};Se.any=()=>{o.lastTouch=ee.now};Se.other=n=>{if(o.found.add("d"+n),o.hunt&&!o.opened){Rm(o.hunt,_.p.x,!0);return}nx(n)};Se.dust=n=>{le({42:"(Eight beds. One in hospital. Present, seven.)",43:"(Eight. All in.)",44:"(Eight. Your own handwriting.)"}[n],"",3,2),o.found.add("count"+n)};Se.lever=()=>le("(Rusted open.)","",2,2);Se.tug=()=>Ze("Drag the blanket off the bunk",4);Se.dab=()=>{o.confessing||Ze("Rub it out",4)};Se.look=n=>{o.phase==="night"&&!o.hunt&&ft(),lt[n].out&&o.found.add(n==="d44"?"hall":n),n==="gap"&&o.siege&&(o.looks++,de.on&&o.real==="range"&&(de.away=o.looks===2,de.back=o.looks===1?0:o.looks===2?.25:-.42),de.on&&o.looks===3&&D("heart",{via:"head",g:.5}))};Se.take=async()=>{o.match="pocket",xr(""),D("tap",{at:[1.6,.78,.5],g:.4,rate:1.8}),o.found.add("match"),o.siege?_.at!=="gap"&&(await E(.6),Ze("Push it under the door",7)):(await E(.3),un()&&Ee("The match. I\u2019d kept it.",2.8))};var Vf=fe(),Mc=(n,e,t,i=1.2)=>(Vf.set(n,e,t).project(pe),Vf.z<1&&wc(Vf.x)<i&&wc(Vf.y)<i),Wm={bed:{when:()=>!o.returnedShape&&o.bare&&!o.shape&&_.at!=="bed"&&ee.now-o.bareAt>8&&![[1.1,.7,2.55],[1.95,.8,2.55],[2.8,.7,2.55]].some(n=>Mc(...n)),do(){o.returnedShape=!0,Yo("shape"),o.shape=!0,o.bare=!1,o.bedBreath=!0,D("bed2",{at:Ht,g:1}),le("(Ravi\u2019s bed creaks.)","",2.6,2)}},card:{when:()=>o.found.has("p_birthday")&&Rx("p_birthday"),do(){Cx("p_birthday")}},photo:{when:()=>o.found.has("p_photo")&&Rx("p_photo"),do(){Cx("p_photo")}},floor:{when:()=>ee.now-o.t0>26&&!ln()&&[[.05,0,.5],[.3,0,1.4],[.9,0,2.3]].every(n=>!Mc(...n)),do(){ex(),o.wet=!0;for(let n=0;n<3;n++)D("drip",{at:[.5,.1,1.6],g:1,delay:n*.7});le("(Water, dripping on the floor behind you.)","",3,2)}},mate:{when:()=>ee.now-o.t0>38&&un()&&!o.ringing&&!x.held&&!o.lifted&&!ln()&&_.t>=1,do(){let n=tr()<.5?"goh":"lim";kx(Vs.find(e=>e.n===n))}}},Rx=n=>o.lifted!==n&&!["lockRavi","lockLee","low"].includes(_.at)&&ee.now-(o.foundAt||0)>5&&!Mc(-.9,1.2,.5,1.1);function Cx(n){Wa(n,1),(o.changed||=new Set).add(n),wc(x.lockRaviTo)<1&&(x.lockRaviTo=2.6),D("locker_open",{at:[-1,1.2,.5],g:.6,rate:.85}),le("(Ravi\u2019s locker door swings.)","",2.6,2)}async function e3(){let n=["card","photo","floor","mate"].sort(()=>tr()-.5);Ue.nights||(n=["card","photo","floor","mate"]),n=["bed",...n];let e=0;for(;!o.siege&&!o.reveal&&o.phase==="night";){if(await E(.35),!o.hunt&&!o.talking&&!o.ringing&&!o.busy&&!o.siege&&o.wet&&!o.wetSeen&&!ln()&&Mc(.3,0,1.4,.8)&&un()&&(o.wetSeen=!0,Pt(.3,.4),Ee("Wet boots. Coming in. None going out.",3.4).then(()=>Pt(0,2)),o.found.add("wet")),o.hunt||ln()||_.at==="open"||ee.now-e<11||o.talking||o.ringing||o.recheck||o.siege||o.busy||o.opened)continue;let t=n.find(i=>Wm[i].when());t&&(e=ee.now,n.splice(n.indexOf(t),1),Wm[t].do())}}Se.returned=()=>{o.opened||o.ended||o.reveal||o.atDoor||(o.returnedAt=ee.now,Se.shut(),!o.siege&&!o.talking&&un()&&le(o.stayedQuiet?"It lost me when I stopped moving. I needed to call the range.":o.found.has("count44")?"Eight on the door. Only seven of us inside.":"I\u2019d left Ravi at the range. I could still call for help.","",3.5,0))};function qm(){if(!(o.busy||o.opened||o.ended||o.rubbing||o.bolting||o.pressing||o.tapping)){if(o.lifted)return o.ringing?["Tap to put it down. The phone is ringing."]:null;if(!(o.hunt&&o.hunt.state!=="lure")){if(_.at==="open"&&x.doorTo>.5)return["Tap through the doorway to step out, or tap the door to close it",[0,1,-.6]];if(ln())return ee.now<o.backBy&&_.at==="d43"?["Tap to go back to Bunk 44"]:o.hunt?.state==="lure"?["Tap the figure to follow, or turn back to 44."]:_.at==="d44"||_.at==="hall"?["Tap the open doorway to go back inside",[0,1,-.12]]:[o.ringing?"Phone in Bunk 44. Tap the floor towards it.":"Tap the corridor floor towards Bunk 44",[_.p.x+4,.15,-1.2]];if(o.corrected&&o.allowBolt&&!o.letIn)return _.at==="door"?["Slide the bolt right for Sergeant",[-.38,1.15,.05]]:_.at==="book"?["Tap beside the book to step back"]:["Tap the door to meet Sergeant",[0,1,0]];if(!(o.corrected||o.talking||o.rang&&!o.answered&&!o.siege)){if(_.at==="dial"&&!x.held&&!o.ringing&&!o.siege&&(o.recheck||o.told&&o.answered))return["Swipe sideways to look up from the phone"];if(_.at==="dial"&&!o.ringing&&!o.recall&&!o.talking&&!o.reveal&&!o.out&&!o.dialDone)return[o.siege||o.answered?"Tap 9 to report Ravi missing":"Tap 5 to ring the firing range"];if(x.held)return[o.recall?"Put the receiver down to take the call":"Tap the phone to hang up",pi];if(!(_.at==="open"&&!x.doorTo)){if(o.returnedAt&&(!o.ringing||ee.now-o.returnedAt<10)&&_.at==="door"&&x.bolt>.5&&!x.doorTo&&!o.atDoor&&!o.reveal)return["Slide the bolt left to lock the door",[-.31,1.15,.04]];if(o.ringing)return lt[_.at].up&&_.at!=="dial"?["Tap away from the close-up to reach the ringing phone"]:["Tap the ringing phone on the desk",pi];if(lt[_.at].up&&_.at!=="book"&&_.at!=="gap"&&(o.choiceReady||o.tested))return["Tap beside the object to step back"];if(o.reveal&&o.choiceReady&&o.allowBolt&&!o.confessing){if(_.at==="gap")return["Swipe sideways to stand up"];if(_.at==="choice")return["Tap the door to brace it or the book to correct the count"];if(_.at==="door")return["Hold the wood to keep them out. Release to go back to the book."];if(_.at!=="book")return["Tap the strength book on the desk",[1.4,.78,.48]];let n=Ki(5);return He.top>1?["Swipe down to the roll call"]:["Hold your finger on Ravi\u2019s tick to erase it",rs(n.x/768,n.y/1040).toArray()]}if(o.checkDoor&&!o.doorKnows&&!o.reveal)return lt[_.at].up&&_.at!=="press"?["Tap away from the close-up to step back"]:_.at==="door"?["Tap the wood three times"]:[o.askedForHelp?"Dial 9 for help or tap the door to test the signal":"Tap the door to get closer",[0,1,0]];if(o.tested&&!o.result&&!o.reveal){if(_.at==="gap"&&o.match==="desk")return["Swipe sideways to stand up"];if(_.at==="book")return["Tap beside the book to step back to the desk"];if(o.match==="desk")return[o.askedForHelp?"Tap the phone for help or take the match to test him":"Take the match beside the book",[1.585,.78,.55]];if(o.match==="pocket")return _.at==="gap"?["Slide the match under the door"]:_.at!=="door"?["Tap the door to get closer",[0,1,0]]:["Tap the gap at the foot of the door",[0,.12,.1]]}if(o.result&&!o.reveal&&_.at==="gap")return["Swipe sideways to stand up"];if(o.result&&!o.reveal)return o.result==="two"?["Slide the bolt right to let him in, or dial 9 for help",[-.38,1.15,.05]]:["Keep the bolt shut. Tap the phone and dial 9.",pi];if(!(o.siege||o.reveal)){if(Gf()&&Hf()&&!o.recheck&&!Sc()&&!o.read.has("faizal")&&_.at!=="book")return["The guardroom needs the right count. Tap the book.",[1.4,.78,.48]];if(Gf()&&Sc()&&!o.read.has("faizal")&&_.at!=="book")return["Eight on the door. Seven inside. Tap the book to fix the count.",[1.4,.78,.48]];if(Gf()&&_.at==="book"){let n=Ki(5);return He.top===1?["Hold Ravi\u2019s tick to correct the count now",rs(n.x/768,n.y/1040).toArray()]:["Swipe down to correct the roll, or tap beside the book to listen"]}return o.smeared&&!o.answered&&!o.message?_.at==="book"?["Tap beside the book to reach the phone"]:["Tap the desk phone to call the range",pi]:o.recheck&&o.shape&&!o.checkedTwice&&_.at!=="book"?_.at==="bed"?["Drag the blanket off again",Ht]:["Check what moved in Ravi\u2019s bunk",Ht]:o.answered||o.message?_.at!=="book"?o.read.has("faizal")?_.at==="door"?["Hold the wood to listen down the corridor"]:["Tap the door to listen for Ravi",[0,1,0]]:["Check the old entries in the strength book",[1.4,.78,.48]]:He.top===2&&o.relief&&!o.read.has("faizal")?["Swipe up to the previous duty recruit\u2019s entry"]:He.top<3?["Swipe up through the book to March 1987"]:He.top>3?["Swipe down to March 1987"]:["Tap beside the book to look up"]:lt[_.at].up?["Swipe sideways to step back"]:_.at==="bed"&&!o.found.has("bed")?["Pull the blanket off the lower bunk",Ht]:o.missed||o.found.has("bed")||ee.now-o.t0>28?["Tap the desk phone. Dial 5 for the range.",pi]:["Tap Ravi\u2019s lower bunk to check who\u2019s breathing",Ht]}}}}}}async function Fx(){let n,e=0,t,i,r=document.querySelector("#glint");for(;o.phase==="night"&&!o.ended&&!o.opened;){await E(.35);let s=qm();if(r.hidden=!0,i&&(s?.[0]!==i||_.grab||_.t<1?i=null:!_.glance&&un()&&(Ze(i,7),i=null,e=ee.now)),t&&s?.[0]===n&&!_.grab&&_.t===1&&ee.now-e>1.1&&ee.now-e<6.7&&document.querySelector("#hint.on")?.textContent===n){let{x:d,y:u,front:p}=Ro(t);_.t===1&&!_.glance&&p&&d>10&&u>10&&d<innerWidth-10&&u<innerHeight-10&&(r.hidden=!1,r.style.left=d+"px",r.style.top=u+"px")}if(n&&n!==s?.[0]&&(document.querySelector("#hint").textContent===n&&ft(),n=null),!s||_.t<1||_.grab||!un()||ee.now-o.lastTouch<1.2||n&&ee.now-e<12||!o.ringing&&!o.returnedAt&&!o.reveal&&ee.now-o.lastTouch<3.2)continue;let[a,l]=s;t=l?fe(...l):null;let c=n!==a;n=a,e=ee.now;let h=t&&Ro(t),f=h&&(!h.front||h.x<0||h.x>innerWidth||h.y<0||h.y>innerHeight);(c||f)&&t&&_.at!=="open"&&!lt[_.at].up&&!o.lifted&&!x.held&&!o.pressing?(It(...l,1.18),i=a):Ze(a,7)}r.hidden=!0}async function t3(){o.t0=o.lastTouch=ee.now,o.allowBolt=!0;let n=!Ue.nights,e=()=>ee.now-o.t0,t=()=>x.held||o.busy||o.talking;if(Fx(),n3(),e3(),o.real==="range"&&on(20+tr()*10,i3),on(n?1.4:.8,()=>{le("(Somebody is breathing in Ravi\u2019s bed.)","",3.2,2),_.at==="desk"&&!_.grab&&It(...Ht,.8)}),n&&on(6.5,()=>{_.at==="desk"&&ee.now-o.lastTouch>4&&Ze("Drag to look around. Touch what you want to reach.",9)}),await Te(()=>o.rang||o.smeared||o.bedCheckedAt&&ee.now-o.bedCheckedAt>6||o.returnedAt&&ee.now-o.returnedAt>4||e()>17&&o.found.size>=2||e()>32),await Te(()=>o.rang||!o.lifted&&un()&&!ln(),14),o.opened||o.ended||o.reveal)return;if(!o.rang){let s=48,a=ee.now;for(o.call=Zm;!o.rang&&!o.opened&&!o.reveal&&s>0;)o.ringing=!x.held,await E(.25),!ln()&&!x.held&&!o.talking&&!o.lifted&&_.t>=1&&(s-=ee.now-a),a=ee.now;if(o.opened||o.ended||o.reveal)return;o.rang||(o.ringing=!1,o.call=null,o.missed=!0,await Ee("Hafiz picked it up. He went very quiet.",3.8),await Ee("\u201CLee. It\u2019s Ravi. He dragged himself to the hut. Why did you tell Sergeant he was here?\u201D",5.6),o.message=!0)}if(o.missed||await Te(()=>o.answered||o.opened,90),o.opened||o.reveal||o.ended)return;o.shape&&!o.checkedTwice&&!o.smeared&&!ln()&&!o.read.has("faizal")&&(o.recheck=!0,await Te(()=>o.checkedTwice||o.smeared||ln()||o.read.has("faizal")||o.pressing,14),o.recheck=!1,o.checkedTwice&&await E(3.4)),!o.read.has("faizal")&&!Sc()&&!Hf()&&!ln()&&!o.lifted&&!o.talking&&(_.at!=="book"?(Nf(2),D("write",{at:[1.4,.78,.45],g:1.35,delay:1.4})):He.top===2&&Ux(),await E(1.5),!o.talking&&_.at!=="book"&&await Ee("My pen was on the desk. I could still hear it writing.",3.5));let i=async s=>{let a=ee.now,l=()=>o.siege||o.opened||o.ear>a&&ee.now-o.ear>1.6&&o.pressing;await Te(l,n?s:s*.7),await Te(()=>l()||ee.now-(o.foundAt||0)>8&&!o.lifted,14)},r=()=>o.siege||o.opened||o.ended;await i(9),r()||(await Ix(42,["first"]),!r()&&!t()&&await Ee("Bunk 42 had a man in hospital. They\u2019d marked him absent.",4.4)),await i(12),r()||(await Ix(43,["second"]),await E(1.5),!r()&&!t()&&(await Ee("Bunk 43 had eight men and eight ticks.",3.4),!r()&&!t()&&await Ee("Only our book had a man in it who wasn\u2019t there.",3.8))),await i(9),_.at==="book"&&await Te(()=>_.at!=="book"||ee.now-o.lastTouch>20,45),await Te(()=>!o.peek&&!o.talking,30),await Te(()=>!o.rubbing,6),Bm()}async function n3(){let n=ee.now,e=0,t=new Set,i=(r,s,a)=>{ee.now-o.lastTouch>3&&!o.lifted&&_.at==="desk"&&It(r,s,a,.7)};for(;!o.siege&&!o.reveal&&o.phase==="night";)if(await E(1.5),o.found.size!==e&&(e=o.found.size,n=o.foundAt=ee.now),!(o.hunt||ln()||_.at==="open"||ee.now-n<14||!un()||x.held||o.ringing||o.rang||o.siege||o.lifted||_.at==="book")){if(n=ee.now,!o.found.has("bed")&&!t.has("bed"))t.add("bed"),D("bed2",{at:Ht,g:.9}),le("(Ravi\u2019s bed creaks.)","",2.6,2),i(...Ht);else if(!o.found.has("lockRavi")&&!t.has("r"))t.add("r"),D("locker_open",{at:[-1,1.2,.5],g:.5,rate:.85}),x.lockRaviTo||(x.lockRaviTo=.42),le("(A locker door swings.)","",2.6,2),i(-.95,1.2,.5);else if(!o.found.has("faizal")&&!t.has("p"))t.add("p"),_.at!=="book"&&Nf();else if(!o.found.has("boots")&&!t.has("l")){t.add("l"),x.lockLeeTo||(x.lockLeeTo=.38),le("(Dripping, inside your own locker.)","",3,2),i(-1.55,.9,.5);for(let r=0;r<4;r++)D("drip",{at:[-1.5,.3,.4],g:1.1}),await E(.9)}else if(!o.found.has("hall")&&!t.has("o")){t.add("o"),le("(Water dripping, out in the corridor.)","",3,2);for(let r=0;r<4;r++)D("drip",{at:[-.4,.1,-1],via:"out",g:2}),await E(.8)}}}async function Ix(n,e){let t=Va[n],i=n===42?"farF":"midF",r=()=>_.at==="d42"||n===43&&_.at==="d43",s=o.real==="range";if(r()){D("buzz",{at:[t,2.7,-1.7],g:.8}),x[i]=.4,le(s?"(Boots, on the stairs behind you.)":"(Something on the stairs. Dragging.)","",3.4,2);for(let a=0;a<9&&r();a++)D(s||a%2?"boot"+a%3:"drag",{at:[-15.8-(9-a)*.25,-.6,-1.1],g:.5+a*.09}),await Te(()=>!r(),s?.62:.95);if(r()&&s){de.on=!0,de.x=de.tx=_.p.x-1,Bf();return}if(r()){o.siege=!0,x[i]=.85,Da("ravi",_.p.x-1),de.tx=de.x,bc();return}}await Ha(i),D("rattle",{at:[t,1,-.8],via:"out",g:1.6,ref:2.4}),le("(Far down the corridor, a door handle.)","",2.6,2),await E(1.4),D("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(.5),D("knock1",{at:[t,1.2,-.8],via:"out",g:1.2,ref:2.4}),await E(1.1),Ga(s?"it":"ravi",n-41);for(let a of e)await Sn(a);x[i]=.3,await E(.12),x[i]=.02,await E(.2),x[i]=.5}async function i3(){o.phase!=="night"||de.on||o.siege||o.hunted||ln()||(kt.it.on=!0,Object.assign(kt.it,{x:-.95,z:8.6,y:-.12,yaw:HT,lit:0}),Tc(1),await E(.42),de.on||(kt.it.on=!1),kt.it.y=0,delete kt.it.lit)}function Nf(n=3){if(_.at!=="book"){for(x.flicker=.7,D("page",{at:[1.4,.8,.45],g:.9}),le("(A page turns on the desk.)","",2.6,2);He.top<n&&ss(1););for(;He.top>n&&ss(-1););_.at==="desk"&&It(1.4,.78,.45)}}Se.tapped=n=>{o.taps?.push(n)};Se.digit=async n=>{if(x.held){if(o.dialDone=!0,o.watch==="dial"){o.dialled=n,n!==9&&n!==4&&(zt("busy"),le(n===5?"(Range hut. Engaged.)":n===2?"(Company office. Engaged.)":"(Engaged.)","",1.8,2),Ze("Tap 9 for the guardroom or 4 for Medical",1/0),on(2,()=>{o.watch==="dial"&&o.dialled===n&&zt("tone")}));return}if(!o.reveal){if(o.talking){o.wish=n;return}zt(null),o.out=!0,Nx(async()=>{if(await E(.35),!!x.held){if(n===9)return s3();if(n===5)return r3();if(n===2||n===4){zt("ring"),le("(It rings. Nobody picks up.)","",3,2);return}zt("busy"),le("(Engaged.)","",2,2)}})}}};var Xm=()=>!x.held||o.wish!=null;async function r3(){zt("ring"),le("(It rings.)","",2.4,2);let n=!o.rang||o.real==="range"||o.siege;if(!await Te(Xm,n?4.6:11)){if(!n){D("crackle",{via:"phone",g:.5}),zt("tone"),le("(Nobody picks up.)","",3,2);return}if(!o.rang&&!o.siege)return o.missed=!1,o.ringing=!1,o.call=null,Zm(!0);if(o.real!=="range")return Vm();zt("open"),await E(.8),o.found.add("hut"),await an("p_lee",.6)&&await an(o.siege?"p_notme":"p_nine",.6)&&(await us(.7,.5),za())}}async function s3(){if(o.siege)return ds("dial");if(zt("ring"),le("(It rings.)","",2.4,2),!await Te(Xm,3.4)&&(zt("open"),await E(.4),!!await an("g_1",.5))){if(o.told){if(!await an("g_again",.25)||(le("\u201CBunk 44 again. We\u2019re one short. Send help.\u201D","",2.8,0),await Te(Xm,2.8)))return}else await On("y_missing",.35);x.held&&(o.told=!0,await an("g_book",.4)&&za())}}function fx(){if(!se.leeCover){let n=se.ravishape.clone();n.geometry=se.ravishape.geometry.clone();let e=n.geometry.attributes.position,t=new Float32Array(e.count),i=new Float32Array(e.count);for(let r=0;r<e.count;r++){let s=e.getX(r),a=e.getY(r),l=e.getZ(r);t[r]=a+.075*Math.exp(-((s+.36)**2/.12))*Math.max(0,Math.min(1,a/.05)),i[r]=.044*Math.min(1,Math.max(0,a/.21))*Math.exp(-((s-.23)**2/.105+l*l/.078))}n.userData={base:t,rise:i},n.scale.set(1,1,1),n.position.set(2.01,1.46,2.55),se.leeCover=n,pt.add(n)}se.leeCover.visible=!0,o.occupiedAt=ee.now}function a3(){let n=se.leeCover;if(!n?.visible||o.ended)return;let{base:e,rise:t}=n.userData,i=n.geometry.attributes.position,r=ee.now-o.occupiedAt,s=o.stolenAt==null?.5-.5*Math.cos(1.75*r):.5-.5*Math.cos(1.75*(o.stolenAt-o.occupiedAt)),a=o.stolenAt==null?s:s*Math.exp(-5*(ee.now-o.stolenAt));for(let l=0;l<i.count;l++)i.setY(l,e[l]+t[l]*a);i.needsUpdate=!0}function o3(n){!o.hunt&&!o.hunted&&!o.rang&&!o.missed&&!o.siege&&!o.opened&&o.phase==="night"&&_.at==="hall"&&_.t===1&&(o.hunted=!0,o.hunt=jv(),Da("it",o.hunt.x),ft(),D("h_lee",{at:[o.hunt.x,1.5,-1.14],ref:8,g:1.8}),le("Lee. Hey, Lee.","Beyond Bunk 43",2.8,0),Ze("Tap the figure to follow, or turn back to 44.",6),o.hunt.lastX=_.p.x);let e=o.hunt;if(!e)return;if(!ln()||o.opened||o.siege||o.rang||o.phase!=="night"){o.hunt=null,!o.siege&&!o.opened&&(ji(),Pt(0,.8),ft());return}Qv(e,n,_.p.x,Math.abs(_.p.x-e.lastX)>.001),e.lastX=_.p.x,de.tx=e.x,de.speed=e.speed,de.face=e.state==="lure"||e.state==="retreat"?-1.57:1.57,e.state==="turn"&&_.t===1&&!e.looked&&!_.grab&&(e.looked=!0,It(e.x,1.42,-1.12,2.35));let t=e.event;t&&(e.event=null,t==="turn"?(e.looked=!1,x.dip=.17,Re(25),Pt(.6,.25),D("boot2",{at:[e.x,.1,-1.15],ref:5,g:1.4}),le(e.calls?"(The footsteps break into a run.)":"It turned when my boots scraped the floor.","",2,0),Ze(e.calls?"It heard the knock. Tap to run back to 44.":"Stay still. Let it turn away.",6)):t==="rush"?(_.shake=.17,e.calls?Ze("It heard the knock. Tap to run back to 44.",6):Ze("Stay still. You can look around.",5)):t==="listen"?(D("sleep1",{at:[e.x,1.5,-1.1],ref:3,g:1.3}),le("(Breathing. Close enough to touch.)","",2.5,2)):t==="safe"?(o.stayedQuiet=!0,o.backBy=ee.now+9,Pt(.05,1.5),Ze("It\u2019s turning away. Tap to get back to 44.",7)):t==="gone"?(o.hunt=null,ji(),Pt(.05,1)):t==="caught"&&(o.hunt=null,Bf()))}var Ox=n=>{o3(n),Ax(n),l3(),a3()};function l3(){let n=se.ravishape.visible?se.ravishape:se.ravicover;!(o.phase==="night"||o.watch==="line"&&o.bedBreath)||!n.visible||wc(n.scale.x-1)>.001||(n.scale.y=1+(o.bedBreath&&!o.still?.055*(.5+.5*GT(ee.now*1.55)):0))}var Bx=n=>document.querySelector(n);function Ac(n){W1(n),Ox(n),Lv(n),dm(n),x.expo=Ue.bright,g1(n),Up(n),Wv(n),sx(ee.now),mv(n),px(n),w1(n),Po(n),nv(n)}var Wf=0;function zx(n){if(requestAnimationFrame(zx),window.HOLD){Wf=n;return}let e=(n-Wf)/1e3;ut.half&&e<.0265||(Wf=n,!Ma.on&&(Ac(Math.min(.05,e)),Hn.render(pt,pe),h1(e)))}function c3(){Kr.addEventListener("pointerdown",n=>{n.preventDefault();try{Kr.setPointerCapture(n.pointerId)}catch{}$u(),hm(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Kr.addEventListener("pointermove",n=>um(n.pointerId,n.clientX,n.clientY)),Kr.addEventListener("pointerup",n=>fm(n.pointerId)),Kr.addEventListener("pointercancel",n=>df(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Un.ctx&&$u(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||u1());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Kr.addEventListener(n,e=>e.preventDefault(),{passive:!1})}async function h3(){let n=Bx("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Hn.getContext())throw Error("webgl");j1(),await Promise.all([l1(i=>t(i*.95)),b1(),A1(),T1()]),kp(),pv(),addEventListener("resize",()=>{So(),Ma.on&&Hn.render(pt,pe)}),So(),Dx(async()=>{await $u(),ju(Ue.sound)}),Jo(),Ac(1/60),Hn.compile(pt,pe);for(let i in se)se[i].userData.v=se[i].visible,se[i].visible=!0;Hn.render(pt,pe);for(let i in se)se[i].visible=se[i].userData.v;Ac(1/60),Hn.render(pt,pe),t(1),c3(),Kr.addEventListener("webglcontextlost",i=>{i.preventDefault(),location.reload()}),Bx("#load").classList.add("gone"),requestAnimationFrame(i=>{Wf=i,zx(i)}),ka(),ix()}catch(i){console.error(i),Mu("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={H:L,E:Y,wake:fs,awake:rx,fist:We,match:{lay:xr,slide:Fs,carry:vv},hut:{show:Ua,pose:Qi,chest:Fa,evening:Ef,recruit:zv},endings:Um,reveal:ds,glare:Nn,reach:gn,drop:li,G:o,W:x,U:Ne,V:de,rig:_,reset:vi,ST:lt,world:Op,obj:se,hand:At,cam:pe,perf:ut,clock:ee,touch:mm,saved:Ue,save:vr,play:D,A:Un,fig:kt,lightning:Tc,frame:Ac,title:Jo,gl:Hn,scene:pt,async run(n,e=1/30){for(let t=0;t<n;t+=e)Ac(e),await 0,await 0,await 0,await 0},draw:()=>Hn.render(pt,pe)});h3();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
