(()=>{var a3=Object.defineProperty;var nx=(n,e)=>{for(var t in e)a3(n,t,{get:e[t],enumerable:!0})};var Cx=0,O0=1,Ix=2;var Wh=1,Px=2,bc=3,oo=0,Ki=1,zi=2,nl=0,Sc=1,Wa=2,B0=3,V0=4,kx=5;var il=100,Lx=101,Dx=102,Nx=103,Ux=104,zx=200,Fx=201,Ox=202,Bx=203,H0=204,G0=205,Vx=206,Hx=207,Gx=208,Wx=209,qx=210,Xx=211,Yx=212,Zx=213,Jx=214,Jf=0,uc=1,Kf=2,fc=3,$f=4,jf=5,Qf=6,ed=7,W0=0,Kx=1,$x=2,qa=0,q0=1,X0=2,Y0=3,Z0=4,J0=5,K0=6,$0=7;var j0=300,Es=301,lo=302,qh=303,Xh=304,$o=1e3,Ua=1001,td=1002,kn=1003,Sd=1004;var Q0=1005;var Mi=1006,jx=1007;var Xa=1008;var wr=1009,eg=1010,tg=1011,Mc=1012,Md=1013,ha=1014,sr=1015,ua=1016,Td=1017,Ad=1018,rl=1020,ng=35902,ig=35899,rg=1021,ag=1022,_r=1023,Fa=1026,Ya=1027,sg=1028,Ed=1029,co=1030,Rd=1031;var Cd=1033,Yh=33776,Zh=33777,Jh=33778,Kh=33779,Id=35840,Pd=35841,kd=35842,Ld=35843,Dd=36196,Nd=37492,Ud=37496,zd=37488,Fd=37489,$h=37490,Od=37491,Bd=37808,Vd=37809,Hd=37810,Gd=37811,Wd=37812,qd=37813,Xd=37814,Yd=37815,Zd=37816,Jd=37817,Kd=37818,$d=37819,jd=37820,Qd=37821,ep=36492,tp=36494,np=36495,ip=36283,rp=36284,jh=36285,ap=36286;var Ch=2300,nd=2301,Yf=2302,k0=2303,L0=2400,D0=2401,N0=2402;var Qx=3200;var og=0,ev=1,Vr="",yr="srgb",jo="srgb-linear",Ih="linear",sn="srgb";var Zf=7680;var tv=519,nv=512,iv=513,rv=514,lg=515,av=516,sv=517,cg=518,hg=519,ov=35044;var Rs="300 es",Or=2e3,Ph=2001;function s3(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var o3={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(o3.Float16Array=Float16Array);function l3(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function kh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lv(){let n=kh("canvas");return n.style.display="block",n}var ix={},dc=null;function ug(...n){let e="THREE."+n.shift();dc?dc("log",e,...n):console.log(e,...n)}function cv(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function _t(...n){n=cv(n);let e="THREE."+n.shift();if(dc)dc("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function dt(...n){n=cv(n);let e="THREE."+n.shift();if(dc)dc("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function za(...n){let e=n.join(" ");e in ix||(ix[e]=!0,_t(...n))}function hv(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var uv={[Jf]:Jf,[Kf]:Qf,[$f]:$f,[fc]:jf,[uc]:uc,[Qf]:Kf,[ed]:ed,[jf]:fc},Oa=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}},Di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var c0=Math.PI/180,id=180/Math.PI;function Qh(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Di[n&255]+Di[n>>8&255]+Di[n>>16&255]+Di[n>>24&255]+"-"+Di[e&255]+Di[e>>8&255]+"-"+Di[e>>16&15|64]+Di[e>>24&255]+"-"+Di[t&63|128]+Di[t>>8&255]+"-"+Di[t>>16&255]+Di[t>>24&255]+Di[i&255]+Di[i>>8&255]+Di[i>>16&255]+Di[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function c3(n,e){return(n%e+e)%e}function h0(n,e,t){return(1-t)*n+t*e}function sp(n){return Math.pow(2,Math.floor(Math.log2(n)))}function fg(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function h3(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=fg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function u3(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=fg(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var yg=class yg{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};yg.prototype.isVector2=!0;var kt=yg,Ot=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=a[s+0],p=a[s+1],d=a[s+2],w=a[s+3];if(f!==w||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*w;m<0&&(u=-u,p=-p,d=-d,w=-w,m=-m);let g=1-o;if(m<.9995){let S=Math.acos(m),P=Math.sin(S);g=Math.sin(g*S)/P,o=Math.sin(o*S)/P,l=l*g+u*o,c=c*g+p*o,h=h*g+d*o,f=f*g+w*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+d*o,f=f*g+w*o;let S=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=S,c*=S,h*=S,f*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,a,s){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=a[s],u=a[s+1],p=a[s+2],d=a[s+3];return e[t]=o*d+h*f+l*p-c*u,e[t+1]=l*d+h*u+c*f-o*p,e[t+2]=c*d+h*p+o*u-l*f,e[t+3]=h*d-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),f=o(a/2),u=l(i/2),p=l(r/2),d=l(a/2);switch(s){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:_t("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(a-c)*p,this._z=(s-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(a+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(a-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(s-r)/p,this._x=(a+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+s*o+r*c-a*l,this._y=r*h+s*l+a*o-i*c,this._z=a*h+s*c+i*l-r*o,this._w=s*h-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},xg=class xg{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rx.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rx.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*t-a*r),f=2*(a*i-s*t);return this.x=t+l*c+s*f-o*h,this.y=i+l*h+o*c-a*f,this.z=r+l*f+a*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return u0.copy(this).projectOnVector(e),this.sub(u0)}reflect(e){return this.sub(u0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};xg.prototype.isVector3=!0;var G=xg,u0=new G,rx=new Ot,vg=class vg{constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],d=i[8],w=r[0],m=r[3],g=r[6],S=r[1],P=r[4],_=r[7],A=r[2],E=r[5],x=r[8];return a[0]=s*w+o*S+l*A,a[3]=s*m+o*P+l*E,a[6]=s*g+o*_+l*x,a[1]=c*w+h*S+f*A,a[4]=c*m+h*P+f*E,a[7]=c*g+h*_+f*x,a[2]=u*w+p*S+d*A,a[5]=u*m+p*P+d*E,a[8]=u*g+p*_+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-i*a*h+i*o*l+r*a*c-r*s*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*s-o*c,u=o*l-h*a,p=c*a-s*l,d=t*f+i*u+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/d;return e[0]=f*w,e[1]=(r*c-h*i)*w,e[2]=(o*i-r*s)*w,e[3]=u*w,e[4]=(h*t-r*l)*w,e[5]=(r*a-o*t)*w,e[6]=p*w,e[7]=(i*l-c*t)*w,e[8]=(s*t-i*a)*w,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return za("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(f0.makeScale(e,t)),this}rotate(e){return za("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(f0.makeRotation(-e)),this}translate(e,t){return za("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(f0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};vg.prototype.isMatrix3=!0;var bt=vg,f0=new bt,ax=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sx=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function f3(){let n={enabled:!0,workingColorSpace:jo,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===sn&&(r.r=Ts(r.r),r.g=Ts(r.g),r.b=Ts(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===sn&&(r.r=hc(r.r),r.g=hc(r.g),r.b=hc(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Vr?Ih:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[s].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jo]:{primaries:e,whitePoint:i,transfer:Ih,toXYZ:ax,fromXYZ:sx,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yr},outputColorSpaceConfig:{drawingBufferColorSpace:yr}},[yr]:{primaries:e,whitePoint:i,transfer:sn,toXYZ:ax,fromXYZ:sx,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yr}}}),n}var Ft=f3();function Ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function hc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $l,rd=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$l===void 0&&($l=kh("canvas")),$l.width=e.width,$l.height=e.height;let r=$l.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$l}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kh("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Ts(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ts(t[i]/255)*255):t[i]=Ts(t[i]);return{data:t,width:e.width,height:e.height}}else return _t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},d3=0,pc=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:d3++}),this.uuid=Qh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(d0(r[s].image)):a.push(d0(r[s]))}else a=d0(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function d0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?rd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(_t("Texture: Unable to serialize Texture."),{})}var p3=0,p0=new G,Ti=class n extends Oa{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ua,r=Ua,a=Mi,s=Xa,o=_r,l=wr,c=n.DEFAULT_ANISOTROPY,h=Vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:p3++}),this.uuid=Qh(),this.name="",this.source=new pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(p0).x}get height(){return this.source.getSize(p0).y}get depth(){return this.source.getSize(p0).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){_t(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){_t(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==j0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $o:e.x=e.x-Math.floor(e.x);break;case Ua:e.x=e.x<0?0:1;break;case td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $o:e.y=e.y-Math.floor(e.y);break;case Ua:e.y=e.y<0?0:1;break;case td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ti.DEFAULT_IMAGE=null;Ti.DEFAULT_MAPPING=j0;Ti.DEFAULT_ANISOTROPY=1;var wg=class wg{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Gt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],w=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-w)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+w)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,_=(p+1)/2,A=(g+1)/2,E=(h+u)/4,x=(f+w)/4,T=(d+m)/4;return P>_&&P>A?P<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(P),r=E/i,a=x/i):_>A?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(_),i=E/r,a=T/r):A<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),i=x/a,r=T/a),this.set(i,r,a,t),this}let S=Math.sqrt((m-d)*(m-d)+(f-w)*(f-w)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-d)/S,this.y=(f-w)/S,this.z=(u-h)/S,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Gt(this.x,e.x,t.x),this.y=Gt(this.y,e.y,t.y),this.z=Gt(this.z,e.z,t.z),this.w=Gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Gt(this.x,e,t),this.y=Gt(this.y,e,t),this.z=Gt(this.z,e,t),this.w=Gt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};wg.prototype.isVector4=!0;var yn=wg,ad=class extends Oa{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ti({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new pc(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xr=class extends ad{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Lh=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sd=class extends Ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var bd=class bd{constructor(e,t,i,r,a,s,o,l,c,h,f,u,p,d,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,h,f,u,p,d,w,m)}set(e,t,i,r,a,s,o,l,c,h,f,u,p,d,w,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=a,g[5]=s,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=w,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bd().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/jl.setFromMatrixColumn(e,0).length(),a=1/jl.setFromMatrixColumn(e,1).length(),s=1/jl.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(a),f=Math.sin(a);if(e.order==="XYZ"){let u=s*h,p=s*f,d=o*h,w=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=u-w*c,t[9]=-o*l,t[2]=w-u*c,t[6]=d+p*c,t[10]=s*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,d=c*h,w=c*f;t[0]=u+w*o,t[4]=d*o-p,t[8]=s*c,t[1]=s*f,t[5]=s*h,t[9]=-o,t[2]=p*o-d,t[6]=w+u*o,t[10]=s*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,d=c*h,w=c*f;t[0]=u-w*o,t[4]=-s*f,t[8]=d+p*o,t[1]=p+d*o,t[5]=s*h,t[9]=w-u*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let u=s*h,p=s*f,d=o*h,w=o*f;t[0]=l*h,t[4]=d*c-p,t[8]=u*c+w,t[1]=l*f,t[5]=w*c+u,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let u=s*l,p=s*c,d=o*l,w=o*c;t[0]=l*h,t[4]=w-u*f,t[8]=d*f+p,t[1]=f,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-w*f}else if(e.order==="XZY"){let u=s*l,p=s*c,d=o*l,w=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+w,t[5]=s*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=o*h,t[10]=w*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(m3,e,g3)}lookAt(e,t,i){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),$s.crossVectors(i,mr),$s.lengthSq()===0&&(Math.abs(i.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),$s.crossVectors(i,mr)),$s.normalize(),bf.crossVectors(mr,$s),r[0]=$s.x,r[4]=bf.x,r[8]=mr.x,r[1]=$s.y,r[5]=bf.y,r[9]=mr.y,r[2]=$s.z,r[6]=bf.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],d=i[2],w=i[6],m=i[10],g=i[14],S=i[3],P=i[7],_=i[11],A=i[15],E=r[0],x=r[4],T=r[8],F=r[12],N=r[1],O=r[5],Z=r[9],L=r[13],V=r[2],X=r[6],ee=r[10],$=r[14],oe=r[3],J=r[7],he=r[11],Ae=r[15];return a[0]=s*E+o*N+l*V+c*oe,a[4]=s*x+o*O+l*X+c*J,a[8]=s*T+o*Z+l*ee+c*he,a[12]=s*F+o*L+l*$+c*Ae,a[1]=h*E+f*N+u*V+p*oe,a[5]=h*x+f*O+u*X+p*J,a[9]=h*T+f*Z+u*ee+p*he,a[13]=h*F+f*L+u*$+p*Ae,a[2]=d*E+w*N+m*V+g*oe,a[6]=d*x+w*O+m*X+g*J,a[10]=d*T+w*Z+m*ee+g*he,a[14]=d*F+w*L+m*$+g*Ae,a[3]=S*E+P*N+_*V+A*oe,a[7]=S*x+P*O+_*X+A*J,a[11]=S*T+P*Z+_*ee+A*he,a[15]=S*F+P*L+_*$+A*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],w=e[7],m=e[11],g=e[15],S=l*p-c*u,P=o*p-c*f,_=o*u-l*f,A=s*p-c*h,E=s*u-l*h,x=s*f-o*h;return t*(w*S-m*P+g*_)-i*(d*S-m*A+g*E)+r*(d*P-w*A+g*x)-a*(d*_-w*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(s*h-o*c)-i*(a*h-o*l)+r*(a*c-s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],w=e[13],m=e[14],g=e[15],S=t*o-i*s,P=t*l-r*s,_=t*c-a*s,A=i*l-r*o,E=i*c-a*o,x=r*c-a*l,T=h*w-f*d,F=h*m-u*d,N=h*g-p*d,O=f*m-u*w,Z=f*g-p*w,L=u*g-p*m,V=S*L-P*Z+_*O+A*N-E*F+x*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return e[0]=(o*L-l*Z+c*O)*X,e[1]=(r*Z-i*L-a*O)*X,e[2]=(w*x-m*E+g*A)*X,e[3]=(u*E-f*x-p*A)*X,e[4]=(l*N-s*L-c*F)*X,e[5]=(t*L-r*N+a*F)*X,e[6]=(m*_-d*x-g*P)*X,e[7]=(h*x-u*_+p*P)*X,e[8]=(s*Z-o*N+c*T)*X,e[9]=(i*N-t*Z-a*T)*X,e[10]=(d*E-w*_+g*S)*X,e[11]=(f*_-h*E-p*S)*X,e[12]=(o*F-s*O-l*T)*X,e[13]=(t*O-i*F+r*T)*X,e[14]=(w*P-d*A-m*S)*X,e[15]=(h*A-f*P+u*S)*X,this}scale(e){let t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,h=s+s,f=o+o,u=a*c,p=a*h,d=a*f,w=s*h,m=s*f,g=o*f,S=l*c,P=l*h,_=l*f,A=i.x,E=i.y,x=i.z;return r[0]=(1-(w+g))*A,r[1]=(p+_)*A,r[2]=(d-P)*A,r[3]=0,r[4]=(p-_)*E,r[5]=(1-(u+g))*E,r[6]=(m+S)*E,r[7]=0,r[8]=(d+P)*x,r[9]=(m-S)*x,r[10]=(1-(u+w))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=jl.set(r[0],r[1],r[2]).length(),o=jl.set(r[4],r[5],r[6]).length(),l=jl.set(r[8],r[9],r[10]).length();a<0&&(s=-s),aa.copy(this);let c=1/s,h=1/o,f=1/l;return aa.elements[0]*=c,aa.elements[1]*=c,aa.elements[2]*=c,aa.elements[4]*=h,aa.elements[5]*=h,aa.elements[6]*=h,aa.elements[8]*=f,aa.elements[9]*=f,aa.elements[10]*=f,t.setFromRotationMatrix(aa),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=Or,l=!1){let c=this.elements,h=2*a/(t-e),f=2*a/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),d,w;if(l)d=a/(s-a),w=s*a/(s-a);else if(o===Or)d=-(s+a)/(s-a),w=-2*s*a/(s-a);else if(o===Ph)d=-s/(s-a),w=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=Or,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),d,w;if(l)d=1/(s-a),w=s/(s-a);else if(o===Or)d=-2/(s-a),w=-(s+a)/(s-a);else if(o===Ph)d=-1/(s-a),w=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};bd.prototype.isMatrix4=!0;var Rt=bd,jl=new G,aa=new Rt,m3=new G(0,0,0),g3=new G(1,1,1),$s=new G,bf=new G,mr=new G,ox=new Rt,lx=new Ot,Br=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Gt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,p),this._y=0);break;default:_t("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ox.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ox,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lx.setFromEuler(this),this.setFromQuaternion(lx,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Br.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},y3=0,cx=new G,Ql=new Ot,ws=new Rt,Sf=new G,Th=new G,x3=new G,v3=new Ot,hx=new G(1,0,0),ux=new G(0,1,0),fx=new G(0,0,1),dx={type:"added"},w3={type:"removed"},ec={type:"childadded",child:null},m0={type:"childremoved",child:null},g0=!0,y0=!0,Va=class n extends Oa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y3++}),this.uuid=Qh(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new G,t=new Br,i=new Ot,r=new G(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new bt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=g0,this.matrixWorldAutoUpdate=y0,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ql.setFromAxisAngle(e,t),this.quaternion.multiply(Ql),this}rotateOnWorldAxis(e,t){return Ql.setFromAxisAngle(e,t),this.quaternion.premultiply(Ql),this}rotateX(e){return this.rotateOnAxis(hx,e)}rotateY(e){return this.rotateOnAxis(ux,e)}rotateZ(e){return this.rotateOnAxis(fx,e)}translateOnAxis(e,t){return cx.copy(e).applyQuaternion(this.quaternion),this.position.add(cx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hx,e)}translateY(e){return this.translateOnAxis(ux,e)}translateZ(e){return this.translateOnAxis(fx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Sf.copy(e):Sf.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Th.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(Th,Sf,this.up):ws.lookAt(Sf,Th,this.up),this.quaternion.setFromRotationMatrix(ws),r&&(ws.extractRotation(r.matrixWorld),Ql.setFromRotationMatrix(ws),this.quaternion.premultiply(Ql.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dx),ec.child=e,this.dispatchEvent(ec),ec.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w3),m0.child=e,this.dispatchEvent(m0),m0.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dx),ec.child=e,this.dispatchEvent(ec),ec.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Th,e,x3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Th,v3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];a(e.shapes,f)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),f=s(e.shapes),u=s(e.skeletons),p=s(e.animations),d=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return za('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),g0}static set DEFAULT_MATRIX_AUTO_UPDATE(e){za('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),g0=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return za('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y0}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){za('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),y0=e}};Va.DEFAULT_UP=new G(0,1,0);var Wt=class extends Va{constructor(){super(),this.isGroup=!0,this.type="Group"}},_3={type:"move"},mc=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let w of e.hand.values()){let m=t.getJointPose(w,i),g=this._getHandJoint(c,w);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_3)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sa={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function x0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var $t=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ft.workingColorSpace){if(e=c3(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=x0(s,a,e+1/3),this.g=x0(s,a,e),this.b=x0(s,a,e-1/3)}return Ft.colorSpaceToWorking(this,r),this}setStyle(e,t=yr){function i(a){a!==void 0&&parseFloat(a)<1&&_t("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:_t("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);_t("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yr){let i=fv[e.toLowerCase()];return i!==void 0?this.setHex(i,t):_t("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=hc(e.r),this.g=hc(e.g),this.b=hc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yr){return Ft.workingToColorSpace(Ni.copy(this),e),Math.round(Gt(Ni.r*255,0,255))*65536+Math.round(Gt(Ni.g*255,0,255))*256+Math.round(Gt(Ni.b*255,0,255))}getHexString(e=yr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Ni.copy(this),t);let i=Ni.r,r=Ni.g,a=Ni.b,s=Math.max(i,r,a),o=Math.min(i,r,a),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let f=s-o;switch(c=h<=.5?f/(s+o):f/(2-s-o),s){case i:l=(r-a)/f+(r<a?6:0);break;case r:l=(a-i)/f+2;break;case a:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Ni.copy(this),t),e.r=Ni.r,e.g=Ni.g,e.b=Ni.b,e}getStyle(e=yr){Ft.workingToColorSpace(Ni.copy(this),e);let t=Ni.r,i=Ni.g,r=Ni.b;return e!==yr?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(sa),this.setHSL(sa.h+e,sa.s+t,sa.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(sa),e.getHSL(Xo),sa.s===0&&(sa.h=Xo.h),Xo.s===0&&(Xo.h=sa.h);let i=h0(sa.h,Xo.h,t),r=h0(sa.s,Xo.s,t),a=h0(sa.l,Xo.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ni=new $t;$t.NAMES=fv;var Dh=class extends Va{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oa=new G,_s=new G,v0=new G,bs=new G,tc=new G,nc=new G,px=new G,w0=new G,_0=new G,b0=new G,S0=new yn,M0=new yn,T0=new yn,Nh=class n{constructor(e=new G,t=new G,i=new G){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),oa.subVectors(e,t),r.cross(oa);let a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){oa.subVectors(r,t),_s.subVectors(i,t),v0.subVectors(e,t);let s=oa.dot(oa),o=oa.dot(_s),l=oa.dot(v0),c=_s.dot(_s),h=_s.dot(v0),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,d=(s*h-o*l)*u;return a.set(1-p-d,d,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,bs.x),l.addScaledVector(s,bs.y),l.addScaledVector(o,bs.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return S0.setScalar(0),M0.setScalar(0),T0.setScalar(0),S0.fromBufferAttribute(e,t),M0.fromBufferAttribute(e,i),T0.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(S0,a.x),s.addScaledVector(M0,a.y),s.addScaledVector(T0,a.z),s}static isFrontFacing(e,t,i,r){return oa.subVectors(i,t),_s.subVectors(e,t),oa.cross(_s).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oa.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),oa.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,a=this.c,s,o;tc.subVectors(r,i),nc.subVectors(a,i),w0.subVectors(e,i);let l=tc.dot(w0),c=nc.dot(w0);if(l<=0&&c<=0)return t.copy(i);_0.subVectors(e,r);let h=tc.dot(_0),f=nc.dot(_0);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),t.copy(i).addScaledVector(tc,s);b0.subVectors(e,a);let p=tc.dot(b0),d=nc.dot(b0);if(d>=0&&p<=d)return t.copy(a);let w=p*c-l*d;if(w<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(nc,o);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return px.subVectors(a,r),o=(f-h)/(f-h+(p-d)),t.copy(r).addScaledVector(px,o);let g=1/(m+w+u);return s=w*g,o=u*g,t.copy(i).addScaledVector(tc,s).addScaledVector(nc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},to=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(la.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(la.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=la.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,la):la.fromBufferAttribute(a,s),la.applyMatrix4(e.matrixWorld),this.expandByPoint(la);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mf.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mf.copy(i.boundingBox)),Mf.applyMatrix4(e.matrixWorld),this.union(Mf)}let r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,la),la.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ah),Tf.subVectors(this.max,Ah),ic.subVectors(e.a,Ah),rc.subVectors(e.b,Ah),ac.subVectors(e.c,Ah),!A0(b3,ic,rc,ac,Tf)))return!1;js.subVectors(rc,ic),Qs.subVectors(ac,rc),Yo.subVectors(ic,ac);let t=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-Yo.z,Yo.y,js.z,0,-js.x,Qs.z,0,-Qs.x,Yo.z,0,-Yo.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-Yo.y,Yo.x,0];return A0(t,ic,rc,ac,Tf)?(Af.crossVectors(js,Qs),t=[Af.x,Af.y,Af.z],A0(t,ic,rc,ac,Tf)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,la).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(la).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ss=[new G,new G,new G,new G,new G,new G,new G,new G],la=new G,Mf=new to,ic=new G,rc=new G,ac=new G,js=new G,Qs=new G,Yo=new G,Ah=new G,Tf=new G,Af=new G,Zo=new G,b3=[1,0,0,0,1,0,0,0,1];function A0(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){Zo.fromArray(n,a);let o=r.x*Math.abs(Zo.x)+r.y*Math.abs(Zo.y)+r.z*Math.abs(Zo.z),l=e.dot(Zo),c=t.dot(Zo),h=i.dot(Zo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kn=new G,Ef=new kt,S3=0,qt=class extends Oa{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S3++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ov,this.updateRanges=[],this.gpuType=sr,this.version=0,this._normalizationScale=e!==void 0?fg(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ef.fromBufferAttribute(this,t),Ef.applyMatrix3(e),this.setXY(t,Ef.x,Ef.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix3(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):h3(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):u3(e,this.array)}};var gc=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var yc=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ui=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},M3=new to,Eh=new G,E0=new G,xc=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):M3.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eh.subVectors(e,this.center);let t=Eh.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Eh,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(E0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eh.copy(e.center).add(E0)),this.expandByPoint(Eh.copy(e.center).sub(E0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},T3=0,Fr=new Rt,R0=new Va,sc=new G,gr=new to,Rh=new to,Da=new G,Rf=new G,Cf=new G,pi=class n extends Oa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T3++}),this.uuid=Qh(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s3(e)?yc:gc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new bt().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fr.makeRotationFromQuaternion(e),this.applyMatrix4(Fr),this}rotateX(e){return Fr.makeRotationX(e),this.applyMatrix4(Fr),this}rotateY(e){return Fr.makeRotationY(e),this.applyMatrix4(Fr),this}rotateZ(e){return Fr.makeRotationZ(e),this.applyMatrix4(Fr),this}translate(e,t,i){return Fr.makeTranslation(e,t,i),this.applyMatrix4(Fr),this}scale(e,t,i){return Fr.makeScale(e,t,i),this.applyMatrix4(Fr),this}lookAt(e){return R0.lookAt(e),R0.updateMatrix(),this.applyMatrix4(R0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sc).negate(),this.translate(sc.x,sc.y,sc.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,a=e.length;r<a;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ui(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&_t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new to);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let a=t[i];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Rf.addVectors(this.boundingBox.min,gr.min),Cf.addVectors(this.boundingBox.max,gr.max),this.boundingBox.expandByPoint(Rf),this.boundingBox.expandByPoint(Cf)):(this.boundingBox.expandByPoint(gr.min),this.boundingBox.expandByPoint(gr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let i=this.boundingSphere.center;if(gr.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){let o=t[a];Rh.setFromBufferAttribute(o),this.morphTargetsRelative?(Rf.addVectors(gr.min,Rh.min),Cf.addVectors(gr.max,Rh.max),gr.expandByPoint(Rf),gr.expandByPoint(Cf)):(gr.expandByPoint(Rh.min),gr.expandByPoint(Rh.max))}gr.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Da.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Da));if(t)for(let a=0,s=t.length;a<s;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Da.fromBufferAttribute(o,c),l&&(sc.fromBufferAttribute(e,c),Da.add(sc)),r=Math.max(r,i.distanceToSquared(Da))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,a=t.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new G,l[F]=new G;let h=new G,f=new G,u=new G,p=new kt,d=new kt,w=new kt,m=new G,g=new G;function S(F,N,O){c[F]=c[N]=c[O]=1,h.fromBufferAttribute(i,F),f.fromBufferAttribute(i,N),u.fromBufferAttribute(i,O),p.fromBufferAttribute(a,F),d.fromBufferAttribute(a,N),w.fromBufferAttribute(a,O),f.sub(h),u.sub(h),d.sub(p),w.sub(p);let Z=1/(d.x*w.y-w.x*d.y);isFinite(Z)&&(m.copy(f).multiplyScalar(w.y).addScaledVector(u,-d.y).multiplyScalar(Z),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-w.x).multiplyScalar(Z),o[F].add(m),o[N].add(m),o[O].add(m),l[F].add(g),l[N].add(g),l[O].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let F=0,N=P.length;F<N;++F){let O=P[F],Z=O.start,L=O.count;for(let V=Z,X=Math.min(e.count,Z+L);V<X;V+=3)S(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let _=new G,A=new G,E=new G,x=new G;function T(F){E.fromBufferAttribute(r,F),x.copy(E);let N=o[F];_.copy(N),_.sub(E.multiplyScalar(E.dot(N))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),A.crossVectors(x,N);let Z=A.dot(l[F])<0?-1:1;s.setXYZW(F,_.x,_.y,_.z,Z)}for(let F=0,N=i.count;F<N;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new G,a=new G,s=new G,o=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),w=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,w),s.fromBufferAttribute(t,m),h.subVectors(s,a),f.subVectors(r,a),h.cross(f),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),h.subVectors(s,a),f.subVectors(r,a),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Da.fromBufferAttribute(e,t),Da.normalize(),e.setXYZ(t,Da.x,Da.y,Da.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?p=l[w]*o.data.stride+o.offset:p=l[w]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new qt(u,h,f)}if(this.index===null)return _t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let a=e.morphAttributes;for(let c in a){let h=[],f=a[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var C0=new G,A3=new G,E3=new bt,ca=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=C0.subVectors(i,t).cross(A3.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(C0),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||E3.getNormalMatrix(e),r=this.coplanarPoint(C0).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},R3=0,Qo=class extends Oa{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R3++}),this.uuid=Qh(),this.name="",this.type="Material",this.blending=Sc,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=H0,this.blendDst=G0,this.blendEquation=il,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=fc,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zf,this.stencilZFail=Zf,this.stencilZPass=Zf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){_t(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){_t(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let s=[];for(let o in a){let l=a[o];delete l.metadata,s.push(l)}return s}if(t){let a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ca().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new kt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ms=new G,I0=new G,If=new G,Pf=new G,Uh=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){I0.copy(e).add(t).multiplyScalar(.5),If.copy(t).sub(e).normalize(),Pf.copy(this.origin).sub(I0);let a=e.distanceTo(t)*.5,s=-this.direction.dot(If),o=Pf.dot(this.direction),l=-Pf.dot(If),c=Pf.lengthSq(),h=Math.abs(1-s*s),f,u,p,d;if(h>0)if(f=s*l-o,u=s*o-l,d=a*h,f>=0)if(u>=-d)if(u<=d){let w=1/h;f*=w,u*=w,p=f*(f+s*u+2*o)+u*(s*f+u+2*l)+c}else u=a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u=-a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-s*a+o)),u=f>0?-a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-a,-l),a),p=u*(u+2*l)+c):(f=Math.max(0,-(s*a+o)),u=f>0?a:Math.min(Math.max(-a,-l),a),p=-f*f+u*(u+2*l)+c);else u=s>0?-a:a,f=Math.max(0,-(s*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(I0).addScaledVector(If,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let i=Ms.dot(this.direction),r=Ms.dot(Ms)-i*i,a=e.radius*e.radius;if(r>a)return null;let s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(a=(e.min.y-u.y)*h,s=(e.max.y-u.y)*h):(a=(e.max.y-u.y)*h,s=(e.min.y-u.y)*h),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,i,r,a){let s=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-s.x,u=e.y-s.y,p=e.z-s.z,d=t.x-s.x,w=t.y-s.y,m=t.z-s.z,g=i.x-s.x,S=i.y-s.y,P=i.z-s.z,_=Math.abs(l),A=Math.abs(c),E=Math.abs(h),x,T,F,N,O,Z,L,V,X,ee,$,oe;if(_>=A&&_>=E?(F=l,Z=f,X=d,oe=g,l>=0?(x=c,T=h,N=u,O=p,L=w,V=m,ee=S,$=P):(x=h,T=c,N=p,O=u,L=m,V=w,ee=P,$=S)):A>=E?(F=c,Z=u,X=w,oe=S,c>=0?(x=h,T=l,N=p,O=f,L=m,V=d,ee=P,$=g):(x=l,T=h,N=f,O=p,L=d,V=m,ee=g,$=P)):(F=h,Z=p,X=m,oe=P,h>=0?(x=l,T=c,N=f,O=u,L=d,V=w,ee=g,$=S):(x=c,T=l,N=u,O=f,L=w,V=d,ee=S,$=g)),F===0)return null;let J=x/F,he=T/F,Ae=1/F,Ue=N-J*Z,vt=O-he*Z,ae=L-J*X,Ee=V-he*X,Je=ee-J*oe,Be=$-he*oe,Se=Je*Ee-Be*ae,ft=Ue*Be-vt*Je,Un=ae*vt-Ee*Ue;if(r){if(Se<0||ft<0||Un<0)return null}else if((Se<0||ft<0||Un<0)&&(Se>0||ft>0||Un>0))return null;let ht=Se+ft+Un;if(ht===0)return null;let jt=Ae*(Se*Z+ft*X+Un*oe);return(ht>0?jt<0:jt>0)?null:this.at(jt/ht,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},el=class extends Qo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=W0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mx=new Rt,Jo=new Uh,kf=new xc,gx=new G,Lf=new G,Df=new G,Nf=new G,yx=new G,xx=new G,vx=new G,Uf=new kt,zf=new kt,Ff=new kt,P0=new yn,Of=new yn,wx=new G,Bf=new G,Ye=class extends Va{constructor(e=new pi,t=new el){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){let o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],s=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(s&&l){Of.setScalar(0);for(let c=0,h=s.length;c<h;c++){let f=l[c];f!==0&&(P0.fromBufferAttribute(s[c],t),o?Of.addScaledVector(P0,f):Of.addScaledVector(P0.sub(i),f))}i.add(Of)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),kf.copy(i.boundingSphere),kf.applyMatrix4(a),Jo.copy(e.ray).recast(e.near),!(kf.containsPoint(Jo.origin)===!1&&(Jo.intersectSphere(kf,gx)===null||Jo.origin.distanceToSquared(gx)>(e.far-e.near)**2))&&(mx.copy(a).invert(),Jo.copy(e.ray).applyMatrix4(mx),!(i.boundingBox!==null&&Jo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Jo)))}_computeIntersections(e,t,i){let r,a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,f=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let d=0,w=u.length;d<w;d++){let m=u[d],g=s[m.materialIndex],S=Math.max(m.start,p.start),P=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,A=P;_<A;_+=3){let E=o.getX(_),x=o.getX(_+1),T=o.getX(_+2);r=Vf(this,g,e,i,c,h,f,E,x,T),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let d=Math.max(0,p.start),w=Math.min(o.count,p.start+p.count);for(let m=d,g=w;m<g;m+=3){let S=o.getX(m),P=o.getX(m+1),_=o.getX(m+2);r=Vf(this,s,e,i,c,h,f,S,P,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let d=0,w=u.length;d<w;d++){let m=u[d],g=s[m.materialIndex],S=Math.max(m.start,p.start),P=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=S,A=P;_<A;_+=3){let E=_,x=_+1,T=_+2;r=Vf(this,g,e,i,c,h,f,E,x,T),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let d=Math.max(0,p.start),w=Math.min(l.count,p.start+p.count);for(let m=d,g=w;m<g;m+=3){let S=m,P=m+1,_=m+2;r=Vf(this,s,e,i,c,h,f,S,P,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function C3(n,e,t,i,r,a,s,o){let l;if(e.side===Ki?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===oo,o),l===null)return null;Bf.copy(o),Bf.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bf);return c<t.near||c>t.far?null:{distance:c,point:Bf.clone(),object:n}}function Vf(n,e,t,i,r,a,s,o,l,c){n.getVertexAttribute("position",o,Lf),n.getVertexAttribute("position",l,Df),n.getVertexAttribute("position",c,Nf);let h=C3(n,e,t,i,Lf,Df,Nf,wx);if(h){let f=new G;Nh.getBarycoord(wx,Lf,Df,Nf,f),r&&(n.getVertexAttribute("uv",o,Uf),n.getVertexAttribute("uv",l,zf),n.getVertexAttribute("uv",c,Ff),h.uv=new kt().addScaledVector(Uf,f.x).addScaledVector(zf,f.y).addScaledVector(Ff,f.z)),a&&(n.getVertexAttribute("uv1",o,Uf),n.getVertexAttribute("uv1",l,zf),n.getVertexAttribute("uv1",c,Ff),h.uv1=new kt().addScaledVector(Uf,f.x).addScaledVector(zf,f.y).addScaledVector(Ff,f.z)),s&&(n.getVertexAttribute("normal",o,yx),n.getVertexAttribute("normal",l,xx),n.getVertexAttribute("normal",c,vx),h.normal=new G().addScaledVector(yx,f.x).addScaledVector(xx,f.y).addScaledVector(vx,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new G,materialIndex:0};Nh.getNormal(Lf,Df,Nf,u.normal),h.face=u,h.barycoord=f}return h}var vc=class extends Ti{constructor(e=null,t=1,i=1,r,a,s,o,l,c=kn,h=kn,f,u){super(null,s,o,l,c,h,r,a,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ko=new xc,I3=new kt(.5,.5),Hf=new G,tl=class{constructor(e=new ca,t=new ca,i=new ca,r=new ca,a=new ca,s=new ca){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Or,i=!1){let r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],h=a[4],f=a[5],u=a[6],p=a[7],d=a[8],w=a[9],m=a[10],g=a[11],S=a[12],P=a[13],_=a[14],A=a[15];if(r[0].setComponents(c-s,p-h,g-d,A-S).normalize(),r[1].setComponents(c+s,p+h,g+d,A+S).normalize(),r[2].setComponents(c+o,p+f,g+w,A+P).normalize(),r[3].setComponents(c-o,p-f,g-w,A-P).normalize(),i)r[4].setComponents(l,u,m,_).normalize(),r[5].setComponents(c-l,p-u,g-m,A-_).normalize();else if(r[4].setComponents(c-l,p-u,g-m,A-_).normalize(),t===Or)r[5].setComponents(c+l,p+u,g+m,A+_).normalize();else if(t===Ph)r[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ko.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ko.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ko)}intersectsSprite(e){Ko.center.set(0,0,0);let t=I3.distanceTo(e.center);return Ko.radius=.7071067811865476+t,Ko.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ko)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Hf.x=r.normal.x>0?e.max.x:e.min.x,Hf.y=r.normal.y>0?e.max.y:e.min.y,Hf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_x=new Rt,od=class n{constructor(){this.coordinateSystem=Or,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let a=t[r];_x.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[r]===void 0&&(i[r]=new tl),i[r].setFromProjectionMatrix(_x,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var zh=class extends Ti{constructor(e=[],t=Es,i,r,a,s,o,l,c,h){super(e,t,i,r,a,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},no=class extends Ti{constructor(e,t,i,r,a,s,o,l,c){super(e,t,i,r,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends Ti{constructor(e,t,i=ha,r,a,s,o=kn,l=kn,c,h=Fa,f=1){if(h!==Fa&&h!==Ya)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,a,s,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fh=class extends As{constructor(e,t=ha,i=Es,r,a,s=kn,o=kn,l,c=Fa){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,a,s,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Oh=class extends Ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},io=class n extends pi{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};let o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,i,t,e,s,a,0),d("z","y","x",1,-1,i,t,-e,s,a,1),d("x","z","y",1,1,e,i,t,r,s,2),d("x","z","y",1,-1,e,i,-t,r,s,3),d("x","y","z",1,-1,e,t,i,r,a,4),d("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new Ui(c,3)),this.setAttribute("normal",new Ui(h,3)),this.setAttribute("uv",new Ui(f,2));function d(w,m,g,S,P,_,A,E,x,T,F){let N=_/x,O=A/T,Z=_/2,L=A/2,V=E/2,X=x+1,ee=T+1,$=0,oe=0,J=new G;for(let he=0;he<ee;he++){let Ae=he*O-L;for(let Ue=0;Ue<X;Ue++){let vt=Ue*N-Z;J[w]=vt*S,J[m]=Ae*P,J[g]=V,c.push(J.x,J.y,J.z),J[w]=0,J[m]=0,J[g]=E>0?1:-1,h.push(J.x,J.y,J.z),f.push(Ue/x),f.push(1-he/T),$+=1}}for(let he=0;he<T;he++)for(let Ae=0;Ae<x;Ae++){let Ue=u+Ae+X*he,vt=u+Ae+X*(he+1),ae=u+(Ae+1)+X*(he+1),Ee=u+(Ae+1)+X*he;l.push(Ue,vt,Ee),l.push(vt,ae,Ee),oe+=6}o.addGroup(p,oe,F),p+=oe,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wc=class n extends pi{constructor(e=1,t=1,i=1,r=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),a=Math.floor(a);let h=[],f=[],u=[],p=[],d=0,w=[],m=i/2,g=0;S(),s===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Ui(f,3)),this.setAttribute("normal",new Ui(u,3)),this.setAttribute("uv",new Ui(p,2));function S(){let _=new G,A=new G,E=0,x=(t-e)/i;for(let T=0;T<=a;T++){let F=[],N=T/a,O=N*(t-e)+e;for(let Z=0;Z<=r;Z++){let L=Z/r,V=L*l+o,X=Math.sin(V),ee=Math.cos(V);A.x=O*X,A.y=-N*i+m,A.z=O*ee,f.push(A.x,A.y,A.z),_.set(X,x,ee).normalize(),u.push(_.x,_.y,_.z),p.push(L,1-N),F.push(d++)}w.push(F)}for(let T=0;T<r;T++)for(let F=0;F<a;F++){let N=w[F][T],O=w[F+1][T],Z=w[F+1][T+1],L=w[F][T+1];(e>0||F!==0)&&(h.push(N,O,L),E+=3),(t>0||F!==a-1)&&(h.push(O,Z,L),E+=3)}c.addGroup(g,E,0),g+=E}function P(_){let A=d,E=new kt,x=new G,T=0,F=_===!0?e:t,N=_===!0?1:-1;for(let Z=1;Z<=r;Z++)f.push(0,m*N,0),u.push(0,N,0),p.push(.5,.5),d++;let O=d;for(let Z=0;Z<=r;Z++){let V=Z/r*l+o,X=Math.cos(V),ee=Math.sin(V);x.x=F*ee,x.y=m*N,x.z=F*X,f.push(x.x,x.y,x.z),u.push(0,N,0),E.x=X*.5+.5,E.y=ee*.5*N+.5,p.push(E.x,E.y),d++}for(let Z=0;Z<r;Z++){let L=A+Z,V=O+Z;_===!0?h.push(V,V+1,L):h.push(V+1,V,L),T+=3}c.addGroup(g,T,_===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bh=class n extends pi{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,p=[],d=[],w=[],m=[];for(let g=0;g<h;g++){let S=g*u-s;for(let P=0;P<c;P++){let _=P*f-a;d.push(_,-S,0),w.push(0,0,1),m.push(P/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let P=S+c*g,_=S+c*(g+1),A=S+1+c*(g+1),E=S+1+c*g;p.push(P,_,E),p.push(_,A,E)}this.setIndex(p),this.setAttribute("position",new Ui(d,3)),this.setAttribute("normal",new Ui(w,3)),this.setAttribute("uv",new Ui(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function al(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(bx(r))r.isRenderTargetTexture?(_t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(bx(r[0])){let a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Fi(n){let e={};for(let t=0;t<n.length;t++){let i=al(n[t]);for(let r in i)e[r]=i[r]}return e}function bx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function P3(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var dv={clone:al,merge:Fi},k3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ha=class extends Qo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=k3,this.fragmentShader=L3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=al(e.uniforms),this.uniformsGroups=P3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $t().setHex(r.value);break;case"v2":this.uniforms[i].value=new kt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new G().fromArray(r.value);break;case"v4":this.uniforms[i].value=new yn().fromArray(r.value);break;case"m3":this.uniforms[i].value=new bt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ga=class extends Ha{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ld=class extends Qo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cd=class extends Qo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gf(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ro=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];n:{e:{let s;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=r,r=t[++i],e<r)break e}s=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}s=i,i=0;break t}break n}for(;i<s;){let o=i+s>>>1;e<t[o]?s=o:i=o+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let s=0;s!==r;++s)t[s]=i[a+s];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hd=class extends ro{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:L0,endingEnd:L0}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,s=e+1,o=r[a],l=r[s];if(o===void 0)switch(this.getSettings_().endingStart){case D0:a=e,o=2*t-i;break;case N0:a=r.length-2,o=t+r[a]-r[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case D0:s=e,l=2*i-t;break;case N0:s=1,l=i+r[1]-r[0];break;default:s=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=s*h}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(i-t)/(r-t),w=d*d,m=w*d,g=-u*m+2*u*w-u*d,S=(1+u)*m+(-1.5-2*u)*w+(-.5+u)*d+1,P=(-1-p)*m+(1.5+p)*w+.5*d,_=p*m-p*w;for(let A=0;A!==o;++A)a[A]=g*s[h+A]+S*s[c+A]+P*s[l+A]+_*s[f+A];return a}},ud=class extends ro{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)a[u]=s[c+u]*f+s[l+u]*h;return a}},fd=class extends ro{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dd=class extends ro{interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-t)/(r-t),w=1-d;for(let m=0;m!==o;++m)a[m]=s[c+m]*w+s[l+m]*d;return a}let u=o*2,p=e-1;for(let d=0;d!==o;++d){let w=s[c+d],m=s[l+d],g=p*u+d*2,S=f[g],P=f[g+1],_=e*u+d*2,A=h[_],E=h[_+1],x=N3(i,t,S,A,r);a[d]=pv(x,w,P,E,m)}return a}};function pv(n,e,t,i,r){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*r}function D3(n,e,t,i,r){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(r-i)}function N3(n,e,t,i,r){let a=(n-e)/(r-e);for(let s=0;s<8;s++){let o=pv(a,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=D3(a,e,t,i,r);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var vr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oc(t,this.TimeBufferType),this.values=oc(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oc(e.times,Array),values:oc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Gf(e.settings)&&(i.settings={inTangents:oc(e.settings.inTangents,Array),outTangents:oc(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new fd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ch:t=this.InterpolantFactoryMethodDiscrete;break;case nd:t=this.InterpolantFactoryMethodLinear;break;case Yf:t=this.InterpolantFactoryMethodSmooth;break;case k0:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return _t("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ch;case this.InterpolantFactoryMethodLinear:return nd;case this.InterpolantFactoryMethodSmooth:return Yf;case this.InterpolantFactoryMethodBezier:return k0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Gf(this.settings)&&(Sx(this.settings.inTangents,e),Sx(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Gf(this.settings)&&(Mx(this.settings.inTangents,e),Mx(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,s=r-1;for(;a!==r&&i[a]<e;)++a;for(;s!==-1&&i[s]>t;)--s;if(++s,a!==0||s!==r){a>=s&&(s=Math.max(s,1),a=s-1);let o=this.getValueSize();this.times=i.slice(a,s),this.values=this.values.slice(a*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){dt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){dt("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(r!==void 0&&l3(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){dt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yf,a=e.length-1,s=1;for(let o=1;o<a;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let d=0;d!==i;++d){let w=t[f+d];if(w!==t[u+d]||w!==t[p+d]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let f=o*i,u=s*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++s}}if(a>0){e[s]=e[a];for(let o=a*i,l=s*i,c=0;c!==i;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Gf(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Sx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Mx(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vr.prototype.ValueTypeName="";vr.prototype.TimeBufferType=Float32Array;vr.prototype.ValueBufferType=Float32Array;vr.prototype.DefaultInterpolation=nd;var ao=class extends vr{constructor(e,t,i){super(e,t,i)}};ao.prototype.ValueTypeName="bool";ao.prototype.ValueBufferType=Array;ao.prototype.DefaultInterpolation=Ch;ao.prototype.InterpolantFactoryMethodLinear=void 0;ao.prototype.InterpolantFactoryMethodSmooth=void 0;var pd=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}};pd.prototype.ValueTypeName="color";var md=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}};md.prototype.ValueTypeName="number";var gd=class extends ro{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ot.slerpFlat(a,0,s,c-o,s,c,l);return a}},Vh=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new gd(this.times,this.values,this.getValueSize(),e)}};Vh.prototype.ValueTypeName="quaternion";Vh.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends vr{constructor(e,t,i){super(e,t,i)}};so.prototype.ValueTypeName="string";so.prototype.ValueBufferType=Array;so.prototype.DefaultInterpolation=Ch;so.prototype.InterpolantFactoryMethodLinear=void 0;so.prototype.InterpolantFactoryMethodSmooth=void 0;var yd=class extends vr{constructor(e,t,i,r){super(e,t,i,r)}};yd.prototype.ValueTypeName="vector";var xd=class{constructor(e,t,i){let r=this,a=!1,s=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,a===!1&&r.onStart!==void 0&&r.onStart(h,s,o),a=!0},this.itemEnd=function(h){s++,r.onProgress!==void 0&&r.onProgress(h,s,o),s===o&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mv=new xd,vd=class{constructor(e){this.manager=e!==void 0?e:mv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vd.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wf=new G,qf=new Ot,Na=new G,Hh=class extends Va{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Or,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wf,qf,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wf,qf,Na.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Wf,qf,Na),Na.x===1&&Na.y===1&&Na.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wf,qf,Na.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},eo=new G,Tx=new kt,Ax=new kt,Ji=class extends Hh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=id*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(c0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return id*2*Math.atan(Math.tan(c0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){eo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(eo.x,eo.y).multiplyScalar(-e/eo.z),eo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(eo.x,eo.y).multiplyScalar(-e/eo.z)}getViewSize(e,t){return this.getViewBounds(e,Tx,Ax),t.subVectors(Ax,Tx)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(c0*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wd=class extends Hh{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var lc=-90,cc=1,_c=class extends Va{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ji(lc,cc,e,t);r.layers=this.layers,this.add(r);let a=new Ji(lc,cc,e,t);a.layers=this.layers,this.add(a);let s=new Ji(lc,cc,e,t);s.layers=this.layers,this.add(s);let o=new Ji(lc,cc,e,t);o.layers=this.layers,this.add(o);let l=new Ji(lc,cc,e,t);l.layers=this.layers,this.add(l);let c=new Ji(lc,cc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(let c of t)this.remove(c);if(e===Or)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ph)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,s,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let w=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=w,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},_d=class extends Ji{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var pg="\\[\\]\\.:\\/",U3=new RegExp("["+pg+"]","g"),mg="[^"+pg+"]",z3="[^"+pg.replace("\\.","")+"]",F3=/((?:WC+[\/:])*)/.source.replace("WC",mg),O3=/(WCOD+)?/.source.replace("WCOD",z3),B3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mg),V3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mg),H3=new RegExp("^"+F3+O3+B3+V3+"$"),G3=["material","materials","bones","map"],Xf=["__proto__","constructor","prototype"],U0=class{constructor(e,t,i){let r=i||_n.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},_n=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(U3,"")}static parseTrackName(e){let t=H3.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let a=i.nodeName.substring(r+1);G3.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,a=i.length;r!==a;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){_t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xf.includes(i)||Xf.includes(t.objectIndex)||Xf.includes(r)||Xf.includes(a)){dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(s[a]===void 0){dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=U0;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jC=new Float32Array(1);var Ex=new Rt,Gh=class{constructor(e,t,i=0,r=1/0){this.ray=new Uh(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ba,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):dt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ex.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ex),this}intersectObject(e,t=!0,i=[]){return z0(e,this,i,t),i.sort(Rx),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)z0(e[r],this,i,t);return i.sort(Rx),i}};function Rx(n,e){return n.distance-e.distance}function z0(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let a=n.children;for(let s=0,o=a.length;s<o;s++)z0(a[s],e,t,!0)}}var _g=class _g{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};_g.prototype.isMatrix2=!0;var F0=_g;function gg(n,e,t,i){let r=W3(i);switch(t){case rg:return n*e;case sg:return n*e/r.components*r.byteLength;case Ed:return n*e/r.components*r.byteLength;case co:return n*e*2/r.components*r.byteLength;case Rd:return n*e*2/r.components*r.byteLength;case ag:return n*e*3/r.components*r.byteLength;case _r:return n*e*4/r.components*r.byteLength;case Cd:return n*e*4/r.components*r.byteLength;case Yh:case Zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jh:case Kh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pd:case Ld:return Math.max(n,16)*Math.max(e,8)/4;case Id:case kd:return Math.max(n,8)*Math.max(e,8)/2;case Dd:case Nd:case zd:case Fd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ud:case $h:case Od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $d:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ep:case tp:case np:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ip:case rp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case jh:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W3(n){switch(n){case wr:case eg:return{byteLength:1,components:1};case Mc:case tg:case ua:return{byteLength:2,components:1};case Td:case Ad:return{byteLength:2,components:4};case ha:case Md:case sr:return{byteLength:4,components:1};case ng:case ig:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zv(){let n=null,e=!1,t=null,i=null;function r(a,s){i=n.requestAnimationFrame(r),t(a,s)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function Q3(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(r);let p=0;for(let d=1;d<u.length;d++){let w=u[p],m=u[d];m.start<=w.start+w.count+1?w.count=Math.max(w.count,m.start+m.count-w.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,w=u.length;d<w;d++){let m=u[d];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:a,remove:s,update:o}}var eS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tS=`#ifdef USE_ALPHAHASH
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
#endif`,nS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,iS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,aS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sS=`#ifdef USE_AOMAP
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
#endif`,oS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lS=`#ifdef USE_BATCHING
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
#endif`,cS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dS=`#ifdef USE_IRIDESCENCE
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
#endif`,pS=`#ifdef USE_BUMPMAP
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
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,SS=`#define PI 3.141592653589793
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
} // validated`,MS=`vec3 transformedNormal = objectNormal;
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
#endif`,TS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,AS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ES=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,RS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,CS="gl_FragColor = linearToOutputTexel( gl_FragColor );",IS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PS=`#ifdef USE_ENVMAP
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
#endif`,kS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,LS=`#ifdef USE_ENVMAP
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
#endif`,DS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NS=`#ifdef USE_ENVMAP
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
#endif`,US=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BS=`#ifdef USE_GRADIENTMAP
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
}`,VS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qS=`#ifdef USE_ANISOTROPY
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
#endif`,XS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,YS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ZS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,JS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,KS=`PhysicalMaterial material;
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
#endif`,$S=`uniform sampler2D dfgLUT;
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
}`,jS=`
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
#endif`,QS=`#if defined( RE_IndirectDiffuse )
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
#endif`,eM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,iM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cM=`#if defined( USE_POINTS_UV )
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
#endif`,hM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dM=`#if defined( USE_MORPHCOLORS )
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
#endif`,pM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mM=`#ifdef USE_MORPHTARGETS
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
#endif`,gM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_M=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bM=`#ifdef USE_NORMALMAP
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
#endif`,SM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,PM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FM=`float getShadowMask() {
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
}`,OM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BM=`#ifdef USE_SKINNING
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
#endif`,VM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,HM=`#ifdef USE_SKINNING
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
#endif`,GM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,YM=`#ifdef USE_TRANSMISSION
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
#endif`,ZM=`#ifdef USE_TRANSMISSION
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
#endif`,JM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,QM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e5=`uniform sampler2D t2D;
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
}`,t5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n5=`uniform float backgroundBlurriness;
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
}`,i5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r5=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a5=`#include <common>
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
}`,s5=`#if DEPTH_PACKING == 3200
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
}`,o5=`#define DISTANCE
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
}`,l5=`#define DISTANCE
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
}`,c5=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h5=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u5=`uniform float scale;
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
}`,f5=`uniform vec3 diffuse;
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
}`,d5=`#include <common>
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
}`,p5=`uniform vec3 diffuse;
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
}`,m5=`#define LAMBERT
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
}`,g5=`#define LAMBERT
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
}`,y5=`#define MATCAP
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
}`,x5=`#define MATCAP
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
}`,v5=`#define NORMAL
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
}`,w5=`#define NORMAL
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
}`,_5=`#define PHONG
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
}`,b5=`#define PHONG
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
}`,S5=`#define STANDARD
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
}`,M5=`#define STANDARD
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
}`,T5=`#define TOON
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
}`,A5=`#define TOON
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
}`,E5=`uniform float size;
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
}`,R5=`uniform vec3 diffuse;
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
}`,C5=`#include <common>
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
}`,I5=`uniform vec3 color;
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
}`,P5=`uniform float rotation;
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
}`,k5=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:eS,alphahash_pars_fragment:tS,alphamap_fragment:nS,alphamap_pars_fragment:iS,alphatest_fragment:rS,alphatest_pars_fragment:aS,aomap_fragment:sS,aomap_pars_fragment:oS,batching_pars_vertex:lS,batching_vertex:cS,begin_vertex:hS,beginnormal_vertex:uS,bsdfs:fS,iridescence_fragment:dS,bumpmap_pars_fragment:pS,clipping_planes_fragment:mS,clipping_planes_pars_fragment:gS,clipping_planes_pars_vertex:yS,clipping_planes_vertex:xS,color_fragment:vS,color_pars_fragment:wS,color_pars_vertex:_S,color_vertex:bS,common:SS,defaultnormal_vertex:MS,displacementmap_pars_vertex:TS,displacementmap_vertex:AS,emissivemap_fragment:ES,emissivemap_pars_fragment:RS,colorspace_fragment:CS,colorspace_pars_fragment:IS,envmap_fragment:PS,envmap_common_pars_fragment:kS,envmap_pars_fragment:LS,envmap_pars_vertex:DS,envmap_physical_pars_fragment:qS,envmap_vertex:NS,fog_vertex:US,fog_pars_vertex:zS,fog_fragment:FS,fog_pars_fragment:OS,gradientmap_pars_fragment:BS,lightmap_pars_fragment:VS,lights_lambert_fragment:HS,lights_lambert_pars_fragment:GS,lights_pars_begin:WS,lights_toon_fragment:XS,lights_toon_pars_fragment:YS,lights_phong_fragment:ZS,lights_phong_pars_fragment:JS,lights_physical_fragment:KS,lights_physical_pars_fragment:$S,lights_fragment_begin:jS,lights_fragment_maps:QS,lights_fragment_end:eM,lightprobes_pars_fragment:tM,logdepthbuf_fragment:nM,logdepthbuf_pars_fragment:iM,logdepthbuf_pars_vertex:rM,logdepthbuf_vertex:aM,map_fragment:sM,map_pars_fragment:oM,map_particle_fragment:lM,map_particle_pars_fragment:cM,metalnessmap_fragment:hM,metalnessmap_pars_fragment:uM,morphinstance_vertex:fM,morphcolor_vertex:dM,morphnormal_vertex:pM,morphtarget_pars_vertex:mM,morphtarget_vertex:gM,normal_fragment_begin:yM,normal_fragment_maps:xM,normal_pars_fragment:vM,normal_pars_vertex:wM,normal_vertex:_M,normalmap_pars_fragment:bM,clearcoat_normal_fragment_begin:SM,clearcoat_normal_fragment_maps:MM,clearcoat_pars_fragment:TM,iridescence_pars_fragment:AM,opaque_fragment:EM,packing:RM,premultiplied_alpha_fragment:CM,project_vertex:IM,dithering_fragment:PM,dithering_pars_fragment:kM,roughnessmap_fragment:LM,roughnessmap_pars_fragment:DM,shadowmap_pars_fragment:NM,shadowmap_pars_vertex:UM,shadowmap_vertex:zM,shadowmask_pars_fragment:FM,skinbase_vertex:OM,skinning_pars_vertex:BM,skinning_vertex:VM,skinnormal_vertex:HM,specularmap_fragment:GM,specularmap_pars_fragment:WM,tonemapping_fragment:qM,tonemapping_pars_fragment:XM,transmission_fragment:YM,transmission_pars_fragment:ZM,uv_pars_fragment:JM,uv_pars_vertex:KM,uv_vertex:$M,worldpos_vertex:jM,background_vert:QM,background_frag:e5,backgroundCube_vert:t5,backgroundCube_frag:n5,cube_vert:i5,cube_frag:r5,depth_vert:a5,depth_frag:s5,distance_vert:o5,distance_frag:l5,equirect_vert:c5,equirect_frag:h5,linedashed_vert:u5,linedashed_frag:f5,meshbasic_vert:d5,meshbasic_frag:p5,meshlambert_vert:m5,meshlambert_frag:g5,meshmatcap_vert:y5,meshmatcap_frag:x5,meshnormal_vert:v5,meshnormal_frag:w5,meshphong_vert:_5,meshphong_frag:b5,meshphysical_vert:S5,meshphysical_frag:M5,meshtoon_vert:T5,meshtoon_frag:A5,points_vert:E5,points_frag:R5,shadow_vert:C5,shadow_frag:I5,sprite_vert:P5,sprite_frag:k5},nu=class extends xr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new zh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new io(5,5,5),a=new Ha({name:"CubemapFromEquirect",uniforms:al(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ki,blending:nl});a.uniforms.tEquirect.value=t;let s=new Ye(r,a),o=t.minFilter;return t.minFilter===Xa&&(t.minFilter=Mi),new _c(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}},cp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _c(1,10,null),this._boxMesh=new Ye(new io(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Es||e.mapping===lo?(this._cubemapMaterial===null&&(this._cubemapMaterial=yv(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gv(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let s=e.width>>t;e.viewport.set(0,0,s,s),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hp(n,e,t){return new nu(n,{minFilter:Xa,generateMipmaps:e,type:ua,colorSpace:jo,depthBuffer:t})}function Ac(n,e,t){return new Ha({name:n,uniforms:e,vertexShader:Lt.cube_vert,fragmentShader:t,side:Ki,blending:nl,depthTest:!1,depthWrite:!1})}function gv(n){return Ac(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yv(n){return Ac(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L5=256,xv=256,D5=512,Mg=class{constructor(e){this._cubeMapGenerator=new cp(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,s=Math.min(Math.max(sp(6/a),16),L5),o=Math.min(2*s,xv),l=2/o,c=2/s,h=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==s&&(i.dispose(),i=null),i===null&&(i=hp(s,!1,!1),i.texture.minFilter=Mi);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=N5());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=s>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Es||e.mapping===lo?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(sp(r),xv),D5);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hp(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function N5(){return Ac("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ja={basic:{uniforms:Fi([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:Fi([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:Fi([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:Fi([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:Fi([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new $t(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:Fi([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:Fi([We.points,We.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:Fi([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:Fi([We.common,We.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:Fi([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:Fi([We.sprite,We.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distance:{uniforms:Fi([We.common,We.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distance_vert,fragmentShader:Lt.distance_frag},shadow:{uniforms:Fi([We.lights,We.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Ja.physical={uniforms:Fi([Ja.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var op={r:0,b:0,g:0},U5=new Rt,Fv=new bt;Fv.set(-1,0,0,0,1,0,0,0,1);function z5(n,e,t,i,r,a){let s=new $t(0),o=r===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function w(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Es||x===lo||x===qh||x===Xh)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=e.get(E)}return E}function m(A){let E=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let T=A.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==T){let F=E.image;if(!(F&&(E.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;d===null&&(d=new Mg(n)),x.renderTarget=d.fromTexture(E,T,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(A){let E=!1,x=w(A);x===null?P(s,o):x&&x.isColor&&(P(x,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(A,E){let x=w(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ye(new io(1,1,1),new Ha({name:"BackgroundCubeMaterial",uniforms:al(Ja.backgroundCube.uniforms),vertexShader:Ja.backgroundCube.vertexShader,fragmentShader:Ja.backgroundCube.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,F,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(U5.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fv),c.material.toneMapped=Ft.getTransfer(x.colorSpace)!==sn,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ye(new Bh(2,2),new Ha({name:"BackgroundMaterial",uniforms:al(Ja.background.uniforms),vertexShader:Ja.background.vertexShader,fragmentShader:Ja.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(x.colorSpace)!==sn,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function P(A,E){A.getRGB(op,dg(n)),t.buffers.color.setClear(op.r,op.g,op.b,E,a)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return s},setClearColor:function(A,E=1){s.set(A),o=E,P(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,P(s,o)},render:g,addToRenderList:S,dispose:_}}function F5(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),a=r,s=!1;function o(O,Z,L,V,X){let ee=!1,$=f(O,V,L,Z);a!==$&&(a=$,c(a.object)),ee=p(O,V,L,X),ee&&d(O,V,L,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(ee||s)&&(s=!1,_(O,Z,L,V),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function f(O,Z,L,V){let X=V.wireframe===!0,ee=i[Z.id];ee===void 0&&(ee={},i[Z.id]=ee);let $=O.isInstancedMesh===!0?O.id:0,oe=ee[$];oe===void 0&&(oe={},ee[$]=oe);let J=oe[L.id];J===void 0&&(J={},oe[L.id]=J);let he=J[X];return he===void 0&&(he=u(l()),J[X]=he),he}function u(O){let Z=[],L=[],V=[];for(let X=0;X<t;X++)Z[X]=0,L[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:L,attributeDivisors:V,object:O,attributes:{},index:null}}function p(O,Z,L,V){let X=a.attributes,ee=Z.attributes,$=0,oe=L.getAttributes();for(let J in oe)if(oe[J].location>=0){let Ae=X[J],Ue=ee[J];if(Ue===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Ue=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Ue=O.instanceColor)),Ae===void 0||Ae.attribute!==Ue||Ue&&Ae.data!==Ue.data)return!0;$++}return a.attributesNum!==$||a.index!==V}function d(O,Z,L,V){let X={},ee=Z.attributes,$=0,oe=L.getAttributes();for(let J in oe)if(oe[J].location>=0){let Ae=ee[J];Ae===void 0&&(J==="instanceMatrix"&&O.instanceMatrix&&(Ae=O.instanceMatrix),J==="instanceColor"&&O.instanceColor&&(Ae=O.instanceColor));let Ue={};Ue.attribute=Ae,Ae&&Ae.data&&(Ue.data=Ae.data),X[J]=Ue,$++}a.attributes=X,a.attributesNum=$,a.index=V}function w(){let O=a.newAttributes;for(let Z=0,L=O.length;Z<L;Z++)O[Z]=0}function m(O){g(O,0)}function g(O,Z){let L=a.newAttributes,V=a.enabledAttributes,X=a.attributeDivisors;L[O]=1,V[O]===0&&(n.enableVertexAttribArray(O),V[O]=1),X[O]!==Z&&(n.vertexAttribDivisor(O,Z),X[O]=Z)}function S(){let O=a.newAttributes,Z=a.enabledAttributes;for(let L=0,V=Z.length;L<V;L++)Z[L]!==O[L]&&(n.disableVertexAttribArray(L),Z[L]=0)}function P(O,Z,L,V,X,ee,$){$===!0?n.vertexAttribIPointer(O,Z,L,X,ee):n.vertexAttribPointer(O,Z,L,V,X,ee)}function _(O,Z,L,V){w();let X=V.attributes,ee=L.getAttributes(),$=Z.defaultAttributeValues;for(let oe in ee){let J=ee[oe];if(J.location>=0){let he=X[oe];if(he===void 0&&(oe==="instanceMatrix"&&O.instanceMatrix&&(he=O.instanceMatrix),oe==="instanceColor"&&O.instanceColor&&(he=O.instanceColor)),he!==void 0){let Ae=he.normalized,Ue=he.itemSize,vt=e.get(he);if(vt===void 0)continue;let ae=vt.buffer,Ee=vt.type,Je=vt.bytesPerElement,Be=Ee===n.INT||Ee===n.UNSIGNED_INT||he.gpuType===Md;if(he.isInterleavedBufferAttribute){let Se=he.data,ft=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Un=he.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let ht=0;ht<J.locationSize;ht++)g(J.location+ht,Se.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ht=0;ht<J.locationSize;ht++)m(J.location+ht);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let ht=0;ht<J.locationSize;ht++)P(J.location+ht,Ue/J.locationSize,Ee,Ae,ft*Je,(Un+Ue/J.locationSize*ht)*Je,Be)}else{if(he.isInstancedBufferAttribute){for(let Se=0;Se<J.locationSize;Se++)g(J.location+Se,he.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Se=0;Se<J.locationSize;Se++)m(J.location+Se);n.bindBuffer(n.ARRAY_BUFFER,ae);for(let Se=0;Se<J.locationSize;Se++)P(J.location+Se,Ue/J.locationSize,Ee,Ae,Ue*Je,Ue/J.locationSize*Se*Je,Be)}}else if($!==void 0){let Ae=$[oe];if(Ae!==void 0)switch(Ae.length){case 2:n.vertexAttrib2fv(J.location,Ae);break;case 3:n.vertexAttrib3fv(J.location,Ae);break;case 4:n.vertexAttrib4fv(J.location,Ae);break;default:n.vertexAttrib1fv(J.location,Ae)}}}}S()}function A(){F();for(let O in i){let Z=i[O];for(let L in Z){let V=Z[L];for(let X in V){let ee=V[X];for(let $ in ee)h(ee[$].object),delete ee[$];delete V[X]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;let Z=i[O.id];for(let L in Z){let V=Z[L];for(let X in V){let ee=V[X];for(let $ in ee)h(ee[$].object),delete ee[$];delete V[X]}}delete i[O.id]}function x(O){for(let Z in i){let L=i[Z];for(let V in L){let X=L[V];if(X[O.id]===void 0)continue;let ee=X[O.id];for(let $ in ee)h(ee[$].object),delete ee[$];delete X[O.id]}}}function T(O){for(let Z in i){let L=i[Z],V=O.isInstancedMesh===!0?O.id:0,X=L[V];if(X!==void 0){for(let ee in X){let $=X[ee];for(let oe in $)h($[oe].object),delete $[oe];delete X[ee]}delete L[V],Object.keys(L).length===0&&delete i[Z]}}}function F(){N(),s=!0,a!==r&&(a=r,c(a.object))}function N(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:w,enableAttribute:m,disableUnusedAttributes:S}}function O5(n,e,t){let i;function r(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function B5(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(x){return!(x!==_r&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===ua&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==wr&&x!==sr&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(_t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&_t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&_t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:w,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:_,maxSamples:A,samples:E}}function V5(n){let e=this,t=null,i=0,r=!1,a=!1,s=new ca,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||r;return r=u,i=f.length,p},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,w=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||d===null||d.length===0||a&&!m)a?h(null):c();else{let S=a?0:i,P=S*4,_=g.clippingState||null;l.value=_,_=h(d,u,P,p);for(let A=0;A!==P;++A)_[A]=t[A];g.clippingState=_,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,d){let w=f!==null?f.length:0,m=null;if(w!==0){if(m=l.value,d!==!0||m===null){let g=p+w*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<g)&&(m=new Float32Array(g));for(let P=0,_=p;P!==w;++P,_+=4)s.copy(f[P]).applyMatrix4(S,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,m}}var vv=256,H5=3,G5=20,Ov=256,Bv=16,W5=3,q5=new G,X5=new $t,up=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cp(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){let{size:s=256,position:o=q5}=a,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,w=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(e.background=l.getClearColor(X5));let m=new _c(i,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,e.background=w,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vv,sp(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===lo?this._setSize(e.image.length===0?vv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=hp(e,!1,!1),i=Math.log2(e)-H5;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hp(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Y5(),this._integrationMaterial=Z5());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/Bv);for(let s=0;s<=i;s++){let o=n.lodToRoughness(s,i);if(s>i-W5)a.roughness.value=o,this._cubeMapGenerator.render(e,s,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ov*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,s,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=J5());let i=this._blurMaterial,r=i.uniforms,a=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function Y5(){return Ac("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ov}u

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
	`)}function Z5(){return Ac("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bv}},`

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
	`)}function J5(){return Ac("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G5}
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
	`)}function K5(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?s(u):a(u)}function a(u){if(u&&u.isTexture){let p=u.mapping;if(p===qh||p===Xh)if(e.has(u)){let d=e.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let w=new nu(d.height);return w.fromEquirectangularTexture(n,u),e.set(u,w),u.addEventListener("dispose",c),o(w.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===qh||p===Xh,w=p===Es||p===lo;if(d||w){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new up(n)),m=d?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let S=u.image;return d&&S&&S.height>0||w&&S&&l(S)?(i===null&&(i=new up(n)),m=d?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===qh?u.mapping=Es:p===Xh&&(u.mapping=lo),u}function l(u){let p=0,d=6;for(let w=0;w<d;w++)u[w]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function $5(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&za("WebGLRenderer: "+i+" extension not supported."),r}}}function j5(n,e,t,i){let r={},a=new WeakMap,s=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id],s.unregister(d);let w=a.get(d);w&&(e.remove(w),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,w){return r[w.id]!==void 0||(w.addEventListener("dispose",o),r[w.id]=new WeakRef(w),s.register(w,w.id,w),t.memory.geometries++),w}function h(d){let w=d.attributes;for(let m in w)e.update(w[m],n.ARRAY_BUFFER)}function f(d){let w=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let S=w!==null?w.count:m.count-1,P=m.count>=65535?yc:gc,_=new P(Math.ceil(S/3)*6,1),A=_.array;if(w!==null){let x=w.array;g=w.version;for(let T=0,F=0;T<S;T+=3){let N=x[T+0],O=x[T+1],Z=x[T+2];A[F++]=N,A[F++]=O,A[F++]=O,A[F++]=Z,A[F++]=Z,A[F++]=N}}else{g=m.version;for(let x=0,T=0;x<S;x+=3){let F=x+0,N=x+1,O=x+2;A[T++]=F,A[T++]=N,A[T++]=N,A[T++]=O,A[T++]=O,A[T++]=F}}_.version=g;let E=a.get(d);E&&e.remove(E),a.set(d,_)}function u(d){let w=a.get(d);if(w){let m=d.index;m!==null&&w.version<m.version&&f(d)}else f(d);return a.get(d)}function p(){for(let d in r){let w=r[d].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Q5(n,e,t){let i;function r(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,u){n.drawElements(i,u,a,f*s),t.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,a,f*s,p),t.update(u,i,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,f,0,p);let w=0;for(let m=0;m<p;m++)w+=u[m];t.update(w,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function eT(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:dt("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function tT(n,e,t){let i=new WeakMap,r=new yn;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],P=0;p===!0&&(P=1),d===!0&&(P=2),w===!0&&(P=3);let _=o.attributes.position.count*P,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*A*4*f),x=new Lh(E,_,A,f);x.type=sr,x.needsUpdate=!0;let T=P*4;for(let N=0;N<f;N++){let O=m[N],Z=g[N],L=S[N],V=_*A*4*N;for(let X=0;X<O.count;X++){let ee=X*T;p===!0&&(r.fromBufferAttribute(O,X),E[V+ee+0]=r.x,E[V+ee+1]=r.y,E[V+ee+2]=r.z,E[V+ee+3]=0),d===!0&&(r.fromBufferAttribute(Z,X),E[V+ee+4]=r.x,E[V+ee+5]=r.y,E[V+ee+6]=r.z,E[V+ee+7]=0),w===!0&&(r.fromBufferAttribute(L,X),E[V+ee+8]=r.x,E[V+ee+9]=r.y,E[V+ee+10]=r.z,E[V+ee+11]=L.itemSize===4?r.w:1)}}u={count:f,texture:x,size:new kt(_,A)},i.set(o,u),o.addEventListener("dispose",F)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let p=0;for(let w=0;w<c.length;w++)p+=c[w];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:a}}function nT(n,e,t,i,r){let a=new WeakMap;function s(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(a.get(u)!==h&&(e.update(u),a.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;a.get(p)!==h&&(p.update(),a.set(p,h))}return u}function o(){a=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:s,dispose:o}}var iT={[q0]:"LINEAR_TONE_MAPPING",[X0]:"REINHARD_TONE_MAPPING",[Y0]:"CINEON_TONE_MAPPING",[Z0]:"ACES_FILMIC_TONE_MAPPING",[K0]:"AGX_TONE_MAPPING",[$0]:"NEUTRAL_TONE_MAPPING",[J0]:"CUSTOM_TONE_MAPPING"};function rT(n,e,t,i,r,a){let s=new xr(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pi;h.setAttribute("position",new Ui([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ui([0,2,0,0,2,0],2));let f=new Ga({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ye(h,f),p=new wd(-1,1,1,-1,0,1),d=null,w=null,m=!1,g,S=null,P=[],_=!1,A=performance.now();this.setSize=function(E,x){s.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let T=0;T<P.length;T++){let F=P[T];F.setSize&&F.setSize(E,x)}},this.setEffects=function(E){P=E,_=P.length>0&&P[0].isRenderPass===!0;let x=s.width,T=s.height;P.length>0&&o===null&&(o=new xr(x,T,{type:ua,depthBuffer:!1,stencilBuffer:!1}),l=new xr(x,T,{type:ua,depthBuffer:!1,stencilBuffer:!1}));let F=r===!0&&P.some(N=>N.needsDepthTexture===!0);F!==(s.depthTexture!==null)&&(F===!0&&c===null&&(c=new As(x,T),a===!0&&(c.format=Ya,c.type=rl)),s.dispose(),s.depthTexture=F?c:null,s.resolveDepthBuffer=F,s.storeMultisampledDepthBuffer=F);for(let N=0;N<P.length;N++){let O=P[N];O.setSize&&O.setSize(x,T),F&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===qa&&P.length===0)return!1;if(S=x,x!==null){let T=x.width,F=x.height;(s.width!==T||s.height!==F)&&this.setSize(T,F)}return _===!1&&E.setRenderTarget(s),g=E.toneMapping,E.toneMapping=qa,!0},this.hasRenderPass=function(){return _},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),T=(x-A)/1e3;A=x;let F=s,N=o;for(let O=0;O<P.length;O++){let Z=P[O];Z.enabled!==!1&&(Z.render(E,N,F,T),Z.needsSwap!==!1&&(F=N,N=N===o?l:o))}if(d!==E.outputColorSpace||w!==E.toneMapping){d=E.outputColorSpace,w=E.toneMapping,f.defines={},Ft.getTransfer(d)===sn&&(f.defines.SRGB_TRANSFER="");let O=iT[w];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=F.texture,E.setRenderTarget(S),E.render(u,p),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Vv=new Ti,Hv=new As(1,1),Gv=new Fh(1),Wv=new Lh,qv=new sd,Xv=new zh,wv=[],_v=[],bv=new Float32Array(16),Sv=new Float32Array(9),Mv=new Float32Array(4);function Ec(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,a=wv[r];if(a===void 0&&(a=new Float32Array(r),wv[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function oi(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function li(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dp(n,e){let t=_v[e];t===void 0&&(t=new Int32Array(e),_v[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function aT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;n.uniform2fv(this.addr,e),li(t,e)}}function oT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(oi(t,e))return;n.uniform3fv(this.addr,e),li(t,e)}}function lT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;n.uniform4fv(this.addr,e),li(t,e)}}function cT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(oi(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),li(t,e)}else{if(oi(t,i))return;Mv.set(i),n.uniformMatrix2fv(this.addr,!1,Mv),li(t,i)}}function hT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(oi(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),li(t,e)}else{if(oi(t,i))return;Sv.set(i),n.uniformMatrix3fv(this.addr,!1,Sv),li(t,i)}}function uT(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(oi(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),li(t,e)}else{if(oi(t,i))return;bv.set(i),n.uniformMatrix4fv(this.addr,!1,bv),li(t,i)}}function fT(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function dT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;n.uniform2iv(this.addr,e),li(t,e)}}function pT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(oi(t,e))return;n.uniform3iv(this.addr,e),li(t,e)}}function mT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;n.uniform4iv(this.addr,e),li(t,e)}}function gT(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(oi(t,e))return;n.uniform2uiv(this.addr,e),li(t,e)}}function xT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(oi(t,e))return;n.uniform3uiv(this.addr,e),li(t,e)}}function vT(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(oi(t,e))return;n.uniform4uiv(this.addr,e),li(t,e)}}function pp(n){return n.version===0&&(n.compareFunction=hg,n.needsUpdate=!0),n}function wT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?a=pp(Hv):a=Vv,t.setTexture2D(e||a,r)}function _T(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||qv,r)}function bT(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=pp(Gv):a=Xv,t.setTextureCube(e||a,r)}function ST(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Wv,r)}function MT(n){switch(n){case 5126:return aT;case 35664:return sT;case 35665:return oT;case 35666:return lT;case 35674:return cT;case 35675:return hT;case 35676:return uT;case 5124:case 35670:return fT;case 35667:case 35671:return dT;case 35668:case 35672:return pT;case 35669:case 35673:return mT;case 5125:return gT;case 36294:return yT;case 36295:return xT;case 36296:return vT;case 35678:case 36198:case 36298:case 36306:case 35682:return wT;case 35679:case 36299:case 36307:return _T;case 35680:case 36300:case 36308:case 36293:return bT;case 36289:case 36303:case 36311:case 36292:return ST}}function TT(n,e){n.uniform1fv(this.addr,e)}function AT(n,e){let t=Ec(e,this.size,2);n.uniform2fv(this.addr,t)}function ET(n,e){let t=Ec(e,this.size,3);n.uniform3fv(this.addr,t)}function RT(n,e){let t=Ec(e,this.size,4);n.uniform4fv(this.addr,t)}function CT(n,e){let t=Ec(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function IT(n,e){let t=Ec(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function PT(n,e){let t=Ec(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kT(n,e){n.uniform1iv(this.addr,e)}function LT(n,e){n.uniform2iv(this.addr,e)}function DT(n,e){n.uniform3iv(this.addr,e)}function NT(n,e){n.uniform4iv(this.addr,e)}function UT(n,e){n.uniform1uiv(this.addr,e)}function zT(n,e){n.uniform2uiv(this.addr,e)}function FT(n,e){n.uniform3uiv(this.addr,e)}function OT(n,e){n.uniform4uiv(this.addr,e)}function BT(n,e,t){let i=this.cache,r=e.length,a=dp(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=pp(Hv):s=Vv;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function VT(n,e,t){let i=this.cache,r=e.length,a=dp(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||qv,a[s])}function HT(n,e,t){let i=this.cache,r=e.length,a=dp(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));let s;this.type===n.SAMPLER_CUBE_SHADOW?s=pp(Gv):s=Xv;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||s,a[o])}function GT(n,e,t){let i=this.cache,r=e.length,a=dp(t,r);oi(i,a)||(n.uniform1iv(this.addr,a),li(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Wv,a[s])}function WT(n){switch(n){case 5126:return TT;case 35664:return AT;case 35665:return ET;case 35666:return RT;case 35674:return CT;case 35675:return IT;case 35676:return PT;case 5124:case 35670:return kT;case 35667:case 35671:return LT;case 35668:case 35672:return DT;case 35669:case 35673:return NT;case 5125:return UT;case 36294:return zT;case 36295:return FT;case 36296:return OT;case 35678:case 36198:case 36298:case 36306:case 35682:return BT;case 35679:case 36299:case 36307:return VT;case 35680:case 36300:case 36308:case 36293:return HT;case 36289:case 36303:case 36311:case 36292:return GT}}var Tg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=MT(t.type)}},Ag=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WT(t.type)}},Eg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,s=r.length;a!==s;++a){let o=r[a];o.setValue(e,t[o.id],i)}}},bg=/(\w+)(\])?(\[|\.)?/g;function Tv(n,e){n.seq.push(e),n.map[e.id]=e}function qT(n,e,t){let i=n.name,r=i.length;for(bg.lastIndex=0;;){let a=bg.exec(i),s=bg.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){Tv(t,c===void 0?new Tg(o,n,e):new Ag(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new Eg(o),Tv(t,f)),t=f}}}var Tc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);qT(o,l,this)}let r=[],a=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let s=e[r];s.id in t&&i.push(s)}return i}};function Av(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var XT=37297,YT=0;function ZT(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){let o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}var Ev=new bt;function JT(n){Ft._getMatrix(Ev,Ft.workingColorSpace,n);let e=`mat3( ${Ev.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case Ih:return[e,"LinearTransferOETF"];case sn:return[e,"sRGBTransferOETF"];default:return _t("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rv(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let s=/ERROR: 0:(\d+)/.exec(a);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+ZT(n.getShaderSource(e),o)}else return a}function KT(n,e){let t=JT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $T={[q0]:"Linear",[X0]:"Reinhard",[Y0]:"Cineon",[Z0]:"ACESFilmic",[K0]:"AgX",[$0]:"Neutral",[J0]:"Custom"};function jT(n,e){let t=$T[e];return t===void 0?(_t("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lp=new G;function QT(){Ft.getLuminanceCoefficients(lp);let n=lp.x.toFixed(4),e=lp.y.toFixed(4),t=lp.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tu).join(`
`)}function tA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function nA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let a=n.getActiveAttrib(e,r),s=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function tu(n){return n!==""}function Cv(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Iv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var iA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rg(n){return n.replace(iA,rA)}function rA(n,e){let t=Lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rg(t)}var aA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pv(n){return n.replace(aA,sA)}function sA(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function kv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var oA={[Wh]:"SHADOWMAP_TYPE_PCF",[bc]:"SHADOWMAP_TYPE_VSM"};function lA(n){return oA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cA={[lo]:"ENVMAP_MODE_REFRACTION"};function hA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uA={[W0]:"ENVMAP_BLENDING_MULTIPLY",[Kx]:"ENVMAP_BLENDING_MIX",[$x]:"ENVMAP_BLENDING_ADD"};function fA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uA[n.combine]||"ENVMAP_BLENDING_NONE"}function dA(n,e,t,i){let r=n.getContext(),a=t.defines,s=t.vertexShader,o=t.fragmentShader,l=lA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hA(t),f=fA(t),u=eA(t),p=tA(a),d=r.createProgram(),w,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(tu).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(tu).join(`
`),m.length>0&&(m+=`
`)):(w=[kv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tu).join(`
`),m=[kv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qa?"#define TONE_MAPPING":"",t.toneMapping!==qa?Lt.tonemapping_pars_fragment:"",t.toneMapping!==qa?jT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,KT("linearToOutputTexel",t.outputColorSpace),QT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(tu).join(`
`)),s=Rg(s),s=Cv(s,t),s=Iv(s,t),o=Rg(o),o=Cv(o,t),o=Iv(o,t),s=Pv(s),o=Pv(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,w=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",t.glslVersion===Rs?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=g+w+s,P=g+m+o,_=Av(r,r.VERTEX_SHADER,S),A=Av(r,r.FRAGMENT_SHADER,P);r.attachShader(d,_),r.attachShader(d,A),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function E(N){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(d)||"",Z=r.getShaderInfoLog(_)||"",L=r.getShaderInfoLog(A)||"",V=O.trim(),X=Z.trim(),ee=L.trim(),$=!0,oe=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,_,A);else{let J=Rv(r,_,"vertex"),he=Rv(r,A,"fragment");dt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+V+`
`+J+`
`+he)}else V!==""?_t("WebGLProgram: Program Info Log:",V):(X===""||ee==="")&&(oe=!1);oe&&(N.diagnostics={runnable:$,programLog:V,vertexShader:{log:X,prefix:w},fragmentShader:{log:ee,prefix:m}})}r.deleteShader(_),r.deleteShader(A),x=new Tc(r,d),T=nA(r,d)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(d,XT)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=YT++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=A,this}var pA=0,Cg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ig(e),t.set(e,i)),i}},Ig=class{constructor(e){this.id=pA++,this.code=e,this.usedTimes=0}};function mA(n){return n===co||n===$h||n===jh}function gA(n,e,t,i,r,a){let s=new Ba,o=new Cg,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,T,F,N,O,Z){let L=N.fog,V=O.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=e.get(x.envMap||X,ee),oe=u[x.type],J=i.precision;x.precision!==null&&(J=i.getMaxPrecision(x.precision),J!==x.precision&&_t("WebGLProgram.getParameters:",x.precision,"not supported, using",J,"instead."));let he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ae=he!==void 0?he.length:0,Ue=0;V.morphAttributes.position!==void 0&&(Ue=1),V.morphAttributes.normal!==void 0&&(Ue=2),V.morphAttributes.color!==void 0&&(Ue=3);let vt,ae,Ee,Je;if(oe){let He=Ja[oe];vt=He.vertexShader,ae=He.fragmentShader}else{vt=x.vertexShader,ae=x.fragmentShader;let He=o.getVertexShaderStage(x),Pt=o.getFragmentShaderStage(x);o.update(x,He,Pt),Ee=He.id,Je=Pt.id}let Be=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),ft=O.isInstancedMesh===!0,Un=O.isBatchedMesh===!0,ht=!!x.map,jt=!!x.matcap,fn=!!$,Vt=fn&&$.isPMREMTexture===!0,bi=!!x.aoMap,zn=!!x.lightMap,Dr=!!x.bumpMap&&x.wireframe===!1,Tn=!!x.normalMap,na=!!x.displacementMap,Si=!!x.emissiveMap,pr=!!x.metalnessMap,Nr=!!x.roughnessMap,Ur=x.anisotropy>0,q=x.clearcoat>0,zr=x.diffuseRoughness>0,An=x.dispersion>0,En=x.retroreflectivity>0,Ie=x.iridescence>0,ai=x.sheen>0,mt=x.transmission>0,Mt=Ur&&!!x.anisotropyMap,D=q&&!!x.clearcoatMap,R=q&&!!x.clearcoatNormalMap,j=q&&!!x.clearcoatRoughnessMap,ye=zr&&!!x.diffuseRoughnessMap,fe=Ie&&!!x.iridescenceMap,Re=Ie&&!!x.iridescenceThicknessMap,Pe=ai&&!!x.sheenColorMap,le=ai&&!!x.sheenRoughnessMap,ce=!!x.specularMap,Ce=!!x.specularColorMap,$e=!!x.specularIntensityMap,z=mt&&!!x.transmissionMap,se=mt&&!!x.thicknessMap,xe=!!x.gradientMap,Me=!!x.alphaMap,Fe=x.alphaTest>0,Ve=!!x.alphaHash,gt=!!x.extensions,ve=qa;x.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ve=n.toneMapping);let It=Vt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,it={shaderID:oe,shaderType:x.type,shaderName:x.name,vertexShader:vt,fragmentShader:ae,defines:x.defines,customVertexShaderID:Ee,customFragmentShaderID:Je,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:J,batching:Un,batchingColor:Un&&O._colorsTexture!==null,instancing:ft,instancingColor:ft&&O.instanceColor!==null,instancingMorph:ft&&O.morphTexture!==null,outputColorSpace:Be===null?n.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ht,matcap:jt,envMap:fn,envMapMode:fn&&$.mapping,envMapPMREM:Vt,envMapMaxLod:Vt?It.length-1:null,envMapSize:Vt?It[0].width:null,aoMap:bi,lightMap:zn,bumpMap:Dr,normalMap:Tn,displacementMap:na,emissiveMap:Si,normalMapObjectSpace:Tn&&x.normalMapType===ev,normalMapTangentSpace:Tn&&x.normalMapType===og,packedNormalMap:Tn&&x.normalMapType===og&&mA(x.normalMap.format),metalnessMap:pr,roughnessMap:Nr,anisotropy:Ur,anisotropyMap:Mt,clearcoat:q,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:j,diffuseRoughness:zr,diffuseRoughnessMap:ye,dispersion:An,retroreflection:En,iridescence:Ie,iridescenceMap:fe,iridescenceThicknessMap:Re,sheen:ai,sheenColorMap:Pe,sheenRoughnessMap:le,specularMap:ce,specularColorMap:Ce,specularIntensityMap:$e,transmission:mt,transmissionMap:z,thicknessMap:se,gradientMap:xe,opaque:x.transparent===!1&&x.blending===Sc&&x.alphaToCoverage===!1,alphaMap:Me,alphaTest:Fe,alphaHash:Ve,combine:x.combine,mapUv:ht&&p(x.map.channel),aoMapUv:bi&&p(x.aoMap.channel),lightMapUv:zn&&p(x.lightMap.channel),bumpMapUv:Dr&&p(x.bumpMap.channel),normalMapUv:Tn&&p(x.normalMap.channel),displacementMapUv:na&&p(x.displacementMap.channel),emissiveMapUv:Si&&p(x.emissiveMap.channel),metalnessMapUv:pr&&p(x.metalnessMap.channel),roughnessMapUv:Nr&&p(x.roughnessMap.channel),anisotropyMapUv:Mt&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:le&&p(x.sheenRoughnessMap.channel),specularMapUv:ce&&p(x.specularMap.channel),specularColorMapUv:Ce&&p(x.specularColorMap.channel),specularIntensityMapUv:$e&&p(x.specularIntensityMap.channel),transmissionMapUv:z&&p(x.transmissionMap.channel),thicknessMapUv:se&&p(x.thicknessMap.channel),alphaMapUv:Me&&p(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Tn||Ur),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(ht||Me),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&Tn===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ue,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(He=>He.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:ht&&x.map.isVideoTexture===!0&&Ft.getTransfer(x.map.colorSpace)===sn,decodeVideoTextureEmissive:Si&&x.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(x.emissiveMap.colorSpace)===sn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===zi,flipSided:x.side===Ki,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:gt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&x.extensions.multiDraw===!0||Un)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return it.vertexUv1s=l.has(1),it.vertexUv2s=l.has(2),it.vertexUv3s=l.has(3),l.clear(),it}function w(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)T.push(F),T.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){s.disableAll(),T.instancing&&s.enable(0),T.instancingColor&&s.enable(1),T.instancingMorph&&s.enable(2),T.matcap&&s.enable(3),T.envMap&&s.enable(4),T.normalMapObjectSpace&&s.enable(5),T.normalMapTangentSpace&&s.enable(6),T.clearcoat&&s.enable(7),T.iridescence&&s.enable(8),T.alphaTest&&s.enable(9),T.vertexColors&&s.enable(10),T.vertexAlphas&&s.enable(11),T.vertexUv1s&&s.enable(12),T.vertexUv2s&&s.enable(13),T.vertexUv3s&&s.enable(14),T.vertexTangents&&s.enable(15),T.anisotropy&&s.enable(16),T.alphaHash&&s.enable(17),T.batching&&s.enable(18),T.dispersion&&s.enable(19),T.retroreflection&&s.enable(24),T.diffuseRoughness&&s.enable(25),T.batchingColor&&s.enable(20),T.gradientMap&&s.enable(21),T.packedNormalMap&&s.enable(22),T.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),T.fog&&s.enable(0),T.useFog&&s.enable(1),T.flatShading&&s.enable(2),T.logarithmicDepthBuffer&&s.enable(3),T.reversedDepthBuffer&&s.enable(4),T.skinning&&s.enable(5),T.morphTargets&&s.enable(6),T.morphNormals&&s.enable(7),T.morphColors&&s.enable(8),T.premultipliedAlpha&&s.enable(9),T.shadowMapEnabled&&s.enable(10),T.doubleSided&&s.enable(11),T.flipSided&&s.enable(12),T.useDepthPacking&&s.enable(13),T.dithering&&s.enable(14),T.transmission&&s.enable(15),T.sheen&&s.enable(16),T.opaque&&s.enable(17),T.pointsUvs&&s.enable(18),T.decodeVideoTexture&&s.enable(19),T.decodeVideoTextureEmissive&&s.enable(20),T.alphaToCoverage&&s.enable(21),T.numLightProbeGrids>0&&s.enable(22),T.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function S(x){let T=u[x.type],F;if(T){let N=Ja[T];F=dv.clone(N.uniforms)}else F=x.uniforms;return F}function P(x,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new dA(n,T,x,r),c.push(F),h.set(T,F)),F}function _(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function E(){o.dispose()}return{getParameters:d,getProgramCacheKey:w,getUniforms:S,acquireProgram:P,releaseProgram:_,releaseShaderCache:A,programs:c,dispose:E}}function yA(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function xA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Lv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dv(){let n=[],e=0,t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,w,m,g){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:d,materialVariant:s(u),groupOrder:w,renderOrder:u.renderOrder,z:m,group:g},n[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=d,S.materialVariant=s(u),S.groupOrder=w,S.renderOrder=u.renderOrder,S.z=m,S.group=g),e++,S}function l(u,p,d,w,m,g,S){S.reversedDepth===!0&&(m=-m);let P=o(u,p,d,w,m,g);d.transmission>0?i.push(P):d.transparent===!0?r.push(P):t.push(P)}function c(u,p,d,w,m,g){let S=o(u,p,d,w,m,g);d.transmission>0?i.unshift(S):d.transparent===!0?r.unshift(S):t.unshift(S)}function h(u,p){t.length>1&&t.sort(u||xA),i.length>1&&i.sort(p||Lv),r.length>1&&r.sort(p||Lv)}function f(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:l,unshift:c,finish:f,sort:h}}function vA(){let n=new WeakMap;function e(i,r){let a=n.get(i),s;return a===void 0?(s=new Dv,n.set(i,[s])):r>=a.length?(s=new Dv,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function wA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new $t};break;case"SpotLight":t={position:new G,direction:new G,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new $t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":t={color:new $t,position:new G,halfWidth:new G,halfHeight:new G};break}return n[e.id]=t,t}}}function _A(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bA=0;function SA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function MA(n){let e=new wA,t=_A(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new G,a=new Rt,s=new Rt;function o(c){let h=0,f=0,u=0,p=0,d=0,w=0,m=0,g=0,S=0,P=0,_=0,A=0,E=0,x=0,T=0,F=0;c.sort(SA);for(let O=0,Z=c.length;O<Z;O++){let L=c[O],V=L.color,X=L.intensity,ee=L.distance,$=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===co?$=L.shadow.map.texture:$=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*X,f+=V.g*X,u+=V.b*X;else if(L.isSunLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[d]=he,i.sunShadowMap[d]=$;let Ae=J.getViewportCount();for(let Ue=0;Ue<Ae;Ue++)i.sunShadowMatrix[w+Ue]=J.getMatrix(Ue),i.sunShadowCascade[w+Ue]=J._cascadeData[Ue];w+=Ae,d++}i.sun[p]=oe,p++}else if(L.isDirectionalLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,i.directionalShadow[m]=he,i.directionalShadowMap[m]=$,i.directionalShadowMatrix[m]=L.shadow.matrix,A++}i.directional[m]=oe,m++}else if(L.isSpotLight){let oe=e.get(L);oe.position.setFromMatrixPosition(L.matrixWorld),oe.color.copy(V).multiplyScalar(X),oe.distance=ee,oe.coneCos=Math.cos(L.angle),oe.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),oe.decay=L.decay,i.spot[S]=oe;let J=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,J.updateMatrices(L),L.castShadow&&F++),i.spotLightMatrix[S]=J.matrix,L.castShadow){let he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,i.spotShadow[S]=he,i.spotShadowMap[S]=$,x++}S++}else if(L.isRectAreaLight){let oe=e.get(L);oe.color.copy(V).multiplyScalar(X),oe.halfWidth.set(L.width*.5,0,0),oe.halfHeight.set(0,L.height*.5,0),i.rectArea[P]=oe,P++}else if(L.isPointLight){let oe=e.get(L);if(oe.color.copy(L.color).multiplyScalar(L.intensity),oe.distance=L.distance,oe.decay=L.decay,L.castShadow){let J=L.shadow,he=t.get(L);he.shadowIntensity=J.intensity,he.shadowBias=J.bias,he.shadowNormalBias=J.normalBias,he.shadowRadius=J.radius,he.shadowMapSize=J.mapSize,he.shadowCameraNear=J.camera.near,he.shadowCameraFar=J.camera.far,i.pointShadow[g]=he,i.pointShadowMap[g]=$,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=oe,g++}else if(L.isHemisphereLight){let oe=e.get(L);oe.skyColor.copy(L.color).multiplyScalar(X),oe.groundColor.copy(L.groundColor).multiplyScalar(X),i.hemi[_]=oe,_++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=We.LTC_FLOAT_1,i.rectAreaLTC2=We.LTC_FLOAT_2):(i.rectAreaLTC1=We.LTC_HALF_1,i.rectAreaLTC2=We.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let N=i.hash;(N.sunLength!==p||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==S||N.rectAreaLength!==P||N.hemiLength!==_||N.numSunShadows!==d||N.numDirectionalShadows!==A||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==T)&&(i.sun.length=p,i.directional.length=m,i.spot.length=S,i.rectArea.length=P,i.point.length=g,i.hemi.length=_,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=w,i.sunShadowCascade.length=w,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-F,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=F,N.sunLength=p,N.directionalLength=m,N.pointLength=g,N.spotLength=S,N.rectAreaLength=P,N.hemiLength=_,N.numSunShadows=d,N.numDirectionalShadows=A,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=T,i.version=bA++)}function l(c,h){let f=0,u=0,p=0,d=0,w=0,m=0,g=h.matrixWorldInverse;for(let S=0,P=c.length;S<P;S++){let _=c[S];if(_.isSunLight){let A=i.sun[f];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let A=i.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),u++}else if(_.isSpotLight){let A=i.spot[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let A=i.rectArea[w];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),s.identity(),a.copy(_.matrixWorld),a.premultiply(g),s.extractRotation(a),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(s),A.halfHeight.applyMatrix4(s),w++}else if(_.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let A=i.hemi[m];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Nv(n){let e=new MA(n),t=[],i=[],r=[];function a(f){h.camera=f,t.length=0,i.length=0,r.length=0}function s(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function TA(n){let e=new WeakMap;function t(r,a=0){let s=e.get(r),o;return s===void 0?(o=new Nv(n),e.set(r,[o])):a>=s.length?(o=new Nv(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var AA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,EA=`uniform sampler2D shadow_pass;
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
}`,RA=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],CA=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Uv=new Rt,eu=new G,Sg=new G;function IA(n,e,t){let i=new tl,r=new kt,a=new kt,s=new yn,o=new ld,l=new cd,c={},h=t.maxTextureSize,f={[oo]:Ki,[Ki]:oo,[zi]:zi},u=new Ha({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:AA,fragmentShader:EA}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new pi;d.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new Ye(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wh;let g=this.type;this.render=function(E,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===Px&&(_t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wh);let F=n.getRenderTarget(),N=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(nl),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let L=g!==this.type;L&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=E.length;V<X;V++){let ee=E[V],$=ee.shadow;if($===void 0){_t("WebGLShadowMap:",ee,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let oe=$.getFrameExtents();r.multiply(oe),a.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(a.x=Math.floor(h/oe.x),r.x=a.x*oe.x,$.mapSize.x=a.x),r.y>h&&(a.y=Math.floor(h/oe.y),r.y=a.y*oe.y,$.mapSize.y=a.y));let J=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=J,$.map===null||L===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===bc){if(ee.isPointLight){_t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new xr(r.x,r.y,{format:co,type:ua,minFilter:Mi,magFilter:Mi,generateMipmaps:!1}),$.map.texture.name=ee.name+".shadowMap",$.map.depthTexture=new As(r.x,r.y,sr),$.map.depthTexture.name=ee.name+".shadowMapDepth",$.map.depthTexture.format=Fa,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=kn,$.map.depthTexture.magFilter=kn}else ee.isPointLight?($.map=new nu(r.x),$.map.depthTexture=new Fh(r.x,ha)):($.map=new xr(r.x,r.y),$.map.depthTexture=new As(r.x,r.y,ha)),$.map.depthTexture.name=ee.name+".shadowMap",$.map.depthTexture.format=Fa,this.type===Wh?($.map.depthTexture.compareFunction=J?cg:lg,$.map.depthTexture.minFilter=Mi,$.map.depthTexture.magFilter=Mi):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=kn,$.map.depthTexture.magFilter=kn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let he=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ee.isPointLight!==!0&&$.updateMatrices(ee,T);let Ae=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let Ue=0;Ue<he;Ue++){let vt=$.getCamera(Ue);if(ee.isPointLight){let ae=$.camera,Ee=$.matrix,Je=ee.distance||ae.far;Je!==ae.far&&(ae.far=Je,ae.updateProjectionMatrix()),eu.setFromMatrixPosition(ee.matrixWorld),ae.position.copy(eu),Sg.copy(ae.position),Sg.add(RA[Ue]),ae.up.copy(CA[Ue]),ae.lookAt(Sg),ae.updateMatrixWorld(),Ee.makeTranslation(-eu.x,-eu.y,-eu.z),Uv.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Uv,ae.coordinateSystem,ae.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,Ue),n.clear();else{Ue===0&&(n.setRenderTarget($.map),n.clear());let ae=$.getViewport(Ue);s.set(a.x*ae.x,a.y*ae.y,a.x*ae.z,a.y*ae.w),Z.viewport(s)}i=$.getFrustum(Ue),_(x,T,vt,ee,Ae,this.type)}$.isPointLightShadow!==!0&&this.type===bc&&S($,T),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(F,N,O)};function S(E,x){let T=e.update(w);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new xr(r.x,r.y,{format:co,type:ua}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,T,u,w,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,T,p,w,null)}function P(E,x,T,F){let N=null,O=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)N=O;else if(N=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Z=N.uuid,L=x.uuid,V=c[Z];V===void 0&&(V={},c[Z]=V);let X=V[L];X===void 0&&(X=N.clone(),V[L]=X,x.addEventListener("dispose",A)),N=X}if(N.visible=x.visible,N.wireframe=x.wireframe,F===bc?N.side=x.shadowSide!==null?x.shadowSide:x.side:N.side=x.shadowSide!==null?x.shadowSide:f[x.side],N.alphaMap=x.alphaMap,N.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,N.map=x.map,N.clipShadows=x.clipShadows,N.clippingPlanes=x.clippingPlanes,N.clipIntersection=x.clipIntersection,N.displacementMap=x.displacementMap,N.displacementScale=x.displacementScale,N.displacementBias=x.displacementBias,N.wireframeLinewidth=x.wireframeLinewidth,N.linewidth=x.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let Z=n.properties.get(N);Z.light=T}return N}function _(E,x,T,F,N,O){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===bc)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let V=e.update(E),X=E.material;if(Array.isArray(X)){let ee=V.groups;for(let $=0,oe=ee.length;$<oe;$++){let J=ee[$],he=X[J.materialIndex];if(he&&he.visible){let Ae=P(E,he,F,O);E.onBeforeShadow(n,E,x,T,V,Ae,J),n.renderBufferDirect(T,null,V,Ae,E,J),E.onAfterShadow(n,E,x,T,V,Ae,J)}}}else if(X.visible){let ee=P(E,X,F,O);E.onBeforeShadow(n,E,x,T,V,ee,null),n.renderBufferDirect(T,null,V,ee,E,null),E.onAfterShadow(n,E,x,T,V,ee,null)}}let L=E.children;for(let V=0,X=L.length;V<X;V++)_(L[V],x,T,F,N,O)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let F=c[T],N=E.target.uuid;N in F&&(F[N].dispose(),delete F[N])}}}function PA(n,e){function t(){let z=!1,se=new yn,xe=null,Me=new yn(0,0,0,0);return{setMask:function(Fe){xe!==Fe&&!z&&(n.colorMask(Fe,Fe,Fe,Fe),xe=Fe)},setLocked:function(Fe){z=Fe},setClear:function(Fe,Ve,gt,ve,It){It===!0&&(Fe*=ve,Ve*=ve,gt*=ve),se.set(Fe,Ve,gt,ve),Me.equals(se)===!1&&(n.clearColor(Fe,Ve,gt,ve),Me.copy(se))},reset:function(){z=!1,xe=null,Me.set(-1,0,0,0)}}}function i(){let z=!1,se=!1,xe=null,Me=null,Fe=null;return{setReversed:function(Ve){if(se!==Ve){let gt=e.get("EXT_clip_control");Ve?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),se=Ve;let ve=Fe;Fe=null,this.setClear(ve)}},getReversed:function(){return se},setTest:function(Ve){Ve?Se(n.DEPTH_TEST):ft(n.DEPTH_TEST)},setMask:function(Ve){xe!==Ve&&!z&&(n.depthMask(Ve),xe=Ve)},setFunc:function(Ve){if(se&&(Ve=uv[Ve]),Me!==Ve){switch(Ve){case Jf:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case Kf:n.depthFunc(n.LESS);break;case fc:n.depthFunc(n.LEQUAL);break;case $f:n.depthFunc(n.EQUAL);break;case jf:n.depthFunc(n.GEQUAL);break;case Qf:n.depthFunc(n.GREATER);break;case ed:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Ve}},setLocked:function(Ve){z=Ve},setClear:function(Ve){Fe!==Ve&&(Fe=Ve,se&&(Ve=1-Ve),n.clearDepth(Ve))},reset:function(){z=!1,xe=null,Me=null,Fe=null,se=!1}}}function r(){let z=!1,se=null,xe=null,Me=null,Fe=null,Ve=null,gt=null,ve=null,It=null;return{setTest:function(it){z||(it?Se(n.STENCIL_TEST):ft(n.STENCIL_TEST))},setMask:function(it){se!==it&&!z&&(n.stencilMask(it),se=it)},setFunc:function(it,He,Pt){(xe!==it||Me!==He||Fe!==Pt)&&(n.stencilFunc(it,He,Pt),xe=it,Me=He,Fe=Pt)},setOp:function(it,He,Pt){(Ve!==it||gt!==He||ve!==Pt)&&(n.stencilOp(it,He,Pt),Ve=it,gt=He,ve=Pt)},setLocked:function(it){z=it},setClear:function(it){It!==it&&(n.clearStencil(it),It=it)},reset:function(){z=!1,se=null,xe=null,Me=null,Fe=null,Ve=null,gt=null,ve=null,It=null}}}let a=new t,s=new i,o=new r,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],w=null,m=!1,g=null,S=null,P=null,_=null,A=null,E=null,x=null,T=new $t(0,0,0),F=0,N=!1,O=null,Z=null,L=null,V=null,X=null,ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,oe=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(J)[1]),$=oe>=1):J.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),$=oe>=2);let he=null,Ae={},Ue=n.getParameter(n.SCISSOR_BOX),vt=n.getParameter(n.VIEWPORT),ae=new yn().fromArray(Ue),Ee=new yn().fromArray(vt);function Je(z,se,xe,Me){let Fe=new Uint8Array(4),Ve=n.createTexture();n.bindTexture(z,Ve),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<xe;gt++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,Fe):n.texImage2D(se+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Fe);return Ve}let Be={};Be[n.TEXTURE_2D]=Je(n.TEXTURE_2D,n.TEXTURE_2D,1),Be[n.TEXTURE_CUBE_MAP]=Je(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[n.TEXTURE_2D_ARRAY]=Je(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Be[n.TEXTURE_3D]=Je(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),s.setFunc(fc),Tn(!1),na(O0),Se(n.CULL_FACE),zn(nl);function Se(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function ft(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function Un(z,se){return z===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===se&&u[n.READ_FRAMEBUFFER]===se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,se),u[n.DRAW_FRAMEBUFFER]=se,u[n.READ_FRAMEBUFFER]=se,!0):u[z]===se?!1:(n.bindFramebuffer(z,se),u[z]=se,!0)}function ht(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),u[z]||null}function jt(z,se){let xe=d,Me=!1;if(z){xe=p.get(se),xe===void 0&&(xe=[],p.set(se,xe));let Fe=z.textures;if(xe.length!==Fe.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let Ve=0,gt=Fe.length;Ve<gt;Ve++)xe[Ve]=n.COLOR_ATTACHMENT0+Ve;xe.length=Fe.length,Me=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(xe)}function fn(z){return w!==z?(n.useProgram(z),w=z,!0):!1}let Vt={[il]:n.FUNC_ADD,[Lx]:n.FUNC_SUBTRACT,[Dx]:n.FUNC_REVERSE_SUBTRACT};Vt[Nx]=n.MIN,Vt[Ux]=n.MAX;let bi={[zx]:n.ZERO,[Fx]:n.ONE,[Ox]:n.SRC_COLOR,[H0]:n.SRC_ALPHA,[qx]:n.SRC_ALPHA_SATURATE,[Gx]:n.DST_COLOR,[Vx]:n.DST_ALPHA,[Bx]:n.ONE_MINUS_SRC_COLOR,[G0]:n.ONE_MINUS_SRC_ALPHA,[Wx]:n.ONE_MINUS_DST_COLOR,[Hx]:n.ONE_MINUS_DST_ALPHA,[Xx]:n.CONSTANT_COLOR,[Yx]:n.ONE_MINUS_CONSTANT_COLOR,[Zx]:n.CONSTANT_ALPHA,[Jx]:n.ONE_MINUS_CONSTANT_ALPHA};function zn(z,se,xe,Me,Fe,Ve,gt,ve,It,it){if(z===nl){m===!0&&(ft(n.BLEND),m=!1);return}if(m===!1&&(Se(n.BLEND),m=!0),z!==kx){if(z!==g||it!==N){if((S!==il||A!==il)&&(n.blendEquation(n.FUNC_ADD),S=il,A=il),it)switch(z){case Sc:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFunc(n.ONE,n.ONE);break;case B0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case V0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:dt("WebGLState: Invalid blending: ",z);break}else switch(z){case Sc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case B0:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case V0:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",z);break}P=null,_=null,E=null,x=null,T.set(0,0,0),F=0,g=z,N=it}return}Fe=Fe||se,Ve=Ve||xe,gt=gt||Me,(se!==S||Fe!==A)&&(n.blendEquationSeparate(Vt[se],Vt[Fe]),S=se,A=Fe),(xe!==P||Me!==_||Ve!==E||gt!==x)&&(n.blendFuncSeparate(bi[xe],bi[Me],bi[Ve],bi[gt]),P=xe,_=Me,E=Ve,x=gt),(ve.equals(T)===!1||It!==F)&&(n.blendColor(ve.r,ve.g,ve.b,It),T.copy(ve),F=It),g=z,N=!1}function Dr(z,se){z.side===zi?ft(n.CULL_FACE):Se(n.CULL_FACE);let xe=z.side===Ki;se&&(xe=!xe),Tn(xe),z.blending===Sc&&z.transparent===!1?zn(nl):zn(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),a.setMask(z.colorWrite);let Me=z.stencilWrite;o.setTest(Me),Me&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pr(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):ft(n.SAMPLE_ALPHA_TO_COVERAGE)}function Tn(z){O!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),O=z)}function na(z){z!==Cx?(Se(n.CULL_FACE),z!==Z&&(z===O0?n.cullFace(n.BACK):z===Ix?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ft(n.CULL_FACE),Z=z}function Si(z){z!==L&&($&&n.lineWidth(z),L=z)}function pr(z,se,xe){z?(Se(n.POLYGON_OFFSET_FILL),(V!==se||X!==xe)&&(V=se,X=xe,s.getReversed()&&(se=-se,xe=-xe),n.polygonOffset(se,xe))):ft(n.POLYGON_OFFSET_FILL)}function Nr(z){z?Se(n.SCISSOR_TEST):ft(n.SCISSOR_TEST)}function Ur(z){z===void 0&&(z=n.TEXTURE0+ee-1),he!==z&&(n.activeTexture(z),he=z)}function q(z,se,xe){xe===void 0&&(he===null?xe=n.TEXTURE0+ee-1:xe=he);let Me=Ae[xe];Me===void 0&&(Me={type:void 0,texture:void 0},Ae[xe]=Me),(Me.type!==z||Me.texture!==se)&&(he!==xe&&(n.activeTexture(xe),he=xe),n.bindTexture(z,se||Be[z]),Me.type=z,Me.texture=se)}function zr(){let z=Ae[he];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function An(){try{n.compressedTexImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function En(){try{n.compressedTexImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function ai(){try{n.texSubImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function mt(){try{n.compressedTexSubImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function D(){try{n.texStorage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function R(){try{n.texStorage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function j(){try{n.texImage2D(...arguments)}catch(z){dt("WebGLState:",z)}}function ye(){try{n.texImage3D(...arguments)}catch(z){dt("WebGLState:",z)}}function fe(z){return f[z]!==void 0?f[z]:n.getParameter(z)}function Re(z,se){f[z]!==se&&(n.pixelStorei(z,se),f[z]=se)}function Pe(z){ae.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),ae.copy(z))}function le(z){Ee.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Ee.copy(z))}function ce(z,se){let xe=c.get(se);xe===void 0&&(xe=new WeakMap,c.set(se,xe));let Me=xe.get(z);Me===void 0&&(Me=n.getUniformBlockIndex(se,z.name),n.uniformBlockBinding(se,Me,Me),xe.set(z,Me))}function Ce(z,se,xe){let Fe=c.get(se).get(z);l[Fe]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Fe,xe),l[Fe]=xe)}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},he=null,Ae={},u={},l={},p=new WeakMap,d=[],w=null,m=!1,g=null,S=null,P=null,_=null,A=null,E=null,x=null,T=new $t(0,0,0),F=0,N=!1,O=null,Z=null,L=null,V=null,X=null,ae.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Se,disable:ft,bindFramebuffer:Un,getBoundFramebuffer:ht,drawBuffers:jt,useProgram:fn,setBlending:zn,setMaterial:Dr,setFlipSided:Tn,setCullFace:na,setLineWidth:Si,setPolygonOffset:pr,setScissorTest:Nr,activeTexture:Ur,bindTexture:q,unbindTexture:zr,compressedTexImage2D:An,compressedTexImage3D:En,texImage2D:j,texImage3D:ye,pixelStorei:Re,getParameter:fe,updateUBOMapping:ce,uniformBlockBinding:Ce,texStorage2D:D,texStorage3D:R,texSubImage2D:Ie,texSubImage3D:ai,compressedTexSubImage2D:mt,compressedTexSubImage3D:Mt,scissor:Pe,viewport:le,reset:$e}}function kA(n,e,t,i,r,a,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,w=new FinalizationRegistry(D=>d.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,R){return m?new OffscreenCanvas(D,R):kh("canvas")}function S(D,R,j){let ye=1,fe=Mt(D);if((fe.width>j||fe.height>j)&&(ye=j/Math.max(fe.width,fe.height)),ye<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Re=Math.floor(ye*fe.width),Pe=Math.floor(ye*fe.height);u===void 0&&(u=g(Re,Pe));let le=R?g(Re,Pe):u;return le.width=Re,le.height=Pe,le.getContext("2d").drawImage(D,0,0,Re,Pe),_t("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Re+"x"+Pe+")."),le}else return"data"in D&&_t("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),D;return D}function P(D){return D.type===sr&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){n.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(D,R,j,ye,fe,Re=!1){if(D!==null){if(n[D]!==void 0)return n[D];_t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Pe;ye&&(Pe=e.get("EXT_texture_norm16"),Pe||_t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=R;if(R===n.RED&&(j===n.FLOAT&&(le=n.R32F),j===n.HALF_FLOAT&&(le=n.R16F),j===n.UNSIGNED_BYTE&&(le=n.R8),j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.R16_EXT),j===n.SHORT&&Pe&&(le=Pe.R16_SNORM_EXT)),R===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.R8UI),j===n.UNSIGNED_SHORT&&(le=n.R16UI),j===n.UNSIGNED_INT&&(le=n.R32UI),j===n.BYTE&&(le=n.R8I),j===n.SHORT&&(le=n.R16I),j===n.INT&&(le=n.R32I)),R===n.RG&&(j===n.FLOAT&&(le=n.RG32F),j===n.HALF_FLOAT&&(le=n.RG16F),j===n.UNSIGNED_BYTE&&(le=n.RG8),j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RG16_EXT),j===n.SHORT&&Pe&&(le=Pe.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RG8UI),j===n.UNSIGNED_SHORT&&(le=n.RG16UI),j===n.UNSIGNED_INT&&(le=n.RG32UI),j===n.BYTE&&(le=n.RG8I),j===n.SHORT&&(le=n.RG16I),j===n.INT&&(le=n.RG32I)),R===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGB8UI),j===n.UNSIGNED_SHORT&&(le=n.RGB16UI),j===n.UNSIGNED_INT&&(le=n.RGB32UI),j===n.BYTE&&(le=n.RGB8I),j===n.SHORT&&(le=n.RGB16I),j===n.INT&&(le=n.RGB32I)),R===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(le=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(le=n.RGBA16UI),j===n.UNSIGNED_INT&&(le=n.RGBA32UI),j===n.BYTE&&(le=n.RGBA8I),j===n.SHORT&&(le=n.RGBA16I),j===n.INT&&(le=n.RGBA32I)),R===n.RGB&&(j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGB16_EXT),j===n.SHORT&&Pe&&(le=Pe.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(le=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(le=n.R11F_G11F_B10F)),R===n.RGBA){let ce=Re?Ih:Ft.getTransfer(fe);j===n.FLOAT&&(le=n.RGBA32F),j===n.HALF_FLOAT&&(le=n.RGBA16F),j===n.UNSIGNED_BYTE&&(le=ce===sn?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Pe&&(le=Pe.RGBA16_EXT),j===n.SHORT&&Pe&&(le=Pe.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(le=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(le=n.RGB5_A1)}return(le===n.R16F||le===n.R32F||le===n.RG16F||le===n.RG32F||le===n.RGBA16F||le===n.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(D,R){let j;return D?R===null||R===ha||R===rl?j=n.DEPTH24_STENCIL8:R===sr?j=n.DEPTH32F_STENCIL8:R===Mc&&(j=n.DEPTH24_STENCIL8,_t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ha||R===rl?j=n.DEPTH_COMPONENT24:R===sr?j=n.DEPTH_COMPONENT32F:R===Mc&&(j=n.DEPTH_COMPONENT16),j}function T(D,R){return P(D)===!0||D.isFramebufferTexture&&D.minFilter!==kn&&D.minFilter!==Mi?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function F(D){let R=new WeakRef(D);i.get(D).__ref=R,d.add(R),w.register(D,R,R)}function N(D){let R=i.get(D).__ref;R!==void 0&&(d.delete(R),w.unregister(R))}function O(D){L(D.target)}function Z(D){V(D.target)}function L(D){D.removeEventListener("dispose",O),N(D),ee(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&f.delete(D)}function V(D){D.removeEventListener("dispose",Z),N(D),oe(D)}function X(){for(let D of d){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?V(R):L(R))}d.clear(),f.clear()}function ee(D){let R=i.get(D);if(R.__webglInit===void 0)return;let j=D.source,ye=p.get(j);if(ye){let fe=ye[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&$(D),Object.keys(ye).length===0&&p.delete(j)}i.remove(D)}function $(D){let R=i.get(D);n.deleteTexture(R.__webglTexture);let j=D.source,ye=p.get(j);delete ye[R.__cacheKey],s.memory.textures--}function oe(D){let R=i.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let j=D.depthTexture;if(j&&j.renderTarget===D&&L(j),D.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(R.__webglFramebuffer[fe]))for(let Re=0;Re<R.__webglFramebuffer[fe].length;Re++)n.deleteFramebuffer(R.__webglFramebuffer[fe][Re]);else n.deleteFramebuffer(R.__webglFramebuffer[fe]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[fe])}else{if(Array.isArray(R.__webglFramebuffer))for(let fe=0;fe<R.__webglFramebuffer.length;fe++)n.deleteFramebuffer(R.__webglFramebuffer[fe]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let fe=0;fe<R.__webglColorRenderbuffer.length;fe++)R.__webglColorRenderbuffer[fe]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[fe]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ye=D.textures;for(let fe=0,Re=ye.length;fe<Re;fe++){let Pe=i.get(ye[fe]);Pe.__webglTexture&&(n.deleteTexture(Pe.__webglTexture),s.memory.textures--),i.remove(ye[fe])}i.remove(D)}let J=0;function he(){J=0}function Ae(){return J}function Ue(D){J=D}function vt(){let D=J;return D>=r.maxTextures&&_t("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,D}function ae(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function Ee(D,R){let j=i.get(D);if(D.isVideoTexture&&ai(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&j.__version!==D.version){let ye=D.image;if(ye===null)_t("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)_t("WebGLRenderer: Texture marked for update but image is incomplete");else{zn(j,D,R);return}}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+R)}function Je(D,R){let j=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){zn(j,D,R);return}else D.isExternalTexture&&(j.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+R)}function Be(D,R){let j=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&j.__version!==D.version){zn(j,D,R);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+R)}function Se(D,R){let j=i.get(D);if(D.version>0&&j.__version!==D.version){Dr(j,D,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+R)}let ft={[$o]:n.REPEAT,[Ua]:n.CLAMP_TO_EDGE,[td]:n.MIRRORED_REPEAT},Un={[kn]:n.NEAREST,[Sd]:n.NEAREST_MIPMAP_NEAREST,[Q0]:n.NEAREST_MIPMAP_LINEAR,[Mi]:n.LINEAR,[jx]:n.LINEAR_MIPMAP_NEAREST,[Xa]:n.LINEAR_MIPMAP_LINEAR},ht={[nv]:n.NEVER,[hg]:n.ALWAYS,[iv]:n.LESS,[lg]:n.LEQUAL,[rv]:n.EQUAL,[cg]:n.GEQUAL,[av]:n.GREATER,[sv]:n.NOTEQUAL};function jt(D,R){let j=R.magFilter,ye=R.minFilter;if(R.type===sr&&R.format!==Fa&&R.format!==Ya&&e.has("OES_texture_float_linear")===!1&&((j!==kn||ye!==kn&&ye!==Sd)&&za("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=kn,ye=ye!==kn&&ye!==Mi&&R.mipmaps.length>0?Sd:kn),n.texParameteri(D,n.TEXTURE_WRAP_S,ft[R.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ft[R.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ft[R.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Un[j]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Un[ye]),R.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ht[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===kn||R.minFilter!==Q0&&R.minFilter!==Xa||R.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function fn(D,R){let j=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",O),F(R));let ye=R.source,fe=p.get(ye);fe===void 0&&(fe={},p.set(ye,fe));let Re=ae(R);if(Re!==D.__cacheKey){fe[Re]===void 0&&(fe[Re]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,j=!0),fe[Re].usedTimes++;let Pe=fe[D.__cacheKey];Pe!==void 0&&(fe[D.__cacheKey].usedTimes--,Pe.usedTimes===0&&$(R)),D.__cacheKey=Re,D.__webglTexture=fe[Re].texture}return j}function Vt(D,R,j){return Math.floor(Math.floor(D/j)/R)}function bi(D,R,j,ye){let Re=D.updateRanges;if(Re.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,j,ye,R.data);else{Re.sort(($e,z)=>$e.start-z.start);let Pe=0;for(let $e=1;$e<Re.length;$e++){let z=Re[Pe],se=Re[$e],xe=z.start+z.count,Me=Vt(se.start,R.width,4),Fe=Vt(z.start,R.width,4);se.start<=xe+1&&Me===Fe&&Vt(se.start+se.count-1,R.width,4)===Me?z.count=Math.max(z.count,se.start+se.count-z.start):(++Pe,Re[Pe]=se)}Re.length=Pe+1;let le=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let $e=0,z=Re.length;$e<z;$e++){let se=Re[$e],xe=Math.floor(se.start/4),Me=Math.ceil(se.count/4),Fe=xe%R.width,Ve=Math.floor(xe/R.width),gt=Me,ve=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,Fe,Ve,gt,ve,j,ye,R.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,le),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function zn(D,R,j){let ye=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ye=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ye=n.TEXTURE_3D);let fe=fn(D,R),Re=R.source;t.bindTexture(ye,D.__webglTexture,n.TEXTURE0+j);let Pe=i.get(Re);if(Re.version!==Pe.__version||fe===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ve=Ft.getPrimaries(Ft.workingColorSpace),It=R.colorSpace===Vr?null:Ft.getPrimaries(R.colorSpace),it=R.colorSpace===Vr||ve===It?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ce=S(R.image,!1,r.maxTextureSize);ce=mt(R,ce);let Ce=a.convert(R.format,R.colorSpace),$e=a.convert(R.type),z=E(R.internalFormat,Ce,$e,R.normalized,R.colorSpace,R.isVideoTexture);jt(ye,R);let se,xe=R.mipmaps,Me=R.isVideoTexture!==!0,Fe=Pe.__version===void 0||fe===!0,Ve=Re.dataReady,gt=T(R,ce);if(R.isDepthTexture)z=x(R.format===Ya,R.type),Fe&&(Me?t.texStorage2D(n.TEXTURE_2D,1,z,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,z,ce.width,ce.height,0,Ce,$e,null));else if(R.isDataTexture)if(xe.length>0){Me&&Fe&&t.texStorage2D(n.TEXTURE_2D,gt,z,xe[0].width,xe[0].height);for(let ve=0,It=xe.length;ve<It;ve++)se=xe[ve],Me?Ve&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,se.width,se.height,Ce,$e,se.data):t.texImage2D(n.TEXTURE_2D,ve,z,se.width,se.height,0,Ce,$e,se.data);R.generateMipmaps=!1}else Me?(Fe&&t.texStorage2D(n.TEXTURE_2D,gt,z,ce.width,ce.height),Ve&&bi(R,ce,Ce,$e)):t.texImage2D(n.TEXTURE_2D,0,z,ce.width,ce.height,0,Ce,$e,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Me&&Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,z,xe[0].width,xe[0].height,ce.depth);for(let ve=0,It=xe.length;ve<It;ve++)if(se=xe[ve],R.format!==_r)if(Ce!==null)if(Me){if(Ve)if(R.layerUpdates.size>0){let it=gg(se.width,se.height,R.format,R.type);for(let He of R.layerUpdates){let Pt=se.data.subarray(He*it/se.data.BYTES_PER_ELEMENT,(He+1)*it/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,He,se.width,se.height,1,Ce,Pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,se.width,se.height,ce.depth,Ce,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ve,z,se.width,se.height,ce.depth,0,se.data,0,0);else _t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ve,0,0,0,se.width,se.height,ce.depth,Ce,$e,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ve,z,se.width,se.height,ce.depth,0,Ce,$e,se.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Me&&Fe&&t.texStorage2D(n.TEXTURE_2D,gt,z,xe[0].width,xe[0].height);for(let ve=0,It=xe.length;ve<It;ve++)se=xe[ve],R.format!==_r?Ce!==null?Me?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ve,0,0,se.width,se.height,Ce,se.data):t.compressedTexImage2D(n.TEXTURE_2D,ve,z,se.width,se.height,0,se.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ve&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,se.width,se.height,Ce,$e,se.data):t.texImage2D(n.TEXTURE_2D,ve,z,se.width,se.height,0,Ce,$e,se.data)}else if(R.isDataArrayTexture)if(Me){if(Fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,z,ce.width,ce.height,ce.depth),Ve)if(R.layerUpdates.size>0){let ve=gg(ce.width,ce.height,R.format,R.type);for(let It of R.layerUpdates){let it=ce.data.subarray(It*ve/ce.data.BYTES_PER_ELEMENT,(It+1)*ve/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,It,ce.width,ce.height,1,Ce,$e,it)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Ce,$e,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,z,ce.width,ce.height,ce.depth,0,Ce,$e,ce.data);else if(R.isData3DTexture)Me?(Fe&&t.texStorage3D(n.TEXTURE_3D,gt,z,ce.width,ce.height,ce.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Ce,$e,ce.data)):t.texImage3D(n.TEXTURE_3D,0,z,ce.width,ce.height,ce.depth,0,Ce,$e,ce.data);else if(R.isFramebufferTexture){if(Fe)if(Me)t.texStorage2D(n.TEXTURE_2D,gt,z,ce.width,ce.height);else{let ve=ce.width,It=ce.height;for(let it=0;it<gt;it++)t.texImage2D(n.TEXTURE_2D,it,z,ve,It,0,Ce,$e,null),ve>>=1,It>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ve=n.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==ve){ve.appendChild(ce),f.add(R),ve.onpaint=Pt=>{let Jn=Pt.changedElements;for(let ia of f)Jn.includes(ia.image)&&(ia.needsUpdate=!0)},ve.requestPaint();return}let It;try{It=ve.getElementImageDefaultSize(ce)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;ve.requestPaint();return}let it=Math.ceil(It.width),He=Math.ceil(It.height);if(it===0||He===0)return;(Fe||D.__width!==it||D.__height!==He)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,it,He,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=it,D.__height=He),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ce,{width:it,height:He}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Me&&Fe){let ve=Mt(xe[0]);t.texStorage2D(n.TEXTURE_2D,gt,z,ve.width,ve.height)}for(let ve=0,It=xe.length;ve<It;ve++)se=xe[ve],Me?Ve&&t.texSubImage2D(n.TEXTURE_2D,ve,0,0,Ce,$e,se):t.texImage2D(n.TEXTURE_2D,ve,z,Ce,$e,se);R.generateMipmaps=!1}else if(Me){if(Fe){let ve=Mt(ce);t.texStorage2D(n.TEXTURE_2D,gt,z,ve.width,ve.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,$e,ce)}else t.texImage2D(n.TEXTURE_2D,0,z,Ce,$e,ce);P(R)&&R.mipmapsAutoUpdate===!0&&_(ye),Pe.__version=Re.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Dr(D,R,j){if(R.image.length!==6)return;let ye=fn(D,R),fe=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+j);let Re=i.get(fe);if(fe.version!==Re.__version||ye===!0){t.activeTexture(n.TEXTURE0+j);let Pe=Ft.getPrimaries(Ft.workingColorSpace),le=R.colorSpace===Vr?null:Ft.getPrimaries(R.colorSpace),ce=R.colorSpace===Vr||Pe===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,$e=R.image[0]&&R.image[0].isDataTexture,z=[];for(let He=0;He<6;He++)!Ce&&!$e?z[He]=S(R.image[He],!0,r.maxCubemapSize):z[He]=$e?R.image[He].image:R.image[He],z[He]=mt(R,z[He]);let se=z[0],xe=a.convert(R.format,R.colorSpace),Me=a.convert(R.type),Fe=E(R.internalFormat,xe,Me,R.normalized,R.colorSpace),Ve=R.isVideoTexture!==!0,gt=Re.__version===void 0||ye===!0,ve=fe.dataReady,It=T(R,se);jt(n.TEXTURE_CUBE_MAP,R);let it;if(R.isDepthTexture){if(Fe=x(R.format===Ya,R.type),gt)if(Ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Fe,se.width,se.height);else for(let He=0;He<6;He++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,se.width,se.height,0,xe,Me,null)}else if(Ce){Ve&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,It,Fe,se.width,se.height);for(let He=0;He<6;He++){it=z[He].mipmaps;for(let Pt=0;Pt<it.length;Pt++){let Jn=it[Pt];R.format!==_r?xe!==null?Ve?ve&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt,0,0,Jn.width,Jn.height,xe,Jn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt,Fe,Jn.width,Jn.height,0,Jn.data):_t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt,0,0,Jn.width,Jn.height,xe,Me,Jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt,Fe,Jn.width,Jn.height,0,xe,Me,Jn.data)}}}else{if(it=R.mipmaps,Ve&&gt){it.length>0&&It++;let He=Mt(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,It,Fe,He.width,He.height)}for(let He=0;He<6;He++)if($e){Ve?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,z[He].width,z[He].height,xe,Me,z[He].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,z[He].width,z[He].height,0,xe,Me,z[He].data);for(let Pt=0;Pt<it.length;Pt++){let ia=it[Pt].image[He].image;Ve?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt+1,0,0,ia.width,ia.height,xe,Me,ia.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt+1,Fe,ia.width,ia.height,0,xe,Me,ia.data)}}else{Ve?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,xe,Me,z[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,Fe,xe,Me,z[He]);for(let Pt=0;Pt<it.length;Pt++){let Jn=it[Pt];Ve?ve&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt+1,0,0,xe,Me,Jn.image[He]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+He,Pt+1,Fe,xe,Me,Jn.image[He])}}}P(R)&&R.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Re.__version=fe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Tn(D,R,j,ye,fe,Re){let Pe=a.convert(j.format,j.colorSpace),le=a.convert(j.type),ce=E(j.internalFormat,Pe,le,j.normalized,j.colorSpace),Ce=i.get(R),$e=i.get(j);if($e.__renderTarget=R,!Ce.__hasExternalTextures){let z=Math.max(1,R.width>>Re),se=Math.max(1,R.height>>Re);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,Re,ce,z,se,R.depth,0,Pe,le,null):t.texImage2D(fe,Re,ce,z,se,0,Pe,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ie(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,fe,$e.__webglTexture,0,En(R)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ye,fe,$e.__webglTexture,Re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function na(D,R,j){if(n.bindRenderbuffer(n.RENDERBUFFER,D),R.depthBuffer){let ye=R.depthTexture,fe=ye&&ye.isDepthTexture?ye.type:null,Re=x(R.stencilBuffer,fe),Pe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,En(R),Re,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,En(R),Re,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Re,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,D)}else{let ye=R.textures;for(let fe=0;fe<ye.length;fe++){let Re=ye[fe],Pe=a.convert(Re.format,Re.colorSpace),le=a.convert(Re.type),ce=E(Re.internalFormat,Pe,le,Re.normalized,Re.colorSpace);Ie(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,En(R),ce,R.width,R.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,En(R),ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ce,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Si(D,R,j){let ye=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=i.get(R.depthTexture);fe.__renderTarget=R;let Re=ye?R.depthTexture.image[0]:R.depthTexture.image;(!fe.__webglTexture||Re.width!==R.width||Re.height!==R.height)&&(Re.width=R.width,Re.height=R.height,R.depthTexture.needsUpdate=!0),ye?Se(R.depthTexture,0):Ee(R.depthTexture,0);let Pe=fe.__webglTexture,le=En(R),ce=ye?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,Ce=R.depthTexture.format===Ya?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Fa)Ie(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ce,Pe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ce,Pe,0);else if(R.depthTexture.format===Ya)Ie(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,ce,Pe,0,le):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,ce,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pr(D){let R=i.get(D),j=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let ye=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ye){let fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ye.removeEventListener("dispose",fe)};ye.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=ye}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(j)for(let ye=0;ye<6;ye++)Si(R.__webglFramebuffer[ye],D,ye);else D.texture.mipmaps.length>0?Si(R.__webglFramebuffer[0],D,0):Si(R.__webglFramebuffer,D,0);else if(j){R.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ye]),R.__webglDepthbuffer[ye]===void 0)R.__webglDepthbuffer[ye]=n.createRenderbuffer(),na(R.__webglDepthbuffer[ye],D,!1);else{let fe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer[ye];n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Re)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),na(R.__webglDepthbuffer,D,!1);else{let fe=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Re),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,Re)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nr(D,R,j){let ye=i.get(D);R!==void 0&&Tn(ye.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&pr(D)}function Ur(D){let R=D.texture,j=i.get(D),ye=i.get(R);D.addEventListener("dispose",Z),F(D);let fe=D.textures,Re=D.isWebGLCubeRenderTarget===!0,Pe=fe.length>1;if(Pe||(ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture()),ye.__version=R.version,s.memory.textures++),Re){j.__webglFramebuffer=[];for(let le=0;le<6;le++)if(R.mipmaps.length>0){j.__webglFramebuffer[le]=[];for(let ce=0;ce<R.mipmaps.length;ce++)j.__webglFramebuffer[le][ce]=n.createFramebuffer()}else j.__webglFramebuffer[le]=n.createFramebuffer()}else{if(R.mipmaps.length>0){j.__webglFramebuffer=[];for(let le=0;le<R.mipmaps.length;le++)j.__webglFramebuffer[le]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let le=0,ce=fe.length;le<ce;le++){let Ce=i.get(fe[le]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),s.memory.textures++)}if(D.samples>0&&Ie(D)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let le=0;le<fe.length;le++){let ce=fe[le];j.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[le]);let Ce=a.convert(ce.format,ce.colorSpace),$e=a.convert(ce.type),z=E(ce.internalFormat,Ce,$e,ce.normalized,ce.colorSpace,D.isXRRenderTarget===!0),se=En(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,j.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),na(j.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Re){t.bindTexture(n.TEXTURE_CUBE_MAP,ye.__webglTexture),jt(n.TEXTURE_CUBE_MAP,R);for(let le=0;le<6;le++)if(R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Tn(j.__webglFramebuffer[le][ce],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,ce);else Tn(j.__webglFramebuffer[le],D,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);P(R)?_(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let le=0,ce=fe.length;le<ce;le++){let Ce=fe[le],$e=i.get(Ce),z=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(z,$e.__webglTexture),jt(z,Ce),Tn(j.__webglFramebuffer,D,Ce,n.COLOR_ATTACHMENT0+le,z,0),P(Ce)&&_(z)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(le=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,ye.__webglTexture),jt(le,R),R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Tn(j.__webglFramebuffer[ce],D,R,n.COLOR_ATTACHMENT0,le,ce);else Tn(j.__webglFramebuffer,D,R,n.COLOR_ATTACHMENT0,le,0);P(R)?_(le):R.mipmaps.length>0&&n.texParameteri(le,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&pr(D)}function q(D){let R=D.textures;for(let j=0,ye=R.length;j<ye;j++){let fe=R[j];if(P(fe)&&fe.mipmapsAutoUpdate===!0){let Re=A(D),Pe=i.get(fe).__webglTexture;t.bindTexture(Re,Pe),_(Re),t.unbindTexture()}}}let zr=[];function An(D){if(D.samples>0){if(Ie(D)===!1){let R=D.textures,j=D.width,ye=D.height,fe=n.COLOR_BUFFER_BIT,Re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(D),le=R.length>1;if(le)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let $e=i.get(R[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,j,ye,0,0,j,ye,fe,n.NEAREST),l===!0&&(zr.length=0,zr.push(n.COLOR_ATTACHMENT0+Ce),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&zr.push(Re),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zr))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let $e=i.get(R[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function En(D){return Math.min(r.maxSamples,D.samples)}function Ie(D){let R=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function ai(D){let R=s.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function mt(D,R){let j=D.colorSpace,ye=D.format,fe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||j!==jo&&j!==Vr&&(Ft.getTransfer(j)===sn?(ye!==_r||fe!==wr)&&_t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",j)),R}function Mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=vt,this.resetTextureUnits=he,this.getTextureUnits=Ae,this.setTextureUnits=Ue,this.setTexture2D=Ee,this.setTexture2DArray=Je,this.setTexture3D=Be,this.setTextureCube=Se,this.rebindTextures=Nr,this.setupRenderTarget=Ur,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=An,this.setupDepthRenderbuffer=pr,this.setupFrameBufferTexture=Tn,this.useMultisampledRTT=Ie,this.dispose=X}function LA(n,e){function t(i,r=Vr){let a,s=Ft.getTransfer(r);if(i===wr)return n.UNSIGNED_BYTE;if(i===Td)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ad)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ng)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ig)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===eg)return n.BYTE;if(i===tg)return n.SHORT;if(i===Mc)return n.UNSIGNED_SHORT;if(i===Md)return n.INT;if(i===ha)return n.UNSIGNED_INT;if(i===sr)return n.FLOAT;if(i===ua)return n.HALF_FLOAT;if(i===rg)return n.ALPHA;if(i===ag)return n.RGB;if(i===_r)return n.RGBA;if(i===Fa)return n.DEPTH_COMPONENT;if(i===Ya)return n.DEPTH_STENCIL;if(i===sg)return n.RED;if(i===Ed)return n.RED_INTEGER;if(i===co)return n.RG;if(i===Rd)return n.RG_INTEGER;if(i===Cd)return n.RGBA_INTEGER;if(i===Yh||i===Zh||i===Jh||i===Kh)if(s===sn)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Yh)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Zh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Jh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Kh)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Yh)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Zh)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Jh)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Kh)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Id||i===Pd||i===kd||i===Ld)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Id)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pd)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kd)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ld)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dd||i===Nd||i===Ud||i===zd||i===Fd||i===$h||i===Od)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Dd||i===Nd)return s===sn?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Ud)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===zd)return a.COMPRESSED_R11_EAC;if(i===Fd)return a.COMPRESSED_SIGNED_R11_EAC;if(i===$h)return a.COMPRESSED_RG11_EAC;if(i===Od)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bd||i===Vd||i===Hd||i===Gd||i===Wd||i===qd||i===Xd||i===Yd||i===Zd||i===Jd||i===Kd||i===$d||i===jd||i===Qd)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Bd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$d)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qd)return s===sn?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ep||i===tp||i===np)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===ep)return s===sn?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tp)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===np)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ip||i===rp||i===jh||i===ap)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===ip)return a.COMPRESSED_RED_RGTC1_EXT;if(i===rp)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ap)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var DA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NA=`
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

}`,Pg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Oh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Ha({vertexShader:DA,fragmentShader:NA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Bh(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kg=class extends Oa{constructor(e,t){super();let i=this,r=null,a=1,s=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,w=typeof XRWebGLBinding<"u",m=new Pg,g={},S=t.getContextAttributes(),P=null,_=null,A=[],E=[],x=new kt,T=null,F=null,N=new Ji;N.viewport=new yn;let O=new Ji;O.viewport=new yn;let Z=[N,O],L=new _d,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let Ee=A[ae];return Ee===void 0&&(Ee=new mc,A[ae]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(ae){let Ee=A[ae];return Ee===void 0&&(Ee=new mc,A[ae]=Ee),Ee.getGripSpace()},this.getHand=function(ae){let Ee=A[ae];return Ee===void 0&&(Ee=new mc,A[ae]=Ee),Ee.getHandSpace()};function ee(ae){let Ee=E.indexOf(ae.inputSource);if(Ee===-1)return;let Je=A[Ee];Je!==void 0&&(Je.update(ae.inputSource,ae.frame,c||s),Je.dispatchEvent({type:ae.type,data:ae.inputSource}))}function $(){r.removeEventListener("select",ee),r.removeEventListener("selectstart",ee),r.removeEventListener("selectend",ee),r.removeEventListener("squeeze",ee),r.removeEventListener("squeezestart",ee),r.removeEventListener("squeezeend",ee),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",oe);for(let ae=0;ae<A.length;ae++){let Ee=E[ae];Ee!==null&&(E[ae]=null,A[ae].disconnect(Ee))}V=null,X=null,m.reset();for(let ae in g)delete g[ae];if(e.setRenderTarget(P),p=null,u=null,f=null,r=null,_=null,vt.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),F!==null){let ae=F.camera;ae.fov=F.fov,ae.zoom=F.zoom,ae.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){a=ae,i.isPresenting===!0&&_t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){o=ae,i.isPresenting===!0&&_t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(ae){c=ae},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&w&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",ee),r.addEventListener("selectstart",ee),r.addEventListener("selectend",ee),r.addEventListener("squeeze",ee),r.addEventListener("squeezestart",ee),r.addEventListener("squeezeend",ee),r.addEventListener("end",$),r.addEventListener("inputsourceschange",oe),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let Je=null,Be=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Je=S.stencil?Ya:Fa,Be=S.stencil?rl:ha);let ft={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:a};f=this.getBinding(),u=f.createProjectionLayer(ft),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new xr(u.textureWidth,u.textureHeight,{format:_r,type:wr,depthTexture:new As(u.textureWidth,u.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Je),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Je={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(r,t,Je),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new xr(p.framebufferWidth,p.framebufferHeight,{format:_r,type:wr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),vt.setContext(r),vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function oe(ae){for(let Ee=0;Ee<ae.removed.length;Ee++){let Je=ae.removed[Ee],Be=E.indexOf(Je);Be>=0&&(E[Be]=null,A[Be].disconnect(Je))}for(let Ee=0;Ee<ae.added.length;Ee++){let Je=ae.added[Ee],Be=E.indexOf(Je);if(Be===-1){for(let ft=0;ft<A.length;ft++)if(ft>=E.length){E.push(Je),Be=ft;break}else if(E[ft]===null){E[ft]=Je,Be=ft;break}if(Be===-1)break}let Se=A[Be];Se&&Se.connect(Je)}}function J(ae,Ee){Ee===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(Ee.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let Ee=ae.near,Je=ae.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(Je=m.depthFar)),L.near=O.near=N.near=Ee,L.far=O.far=N.far=Je,(V!==L.near||X!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,X=L.far),L.layers.mask=ae.layers.mask|6,N.layers.mask=L.layers.mask&-5,O.layers.mask=L.layers.mask&-3;let Be=ae.parent,Se=L.cameras;J(L,Be);for(let ft=0;ft<Se.length;ft++)J(Se[ft],Be);L.projectionMatrix.copy(N.projectionMatrix),L.projectionMatrixInverse.copy(N.projectionMatrixInverse),F===null&&ae.isPerspectiveCamera&&(F={camera:ae,fov:ae.fov,zoom:ae.zoom}),he(ae,L,Be)};function he(ae,Ee,Je){Je===null?ae.matrix.copy(Ee.matrixWorld):(ae.matrix.copy(Je.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ee.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ee.projectionMatrix),ae.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=id*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ae){l=ae,u!==null&&(u.fixedFoveation=ae),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ae)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(ae){return g[ae]};let Ae=null;function Ue(ae,Ee){if(h=Ee.getViewerPose(c||s),d=Ee,h!==null){let Je=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Be=!1;Je.length!==L.cameras.length&&(L.cameras.length=0,Be=!0);for(let ht=0;ht<Je.length;ht++){let jt=Je[ht],fn=null;if(p!==null)fn=p.getViewport(jt);else{let bi=f.getViewSubImage(u,jt);fn=bi.viewport,ht===0&&(e.setRenderTargetTextures(_,bi.colorTexture,bi.depthStencilTexture),e.setRenderTarget(_))}let Vt=Z[ht];Vt===void 0&&(Vt=new Ji,Vt.layers.enable(ht),Vt.viewport=new yn,Z[ht]=Vt),Vt.matrix.fromArray(jt.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(jt.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(fn.x,fn.y,fn.width,fn.height),ht===0&&(L.matrix.copy(Vt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Be===!0&&L.cameras.push(Vt)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&w){f=i.getBinding();let ht=f.getDepthInformation(Je[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,r.renderState)}if(Se&&Se.includes("camera-access")&&w){e.state.unbindTexture(),f=i.getBinding();for(let ht=0;ht<Je.length;ht++){let jt=Je[ht].camera;if(jt){let fn=g[jt];fn||(fn=new Oh,g[jt]=fn);let Vt=f.getCameraImage(jt);fn.sourceTexture=Vt}}}}for(let Je=0;Je<A.length;Je++){let Be=E[Je],Se=A[Je];Be!==null&&Se!==void 0&&Se.update(Be,Ee,c||s)}Ae&&Ae(ae,Ee),Ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ee}),d=null}let vt=new zv;vt.setAnimationLoop(Ue),this.setAnimationLoop=function(ae){Ae=ae},this.dispose=function(){}}},UA=new Rt,Yv=new bt;Yv.set(-1,0,0,0,1,0,0,0,1);function zA(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,dg(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,S,P,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),f(m,g)):g.isMeshPhongMaterial?(a(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(a(m,g),d(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),w(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(s(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,S,P):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ki&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ki&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let S=e.get(g),P=S.envMap,_=S.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(UA.makeRotationFromEuler(_)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yv),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function s(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,S,P){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*S,m.scale.value=P*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,S){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ki&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function w(m,g){let S=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function FA(n,e,t,i){let r={},a={};function s(S,P){let _=P.program;i.uniformBlockBinding(S,_,r[S.id])}function o(S,P){let _=r[S.id];_===void 0&&(d(S),_=l(S),r[S.id]=_,S.addEventListener("dispose",m));let A=P.program;i.updateUBOMapping(S,A);let E=e.render.frame;a[S.id]!==E&&(c(S),a[S.id]=E)}function l(S){let P=n.createBuffer(),_=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,_,A),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(S){let P=r[S.id],_=S.uniforms,A=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let E=0,x=_.length;E<x;E++){let T=_[E];if(Array.isArray(T))for(let F=0,N=T.length;F<N;F++)h(T[F],E,F,A);else h(T,E,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,P,_,A){if(u(S,P,_,A)===!0){let E=S.__offset,x=S.value;if(Array.isArray(x)){let T=0;for(let F=0;F<x.length;F++){let N=x[F],O=w(N,!0);f(N,S.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function f(S,P,_){typeof S=="number"||typeof S=="boolean"?P[_]=S:S.isMatrix3?(P[_]=S.elements[0],P[_+1]=S.elements[1],P[_+2]=S.elements[2],P[_+3]=0,P[_+4]=S.elements[3],P[_+5]=S.elements[4],P[_+6]=S.elements[5],P[_+7]=0,P[_+8]=S.elements[6],P[_+9]=S.elements[7],P[_+10]=S.elements[8],P[_+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-_),_):S.toArray(P,_)}function u(S,P,_,A){let E=S.value,x=P+"_"+_;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let T=A[x],F=!1;for(let N=0;N<E.length;N++)p(E[N],T,N)===!0&&(F=!0);return F}return p(E,A,x)}function p(S,P,_){if(P[_]===void 0)return typeof S=="number"||typeof S=="boolean"?P[_]=S:ArrayBuffer.isView(S)?P[_]=S.slice():P[_]=S.clone(),!0;{let A=P[_];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return P[_]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function d(S){let P=S.uniforms,_=0,A=16;for(let x=0,T=P.length;x<T;x++){let F=Array.isArray(P[x])?P[x]:[P[x]];for(let N=0,O=F.length;N<O;N++){let Z=F[N],L=Array.isArray(Z.value)?Z.value:[Z.value],V=Array.isArray(P[x])||Array.isArray(Z.value),X=_;for(let $=0,oe=L.length;$<oe;$++){let J=L[$],he=w(J,V),Ae=_%A,Ue=Ae%he.boundary,vt=Ae+Ue;_+=Ue,vt!==0&&A-vt<he.storage&&(_+=A-vt),$===0&&(X=_),_+=he.storage}let ee=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ee((_-X)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=X}}let E=_%A;return E>0&&(_+=A-E),S.__size=_,S.__cache={},this}function w(S,P){let _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=16,_.storage=48):S.isMatrix4?(_.boundary=16,_.storage=64):S.isTexture?_t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(_.boundary=16,_.storage=S.byteLength):_t("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(S){let P=S.target;P.removeEventListener("dispose",m),n.deleteBuffer(r[P.id]),delete r[P.id],delete a[P.id]}function g(){for(let S in r)n.deleteBuffer(r[S]);r={},a={}}return{bind:s,update:o,dispose:g}}var OA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Za=null;function BA(){return Za===null&&(Za=new vc(OA,16,16,co,ua),Za.name="DFG_LUT",Za.minFilter=Mi,Za.magFilter=Mi,Za.wrapS=Ua,Za.wrapT=Ua,Za.generateMipmaps=!1,Za.needsUpdate=!0),Za}var fp=class{constructor(e={}){let{canvas:t=lv(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=wr}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=s;let w=p,m=new Set([Cd,Rd,Ed]),g=new Set([wr,ha,Mc,rl,Td,Ad]),S=new Uint32Array(4),P=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,x=[],T=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qa,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,O=!1,Z=null,L=null,V=null,X=null;this._outputColorSpace=yr;let ee=0,$=0,oe=null,J=-1,he=null,Ae=new yn,Ue=new yn,vt=null,ae=new $t(0),Ee=0,Je=t.width,Be=t.height,Se=1,ft=null,Un=null,ht=new yn(0,0,Je,Be),jt=new yn(0,0,Je,Be),fn=!1,Vt=new tl,bi=new od,zn=!1,Dr=!1,Tn=new Rt,na=new G,Si=new yn,pr={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nr=!1;function Ur(){return oe===null?Se:1}let q=i;function zr(C,H){return t.getContext(C,H)}let An,En,Ie,ai,mt,Mt,D,R,j,ye,fe,Re,Pe,le,ce,Ce,$e,z,se,xe,Me,Fe,Ve;try{let C={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",it,!1),t.addEventListener("webglcontextcreationerror",He,!1),q===null){let H="webgl2";if(q=zr(H,C),q===null)throw zr(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(C){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",He,!1),dt("WebGLRenderer: "+C.message),C}function gt(){An=new $5(q),An.init(),Me=new LA(q,An),En=new B5(q,An,e,Me),Ie=new PA(q,An),En.reversedDepthBuffer&&u&&Ie.buffers.depth.setReversed(!0),L=q.createFramebuffer(),V=q.createFramebuffer(),X=q.createFramebuffer(),ai=new eT(q),mt=new yA,Mt=new kA(q,An,Ie,mt,En,Me,ai),D=new K5(N),R=new Q3(q),Fe=new F5(q,R),j=new j5(q,R,ai,Fe),ye=new nT(q,j,R,Fe,ai),z=new tT(q,En,Mt),ce=new V5(mt),fe=new gA(N,D,An,En,Fe,ce),Re=new zA(N,mt),Pe=new vA,le=new TA(An),$e=new z5(N,D,Ie,ye,d,l),Ce=new IA(N,ye,En),Ve=new FA(q,ai,En,Ie),se=new O5(q,An,ai),xe=new Q5(q,An,ai),ai.programs=fe.programs,N.capabilities=En,N.extensions=An,N.properties=mt,N.renderLists=Pe,N.shadowMap=Ce,N.state=Ie,N.info=ai}w!==wr&&(F=new rT(w,t.width,t.height,o,r,a));let ve=new kg(N,q);this.xr=ve,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let C=An.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=An.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(C){C===void 0||C===Se||(Se=C,this.setSize(Je,Be,!1))},this.getSize=function(C){return C.set(Je,Be)},this.setSize=function(C,H,ne=!0){if(ve.isPresenting){_t("WebGLRenderer: Can't change size while VR device is presenting.");return}Je=C,Be=H,t.width=Math.floor(C*Se),t.height=Math.floor(H*Se),ne===!0&&(t.style.width=C+"px",t.style.height=H+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(Je*Se,Be*Se).floor()},this.setDrawingBufferSize=function(C,H,ne){Je=C,Be=H,Se=ne,t.width=Math.floor(C*ne),t.height=Math.floor(H*ne),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,C,H)},this.setEffects=function(C){if(w===wr){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let H=0;H<C.length;H++)if(C[H].isOutputPass===!0){_t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Ae)},this.getViewport=function(C){return C.copy(ht)},this.setViewport=function(C,H,ne,Q){C.isVector4?ht.set(C.x,C.y,C.z,C.w):ht.set(C,H,ne,Q),Ie.viewport(Ae.copy(ht).multiplyScalar(Ur()).round())},this.getScissor=function(C){return C.copy(jt)},this.setScissor=function(C,H,ne,Q){C.isVector4?jt.set(C.x,C.y,C.z,C.w):jt.set(C,H,ne,Q),Ie.scissor(Ue.copy(jt).multiplyScalar(Ur()).round())},this.getScissorTest=function(){return fn},this.setScissorTest=function(C){Ie.setScissorTest(fn=C)},this.setOpaqueSort=function(C){ft=C},this.setTransparentSort=function(C){Un=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,ne=!0){let Q=0;if(C){let te=!1;if(oe!==null){let ke=oe.texture.format;te=m.has(ke)}if(te){let ke=oe.texture.type,je=g.has(ke),Le=$e.getClearColor(),qe=$e.getClearAlpha(),ot=Le.r,wt=Le.g,Ht=Le.b;je?(S[0]=ot,S[1]=wt,S[2]=Ht,S[3]=qe,q.clearBufferuiv(q.COLOR,0,S)):(P[0]=ot,P[1]=wt,P[2]=Ht,P[3]=qe,q.clearBufferiv(q.COLOR,0,P))}else Q|=q.COLOR_BUFFER_BIT}H&&(Q|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&q.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),Z=C},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",it,!1),t.removeEventListener("webglcontextcreationerror",He,!1),F!==null&&F.dispose(),$e.dispose(),Pe.dispose(),le.dispose(),Mt.dispose(),mt.dispose(),D.dispose(),ye.dispose(),j.dispose(),Fe.dispose(),Ve.dispose(),fe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Xy),ve.removeEventListener("sessionend",Yy),Go.stop()};function It(C){C.preventDefault(),ug("WebGLRenderer: Context Lost."),O=!0}function it(){ug("WebGLRenderer: Context Restored."),O=!1;let C=ai.autoReset,H=Ce.enabled,ne=Ce.autoUpdate,Q=Ce.needsUpdate,te=Ce.type;gt(),ai.autoReset=C,Ce.enabled=H,Ce.autoUpdate=ne,Ce.needsUpdate=Q,Ce.type=te}function He(C){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Pt(C){let H=C.target;H.removeEventListener("dispose",Pt),Jn(H)}function Jn(C){ia(C),mt.remove(C)}function ia(C){let H=mt.get(C).programs;H!==void 0&&(H.forEach(function(ne){fe.releaseProgram(ne)}),(C.isShaderMaterial||C.isNodeMaterial)&&fe.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,ne,Q,te,ke){H===null&&(H=pr);let je=te.isMesh&&te.matrixWorld.determinantAffine()<0,Le=n3(C,H,ne,Q,te);Ie.setMaterial(Q,je);let qe=ne.index,ot=1;if(Q.wireframe===!0){if(qe=j.getWireframeAttribute(ne),qe===void 0)return;ot=2}let wt=ne.drawRange,Ht=ne.attributes.position,nt=wt.start*ot,zt=(wt.start+wt.count)*ot;ke!==null&&(nt=Math.max(nt,ke.start*ot),zt=Math.min(zt,(ke.start+ke.count)*ot)),qe!==null?(nt=Math.max(nt,0),zt=Math.min(zt,qe.count)):Ht!=null&&(nt=Math.max(nt,0),zt=Math.min(zt,Ht.count));let Fn=zt-nt;if(Fn<0||Fn===1/0)return;Fe.setup(te,Q,Le,ne,qe);let gn,dn=se;if(qe!==null&&(gn=R.get(qe),dn=xe,dn.setIndex(gn)),te.isMesh)Q.wireframe===!0?(Ie.setLineWidth(Q.wireframeLinewidth*Ur()),dn.setMode(q.LINES)):dn.setMode(q.TRIANGLES);else if(te.isLine){let ki=Q.linewidth;ki===void 0&&(ki=1),Ie.setLineWidth(ki*Ur()),te.isLineSegments?dn.setMode(q.LINES):te.isLineLoop?dn.setMode(q.LINE_LOOP):dn.setMode(q.LINE_STRIP)}else te.isPoints?dn.setMode(q.POINTS):te.isSprite&&dn.setMode(q.TRIANGLES);if(te.isBatchedMesh)if(An.get("WEBGL_multi_draw"))dn.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let ki=te._multiDrawStarts,Qe=te._multiDrawCounts,Zi=te._multiDrawCount,en=qe?R.get(qe).bytesPerElement:1,Wo=mt.get(Q).currentProgram.getUniforms();for(let Li=0;Li<Zi;Li++)Wo.setValue(q,"_gl_DrawID",Li),dn.render(ki[Li]/en,Qe[Li])}else if(te.isInstancedMesh)dn.renderInstances(nt,Fn,te.count);else if(ne.isInstancedBufferGeometry){let ki=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Qe=Math.min(ne.instanceCount,ki);dn.renderInstances(nt,Fn,Qe)}else dn.render(nt,Fn)};function qy(C,H,ne,Q){Z!==null&&C.isNodeMaterial&&Z.setObject(Q,C),zn===!0&&ce.setState(C,ne,!1),C.transparent===!0&&C.side===zi&&C.forceSinglePass===!1?(C.side=Ki,C.needsUpdate=!0,Mh(C,H,Q),C.side=oo,C.needsUpdate=!0,Mh(C,H,Q),C.side=zi):Mh(C,H,Q)}this.compile=function(C,H,ne=null){ne===null&&(ne=C),Z!==null&&Z.renderStart(C,H,ne),E=le.get(ne),E.init(H),T.push(E),ne.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),C!==ne&&C.traverseVisible(function(te){te.isLight&&te.layers.test(H.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),Z!==null&&Z.updateLights(E.state.lightsArray),Dr=this.localClippingEnabled,zn=ce.init(this.clippingPlanes,Dr),zn===!0&&ce.setGlobalState(this.clippingPlanes,H),Z!==null&&Ce.render(E.state.shadowsArray,ne,H);let Q=new Set;return C.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let ke=te.material;if(ke)if(Array.isArray(ke))for(let je=0;je<ke.length;je++){let Le=ke[je];qy(Le,ne,H,te),Q.add(Le)}else qy(ke,ne,H,te),Q.add(ke)}),E=T.pop(),Z!==null&&Z.renderEnd(),Q},this.compileAsync=function(C,H,ne=null){let Q=this.compile(C,H,ne);return new Promise(te=>{function ke(){if(Q.forEach(function(je){let qe=mt.get(je).currentProgram;(qe===void 0||qe.isReady())&&Q.delete(je)}),Q.size===0){te(C);return}setTimeout(ke,10)}An.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let o0=null;function e3(C){o0&&o0(C)}function Xy(){Go.stop()}function Yy(){Go.start()}let Go=new zv;Go.setAnimationLoop(e3),typeof self<"u"&&Go.setContext(self),this.setAnimationLoop=function(C){o0=C,ve.setAnimationLoop(C),C===null?Go.stop():Go.start()},ve.addEventListener("sessionstart",Xy),ve.addEventListener("sessionend",Yy),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Z!==null&&Z.renderStart(C,H);let ne=ve.enabled===!0&&ve.isPresenting===!0,Q=F!==null&&(oe===null||ne)&&F.begin(N,oe);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(H),H=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(N,C,H,oe),E=le.get(C,T.length),E.init(H),E.state.textureUnits=Mt.getTextureUnits(),T.push(E),Tn.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?bi.setFromArrayCamera(H):Vt.setFromProjectionMatrix(Tn,Or,H.reversedDepth),Dr=this.localClippingEnabled,zn=ce.init(this.clippingPlanes,Dr),A=Pe.get(C,x.length),A.init(),x.push(A),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let je=N.xr.getDepthSensingMesh();je!==null&&l0(je,H,-1/0,N.sortObjects)}l0(C,H,0,N.sortObjects),A.finish(),Z!==null&&Z.updateLights(E.state.lightsArray),N.sortObjects===!0&&A.sort(ft,Un),Nr=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Nr&&$e.addToRenderList(A,C),this.info.autoReset===!0&&this.info.reset(),zn===!0&&ce.beginShadows();let te=E.state.shadowsArray;if(Ce.render(te,C,H),zn===!0&&ce.endShadows(),(Q&&F.hasRenderPass())===!1){let je=A.opaque,Le=A.transmissive;if(E.setupLights(),H.isArrayCamera){let qe=H.cameras;if(Le.length>0)for(let ot=0,wt=qe.length;ot<wt;ot++){let Ht=qe[ot];Jy(je,Le,C,Ht)}Nr&&$e.render(C);for(let ot=0,wt=qe.length;ot<wt;ot++){let Ht=qe[ot];Zy(A,C,Ht,Ht.viewport)}}else Le.length>0&&Jy(je,Le,C,H),Nr&&$e.render(C),Zy(A,C,H)}oe!==null&&$===0&&(Mt.updateMultisampleRenderTarget(oe),Mt.updateRenderTargetMipmap(oe)),Q&&F.end(N),C.isScene===!0&&C.onAfterRender(N,C,H),Fe.resetDefaultState(),J=-1,he=null,T.pop(),T.length>0?(E=T[T.length-1],Mt.setTextureUnits(E.state.textureUnits),zn===!0&&ce.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,Z!==null&&Z.renderEnd()};function l0(C,H,ne,Q){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){let je=H.isArrayCamera?bi:Vt;if(!C.frustumCulled||C.intersectsFrustum(je)){Q&&Si.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Tn);let Le=ye.update(C),qe=C.material;qe.visible&&A.push(C,Le,qe,ne,Si.z,null,H)}}else if(C.isMesh||C.isLine||C.isPoints){let je=H.isArrayCamera?bi:Vt;if(!C.frustumCulled||C.intersectsFrustum(je)){let Le=ye.update(C),qe=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Si.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Si.copy(Le.boundingSphere.center)),Si.applyMatrix4(C.matrixWorld).applyMatrix4(Tn)),Array.isArray(qe)){let ot=Le.groups;for(let wt=0,Ht=ot.length;wt<Ht;wt++){let nt=ot[wt],zt=qe[nt.materialIndex];zt&&zt.visible&&A.push(C,Le,zt,ne,Si.z,nt,H)}}else qe.visible&&A.push(C,Le,qe,ne,Si.z,null,H)}}}let ke=C.children;for(let je=0,Le=ke.length;je<Le;je++)l0(ke[je],H,ne,Q)}function Zy(C,H,ne,Q){let{opaque:te,transmissive:ke,transparent:je}=C;E.setupLightsView(ne),zn===!0&&ce.setGlobalState(N.clippingPlanes,ne),Q&&Ie.viewport(Ae.copy(Q)),te.length>0&&wf(te,H,ne),ke.length>0&&wf(ke,H,ne),je.length>0&&wf(je,H,ne),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Jy(C,H,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let nt=An.has("EXT_color_buffer_half_float")||An.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new xr(1,1,{generateMipmaps:!0,type:nt?ua:wr,minFilter:Xa,samples:Math.max(4,En.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let ke=E.state.transmissionRenderTarget[Q.id],je=Q.viewport||Ae;ke.setSize(je.z*N.transmissionResolutionScale,je.w*N.transmissionResolutionScale);let Le=N.getRenderTarget(),qe=N.getActiveCubeFace(),ot=N.getActiveMipmapLevel();N.setRenderTarget(ke),N.getClearColor(ae),Ee=N.getClearAlpha(),Ee<1&&N.setClearColor(16777215,.5),N.clear(),Nr&&$e.render(ne);let wt=N.toneMapping;N.toneMapping=qa;let Ht=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),zn===!0&&ce.setGlobalState(N.clippingPlanes,Q),wf(C,ne,Q),Mt.updateMultisampleRenderTarget(ke),Mt.updateRenderTargetMipmap(ke),An.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let zt=0,Fn=H.length;zt<Fn;zt++){let gn=H[zt],{object:dn,geometry:ki,material:Qe,group:Zi}=gn;if(Qe.side===zi&&dn.layers.test(Q.layers)){let en=Qe.side;Qe.side=Ki,Qe.needsUpdate=!0,Ky(dn,ne,Q,ki,Qe,Zi),Qe.side=en,Qe.needsUpdate=!0,nt=!0}}nt===!0&&(Mt.updateMultisampleRenderTarget(ke),Mt.updateRenderTargetMipmap(ke))}N.setRenderTarget(Le,qe,ot),N.setClearColor(ae,Ee),Ht!==void 0&&(Q.viewport=Ht),N.toneMapping=wt}function wf(C,H,ne){let Q=H.isScene===!0?H.overrideMaterial:null;for(let te=0,ke=C.length;te<ke;te++){let je=C[te],{object:Le,geometry:qe,group:ot}=je,wt=je.material;wt.allowOverride===!0&&Q!==null&&(wt=Q),Le.layers.test(ne.layers)&&Ky(Le,H,ne,qe,wt,ot)}}function Ky(C,H,ne,Q,te,ke){Z!==null&&te.isNodeMaterial&&Z.setObject(C,te),C.onBeforeRender(N,H,ne,Q,te,ke),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),te.onBeforeRender(N,H,ne,Q,C,ke),te.transparent===!0&&te.side===zi&&te.forceSinglePass===!1?(te.side=Ki,te.needsUpdate=!0,N.renderBufferDirect(ne,H,Q,te,C,ke),te.side=oo,te.needsUpdate=!0,N.renderBufferDirect(ne,H,Q,te,C,ke),te.side=zi):N.renderBufferDirect(ne,H,Q,te,C,ke),C.onAfterRender(N,H,ne,Q,te,ke)}function $y(C){let H=0;for(let ne of C)ne.texture!==null&&H++;return H}function Mh(C,H,ne){H.isScene!==!0&&(H=pr);let Q=mt.get(C),te=E.state.lights,ke=E.state.shadowsArray,je=te.state.version,Le=fe.getParameters(C,te.state,ke,H,ne,E.state.lightProbeGridArray),qe=fe.getProgramCacheKey(Le),ot=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?H.environment:null,Q.fog=H.fog;let wt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=D.get(C.envMap||Q.environment,wt),Q.envMapRotation=Q.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,ot===void 0&&(C.addEventListener("dispose",Pt),ot=new Map,Q.programs=ot,Q.programVariants=new Map);let Ht=ot.get(qe);if(Ht!==void 0){if(Q.currentProgram===Ht&&Q.lightsStateVersion===je)return Qy(C,Le),Ht}else Le.uniforms=fe.getUniforms(C),Z!==null&&C.isNodeMaterial&&Z.build(C,ne,Le),C.onBeforeCompile(Le,N),Ht=fe.acquireProgram(Le,qe),ot.set(qe,Ht),Q.uniforms=Le.uniforms;let nt=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(nt.clippingPlanes=ce.uniform),Qy(C,Le),Q.needsLights=r3(C),Q.lightsStateVersion=je,Q.needsLights&&(nt.ambientLightColor.value=te.state.ambient,nt.sunLights.value=te.state.sun,nt.sunLightShadows.value=te.state.sunShadow,nt.directionalLights.value=te.state.directional,nt.directionalLightShadows.value=te.state.directionalShadow,nt.spotLights.value=te.state.spot,nt.spotLightShadows.value=te.state.spotShadow,nt.rectAreaLights.value=te.state.rectArea,nt.ltc_1.value=te.state.rectAreaLTC1,nt.ltc_2.value=te.state.rectAreaLTC2,nt.pointLights.value=te.state.point,nt.pointLightShadows.value=te.state.pointShadow,nt.hemisphereLights.value=te.state.hemi,nt.sunShadowMatrix.value=te.state.sunShadowMatrix,nt.sunShadowCascade.value=te.state.sunShadowCascade,nt.directionalShadowMatrix.value=te.state.directionalShadowMatrix,nt.spotLightMatrix.value=te.state.spotLightMatrix,nt.spotLightMap.value=te.state.spotLightMap,nt.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=$y(E.state.lightProbeGridArray),Q.currentProgram=Ht,Q.uniformsList=null,Ht}function t3(C,H,ne,Q,te){let ke=mt.get(C),je=ke.currentProgram.id+","+Q+","+te,Le=ke.programVariants.get(je);return Le===void 0?(Le=Mh(C,H,ne),ke.programVariants.set(je,Le)):(ke.currentProgram=Le,ke.uniformsList=null,ke.outputColorSpace=Q,ke.toneMapping=te),Le}function jy(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=Tc.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function Qy(C,H){let ne=mt.get(C);ne.outputColorSpace=H.outputColorSpace,ne.batching=H.batching,ne.batchingColor=H.batchingColor,ne.instancing=H.instancing,ne.instancingColor=H.instancingColor,ne.instancingMorph=H.instancingMorph,ne.skinning=H.skinning,ne.morphTargets=H.morphTargets,ne.morphNormals=H.morphNormals,ne.morphColors=H.morphColors,ne.morphTargetsCount=H.morphTargetsCount,ne.numClippingPlanes=H.numClippingPlanes,ne.numIntersection=H.numClipIntersection,ne.vertexAlphas=H.vertexAlphas,ne.vertexTangents=H.vertexTangents,ne.toneMapping=H.toneMapping}function n3(C,H,ne,Q,te){H.isScene!==!0&&(H=pr),Mt.resetTextureUnits();let ke=H.fog,je=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?H.environment:null,Le=oe===null?N.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Ft.workingColorSpace,qe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ot=D.get(Q.envMap||je,qe),wt=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Ht=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),nt=!!ne.morphAttributes.position,zt=!!ne.morphAttributes.normal,Fn=!!ne.morphAttributes.color,gn=qa;Q.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(gn=N.toneMapping);let dn=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ki=dn!==void 0?dn.length:0,Qe=mt.get(Q),Zi=E.state.lights;if(zn===!0&&(Dr===!0||C!==he)){let wn=C===he&&Q.id===J;ce.setState(Q,C,wn)}let en=!1,Wo=!1;Q.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Zi.state.version||te.isBatchedMesh&&Qe.batching===!1||!te.isBatchedMesh&&Qe.batching===!0||te.isBatchedMesh&&Qe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Qe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Qe.instancing===!1||!te.isInstancedMesh&&Qe.instancing===!0||te.isSkinnedMesh&&Qe.skinning===!1||!te.isSkinnedMesh&&Qe.skinning===!0||te.isInstancedMesh&&Qe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Qe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Qe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Qe.instancingMorph===!1&&te.morphTexture!==null||Qe.envMap!==ot||Q.fog===!0&&Qe.fog!==ke||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ce.numPlanes||Qe.numIntersection!==ce.numIntersection)||Qe.vertexAlphas!==wt||Qe.vertexTangents!==Ht||Qe.morphTargets!==nt||Qe.morphNormals!==zt||Qe.morphColors!==Fn||Qe.morphTargetsCount!==ki||Qe.numLightProbeGrids!==$y(E.state.lightProbeGridArray)?en=!0:(Qe.outputColorSpace!==Le||Qe.toneMapping!==gn)&&(Wo=!0):(en=!0,Qe.__version=Q.version);let Li=Qe.currentProgram;(en===!0||Wo===!0)&&(Li=Wo===!0?t3(Q,H,te,Le,gn):Mh(Q,H,te),Z&&Q.isNodeMaterial&&Z.onUpdateProgram(Q,Li,Qe));let _f=!1,Ks=!1,qo=!1,Kt=Li.getUniforms(),di=Qe.uniforms;if(Ie.useProgram(Li.program)&&(_f=!0,Ks=!0,qo=!0),Q.id!==J&&(J=Q.id,Ks=!0),_f||he!==C){Ie.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Kt.setValue(q,"projectionMatrix",C.projectionMatrix),Kt.setValue(q,"viewMatrix",C.matrixWorldInverse);let si=Kt.map.cameraPosition;si!==void 0&&si.setValue(q,na.setFromMatrixPosition(C.matrixWorld)),En.logarithmicDepthBuffer&&Kt.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Kt.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),he!==C&&(he=C,Ks=!0,qo=!0)}if(Qe.needsLights&&(Zi.state.sunShadowMap.length>0&&Kt.setValue(q,"sunShadowMap",Zi.state.sunShadowMap,Mt),Zi.state.directionalShadowMap.length>0&&Kt.setValue(q,"directionalShadowMap",Zi.state.directionalShadowMap,Mt),Zi.state.spotShadowMap.length>0&&Kt.setValue(q,"spotShadowMap",Zi.state.spotShadowMap,Mt),Zi.state.pointShadowMap.length>0&&Kt.setValue(q,"pointShadowMap",Zi.state.pointShadowMap,Mt)),te.isSkinnedMesh){Kt.setOptional(q,te,"bindMatrix"),Kt.setOptional(q,te,"bindMatrixInverse");let wn=te.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Kt.setValue(q,"boneTexture",wn.boneTexture,Mt))}te.isBatchedMesh&&(Kt.setOptional(q,te,"batchingTexture"),Kt.setValue(q,"batchingTexture",te._matricesTexture,Mt),Kt.setOptional(q,te,"batchingIdTexture"),Kt.setValue(q,"batchingIdTexture",te._indirectTexture,Mt),Kt.setOptional(q,te,"batchingColorTexture"),te._colorsTexture!==null&&Kt.setValue(q,"batchingColorTexture",te._colorsTexture,Mt));let ra=ne.morphAttributes;if((ra.position!==void 0||ra.normal!==void 0||ra.color!==void 0)&&z.update(te,ne,Li),(Ks||Qe.receiveShadow!==te.receiveShadow)&&(Qe.receiveShadow=te.receiveShadow,Kt.setValue(q,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&H.environment!==null&&(di.envMapIntensity.value=H.environmentIntensity),di.dfgLUT!==void 0&&(di.dfgLUT.value=BA()),Ks){if(Kt.setValue(q,"toneMappingExposure",N.toneMappingExposure),Qe.needsLights&&i3(di,qo),ke&&Q.fog===!0&&Re.refreshFogUniforms(di,ke),Re.refreshMaterialUniforms(di,Q,Se,Be,E.state.transmissionRenderTarget[C.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){let wn=_,si=0;for(let La of E.state.lightProbeGridArray)La.texture!==null&&(wn.textures[si]=La.texture,wn.min[si]=La.boundingBox.min,wn.max[si]=La.boundingBox.max,wn.resolution[si]=La.resolution,wn.intensity[si]=La.intensity,si++);for(let La in wn)wn[La].length=si;di.probesSH.value=wn.textures,di.probesMin.value=wn.min,di.probesMax.value=wn.max,di.probesResolution.value=wn.resolution,di.probesIntensity.value=wn.intensity}Tc.upload(q,jy(Qe),di,Mt)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Tc.upload(q,jy(Qe),di,Mt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Kt.setValue(q,"center",te.center),Kt.setValue(q,"modelViewMatrix",te.modelViewMatrix),Kt.setValue(q,"normalMatrix",te.normalMatrix),Kt.setValue(q,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let wn=Q.uniformsGroups;for(let si=0,La=wn.length;si<La;si++){let tx=wn[si];Ve.update(tx,Li),Ve.bind(tx,Li)}}return Li}function i3(C,H){C.ambientLightColor.needsUpdate=H,C.sunLights.needsUpdate=H,C.sunLightShadows.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function r3(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return ee},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return oe},this.setRenderTargetTextures=function(C,H,ne){let Q=mt.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),mt.get(C.texture).__webglTexture=H,mt.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let ne=mt.get(C);ne.__webglFramebuffer=H,ne.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(C,H=0,ne=0){oe=C,ee=H,$=ne;let Q=null,te=!1,ke=!1;if(C){let Le=mt.get(C);if(Le.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(q.FRAMEBUFFER,Le.__webglFramebuffer),Ae.copy(C.viewport),Ue.copy(C.scissor),vt=C.scissorTest,Ie.viewport(Ae),Ie.scissor(Ue),Ie.setScissorTest(vt),J=-1;return}else if(Le.__webglFramebuffer===void 0)Mt.setupRenderTarget(C);else if(Le.__hasExternalTextures)Mt.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let wt=C.depthTexture;if(Le.__boundDepthTexture!==wt){if(wt!==null&&mt.has(wt)&&(C.width!==wt.image.width||C.height!==wt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(C)}}let qe=C.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(ke=!0);let ot=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ot[H])?Q=ot[H][ne]:Q=ot[H],te=!0):C.samples>0&&Mt.useMultisampledRTT(C)===!1?Q=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(ot)?Q=ot[ne]:Q=ot,Ae.copy(C.viewport),Ue.copy(C.scissor),vt=C.scissorTest}else Ae.copy(ht).multiplyScalar(Se).round(),Ue.copy(jt).multiplyScalar(Se).round(),vt=fn;if(ne!==0&&(Q=L),Ie.bindFramebuffer(q.FRAMEBUFFER,Q)&&Ie.drawBuffers(C,Q),Ie.viewport(Ae),Ie.scissor(Ue),Ie.setScissorTest(vt),te){let Le=mt.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,ne)}else if(ke){let Le=H;for(let qe=0;qe<C.textures.length;qe++){let ot=mt.get(C.textures[qe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+qe,ot.__webglTexture,ne,Le)}}else if(C!==null&&ne!==0){let Le=mt.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,ne)}J=-1};function ex(C){let H=mt.get(C);return(H.__readFormat!==C.format||H.__readType!==C.type)&&(H.__readFormat=C.format,H.__readType=C.type,H.__formatReadable=En.textureFormatReadable(C.format),H.__typeReadable=En.textureTypeReadable(C.type)),H}this.readRenderTargetPixels=function(C,H,ne,Q,te,ke,je,Le=0){if(!(C&&C.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(qe=qe[je]),Array.isArray(qe)&&(qe=qe[0]),qe){let ot=Ie.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,qe);try{let wt=C.textures[Le],Ht=wt.format,nt=wt.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let zt=ex(wt);if(zt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-Q&&ne>=0&&ne<=C.height-te&&q.readPixels(H,ne,Q,te,Me.convert(Ht),Me.convert(nt),ke)}finally{Ie.bindFramebuffer(q.READ_FRAMEBUFFER,ot)}}},this.readRenderTargetPixelsAsync=async function(C,H,ne,Q,te,ke,je,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&je!==void 0&&(qe=qe[je]),Array.isArray(qe)&&(qe=qe[0]),qe)if(H>=0&&H<=C.width-Q&&ne>=0&&ne<=C.height-te){let ot=Ie.getBoundFramebuffer(q.READ_FRAMEBUFFER);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,qe);let wt=C.textures[Le],Ht=wt.format,nt=wt.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);let zt=ex(wt);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fn=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Fn),q.bufferData(q.PIXEL_PACK_BUFFER,ke.byteLength,q.STREAM_READ),q.readPixels(H,ne,Q,te,Me.convert(Ht),Me.convert(nt),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(q.READ_FRAMEBUFFER,ot);let gn=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await hv(q,gn,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Fn),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ke),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Fn),q.deleteSync(gn),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,ne=0){let Q=Math.pow(2,-ne),te=Math.floor(C.image.width*Q),ke=Math.floor(C.image.height*Q),je=H!==null?H.x:0,Le=H!==null?H.y:0;Mt.setTexture2D(C,0),Ie.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ne,0,0,je,Le,te,ke),Ie.unbindTexture()},this.copyTextureToTexture=function(C,H,ne=null,Q=null,te=0,ke=0){let je,Le,qe,ot,wt,Ht,nt,zt,Fn,gn=C.isCompressedTexture?C.mipmaps[ke]:C.image;if(ne!==null)je=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,qe=ne.isBox3?ne.max.z-ne.min.z:1,ot=ne.min.x,wt=ne.min.y,Ht=ne.isBox3?ne.min.z:0;else{let Kt=Math.pow(2,-te);je=Math.floor(C.width*Kt),Le=Math.floor(C.height*Kt),C.isDataArrayTexture?qe=gn.depth:C.isData3DTexture?qe=Math.floor(gn.depth*Kt):qe=1,ot=0,wt=0,Ht=0}Q!==null?(nt=Q.x,zt=Q.y,Fn=Q.z):(nt=0,zt=0,Fn=0);let dn=Me.convert(H.format),ki=Me.convert(H.type),Qe;H.isData3DTexture?(Mt.setTexture3D(H,0),Qe=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Mt.setTexture2DArray(H,0),Qe=q.TEXTURE_2D_ARRAY):(Mt.setTexture2D(H,0),Qe=q.TEXTURE_2D),Ie.activeTexture(q.TEXTURE0),Ie.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),Ie.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ie.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);let Zi=Ie.getParameter(q.UNPACK_ROW_LENGTH),en=Ie.getParameter(q.UNPACK_IMAGE_HEIGHT),Wo=Ie.getParameter(q.UNPACK_SKIP_PIXELS),Li=Ie.getParameter(q.UNPACK_SKIP_ROWS),_f=Ie.getParameter(q.UNPACK_SKIP_IMAGES);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,gn.width),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,gn.height),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,ot),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,wt),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,Ht);let Ks=C.isDataArrayTexture||C.isData3DTexture,qo=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let Kt=mt.get(C),di=mt.get(H),ra=mt.get(Kt.__renderTarget),wn=mt.get(di.__renderTarget);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,ra.__webglFramebuffer),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let si=0;si<qe;si++)Ks&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mt.get(C).__webglTexture,te,Ht+si),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,mt.get(H).__webglTexture,ke,Fn+si)),q.blitFramebuffer(ot,wt,ot+je,wt+Le,nt,zt,nt+je,zt+Le,q.DEPTH_BUFFER_BIT,q.NEAREST);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(te!==0||C.isRenderTargetTexture||mt.has(C)){let Kt=mt.get(C),di=mt.get(H);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,V),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,X);for(let ra=0;ra<qe;ra++)Ks?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Kt.__webglTexture,te,Ht+ra):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Kt.__webglTexture,te),qo?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,di.__webglTexture,ke,Fn+ra):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,di.__webglTexture,ke),te!==0?q.blitFramebuffer(ot,wt,ot+je,wt+Le,nt,zt,nt+je,zt+Le,q.COLOR_BUFFER_BIT,q.NEAREST):qo?q.copyTexSubImage3D(Qe,ke,nt,zt,Fn+ra,ot,wt,je,Le):q.copyTexSubImage2D(Qe,ke,nt,zt,ot,wt,je,Le);Ie.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else qo?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Qe,ke,nt,zt,Fn,je,Le,qe,dn,ki,gn.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Qe,ke,nt,zt,Fn,gn.width,gn.height,qe,dn,gn.data):q.texSubImage3D(Qe,ke,nt,zt,Fn,je,Le,qe,dn,ki,gn):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,ke,nt,zt,je,Le,dn,ki,gn.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,ke,nt,zt,gn.width,gn.height,dn,gn.data):q.texSubImage2D(q.TEXTURE_2D,ke,nt,zt,je,Le,dn,ki,gn);Ie.pixelStorei(q.UNPACK_ROW_LENGTH,Zi),Ie.pixelStorei(q.UNPACK_IMAGE_HEIGHT,en),Ie.pixelStorei(q.UNPACK_SKIP_PIXELS,Wo),Ie.pixelStorei(q.UNPACK_SKIP_ROWS,Li),Ie.pixelStorei(q.UNPACK_SKIP_IMAGES,_f),ke===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Qe),Ie.unbindTexture()},this.initRenderTarget=function(C){mt.get(C).__webglFramebuffer===void 0&&Mt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Mt.setTextureCube(C,0):C.isData3DTexture?Mt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Mt.setTexture2DArray(C,0):Mt.setTexture2D(C,0),Ie.unbindTexture()},this.resetState=function(){ee=0,$=0,oe=null,Ie.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Or}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var br=Uint8Array,Rc=Uint16Array,VA=Int32Array,Zv=new br([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Jv=new br([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),HA=new br([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Kv=function(n,e){for(var t=new Rc(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new VA(t[30]),i=1;i<30;++i)for(var a=t[i];a<t[i+1];++a)r[a]=a-t[i]<<5|i;return{b:t,r}},$v=Kv(Zv,2),jv=$v.b,GA=$v.r;jv[28]=258,GA[258]=28;var Qv=Kv(Jv,0),WA=Qv.b,Lk=Qv.r,Ng=new Rc(32768);for(tn=0;tn<32768;++tn)Cs=(tn&43690)>>1|(tn&21845)<<1,Cs=(Cs&52428)>>2|(Cs&13107)<<2,Cs=(Cs&61680)>>4|(Cs&3855)<<4,Ng[tn]=((Cs&65280)>>8|(Cs&255)<<8)>>1;var Cs,tn,iu=(function(n,e,t){for(var i=n.length,r=0,a=new Rc(e);r<i;++r)n[r]&&++a[n[r]-1];var s=new Rc(e);for(r=1;r<e;++r)s[r]=s[r-1]+a[r-1]<<1;var o;if(t){o=new Rc(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],f=s[n[r]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Ng[f]>>l]=c}else for(o=new Rc(i),r=0;r<i;++r)n[r]&&(o[r]=Ng[s[n[r]-1]++]>>15-n[r]);return o}),ru=new br(288);for(tn=0;tn<144;++tn)ru[tn]=8;var tn;for(tn=144;tn<256;++tn)ru[tn]=9;var tn;for(tn=256;tn<280;++tn)ru[tn]=7;var tn;for(tn=280;tn<288;++tn)ru[tn]=8;var tn,e2=new br(32);for(tn=0;tn<32;++tn)e2[tn]=5;var tn;var qA=iu(ru,9,1);var XA=iu(e2,5,1),Lg=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},fa=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Dg=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},YA=function(n){return(n+7)/8|0},ZA=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new br(n.subarray(e,t))};var JA=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],da=function(n,e,t){var i=new Error(e||JA[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,da),!t)throw i;return i},KA=function(n,e,t,i){var r=n.length,a=i?i.length:0;if(!r||e.f&&!e.l)return t||new br(0);var s=!t,o=s||e.i!=2,l=e.i;s&&(t=new br(r*3));var c=function(ht){var jt=t.length;if(ht>jt){var fn=new br(Math.max(jt*2,ht));fn.set(t),t=fn}},h=e.f||0,f=e.p||0,u=e.b||0,p=e.l,d=e.d,w=e.m,m=e.n,g=r*8;do{if(!p){h=fa(n,f,1);var S=fa(n,f+1,3);if(f+=3,S)if(S==1)p=qA,d=XA,w=9,m=5;else if(S==2){var E=fa(n,f,31)+257,x=fa(n,f+10,15)+4,T=E+fa(n,f+5,31)+1;f+=14;for(var F=new br(T),N=new br(19),O=0;O<x;++O)N[HA[O]]=fa(n,f+O*3,7);f+=x*3;for(var Z=Lg(N),L=(1<<Z)-1,V=iu(N,Z,1),O=0;O<T;){var X=V[fa(n,f,L)];f+=X&15;var P=X>>4;if(P<16)F[O++]=P;else{var ee=0,$=0;for(P==16?($=3+fa(n,f,3),f+=2,ee=F[O-1]):P==17?($=3+fa(n,f,7),f+=3):P==18&&($=11+fa(n,f,127),f+=7);$--;)F[O++]=ee}}var oe=F.subarray(0,E),J=F.subarray(E);w=Lg(oe),m=Lg(J),p=iu(oe,w,1),d=iu(J,m,1)}else da(1);else{var P=YA(f)+4,_=n[P-4]|n[P-3]<<8,A=P+_;if(A>r){l&&da(0);break}o&&c(u+_),t.set(n.subarray(P,A),u),e.b=u+=_,e.p=f=A*8,e.f=h;continue}if(f>g){l&&da(0);break}}o&&c(u+131072);for(var he=(1<<w)-1,Ae=(1<<m)-1,Ue=f;;Ue=f){var ee=p[Dg(n,f)&he],vt=ee>>4;if(f+=ee&15,f>g){l&&da(0);break}if(ee||da(2),vt<256)t[u++]=vt;else if(vt==256){Ue=f,p=null;break}else{var ae=vt-254;if(vt>264){var O=vt-257,Ee=Zv[O];ae=fa(n,f,(1<<Ee)-1)+jv[O],f+=Ee}var Je=d[Dg(n,f)&Ae],Be=Je>>4;Je||da(3),f+=Je&15;var J=WA[Be];if(Be>3){var Ee=Jv[Be];J+=Dg(n,f)&(1<<Ee)-1,f+=Ee}if(f>g){l&&da(0);break}o&&c(u+131072);var Se=u+ae;if(u<J){var ft=a-J,Un=Math.min(J,Se);for(ft+u<0&&da(3);u<Un;++u)t[u]=i[ft+u]}for(;u<Se;++u)t[u]=t[u-J]}}e.l=p,e.p=Ue,e.b=u,e.f=h,p&&(h=1,e.m=w,e.d=d,e.n=m)}while(!h);return u!=t.length&&s?ZA(t,0,u):t.subarray(0,u)};var $A=new br(0);var jA=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&da(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},QA=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function mp(n,e){var t=jA(n);return t+8>n.length&&da(6,"invalid gzip data"),KA(n.subarray(t,-8),{i:2},e&&e.out||new br(QA(n)),e&&e.dictionary)}var eE=typeof TextDecoder<"u"&&new TextDecoder,tE=0;try{eE.decode($A,{stream:!0}),tE=1}catch{}var nE="?v=2eff214dc7";async function Hr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,a=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{a();let s=await fetch(n+nE,{signal:i.signal});if(!s.ok)throw Error(n+" "+s.status);if(!s.body?.getReader){let c=await s.blob();return clearTimeout(r),c}let o=[],l=s.body.getReader();for(;;){let{done:c,value:h}=await l.read();if(c)break;a(),o.push(h)}return clearTimeout(r),new Blob(o,{type:s.headers.get("content-type")||""})}catch(s){if(clearTimeout(r),t>=e)throw s;await new Promise(o=>setTimeout(o,500*t))}}}function au(n,e=()=>location.reload()){let t=document.querySelector("#load");t.classList.remove("gone"),t.innerHTML=`<p>${n}</p>`,t.style.pointerEvents="auto",t.onclick=e}Ft.enabled=!1;var Is=document.querySelector("canvas"),qn=(()=>{try{return new fp({canvas:Is,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw au("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();qn.outputColorSpace=jo;var Xe=new Dh,ie=new Ji(66,.5,.012,60);ie.rotation.order="YXZ";Xe.add(ie);var Rn=(n=0,e=0,t=0)=>new G(n,e,t),De={lamp:{value:Rn()},corr:{value:Rn()},moon:{value:Rn()},tube:{value:Rn()},spill:{value:Rn()},amb:{value:Rn()},lampAt:{value:Rn(1.162,1.07,.292)},torchAt:{value:Rn()},torchTo:{value:Rn(0,0,-1)},torch:{value:0},medicAt:{value:Rn()},medicTo:{value:Rn(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:Rn()},feet:{value:new G(-3,-3,0)},gap:{value:0},sil:{value:new G(9,0,.1)},glow:{value:Rn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:Rn(1,1,0)},res:{value:new G(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},gp=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own;
`,yp=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.27,.93,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.016-.009*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,xp=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
#if defined(BLADE) || defined(ROOM)
uniform float time;
#endif
void main(){vec3 p=position,n=normal;
#ifdef BLADE
// rain and wind: the tips move, the roots don't
float sw=uv.y*uv.y;p.x+=sw*(.012*sin(time*1.7+p.x*1.9+p.z*1.3)+.006*sin(time*7.3+p.x*31.+p.z*17.));p.z+=sw*.010*sin(time*2.3+p.z*2.7);
#endif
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
#ifdef ROOM
// The six occupied bunks have their own sleeping poses under the covers.
// Exclude the two front right beds and all the loose props.
if(prop.x>.99 && prop.y>.99 && abs(prop.z-.333)<.01 && (p.x<0. || p.z>4.)){
  float back=step(4.,p.z), upper=step(1.,p.y);
  float id=4.*step(0.,p.x)+2.*back+upper;
  vec2 chest=vec2(abs(p.x)-2.31,p.z-2.55-3.*back)*vec2(3.3,5.);
  float breath=.5+.5*sin(time*(1.29+.074*id)+id*2.39);
  p.y+=.013*breath*exp(-dot(chest,chest))*smoothstep(.49,.68,p.y-.93*upper);
}
#endif
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,iE=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
#ifdef HEAD_
in vec3 blink,open,brows,smile;uniform float grin;
#endif
out vec3 P,N,O,R;out vec2 T,AO;out vec4 S,EY;
#ifdef SHELL
uniform float shell;
#endif
void main(){vec3 p=position,n=normal;
#ifdef HEAD_
p+=(blink*look.x+open*look.y+brows*look.z+smile*grin)*.02;
#endif
ivec4 i=ivec4(skinIndex+.5);vec4 w=skinWeight/max(.001,dot(skinWeight,vec4(1.)));mat4 b=bones[i.x]*w.x+bones[i.y]*w.y+bones[i.z]*w.z+bones[i.w]*w.w;
vec4 q=modelMatrix*(b*vec4(p,1.));P=q.xyz;O=R=p;
#ifdef SHELL
R=position;q.xyz+=normalize(mat3(modelMatrix)*(mat3(b)*(n+vec3(0.,-.25,-.15))))*shell*.0027;P=q.xyz;
#endif
N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;gl_Position=projectionMatrix*viewMatrix*q;}`,n2=`
float roadNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  vec4 t=fract(sin(dot(i,vec2(13.7,51.3))+vec4(0.,13.7,51.3,65.))*43513.);
  return mix(mix(t.x,t.y,f.x),mix(t.z,t.w,f.x),f.y);
}
vec3 roadSurface(vec3 d, vec3 horizon){
  float range=eye.y/(-d.y);
  vec2 road=eye.xz+range*d.xz;
  float soil=roadNoise(road*2.6)*.64+roadNoise(road*13.)*.36;
  float lateral=abs(road.y+7.5+.205*(road.x-8.6)+.16*(soil-.5));
  float rut=1.-smoothstep(.06,.26,abs(lateral-.77));
  float wet=rut*smoothstep(.42,.72,soil);
  vec3 ground=vec3(.0038,.0034,.0027)*(.52+soil)+vec3(.007,.011,.016)*wet;
  ground+=vec3(.072,.085,.11)*flash*(soil+wet);
  return mix(ground,horizon,smoothstep(6.,22.,range));
}`,i2=gp+`uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;
#ifdef TINT
uniform vec3 tint;uniform float pale;
#endif
in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;`+yp+n2+`
#ifdef REAL
uniform sampler2D tNor,tGrain;
float hash1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash1(i),hash1(i+vec2(1.,0.)),f.x),mix(hash1(i+vec2(0.,1.)),hash1(i+1.),f.x),f.y);}
// one drop at a time in every hand's breadth of water: a ring that opens and is gone
vec2 ripple(vec2 p,float k){vec2 i=floor(p*k),f=fract(p*k)-.5;float s=hash1(i),t=fract(time*(.9+s*.5)+s*7.);float n=mod(floor(time*(.9+s*.5)+s*7.),61.);vec2 c=vec2(hash1(i+3.1+n),hash1(i+9.7+n))*.4-.2;vec2 d=f-c;float l=length(d),w=(l-t*.30)*42.;return d/max(l,.01)*sin(w)*exp(-w*w*.10)*(1.-t);}
#endif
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
uniform sampler2D tNor;uniform vec3 tone;uniform vec2 aim;uniform float soaked,bump,lidded,dead,shine;uniform vec3 shorn,tan_;
float hash2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
#define BOOT .302
float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash2(i),hash2(i+vec2(1.,0.)),f.x),mix(hash2(i+vec2(0.,1.)),hash2(i+1.),f.x),f.y);}
// Where the hair stops: low in front of the ears, over them, and down to the nape. p: his head at rest.
float scalp(vec3 p){float z=p.z,ax=abs(p.x);float f=mix(1.612,1.640,smoothstep(-.050,-.018,z));f=mix(f,1.650,smoothstep(-.010,.012,z));f=mix(f,1.692,smoothstep(.018,.034,z));f=mix(f,1.670,smoothstep(.060,.070,z));f=mix(f,1.712,smoothstep(.078,.096,z));f=mix(f,1.733-.08*max(0.,ax-.030),smoothstep(.100,.126,z));return p.y-f+.007*(nz(p.xy*240.+p.z*190.)-.5)+.007*(nz(p.zy*620.+p.x*500.)-.5);}
#ifdef SHELL
uniform float shell;
#endif
// an eye is drawn, not modelled: the ball turns, the lids and the light stay where they are
vec3 eyeball(vec2 p,out float spark){
  // The lids and corneal reflection stay fixed to the head. Move the
  // iris and pupil together in the eye's own horizontal/vertical axes.
  vec2 q=p;
  vec2 offset=clamp(aim,vec2(-.42,-.26),vec2(.42,.26));
  p-=offset;
  p*=1.+.65*offset*offset;
  float r=length(p),px=max(fwidth(r),.004);
  float a=atan(p.y,p.x);
  const float RI=.455,PU=.21;
  float sclera=length(q),angle=atan(q.y,q.x);
  float veins=smoothstep(.52,.78,nz(vec2(angle*5.5,sclera*5.))*.6+nz(vec2(angle*17.+3.2*sclera,sclera*11.))*.5)*smoothstep(.40,.95,sclera);
  vec3 white=mix(vec3(.25,.225,.195),vec3(.22,.105,.08),clamp(veins*.6+.35*smoothstep(.62,1.05,abs(q.x)),0.,1.));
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
  {float hs=scalp(R)+(nz(R.xy*260.+R.z*190.)-.5)*.010,hm=smoothstep(-.008,.014,hs)*(1.-gum)*(1.-ball)*step(1.55,R.y);
#ifdef SHELL
   vec3 hc=R*vec3(620.,620.,620.)+vec3(nz(R.xy*90.),nz(R.yz*90.),nz(R.zx*90.))*2.4;vec3 hi=floor(hc);float len=(.35+.65*hash2(hi.xy+hi.z*17.3))*smoothstep(-.003,.022,hs);if(ball+gum>.5||len<shell||hs<-.003)discard;alb=shorn*(.30+1.05*shell)*(.7+.6*hash2(hi.zy+hi.x*3.7));rough=.62;det=0.;skin=0.;n=normalize(normalize(N)+(fract(vec3(hash2(hi.xy),hash2(hi.yz),hash2(hi.zx)))-.5)*.9);
#else
   vec3 bare=max(alb,tone*tone*tan_*.80);alb=mix(mix(alb,bare,max(step(.001,R.y-1.62)*crop,smoothstep(.040,.052,abs(R.x))*smoothstep(1.655,1.675,R.y)*smoothstep(.070,.084,R.z)*smoothstep(.135,.115,R.z))),mix(shorn*.55,tone*tone*tan_*.22,.34),hm*.90);rough=mix(rough,.85,hm);skin*=1.-hm*.9;
   // pores, and the grease on a forehead and a nose in the wet
   float po=nz(R.xy*900.+R.z*700.),pq=nz(R.zy*520.+R.x*430.);alb*=1.+(po-.5)*.16*skin;rough=mix(rough,mix(.46,.22,soaked)+.24*pq,skin*.85);n=normalize(n+(vec3(po,pq,nz(R.xz*760.))-.5)*.085*skin);
   alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,mix(1.,.86,skin));
#endif
  }
  if(ball>.5){alb=eyeball(EY.xy*1.5,spark);rough=.25;det=0.;}
#else
  skin=smoothstep(.2,.4,tn.b)*smoothstep(.8,.6,tn.b);float hem=R.y-BOOT-.006*sin(atan(R.z-.01,abs(R.x)-.10)*5.)*step(R.y,.45),boot=max(smoothstep(.75,.95,tn.b)*step(R.y,BOOT+.03),smoothstep(.0015,-.0015,hem));alb=mix(tc*tc,tc*tc*4.*tone*tone*tan_,skin);kind=1.-skin-boot;kind=kind>.5?1.:0.;det=mix(1.,.10,max(skin,boot));rough=mix(mix(.92,.50,soaked),mix(.58,.36,soaked),max(skin,boot));
  {float low=smoothstep(.0015,-.0015,hem);alb=mix(alb,vec3(.0125,.012,.0115)*(.75+.6*nz(R.xy*70.)),low*step(.5,1.-skin));alb*=1.-.62*exp(-max(0.,hem)*70.)*(1.-low);if(R.y>.6)alb*=1.;}   // trousers bloused over the boots, with their own shadow
  alb*=mix(1.,.50,soaked*(1.-skin));alb*=mix(1.,.82,kind);
  if(skin>.3){float po=nz(R.xy*620.+R.z*500.),pq=nz(R.zy*150.+R.x*130.);alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,.84)*(.90+.20*pq)*(.94+.12*po);rough=mix(.52,.28,soaked)+.26*pq;n=normalize(n+(vec3(po,pq,nz(R.xz*540.))-.5)*.10);}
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
#ifdef BLADE
  vec3 alb=S.rgb*S.rgb;float rough=.62,det=0.,kind=0.;n=normalize(n*.55+vec3(0.,.85,0.));
#else
  vec4 tx=texture(tCol,T);vec3 alb=tx.rgb*tx.rgb;float rough=S.r,det=S.g,kind=S.b*3.;
#endif
#ifdef REAL
  kind=S.b*5.;vec3 N0=n;
  {vec2 m=texture(tNor,T).xy*2.-1.;vec3 q0=cross(dFdy(P),n),q1=cross(n,dFdx(P));vec2 s0=dFdx(T),s1=dFdy(T);vec3 tg=q0*s0.x+q1*s1.x,bt=q0*s0.y+q1*s1.y;float dm=max(dot(tg,tg),dot(bt,bt));float k=dm==0.?0.:inversesqrt(dm);n=normalize(tg*(m.x*k)-bt*(m.y*k)+n*sqrt(max(.1,1.-dot(m,m))));}
#endif
#ifdef PIC
  if(tx.a<.35)discard;rough=.75;det=0.;if(pic>.5&&!gl_FrontFacing)alb=pic>1.5?vec3(.05,.055,.045):vec3(.52,.47,.34);
#endif
#endif
  // close-up grain that the baked colour is too coarse to hold
  vec3 a=abs(normalize(cross(dFdx(O),dFdy(O))));vec2 uvd=a.x>a.y&&a.x>a.z?O.zy:a.y>a.z?O.xz:O.xy;
  float scale=kind<.5?1.7:kind<1.5?11.:kind<2.5?2.6:1.5;if(kind>2.5&&a.y>a.x&&a.y>a.z)uvd=uvd.yx;vec4 dt=texture(tDet,uvd*scale);
  float h=kind<.5?dt.r:kind<1.5?dt.g:kind<2.5?dt.b:dt.a;
#ifdef REAL
  if(kind>2.5&&kind<3.5)h=mix(h,texture(tGrain,uvd*1.1).r,.55);else if(kind>3.5)h=kind<4.5?texture(tGrain,O.xz*.95).g:texture(tGrain,O.xz*1.35).b;
#endif
#ifdef ROOM
  if(kind<.5 && abs(rough-.8)<.01 && det>.85){
    // Dado paint and limewash. Keep the baked stains but soften their contrast.
    float edge=P.y+.003*(dt.r-.5);
    vec3 paint=mix(vec3(.069,.108,.087),vec3(.45,.435,.35),step(1.18,edge));
    paint*=.48+.52*smoothstep(.008,.013,abs(edge-1.176));
    float drip=texture(tDet,uvd*vec2(.88,.068)).r;
    alb=mix(paint,alb,.27)*(.72+.28*smoothstep(.0,.54,P.y+.26*(drip-.5)));
    alb*=1.-.27*smoothstep(.54,.75,drip)*smoothstep(1.2,2.9,P.y);
    det=.13;
  }else if(kind<.5 && rough<.36)det*=.32;
  if(kind>1.5 && kind<2.5 && abs(rough-.2)<.005 && det<.13){
    rough=.34+.09*dt.b;det=.04; // polished Bakelite
  }
  if(abs(kind-1.)<.01 && rough>.99 && det>.99 && P.z>1.7 && abs(P.x)>1.){
    // A coarse wool weave over long creases, running down the hanging sides.
    float u=abs(P.x)+.28*P.y, v=P.z+.6*P.y;
    float fold=sin(29.*u+3.*sin(6.*v+u)+1.6*sin(13.*v+u*6.));
    float ridge=pow(.5+.5*fold,4.);
    alb*=.93+.075*fold+.10*ridge+.04*sin(78.*u+3.*fold);
    h=.65*h+.35*ridge;
  }
#endif
#ifdef HAND
  // Use local coordinates to keep skin detail attached as the arm moves.
  vec2 grain=O.xy+O.z*vec2(.63,-.77);
  vec4 pores=texture(tDet,grain*6.);
  float blotch=texture(tDet,grain*1.6).r-.5;
  alb*=vec3(1.05,1.,.95)+vec3(.24,.39,.43)*blotch+.18*(pores.r-.5);
  rough=.59+.18*pores.b;det=.065;h=pores.r;
#endif
#ifdef TINT
  alb=mix(alb,vec3(dot(alb,vec3(.3,.5,.2)))*vec3(.90,1.,1.04),pale)*tint;rough=mix(rough,.34,pale*.8);
#endif
  float near=smoothstep(7.,1.,dist)*smoothstep(.07,.36,dist);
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
  vec3 bn=normalize(abs(dd)*n-(kind>3.5?.0060:kind>2.5?.0008:kind>1.5?.0016:kind>.5?.0011:.0022)*det*near*sign(dd)*(hx*r1+hy*r2));
#ifdef REAL
  if(kind>3.5&&kind<4.5)alb*=vec3(.66,.63,.66);
  // rain stands in the low places of the mud, and on the cement where the roof ends
  float pud=0.;if(N0.y>.8&&(kind<4.5||P.x>6.)&&(kind>3.5||kind<.5)&&P.z<-1.05&&P.y>-.4){float lo=vn(P.xz*vec2(.8,1.15)+2.7)*.62+vn(P.zx*2.6+9.)*.28+vn(P.xz*7.)*.10;pud=smoothstep(.60,.68,lo+.06*(h-.5))*smoothstep(-1.05,-1.55,P.z+.5*(lo-.5))*smoothstep(24.,9.,dist);
    // Twin wheel ruts follow the direction of the section at the track.
    if(P.x>6. && kind>3.5){
      float lateral=abs(P.z+7.5+.205*(P.x-8.6)+.055*(lo-.5));
      float rut=(1.-smoothstep(.11,.25,abs(lateral-.77)+.08*(h-.5)))*smoothstep(6.,8.,P.x);
      float gravel=texture(tGrain,P.xz*3.7).g;
      alb*=mix(.65,1.42,gravel)*(1.-.32*rut);
      pud=max(pud,rut*smoothstep(.36,.55,lo+.11*(gravel-.5)));
    }
    vec2 rp=ripple(P.xz,7.)+ripple(P.xz+4.3,11.)*.7;alb*=mix(1.,.30,pud)*mix(1.,.62,smoothstep(.42,.62,lo)*step(3.5,kind));rough=mix(rough,.10,pud);bn=normalize(mix(bn,normalize(vec3(rp.x*.16,1.,rp.y*.16)),pud));}
#endif
#ifdef REAL
  // the drain in flood: brown water going past fast, with whatever it has picked up
  if(P.y<-1.34&&N0.y>.8){vec2 w=vec2(P.x*3.2,P.z*1.3-time*2.6);float e=.04,a0=vn(w)+.5*vn(w*2.7+vec2(0.,-time*1.9))+.25*vn(w*6.1),a1=vn(w+vec2(e,0.))+.5*vn((w+vec2(e,0.))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(e,0.))*6.1),a2=vn(w+vec2(0.,e))+.5*vn((w+vec2(0.,e))*2.7+vec2(0.,-time*1.9))+.25*vn((w+vec2(0.,e))*6.1);
    bn=normalize(vec3((a0-a1)*5.,1.,(a0-a2)*3.));float foam=smoothstep(1.16,1.42,a0+.18*vn(w*17.));alb=mix(vec3(.050,.036,.022),vec3(.30,.27,.21),foam);rough=mix(.10,.8,foam);pud=1.-foam;det=0.;}
#endif
  vec3 l1=vec3(0),l2=vec3(0);
#ifdef BLADE
  {float hi=.28+.72*T.y;l1=vec3(.03*smoothstep(-3.2,-1.6,P.z),.16*smoothstep(-5.,-1.5,P.z),.50)*hi;l2=vec3(.62,.34*smoothstep(-1.,5.,P.x)+.04,.65)*hi;}
#else
#ifndef VCOL
#ifndef PIC
  l1=texture(tL1,T).rgb;l1*=l1*vec3(6.,3.,3.);l2=texture(tL2,T).rgb;l2*=l2*vec3(2.,3.,1.);
#ifdef OUT
  l1.r*=.5;l2.r*=1.5;
#endif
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
#if !defined(HUT) && !defined(OUT)
  // Project the rear louvres onto the room in world space. Use the baked
  // window exposure to keep the light out of closed cupboards.
  float depthToPane=max(0.,7.4-P.z);
  float paneX=abs(P.x+.29*depthToPane);
  float paneY=P.y+.23*depthToPane;
  float glassMask=(1.-smoothstep(.74,1.04,abs(paneX-1.3)))*(1.-smoothstep(.49,.85,abs(paneY-1.65)));
  float blades=smoothstep(.01,.82,sin(34.*paneY))*(1.-smoothstep(.05,.42,fwidth(paneY)*5.4));
  float facing=max(0.,dot(bn,normalize(vec3(.29,.23,1.))));
  float shafts=glassMask*(.16+.84*blades)*(.15+.85*facing)*clamp(l1.b*5.+ao*.28,0.,1.);
  irr+=mix(vec3(.046,.095,.154),vec3(.87,.58,.28),dawn)*shafts;
  irr+=vec3(.006,.010,.014)*ao*(1.-dawn);
#endif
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
    irr+=vec3(.95,.93,.86)*medic*(smoothstep(.955,.988,mc)+.07*smoothstep(.75,.96,mc))*lam(dot(bn,M),skin)/(m2*.30+.35);}
#endif
#ifdef ROOM
  // Broken spill through the louvres catches the upper ridges of the covers.
  if(P.z>1.65 && P.z<6.25 && abs(P.x)>1. && abs(P.x)<3.1 && P.y<2.){
    float band=sin(29.*(P.y+.37*P.z+.09*P.x));
    float slat=.23+.77*smoothstep(-.54,.57,band);
    float grazing=max(0.,dot(bn,normalize(vec3(-sign(P.x)*.58,.63,.51))));
    float spillMask=smoothstep(1.65,2.,P.z)*(1.-smoothstep(5.99,6.25,P.z));
    spillMask*=smoothstep(1.,1.24,abs(P.x))*(1.-smoothstep(2.73,3.1,abs(P.x)));
    spillMask*=1.-smoothstep(1.75,2.,P.y);
    irr+=vec3(.068,.107,.165)*(.30+grazing*slat)*(.48+.52*ao)*spillMask;
  }
#endif
#if defined(FOLK) && defined(HUT)
  if(eye.x>55.){
    // The vinyl window behind the bench is a broad source. A second,
    // smaller pool of light slides across him with each passing lamp.
    vec3 windowDir=normalize(vec3(.76,.46,-.58));
    float edge=pow(1.-clamp(dot(bn,V),0.,1.),2.);
    float wrap=clamp((dot(bn,windowDir)+.35)/1.35,0.,1.);
    float top=smoothstep(.59,1.4,P.y);
    float key=clamp(.32+.68*dot(bn,L),0.,1.);
    irr*=mix(.59,.84,top);
    irr+=vec3(.085,.17,.26)*wrap*(.28+.72*sky)*(.48+.52*top);
    irr+=vec3(.036,.051,.073)*(.23+edge)*front;
    float spillAmount=(.44+.56*top)*torch*key*front;
    irr+=vec3(.196,.136,.093)*spillAmount;
#ifdef HEAD_
    // Warm transmission at the ears and a little bounce below the cheek.
    float ears=smoothstep(.065,.079,abs(R.x))*skin;
    irr+=vec3(.088,.032,.019)*wrap*ears;
    irr+=vec3(.022,.029,.043)*skin*front;
    // Short damp hair absorbs the warm lamp, including the outer shells.
    float hairline=smoothstep(-.006,.009,scalp(R))*step(1.55,R.y);
    irr*=mix(vec3(1.),vec3(.40,.56,.78),hairline);
    alb=mix(alb,alb*vec3(.96,.99,1.02),skin);
#else
    // Folds follow the rest pose, so the cloth stays put through a turn.
    float fabric=(1.-skin)*smoothstep(.68,.93,R.y);
    float crease=sin(83.*R.y+7.*sin(9.*R.x+R.y*6.)+R.z*21.);
    float binding=1.-smoothstep(.002,.005,abs(abs(R.x)-.014));
    float placket=binding*smoothstep(.08,.13,R.z)*smoothstep(1.,1.15,R.y);
    alb*=1.+fabric*(.09*crease+.045*sin(167.*R.y+crease)-.29*placket);
    irr*=mix(.78,1.,smoothstep(.74,1.1,P.y));
#endif
  }
#endif
#if defined(FOLK) && defined(HEAD_)
  // Nine years in the rain: sockets and cheeks fallen in, lips blue, no blood under the skin.
  if(dead>.004){
    float ax=abs(R.x);
    float socket=exp(-pow(length(vec3(ax-.031,(R.y-1.670)*1.12,(R.z-.112)*.62))/.0235,3.));
    float cheek=exp(-pow(length(vec3(ax-.049,(R.y-1.622)*.74,(R.z-.088)*.55))/.019,2.4));
    float mouth=exp(-pow(length(vec3(R.x*.62,(R.y-1.603)*1.9,(R.z-.125)*.5))/.0175,2.6));
    float grey=dot(alb,vec3(.34,.44,.22)),far=smoothstep(.55,1.,dead);
    alb=mix(alb,grey*vec3(.74,.92,.90),.80*dead*skin);
    // silt dried in the creases and run down from the hair, and thin dark veins at the temples
    float silt=smoothstep(.42,.78,nz(vec2(R.x*95.+nz(R.yz*60.)*2.,R.y*17.))*.62+nz(R.xy*210.)*.38);
    float vein=(1.-smoothstep(.0,.055,abs(nz(R.zy*62.+nz(R.xy*40.)*1.6)-.5)))*smoothstep(.030,.060,ax);
    alb*=1.-skin*far*min(.80,.46*silt+.44*vein);
    alb*=1.-.80*dead*(1.-skin)*(1.-ball);
    alb=mix(alb,vec3(.30,.35,.35),.82*far*ball);
    irr=mix(irr,vec3(dot(irr,vec3(.34,.5,.16)))*vec3(.94,1.02,1.),.85*dead);
    float hollow=1.-dead*skin*min(1.,.90*socket+.60*cheek);
    irr*=hollow; alb=mix(alb,alb*vec3(.45,.50,.62),dead*skin*mouth);
    irr*=mix(vec3(1.),vec3(.66,.72,.74),dead*ball);
  }
#endif
#if defined(FOLK) && !defined(HEAD_)
  {float grey=dot(alb,vec3(.34,.44,.22));alb=mix(alb,grey*vec3(.74,.92,.90)*(1.-.35*smoothstep(.55,1.,dead)),.80*dead*skin);irr=mix(irr,vec3(dot(irr,vec3(.34,.5,.16)))*vec3(.94,1.02,1.),.85*dead*skin);}
#endif
  vec3 col=alb*irr;
#if defined(FOLK) && defined(HUT)
  if(eye.x>55.){
    vec3 reflected=reflect(-V,bn);
    float pane=smoothstep(.64,.98,dot(reflected,normalize(vec3(.6,.32,-.74))));
    float sheen=pow(max(0.,dot(bn,normalize(L+V))),32.);
    float surface=mix(.10,.57,skin)+ball;
    col+=surface*(vec3(.018,.036,.061)*pane*sky+vec3(.078,.057,.039)*torch*sheen*front);
  }
#endif
#ifdef FOLK
  // Soft key, cool wet edge and reflected light on the eyes. Keep the
  // face anchored to the real animated normals during speech and turns.
  vec3 rimDir=normalize(vec3(-.76,.42,-.52));
  float contour=pow(1.-clamp(dot(bn,V),0.,1.),2.);
  float wetEdge=max(0.,dot(bn,rimDir))*contour*sky;
  float daylight=clamp(dot(irr,vec3(.75,1.4,.85)),0.,1.);
  col+=vec3(.048,.087,.14)*wetEdge*(.17+.83*daylight);
#ifdef HEAD_
  vec3 keyDir=normalize(vec3(.75,.58,.34));
  float shape=dot(bn,keyDir);
  float gleam=pow(max(0.,dot(bn,normalize(keyDir+V))),24.);
  float faceMask=skin*(1.-smoothstep(-.003,.012,scalp(R)));
  col*=1.+faceMask*.34*shape;
  col+=faceMask*daylight*front*(vec3(.049,.033,.021)*gleam+vec3(.003,.005,.009)*max(0.,-shape));
  col+=vec3(.14,.18,.21)*ball*spark*daylight*lidded;
#endif
  col+=spark*ball*vec3(.80,.92,.88)*(.004+.45*(1.-exp(-dot(irr,vec3(.333))*2.2)))*lidded;
#ifdef HEAD_
  // In the dark his eyes are the first thing to find any light there is.
  float wetEye=pow(max(0.,dot(bn,normalize(V+vec3(.10,.30,0.)))),60.);
  col*=1.-.8*smoothstep(.55,1.,dead)*(1.-skin)*(1.-ball);
  col+=ball*lidded*shine*(vec3(.50,.60,.62)*spark*.55+vec3(.34,.43,.45)*wetEye*.5+alb*.05);
#endif
#endif
#ifdef RANGE_VISITOR
  float rim=pow(1.-clamp(dot(n,V),0.,1.),2.);
  col=min(col*.05,vec3(.006,.008,.010))+flash*vec3(.55,.72,1.)*(.0015+.022*rim*rim);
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
  k*=mix(.22,mix(.30,.36,soaked),skin)*front;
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
#ifdef REAL
  // what the water shows: the sky, the lightning, the camp lamp
  if(pud>.01){vec3 Q=reflect(-V,bn);float f=(.03+.97*pow(1.-max(0.,dot(bn,V)),5.))*pud;col+=f*(moon*vec3(.045,.058,.078)+vec3(.6,.75,1.)*flash*.45*(.4+.6*Q.y)+vec3(1.,.58,.25)*spill.g*(.03+1.6*pow(max(0.,dot(Q,normalize(vec3(13.,1.4,-6.)))),220.)));}
#endif
  // lying on the floor with the door a hand away: it is only a dark edge
#ifndef HUT
  if(abs(P.z+.02)<.06)col*=smoothstep(.12,.48,dist);
#endif
#ifdef HUT
  // rain in the air: the far targets are half gone
  {float air=eye.z<-1.9?dist:P.z<-1.9?dist*(-1.9-P.z)/max(.1,eye.z-P.z):0.;col=mix(col,moon*.030+amb*.25+vec3(.62,.74,1.)*flash*.10+vec3(1.,.58,.25)*spill.g*.012,1.-exp(-air*.036));}
#else
  col=mix(col,(amb*.35+moon*.02+tube*.03),1.-exp(-dist*.028));
#endif
#ifdef REAL
  if(eye.x>6. && P.x>9.6 && kind>3.5 && P.y<.5 && V.y>.015){
    col=mix(col,roadSurface(-V,col),smoothstep(9.6,11.85,P.x));
  }
#endif
  o=vec4(grade(col*gain),1.);}`,rE=gp+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+yp+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,aE=gp+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+yp+n2+`
const float HX=.35;float hr(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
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
  else if(side < -1.5){
    // Distant canopy, then broken crowns with gaps below the branches.
    float angle=atan(d.x,d.z);
    vec2 q=vec2(angle*9.,el);
    float leaf=ns(q*15.)*.32+ns(q*38.)*.15;
    float farEdge=.62+.85*n1(q.x*1.3)+leaf;
    vec3 fog=vec3(.006,.010,.016)+flash*vec3(.14,.17,.22);
    c=mix(c*.63,fog,1.-smoothstep(farEdge-.06,farEdge+.06,el));
    float tree=q.x*.81+.14*sin(q.x*1.71);
    float mask=0.;   // a crown reaches past its own strip, so ask the neighbours too
    for(int k=-1;k<2;k++){float cell=floor(tree)+float(k),seed=h(cell);
      float trunk=abs(tree-cell-.28-.44*seed-.047*el*sin(cell));
      float height=.58+seed*1.48;
      float crown=length(vec2(trunk,(el-height)*.71))-.16-.19*h(cell+14.)-leaf;
      mask=max(mask,max(1.-smoothstep(-.02,.02,crown),(1.-smoothstep(.023,.045,trunk))*step(el,height)));}
    c=mix(c,fog*(.21+.28*leaf),max(mask,1.-smoothstep(.0,.38,el-leaf)));
    // Past the end of the baked ground, continue the road to the mist.
    if(eye.x>6. && d.y<-.015 && d.x>0.){
      c=roadSurface(d,c);
    }
  }
  else c=mix(c*.5,vec3(.006,.009,.010),smoothstep(t1+.5,t1+.3,el))+corr*.004;
  float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7;vec2 r=vec2(az*k*7.+el*.35*k,el*.9*k+time*(9.+3.*float(i)));vec2 id=floor(vec2(r.x*2.4,r.y*.55+h(floor(r.x*2.4))*9.));float x=abs(fract(r.x*2.4)-.5);a+=step(.86,hr(id.x*3.+mod(id.y,61.)*17.+float(i)))*smoothstep(.10,.0,x)*(.5+.5*fract(r.y*.55));}
  a*=step(-1.5,side);   // out at the hut the rain is hung nearer than the sky
  c+=a*(vec3(.02,.026,.034)*(moon.b*.4+.1)+corr*(side>0.?0.:.018)+vec3(.12,.15,.2)*flash);
  o=vec4(grade(c),1.);}`,ou=n=>{let e={};for(let t in De)e[t]=De[t];return Object.assign(e,n)},mi=(n,e=1,t=e,i=e,r=0)=>(n.uniforms.tint||(n.defines.TINT=1,n.uniforms.tint={value:new G},n.uniforms.pale={value:0},n.needsUpdate=!0),n.uniforms.tint.value.set(e,t,i),n.uniforms.pale.value=r,n);function pn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:a,pic:s,morph:o,out:l=n==="C",hut:c="DEGQ".includes(n||"-"),gain:h=1,probe:f=[.1,.1,.3]}){let u={};["A","B","C"].includes(n)&&(u.ROOM=1),i&&(u.FLOOR=1),r&&(u.FIG=1),a&&(u.VCOL=1),s&&(u.PIC=1),o&&(u.MORPH=1),l&&(u.OUT=1),c&&(u.HUT=1),n==="Q"&&(u.HFIG=1),(n==="D"||n==="E")&&(u.REAL=1),n==="G"&&(u.BLADE=1);let p=su[n]||{};return new Ga({glslVersion:Rs,vertexShader:xp,fragmentShader:i2,defines:u,side:zi,uniforms:ou({tCol:{value:e||p.col||null},tNor:{value:p.nor||null},tGrain:{value:p.grain||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:h},pic:{value:0},blend:{value:0},probe:{value:Rn(...f)}})})}function r2({tex:n,nor:e,head:t,hut:i,bones:r,tone:a,look:s,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new Ga({glslVersion:Rs,vertexShader:iE,fragmentShader:i2,defines:l,side:zi,uniforms:ou({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:Rn(.1,.1,.42)},bones:{value:r},tone:{value:a},look:{value:s},aim:{value:new kt},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},dead:{value:0},shine:{value:0},shorn:{value:a.x>.55?Rn(.105,.074,.055):Rn(.026,.02,.016)},tan_:{value:a.x>.55?Rn(1,1,1):Rn(.74,.7,.68)}})})}function a2(n,e){let t=n.clone();return t.uniforms={...n.uniforms,shell:{value:e}},t.defines={...n.defines,SHELL:1},t}var s2=n=>Ug(n),sE=()=>new Ga({glslVersion:Rs,vertexShader:xp,fragmentShader:rE,side:zi,uniforms:ou({})}),lu=n=>new Ga({glslVersion:Rs,vertexShader:xp,fragmentShader:aE,side:zi,uniforms:ou({side:{value:n}})}),Ln=(n,e={},t={})=>new Ga({glslVersion:Rs,vertexShader:xp,fragmentShader:gp+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+yp+n,side:zi,uniforms:ou(e),...t}),su={};function sl(n,e){return Hr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let a=new Image;a.onload=()=>i(a),a.onerror=r,a.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new Ti(t);return i.flipY=!1,i.colorSpace=Vr,i.anisotropy=4,i.needsUpdate=!0,i})}function o2(n){let e=new no(n);return e.colorSpace=Vr,e.anisotropy=8,e.minFilter=Xa,e}function oE(){let e=new Uint8Array(1048576),t=(()=>{let h=7;return()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296})(),i=h=>{let f=Float32Array.from({length:h*h},t);return(u,p,d=h)=>{u*=h,p*=d;let w=Math.floor(u),m=Math.floor(p),g=u-w,S=p-m;g=g*g*(3-2*g),S=S*S*(3-2*S);let P=(_,A)=>f[(_%h+h)%h+(A%d+d)%d*h];return(P(w,m)*(1-g)+P(w+1,m)*g)*(1-S)+(P(w,m+1)*(1-g)+P(w+1,m+1)*g)*S}},r=i(8),a=i(31),s=i(97),o=i(211),l=i(256);for(let h=0,f=0;h<512;h++)for(let u=0;u<512;u++,f+=4){let p=u/512,d=h/512,w=a(p,d)*.16+s(p,d)*.4+o(p,d)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(w-.5)*1.5+(r(p,d)-.5)*.1));let m=Math.sin(u*Math.PI/2+(h>>1)%2*1.57)*.22+Math.sin(h*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+m+(s(p,d)-.5)*.5+(a(p,d)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(p,d)-.5)*.5+(l(p,d,16)-.5)*.4+(s(p,d)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(p,d,8)-.5)*.9+(o(p,d,13)-.5)*.5))}let c=new vc(e,512,512,_r);return c.wrapS=c.wrapT=$o,c.minFilter=Xa,c.magFilter=Mi,c.generateMipmaps=!0,c.needsUpdate=!0,c}var re={},Ps={};function Xn(n,e,t,i,r){let a=new pi;return a.setAttribute("position",new qt(n,3)),a.setAttribute("normal",e instanceof Int8Array?new qt(e,4,!0):new qt(e,3)),a.setAttribute("uv",t instanceof Uint16Array?new qt(t,2,!0):new qt(t,2)),i&&a.setAttribute("prop",new qt(i,4,!0)),a.setIndex(new qt(r,1)),a}var Ug=n=>n[0]===31&&n[1]===139?mp(n):n;function lE(n){let{position:e,normal:t,uv:i,prop:r}=n.attributes,a=[],s=[],o=[],l=[],c=[],h=new Map,f=(u,p)=>{let d=Math.min(u,p)*e.count+Math.max(u,p);if(h.has(d))return h.get(d);let w=Rn().fromBufferAttribute(e,u),m=Rn().fromBufferAttribute(e,p),g=Rn().fromBufferAttribute(t,u),S=Rn().fromBufferAttribute(t,p),P=w.clone().lerp(m,.5);if(w.distanceTo(m)<.055&&g.dot(S)>.35){let A=w.sub(m);P.addScaledVector(g,.25*g.dot(A)).addScaledVector(S,-.25*S.dot(A))}let _=a.length/3;a.push(...P.toArray()),s.push(...g.add(S).normalize().toArray());for(let A=0;A<2;A++)o.push((i.array[2*u+A]+i.array[2*p+A])*.5);return l.push(...r.array.subarray(u*4,u*4+4)),h.set(d,_),_};for(let u=0;u<n.index.count;u+=3){let[p,d,w]=n.index.array.subarray(u,u+3),m=f(p,p),g=f(d,d),S=f(w,w),P=f(p,d),_=f(d,w),A=f(w,p);c.push(m,P,A,P,g,_,_,S,A,P,_,A)}return Xn(new Float32Array(a),new Float32Array(s),new Uint16Array(o),new Uint8Array(l),new Uint16Array(c))}function l2(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),a=4+i;for(let s of r.meshes){let o=new Uint16Array(t,a+s.pos,s.nv*4),l=new Float32Array(s.nv*3);for(let f=0;f<s.nv;f++)for(let u=0;u<3;u++)l[f*3+u]=s.min[u]+o[f*4+u]/65535*s.ext[u];let c=Xn(l,new Int8Array(t,a+s.nor,s.nv*4),new Uint16Array(t,a+s.uv,s.nv*2),new Uint8Array(t,a+s.prop,s.nv*4),s.big?new Uint32Array(t,a+s.idx,s.ni):new Uint16Array(t,a+s.idx,s.ni));if(s.name==="receiver"&&(c=lE(c)),["staticA","staticB","ravicover","ravishape","ravioff"].includes(s.name)){let f=c.attributes.prop;for(let u=0;u<s.nv;u++){if(f.getX(u)!==1||f.getY(u)!==1||Math.abs(f.getZ(u)-1/3)>.01)continue;let p=l[u*3],d=l[u*3+2];if(s.name.startsWith("static")&&(Math.abs(p)<1||d<1.7))continue;let w=Math.sin(14*p+1.6*Math.sin(d*7))+.48*Math.sin(22*d+3*p);l[u*3+1]+=.014*w}}let h=new Ye(c,e(s));h.name=s.name,h.position.set(...s.pivot),h.matrixAutoUpdate=!0,Xe.add(h),re[s.name]=h}return r}async function c2(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([Hr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp","norD.webp","colE.webp","lightE1.jpg","lightE2.jpg","norE.webp","grain.jpg"].map(r=>sl(n+r,e))]);return i[9].wrapS=i[9].wrapT=$o,i[0].anisotropy=i[5].anisotropy=8,su.D={col:i[0],l1:i[1],l2:i[2],nor:i[4],grain:i[9]},su.E={col:i[5],l1:i[6],l2:i[7],nor:i[8],grain:i[9]},su.Q={col:i[3]},l2(Ug(new Uint8Array(t)),r=>pn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var t2={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function h2(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";De.tDet.value=oE();let a=Hr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),Ug(new Uint8Array(l)))),s=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(s.map(async([l,c,h])=>{let f=await sl(r+h,i);(su[l]||={})[c]=f}));let o=l2(await a,l=>l.name in t2?Ln(`void main(){o=vec4(grade(${t2[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Ln("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):sE():pn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)Ps[l]=o.pics[l]}function Jt(n,e,t=1,i=1){let r=(t+1)*(i+1),a=new Float32Array(r*3),s=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let h=0,f=0;h<=i;h++)for(let u=0;u<=t;u++,f++)a.set([(u/t-.5)*n,(.5-h/i)*e,0],f*3),s.set([0,0,1],f*3),o.set([u/t,1-h/i],f*2),h<i&&u<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return Xn(a,s,o,l,new Uint16Array(c))}function u2(n,e){let t=e.rot,i=new Rt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var Et={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Cc(){let n=innerWidth,e=innerHeight;qn.setPixelRatio(Et.scale),qn.setSize(n,e,!1),ie.aspect=n/e,ie.userData.wide=n>e,De.res.value.set(qn.domElement.width,qn.domElement.height,1),ie.updateProjectionMatrix()}function f2(n){if(n>.2||Et.lock)return;Et.ms+=(n*1e3-Et.ms)*.06,Et.fps=1e3/Et.ms;let e=Et.half?36:21.5,t=Math.abs(Et.ms-33.3)<1.6;if(Et.ms>e){if(Et.good=0,++Et.bad<46)return;if(Et.bad=0,t&&Et.step?.at30){Et.scale=Et.step.scale,Et.half=!0,Et.step=null,Cc();return}Et.scale>.95?(Et.step={scale:Et.scale,at30:t},Et.scale=Math.max(.9,Et.scale*.84),Cc()):Et.half||(Et.half=!0,Et.ms=33)}else Et.bad=0,!Et.half&&Et.ms<17.4&&Et.scale<Et.max&&++Et.good>600&&(Et.good=0,Et.scale=Math.min(Et.max,Et.scale*1.1),Cc())}function d2(){Object.assign(Et,{half:!1,bad:0,good:0,ms:16,step:null})}var Ic=/[?&]test/.test(location.search)?[]:null,p2=new Set;function ho(n,e={}){Ic&&Ic.length<4e3&&Ic.push({s:Math.round(performance.now())/1e3,what:n,...e})}function cu(n){Ic&&!p2.has(n)&&(p2.add(n),ho("first "+n))}var uo=["present","wrong","nobody","both","seven"],Pc=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",wp=3,kc={slip:"Ravi\u2019s slip to go home. He hid his shoulder for it.",name:"Somebody scratched a name on the third door.",face:"An hour later, his face was still wet.",shoulder:"It was the right shoulder. He rubbed the left.",tart:"He let me have the last tart.",match:"Both matches were long."},cE=["tin","third","ask","match","down","wire","let","late","first"],zg=(n,e)=>Array.isArray(n)?[...new Set(n.filter(t=>e.includes(t)))]:[],vp=(n,e,t,i)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):i;function g2(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e=n.resume,t={...hu(),edition:n.edition,nights:Math.floor(vp(n.nights,0,9999,0)),found:zg(n.found,uo),clues:zg(n.clues,Object.keys(kc)),ways:zg(n.ways,cE),met:!!n.met,read:Array.isArray(n.read)?[...new Set(n.read.filter(i=>typeof i=="string"&&/^[0-9a-z]{1,4}$/.test(i)))].slice(0,700):[]};for(let i of["roll","call"])n.seen?.[i]===!0&&(t.seen[i]=!0);return e&&["bunk","phone","range","dawn"].includes(e.at)&&(t.resume={at:e.at,tin:!!e.tin,asked:!!e.asked,forcedDown:!!e.forcedDown,knows:!!e.knows,...e.slow?{slow:!0}:{},...e.drain?{drain:!0}:{},...e.lost?{lost:!0}:{},how:["match","asked","none"].includes(e.how)?e.how:"none",late:e.at==="phone"?["down","let"].includes(e.late)?e.late:!1:!!e.late,...["down","let"].includes(e.first)?{first:e.first}:{}}),"captions"in n&&(t.captions=Math.round(vp(n.captions,0,2,2))),"bright"in n&&(t.bright=vp(n.bright,.75,1.5,1)),"sound"in n&&(t.sound=vp(n.sound,0,1,1)),"sway"in n&&(t.sway=n.sway?1:0),"assist"in n&&(t.assist=n.assist?1:0),Array.isArray(n.rhythm)&&n.rhythm.length===2&&n.rhythm.every(Number.isFinite)&&(t.rhythm=n.rhythm),t}var y2=()=>{try{return g2(JSON.parse(localStorage.getItem(Pc)))}catch{return{}}},x2=()=>{try{return localStorage.setItem(Pc+"-try","1"),localStorage.removeItem(Pc+"-try"),!0}catch{return!1}},hu=()=>({nights:0,found:[],resume:null,met:!1,clues:[],ways:[],seen:{},read:[]}),Sr=new URLSearchParams(location.search),_p=Sr.has("range")||Sr.has("bunk")||Sr.has("roll")||Sr.has("road")||Sr.has("ride")||Sr.has("sunday"),Ka=_p,bp=y2();Ka&&Object.assign(bp,hu(),{rhythm:null,read:bp.read||[]});var hE=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},K=Object.assign({captions:2,bright:1,sound:1,sway:hE()?0:1,assist:0},hu(),bp,bp.edition===wp?null:hu(),{edition:wp});Sr.has("bunk")?K.resume={at:"phone",tin:!0}:Sr.has("road")?K.resume={at:"range",tin:!0}:Sr.has("ride")?K.resume={at:"ride"}:Sr.has("sunday")?K.resume={at:"sunday"}:Sr.has("roll")&&(K.atRoll=!0);var m2=JSON.stringify(K);function v2(n){if(n)Ka=!0,Object.assign(K,hu(),{read:K.read||[],atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:n==="ride"?{at:"ride"}:null});else{Ka=_p;let e=_p?JSON.parse(m2):y2();for(let t of Object.keys(K))delete K[t];Object.assign(K,JSON.parse(m2),e.edition===wp?e:{})}}var Yn=()=>{try{Ka||localStorage.setItem(Pc,JSON.stringify(K))}catch{}};function w2(n){if(!Ka||_p)return K.found.length;try{let e=g2(JSON.parse(localStorage.getItem(Pc)));return e.edition!==wp?K.found.length:(uo.includes(n)&&!e.found.includes(n)&&e.found.push(n),e.nights++,localStorage.setItem(Pc,JSON.stringify(e)),e.found.length)}catch{return K.found.length}}var y={},ks=n=>{y.noticed?.add(n),K.clues.includes(n)||(K.clues.push(n),Yn())},pa=n=>{K.ways.includes(n)||(K.ways.push(n),Yn())},Sp=()=>K.nights>0;function Mp(){for(let n in y)delete y[n];Object.assign(y,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,noticed:new Set,breaths:[],rub:0,seed:Sr.has("seed")?+Sr.get("seed")||0:Math.floor(Math.random()*900)+100,loud:0,listen:0,stage:0})}function ol(n,e){let t=Math.imul(y.seed+1,2654435761)>>>0;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619)>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,e[(t>>>0)%e.length]}Mp();var{sin:$a,cos:Xk,PI:ma,abs:Fg,min:Og,max:Lc,exp:Ls,hypot:Bg,atan2:_2,asin:b2,sqrt:Yk}=Math,Dt=(n,e=0,t=1)=>Lc(e,Og(t,n)),yt=n=>(n=Dt(n),n*n*(3-2*n)),Gr=(n,e,t)=>n+(e-n)*t,st={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[9,.7,.9],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},pillow:{p:[2.4,1.8,2.47],at:[2.2,1.63,1.9],look:[.35,.22,.25]},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},Vg=n=>_2(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),Hg=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return b2(e[1]/Bg(...e))},v={at:"cover",p:new G(...st.cover.p),yaw:Vg(st.cover),pitch:Hg(st.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new G,lock:0,stepped:0,looked:-9,trip:0,quick:1},S2=(n,e)=>{let t=(n-e)%(2*ma);return e+(t>ma?t-2*ma:t<-ma?t+2*ma:t)};function ut(n,e){if(v.at===n&&v.t>=1)return v.ox*=.999,Promise.resolve(!0);v.glance=null;let t=st[n],i=v.p.clone(),r=new G(...t.p),a=Bg(i.x-r.x,i.z-r.z),s=v.yaw+v.ox,o=S2(Vg(t),s);if(v.from={a:i,b:r,yaw:s,pitch:v.pitch+v.oy,y1:o,p1:Hg(t),mid:null,d:a,fov:v.fov,f1:t.fov||0},t.hut)t.mid&&(v.from.mid=new G(...t.mid));else if(i.z<-.3!=r.z<-.3)v.from.mid=new G(.15,1.52,-.2);else if(a>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=Gr(l.x,.1,Lc(i.z,r.z)>1.9?.9:.25),l.y=Lc(i.y,r.y,1.5),v.from.mid=l}return v.trip++,v.dur=e||Dt(.55+a*.62,.6,t.out?3.6:3),K.sway||(v.dur=Lc(v.dur,1.1)),v.t=0,v.at=n,v.ox=v.oy=v.vx=v.vy=0,v.stepped=0,v.onArrive?.(!1),new Promise(l=>v.onArrive=l)}function Gg(n,e){let t=1.62/Math.max(480,innerHeight);v.ox+=n*t*v.quick,v.oy+=e*t*.8,v.vx=Dt(n*t,-.039,.039),v.looked=v.phase,v.glance?.on&&(v.glance=null)}function Te(n,e,t,i=1,r=!1){let[a,s,o]=st[v.at].look,l=a<5,c=S2(_2(-(n-v.p.x),-(t-v.p.z)),v.yaw+v.ox)-v.yaw,h=b2(Dt((e-v.p.y)/Bg(n-v.p.x,e-v.p.y,t-v.p.z),-1,1))-v.pitch;l&&(c=Dt(c,-a*.8,a*.8),h=Dt(h,-o*.8,s*.8)),v.glance={yaw:c,pitch:h,k:K.sway?i:Og(i,.7),t:l?1.2:3,on:!1,patience:2.6,quiet:r?0:i>=1.4?.4:1.6}}var Wg=()=>Tp()*(ie.aspect>1?.8:1),Tp=()=>ie.aspect>1?60:Dt(66+(.46-ie.aspect)*60,60,74);function qg(n){let e=st[v.at];if(v.phase+=n,v.t<1){let _=v.from;v.t=Og(1,v.t+n/v.dur);let A=yt(v.t);if(_.mid){let x=1-A;v.p.set(0,0,0).addScaledVector(_.a,x*x).addScaledVector(_.mid,2*x*A).addScaledVector(_.b,A*A)}else v.p.lerpVectors(_.a,_.b,A);let E=yt(v.t*(_.mid?1.05:1.25));if(v.yaw=Gr(_.yaw,_.y1,E),v.pitch=Gr(_.pitch,_.p1,yt(v.t*1.1-.1))-(_.d>1?.1*$a(ma*v.t):0),v.fov=A===1?_.f1:_.fov||_.f1?Gr(_.fov||Tp(),_.f1||Tp(),A):0,_.d>.8){let x=Lc(1,Math.round(_.d/.68)),T=v.t*x;v.bob=$a(ma*(T%1))*.026*$a(ma*Dt(v.t*1.15)),Math.floor(T)>v.stepped&&(v.stepped=Math.floor(T),v.onStep?.())}if(v.t===1){let x=v.onArrive;v.onArrive=null,v.bob=0,x?.(!0)}}if(v.glance&&!v.glance.on&&(!v.grab&&v.phase-v.looked>=v.glance.quiet?v.glance.on=!0:(v.glance.patience-=n)<0&&(v.glance=null)),v.glance?.on&&(v.glance.t-=n)<0&&(v.glance=null),v.glance?.on&&!v.grab){let _=v.glance,A=1-Ls(-n*2.6*_.k);v.ox+=(_.yaw-v.ox)*A,v.oy+=(_.pitch-v.oy)*A,Fg(_.yaw-v.ox)<.03&&(v.glance=null)}v.vx*=Ls(-n*12);let[t,i,r]=e.look,a=1-Ls(-n*9),s=v.t<1?v.from.p1:v.pitch,o=t<5?-r:-r-s,l=t<5?i:i-s;if(t<5&&Fg(v.ox)>t&&(v.ox=Gr(v.ox,Math.sign(v.ox)*t,a)),v.oy>l&&(v.oy=Gr(v.oy,l,a)),v.oy<o&&(v.oy=Gr(v.oy,o,a)),t<5){let _=Ls(-n*(v.grab?0:.9));v.ox*=_,v.oy*=_}let c=K.sway?1:0,h=v.at==="upper"?0:v.breath*c,f=v.phase,u=$a(f*1.45)*h,p=($a(f*.61+1)*.6+$a(f*.37)*.4)*c;v.shake*=Ls(-n*4.2),v.jolt*=Ls(-n*7),v.roll+=(v.rollTo-v.roll)*(1-Ls(-n*3));let d=v.shake*c,w=v.yaw+v.ox+.0065*p+d*.02*$a(f*47),m=v.pitch+v.oy+.0042*u+d*.024*$a(f*53)-v.jolt*.03*c;ie.position.copy(v.p).add(v.extra),ie.position.y+=.0042*u-v.bob*c+d*.006*$a(f*61),ie.position.x+=.004*p+$a(ma*v.stepped)*v.bob*c,ie.rotation.set(m,w,v.roll*c+.004*p-v.vx*.22*c,"YXZ");let g=(v.fov||Tp())*(ie.aspect>1?.8:1),S=v.at==="draw"&&!v.drawn?yt((v.t-.23)/.69):0;v.drawZoom=Gr(v.drawZoom||0,S,1-Ls(-n*8)),g=Gr(g,Dt(360/ma*Math.atan(innerHeight*335e-6),15,46),v.drawZoom),v.scanZoom=(v.scanZoom||0)+((v.at==="field"||v.at==="choice"?1:0)-(v.scanZoom||0))*(1-Ls(-n*5));let P=360/ma*Math.atan(.405/ie.aspect);g+=Lc(0,P-g)*v.scanZoom,Fg(ie.fov-g)>.01&&(ie.fov=g,ie.updateProjectionMatrix()),ie.updateMatrixWorld(),De.eye.value.copy(ie.position)}function Xt(n){let e=st[n];v.trip++,v.looked=-9,v.at=n,v.t=1,v.p.set(...e.p),v.yaw=Vg(e),v.pitch=Hg(e),v.ox=v.oy=v.vx=v.vy=v.bob=0,v.drawn=!1,v.drawZoom=v.scanZoom=0,v.grab=!1,v.fov=e.fov||0,v.roll=v.rollTo=0,v.glance=null,v.onArrive=null,v.extra.set(0,0,0)}var lt={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new G(0,.4,1),q:new Ot,tips:{},tap:0},or,ga,fo;async function T2(){let n=new Uint8Array(await(await Hr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=mp(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);fo=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=fo.n,r,a=4+t;r=new Uint16Array(e,a+Math.ceil(fo.poses.length*i*6/4)*4+i*4,fo.tri*3),or={},ga={},fo.poses.forEach((l,c)=>{let h=new Int16Array(e,a+c*i*6,i*3),f=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)f[p]=h[p]/32767*fo.scale;for(let p=0;p<r.length;p+=3){let d=r[p]*3,w=r[p+1]*3,m=r[p+2]*3,g=f[w]-f[d],S=f[w+1]-f[d+1],P=f[w+2]-f[d+2],_=f[m]-f[d],A=f[m+1]-f[d+1],E=f[m+2]-f[d+2],x=S*E-P*A,T=P*_-g*E,F=g*A-S*_;for(let N of[d,w,m])u[N]+=x,u[N+1]+=T,u[N+2]+=F}for(let p=0;p<i*3;p+=3){let d=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=d,u[p+1]/=d,u[p+2]/=d}or[l]=f,ga[l]=u});let s=new Uint8Array(e,a+Math.ceil(fo.poses.length*i*6/4)*4,i*4);[s,r]=uE(s,r),i=s.length/4;let o=Xn(or.relax.slice(),ga.relax.slice(),new Float32Array(i*2),s,r);lt.mesh=new Ye(o,pn({vcol:!0,live:1,probe:[.12,.08,.3]})),lt.mesh.material.defines.HAND=1,lt.mesh.frustumCulled=!1,lt.mesh.visible=!1,lt.tips=fo.tips,Xe.add(lt.mesh)}function uE(n,e){let t=n.length/4,i=or.relax,r=new Map,a=new Int32Array(t),s=new Map,o=[];for(let g=0;g<t;g++){let S=[0,1,2].map(P=>Math.round(i[g*3+P]*2e4)).join();r.has(S)||r.set(S,g),a[g]=r.get(S)}for(let g=0;g<e.length;g+=3)for(let S=0;S<3;S++){let P=e[g+S],_=e[g+(S+1)%3],A=a[P]<a[_]?a[P]+"_"+a[_]:a[_]+"_"+a[P];s.has(A)?s.set(A,null):s.set(A,[P,_])}let l=[...s.values()].filter(Boolean),c=Math.max(...l.map(([g])=>i[g*3+2]));l=l.filter(([g,S])=>i[g*3+2]>c-.065&&i[S*3+2]>c-.065);let h=[...new Set(l.flat())],f=new Map(h.map((g,S)=>[g,S])),u=lt.ring=h.length,p=[[.1,1.12],[.62,1.7]],d=t+u*p.length,w=[...e];l.forEach(([g,S])=>{let P=[g,S],_=A=>A;p.forEach((A,E)=>{let x=N=>t+E*u+f.get(N),T=E?t+(E-1)*u+f.get(g):g,F=E?t+(E-1)*u+f.get(S):S;w.push(F,T,x(g),F,x(g),x(S))})});for(let g in or){let S=new Float32Array(d*3),P=new Float32Array(d*3),_=[0,0,0];S.set(or[g]),P.set(ga[g]);for(let A of h)for(let E=0;E<3;E++)_[E]+=or[g][A*3+E]/u;p.forEach(([A,E],x)=>h.forEach((T,F)=>{let N=(t+x*u+F)*3;for(let O=0;O<3;O++)S[N+O]=_[O]+(or[g][T*3+O]-_[O])*(O<2?E:0)+(O===2?A:0),P[N+O]=ga[g][T*3+O]})),or[g]=S,ga[g]=P}let m=new Uint8Array(d*4);return m.set(n),p.forEach((g,S)=>h.forEach((P,_)=>m.set(n.subarray(P*4,P*4+4),(t+S*u+_)*4))),[m,new Uint16Array(w)]}var Dc=new G,$i=new G,gi=new G,Rp=new Rt,Ds=new G,Cp=new G,Ap=new Ot,M2=new G;function xn(n,e,t="i"){lt.mesh&&(lt.pose!==e&&(fE(),lt.pose=e,lt.blend=0),lt.target=n,lt.tip=t,!lt.on&&lt.k<.02&&(lt.k=0,lt.fresh=!0),lt.on=!0)}lt.gripPose=()=>({p:or.grip,n:ga.grip});lt.poses=()=>({P:or,N:ga});var Cn=()=>{lt.on=!1},Ep,Yg;function fE(){let n=lt.mesh.geometry;Ep=n.attributes.position.array.slice(),Yg=n.attributes.normal.array.slice()}function A2(n){let e=lt;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Ep){e.blend=Math.min(1,e.blend+n*6.5);let s=e.mesh.geometry,o=s.attributes.position.array,l=s.attributes.normal.array,c=or[e.pose],h=ga[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<o.length;u++)o[u]=Ep[u]+(c[u]-Ep[u])*f,l[u]=Yg[u]+(h[u]-Yg[u])*f;s.attributes.position.needsUpdate=s.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Ds.copy(t.at),M2.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(ie.matrixWorld),t.arm?gi.copy(t.arm):gi.copy(M2).sub(Ds),gi.normalize(),$i.copy(t.up||ie.up),$i.addScaledVector(gi,-$i.dot(gi)).normalize(),Dc.crossVectors($i,gi),Rp.makeBasis(Dc,$i,gi),Ap.setFromRotationMatrix(Rp);let i=e.tips[e.pose][e.tip];Cp.set(i[0],i[1],i[2]).applyQuaternion(Ap),Ds.sub(Cp);let r=1-e.k;Ds.addScaledVector(gi,r*.34+e.tap*.035),Ds.y-=r*.16,e.fresh&&(e.pos.copy(Ds),e.q.copy(Ap),e.fresh=!1);let a=1-Math.exp(-n*26);e.pos.lerp(Ds,a),e.q.slerp(Ap,a),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var ja;function ya(n){if(!n){ja&&(ja.visible=!1);return}if(!ja){let e=lt.mesh.geometry.clone();e.attributes.position.array.set(or.point),e.attributes.normal.array.set(ga.point),ja=new Ye(e,lt.mesh.material),ja.frustumCulled=!1,Xe.add(ja)}ja.visible=!0,gi.set(-1,.27,.43).normalize(),$i.set(0,1,.22),$i.addScaledVector(gi,-$i.dot(gi)).normalize(),Dc.crossVectors($i,gi),ja.quaternion.setFromRotationMatrix(Rp.makeBasis(Dc,$i,gi)),ja.position.copy(n).sub(Cp.fromArray(lt.tips.point.i).applyQuaternion(ja.quaternion))}var Xg=[];function Zn(n,e=0,t=0){for(let o of Xg)o&&(o.visible=!1);if(!n)return;let i=ie.layers.isEnabled(1)?1:0,r=Xg[i];if(!r){let o=lt.mesh.geometry.clone(),l=pn({vcol:!0,live:1,gain:i?.42:1.7,probe:[.55,.4,.55]});o.attributes.position.array.set(or.grip),o.attributes.normal.array.set(ga.grip),i&&(l.defines.HUT=l.defines.HFIG=1,l.uniforms.probe.value.set(1,.55,.9)),mi(l,...i?[.62,.74,.8,.6]:[.8,.74,.72,.35]),r=Xg[i]=new Ye(o,l),r.frustumCulled=!1,r.layers.set(i),Xe.add(r)}r.visible=!0;let a=1-n,s=.0016*Math.sin(t*31)+.0012*Math.sin(t*47);gi.set(-1,-.3-.25*e,.05+.5*a).normalize().transformDirection(ie.matrixWorld),$i.set(.1,.42,-1).normalize().transformDirection(ie.matrixWorld),$i.addScaledVector(gi,-$i.dot(gi)).normalize(),Dc.crossVectors($i,gi),r.quaternion.setFromRotationMatrix(Rp.makeBasis(Dc,$i,gi)),Ds.set(.03-.24*a-.075*e+s,-.062-.1*a-.03*e+s,-.135-.02*e).applyMatrix4(ie.matrixWorld),r.position.copy(Ds).sub(Cp.fromArray(lt.tips.grip.m).applyQuaternion(r.quaternion))}var dE={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},R2=[],C2=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{R2[e]=await createImageBitmap(await Hr(`assets/${n}.jpg`))})),I2=()=>Promise.all(Object.entries(dE).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),E2=11,Ct=()=>(E2=Math.imul(E2,1664525)+1013904223>>>0)/4294967296,Jg="#1b2450",pE="#3a3836",Ip="#8c2420";function va(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let a=r.getContext("2d");a.fillStyle=t,a.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Ct()*n,c=Ct()*e,h=(.05+Ct()*.3)*n,f=a.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,`rgba(${Ct()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),a.fillStyle=f,a.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)a.fillStyle=`rgba(80,55,30,${Ct()*.22})`,a.beginPath(),a.arc(Ct()*n,Ct()*e,Ct()*n*.0022,0,7),a.fill();let s=a.createLinearGradient(0,0,0,e);return s.addColorStop(0,"rgba(60,40,20,.28)"),s.addColorStop(.05,"rgba(60,40,20,0)"),s.addColorStop(.95,"rgba(60,40,20,0)"),s.addColorStop(1,"rgba(60,40,20,.2)"),a.fillStyle=s,a.fillRect(0,0,n,e),[r,a]}function xt(n,e,t,i,r,a="lee",s=Jg,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(a==="form"?0:(Ct()-.5)*.012)),n.fillStyle=s,n.font=`${r}px b${a},"Courier New",monospace`,a==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+Ct()*.18,n.fillText(c,l,(Ct()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var Wr=(n,e,t,i,r,a=2,s="rgba(40,50,60,.55)")=>{n.strokeStyle=s,n.lineWidth=a,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function P2(n,e,t,i,r=Jg,a=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let s=0;s<=i;s+=9)n[s?"lineTo":"moveTo"](e+s,t+Math.sin(s*.7)*9*(Ct()+.3)+(s/9%a-a/2)*2);n.stroke()}function Nc(n,e,t,i=1,r=Jg,a=1,s=0){n.save(),n.translate(e,t),n.rotate(s),n.scale(a,a),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function k2(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let r=n.createRadialGradient(0,0,8,0,0,50);r.addColorStop(0,"rgba(74,58,40,.50)"),r.addColorStop(.72,"rgba(74,58,40,.38)"),r.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let a=1;a<6;a++)n.beginPath(),n.ellipse(0,7,a*6.2,a*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var lr=768,uu=1040,Kg=[lr,uu],mE=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LIM T. K.","ONG J. W.","RAVI S/O CHANDRAN","TAN W. M.","WEE C. H."],Ns=n=>330+n*62;function L2(n,e,t=!0){let[i,r]=va(lr,uu);if(t)for(let a of[lr*.3,lr*.7])r.fillStyle="#191410",r.beginPath(),r.arc(a,34,15,0,7),r.fill();return xt(r,n,56,122,40,"form","#22262c"),xt(r,e,56,164,25,"form","#3b3f45"),Wr(r,50,182,lr-50,182,4),[i,r]}function D2(n=[],e=!1){let[t,i]=L2("ROLL CALL","BUNK 44    A COY    PULAU TEKONG");return xt(i,"DATE",56,232,24,"form","#3b3f45"),xt(i,e?"31 Aug 96":"30 Aug 96",134,232,36),xt(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||xt(i,"Sun 1 Sep: home!",316,280,32,"lee",pE),xt(i,e?"0600 h":"2230 h",582,232,36),xt(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),xt(i,"PRESENT",596,282,23,"form","#3b3f45"),mE.forEach((r,a)=>{Wr(i,50,Ns(a)+18,lr-50,Ns(a)+18,1.5,"rgba(40,50,60,.35)"),xt(i,a+1+"",66,Ns(a),29,"form","#22262c"),xt(i,"REC "+r,126,Ns(a),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,Ns(a)-32,40,40)}),Wr(i,50,840,lr-50,840,4),xt(i,"TOTAL",56,898,28,"form","#22262c"),xt(i,"PRESENT",300,898,28,"form","#22262c"),xt(i,"ABSENT",540,898,28,"form","#22262c"),xt(i,"8",176,902,50),xt(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),Wr(i,250,984,lr-60,984,1.5),xt(i,"Tan W. M.",270,974,42),n.forEach((r,a)=>r&&Nc(i,650,Ns(a)-12)),t}function Uc(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=L2(n,e);for(let r=0;r<12;r++)Wr(i,50,250+r*62,lr-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function N2(){let[n,e]=va(lr,uu,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Ct()*lr,Ct()*uu,1+Ct()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),xt(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),xt(e,"A COY",160,700,27,"form","#3b3f45"),xt(e,"P. TEKONG",430,700,27,"form","#3b3f45"),xt(e,"From  Jul 96",160,768,40),xt(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",lr/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",lr/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Ct()*.7})`,e.beginPath(),e.ellipse(Ct()*lr,Ct()*uu*.5,Ct()*9,Ct()*3,Ct()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var xa=(n,e,t,i,r=1)=>{let[a,s]=va(n,e,t,r);return i(s,n,e),a},Oi={p_orders:n=>xa(512,708,"#d2ccb8",(e,t)=>{xt(e,"STANDING ORDERS",60,70,43,"form","#20242a"),xt(e,"BUNK 44",176,112,34,"form","#20242a"),Wr(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])xt(e,r,36,i,31,"form","#262a30"),i+=60;Wr(e,86,i-46,400,i-46,4,Ip)}),p_card:()=>xa(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=Ip,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",Wr(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>xt(n,t,40,250+i*66,42,"form","#22262c")),xt(n,"Tonight: Tan + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:(n=["30","FRIDAY","\u4E03\u6708\u5341\u4E03","AUGUST 1996"])=>xa(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n[3],t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n[0],t/2,350),e.font="44px bform",e.fillText(n[1],t/2,430),e.fillStyle=Ip,e.font="38px serif",e.fillText(n[2],t/2,510),e.textAlign="left"}),p_nameRavi:()=>kp("REC RAVI"),p_nameLee:()=>kp("REC TAN W M"),p_bunk1:()=>kp("TAN"),p_bunk2:()=>kp("RAVI"),p_torch:()=>xa(384,82,"#b9ae8c",n=>xt(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>xa(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Pp(44),p_out42:()=>Pp(42),p_out43:()=>Pp(43),p_out44:()=>Pp(44),p_str42:()=>Zg(42,"7","1"),p_str43:()=>Zg(43,"8","-"),p_str44:()=>Zg(44,"8","-"),p_note:()=>xa(512,512,"#cfc7ac",(n,e)=>{xt(n,"BOOK-OUT",40,66,46,"form","#22262c"),xt(n,"A COY  BUNK 44",40,104,25,"form","#3b3f45"),Wr(n,30,122,e-30,122,4);for(let[t,i,r]of[["REC","Ravi S/O C.",176],["OUT","Sat 31 Aug",246],["BACK","Sun 1 Sep",316],["FIT?","Yes",386]])xt(n,t,40,r,29,"form","#3b3f45"),xt(n,i,158,r,44,"ravi","#1c2a5c"),Wr(n,150,r+12,e-40,r+12,1.5);xt(n,"NOT FIT = NO BOOK-OUT",40,456,30,"form",Ip);for(let[t,i,r,a]of[[0,214,e,208],[262,0,256,512]])Wr(n,t,i,r,a,5,"rgba(70,55,35,.30)"),Wr(n,t,i+3,r,a+3,2,"rgba(255,250,230,.35)")},.8),p_birthday:n=>xa(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),xt(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),xt(e,"Amma",128,396,64,"ravi","#5b1f2c"),xt(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?xt(e,"Tan",236,488,46,"lee","#1b2450"):xt(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>xa(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Pp=n=>xa(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),Zg=(n,e,t)=>xa(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([a,s],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(a,34,l),i.fillRect(34,l+26,r-68,2),xt(i,s,262,l+8,78,"lee","#e9e6da")}),t==="1"&&xt(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let a=0;a<26;a++)i.save(),i.translate(Ct()*r,100+Ct()*340),i.rotate(-.4+Ct()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),kp=n=>xa(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function U2(){let[n,e]=va(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}var ll=n=>(62+n*29.5)*Math.PI/180;function z2(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=ll(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=ll(i),a=Math.cos(r)*172,s=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(a,s,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(a,s,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Qa=n=>o2(n);function $g(n){let[e,t]=va(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[a,s]of[[70,380],[520,420]])t.strokeRect(58,a,314,s),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,a+6,302,s-12),t.strokeStyle="rgba(10,14,10,.55)";for(let a=0;a<240;a++)t.fillStyle=Ct()<.5?`rgba(12,16,12,${Ct()*.35})`:`rgba(170,150,110,${Ct()*.22})`,t.fillRect(Ct()*430,Ct()*1015,1+Ct()*3,2+Ct()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let r=t.createRadialGradient(367,512,1,372,519,17);if(r.addColorStop(0,"#8d8366"),r.addColorStop(.5,"#544c38"),r.addColorStop(1,"#17140e"),t.fillStyle=r,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,h=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[u,p,d]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=p,t.lineWidth=u,t.beginPath(),t.ellipse(c+d,h+d,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let a=t.createLinearGradient(338,0,388,0);a.addColorStop(0,"#5c4d28"),a.addColorStop(.3,"#7a6737"),a.addColorStop(1,"#2f2714"),t.fillStyle=a,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let s=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of s.entries()){for(let[h,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=h,t.lineJoin="bevel",t.beginPath(),c.forEach(([u,p],d)=>t[d?"lineTo":"moveTo"](o+u+(h>5?2:0),610+p+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function jg(){let[n,e]=va(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function F2(){let[n,e]=va(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),xt(e,"RAVI",26,66,66,"ravi","#15151a"),xt(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(Ct()*1024,Ct()<.5?Ct()*24:336+Ct()*24,3+Ct()*12,2+Ct()*5);return n}function Qg(n){let[e,t]=va(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function O2(){let[n,e]=va(256,256,"#cfc7b0",.8);for(let r=0;r<70;r++)e.fillStyle=`rgba(150,100,40,${.3+Ct()*.5})`,e.beginPath(),e.arc(Ct()*256,Ct()*256,1+Ct()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let r=0;r<=40;r++){let a=r/40*6.283,s=44+3*Math.sin(a*10);e[r?"lineTo":"moveTo"](t+Math.cos(a)*s,i+Math.sin(a)*s)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let r of[-10,8])e.beginPath(),e.moveTo(t+r-12,i-24),e.lineTo(t+r+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+r+10),e.lineTo(t+24,i+r-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function B2(){let[n,e]=va(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function V2(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function H2(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Ct()*.3})`,e.fillRect(0,t,64,1);return n}function G2(n){let[e,t]=va(360,522,"#e4dfd0",.4),i=R2[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),xt(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var a1={};nx(a1,{V:()=>W,W:()=>b,across:()=>vu,book:()=>at,build:()=>n1,closeBook:()=>wE,day:()=>Oc,dialAt:()=>_u,dialPoint:()=>r1,fig:()=>pe,flip:()=>ml,hitBox:()=>$n,holdPencil:()=>gl,nearest:()=>wu,onPlane:()=>yl,pagePoint:()=>is,pages:()=>pl,pic:()=>On,rayAt:()=>Mr,screen:()=>Fs,skew:()=>TE,track:()=>Bc,update:()=>i1});var{sin:vn,cos:cr,PI:Vi,abs:xu,min:Us,max:qr,exp:Dn,atan2:gE,hypot:Fp}=Math,W=(n,e,t)=>new G(n,e,t),b={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},On={},du={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},at={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function Ai(n,e,t,i=1,r=!1){let a=Ps[n],s=new Ye(Jt(a.w,a.h),pn({tex:Qa(e),pic:!0,live:i,probe:t,out:r}));return u2(s,a),n==="p_dial"&&s.translateZ(.0032),Xe.add(s),On[n]=s,s}var yE={fri:["30","FRIDAY","\u4E03\u6708\u5341\u4E03","AUGUST 1996"],sat:["31","SATURDAY","\u4E03\u6708\u5341\u516B","AUGUST 1996"],mon:["2","MONDAY","\u4E03\u6708\u4E8C\u5341","SEPTEMBER 1996"]},W2="fri";function Oc(n){let e=On.p_calendar?.material.uniforms.tCol.value;!e||n===W2||(W2=n,e.image=Oi.p_calendar(yE[n]),e.needsUpdate=!0)}var Op=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Qa(e),this.mesh=new Ye(Jt(at.w*(i?1.04:1),at.h*(i?1.03:1),1,r),pn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(at.x,at.y+.013-t*.0012,at.z-at.h/2),this.mesh.frustumCulled=!1,Xe.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=at.h*(this.stiff?1.03:1),i=0,r=0,a=this.n,s=t/a,o=at.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=a;c++){let h=c/a,f=this.stiff?this.f*Vi*.985:Vi*.985*yt(Dt(this.f*1.7-.7*(1-h)))+l*h*h*3;for(let u=0;u<2;u++)e.position.setXYZ(c*2+u,u?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+u,0,cr(f),-vn(f));i+=vn(f)*s,r+=cr(f)*s}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&at.top===this.i?1:0;t!==(this.l||0)&&(this.l=xu(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-Dn(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-Dn(-e*30)):xu(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-Dn(-e*7.5)),this.bend())}},is=(n,e,t=.002)=>W(at.x+(n-.5)*at.w,at.y+.013+t,at.z-at.h/2+e*at.h),yu,zs,J2,K2,ul,ts,pu,t1,fl;function xE(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(a,s,o,l,c=0)=>{e.beginPath(),e.ellipse(a,s,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let a of[0,1]){let s=64+a*128,o=a?-1:1;r(s+3*o,76,31,50,.06*o),e.fillRect(s-21,104,42,44),r(s,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let a of[0,1])for(let s=38;s<222;s+=15)(s<126||s>164)&&e.fillRect(a*128+26,s,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([a,s,o])=>r(a,s,o,o*1.2));for(let a=0;a<60;a++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let a=0;a<500;a++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function Bc(n){let e=[],t=[],i=[],r=[];n.forEach(([a,s,o,l,c=.3],h)=>{let f=a===3?.2:.125,u=cr(l),p=vn(l);for(let[d,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=d*f,g=w*c;e.push(s-m*u+g*p,.003+h*2e-5,o+m*p+g*u),t.push(0,1,0),i.push((a+.5+d*.98)/4,.5+w)}r.push(h*4,h*4+1,h*4+2,h*4,h*4+2,h*4+3)}),fl.geometry.dispose(),fl.geometry=Xn(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),fl.visible=n.length>0}function vE(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,a,s,o)=>{let l=e.createRadialGradient(r,a,0,r,a,s);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new Ye(Jt(.78,1.05),new el({map:new no(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Vi/2,i.visible=!1,Xe.add(i),i}function n1(){let n=new Ye(Jt(34,14),lu(1));n.position.set(0,3,13),n.rotation.y=Vi,Xe.add(n);let e=new Ye(Jt(150,40),lu(-1));e.position.set(0,3,-7),Xe.add(e),Ai("p_orders",Oi.p_orders(),[.35,.08,.4]),Ai("p_card",Oi.p_card(),[.25,.05,.4]),Ai("p_calendar",Oi.p_calendar(),[.3,.1,.4]),Ai("p_44",Oi.p_44(),[.05,.15,.4]),Ai("p_nameRavi",Oi.p_nameRavi(),[.12,.2,.4]),Ai("p_nameLee",Oi.p_nameLee(),[.12,.2,.4]),Ai("p_bunk1",Oi.p_bunk1(),[.05,.25,.4]),Ai("p_bunk2",Oi.p_bunk2(),[.05,.25,.4]),Ai("p_torch",Oi.p_torch(),[.2,.05,.4]),Ai("p_cig",Oi.p_cig(),[.02,.1,.2]),Ai("p_clock",U2(),[.6,.2,.5]),Ai("p_note",Oi.p_note(),[.1,.1,.2]),Ai("p_birthday",Oi.p_birthday(),[.02,.08,.15]),Ai("p_photo",G2(),[.1,.1,.2]),Ps.p_bag&&(Ai("p_bag",Oi.p_bag(),[.05,.15,.5]),re.kitbag.attach(On.p_bag),On.p_bag.rotateZ(Vi),b.bagY=re.kitbag.position.y);let t=(u,p,d)=>{let w=Jt(u,p);w.translate(0,p*.42,0);let m=new Ye(w,Ln("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+d),Xe.add(m),m};J2=t(.01,.058,0),K2=t(.007,.086,6e-4);let i=(u,p,d,w)=>{re[p].attach(u),u.position.set(d,w,-.0112),u.rotation.set(0,Vi,0)};i(On.p_note,"lockRavi",-.155,.47),i(On.p_photo,"lockRavi",-.125,.28),re.lockRavi.attach(On.p_nameRavi),re.lockLee.attach(On.p_nameLee),On.p_nameRavi.position.set(-.138,.63,.0092),On.p_nameLee.position.set(-.138,.63,.0092),re.door.attach(re.bolt),re.door.attach(re.handle),re.door.attach(On.p_44),re.torch.attach(On.p_torch),b.boltX=re.bolt.position.x;let r=Ai("p_dial",B2(),[.2,.04,.4]);yu=new Ye(Jt(.114,.114),pn({tex:Qa(z2()),pic:!0,live:1,probe:[.2,.04,.4]})),yu.position.z=.0022,r.add(yu),pu=new Ye(Jt(.03,.006),pn({tex:Qa(V2()),pic:!0,live:1})),pu.position.set(cr(-.24)*.048,vn(-.24)*.048,.0034),pu.rotation.z=-.24,r.add(pu),yu.visible=pu.visible=!1,zs=new Ye(SE(),Ln("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),zs.frustumCulled=!1,Xe.add(zs);let a=new Ye(_E(at.w*1.04,.012,at.h*1.03),pn({tex:Qa(H2()),pic:!0,live:1,probe:[.1,.02,.5]}));a.position.set(at.x,at.y+2e-4,at.z),Xe.add(a),at.board=a,ul=new Wt;let s=new Ye(bE(),pn({vcol:!0,live:1}));ul.add(s),ul.visible=!1,Xe.add(ul);let o=lt.mesh.geometry.clone(),l=lt.gripPose(),c=o.attributes.position.array,h=o.attributes.normal.array;for(let u=0;u<c.length;u+=3)c[u]=-l.p[u],c[u+1]=l.p[u+1],c[u+2]=l.p[u+2],h[u]=-l.n[u],h[u+1]=l.n[u+1],h[u+2]=l.n[u+2];let f=o.index.array;for(let u=0;u<f.length;u+=3){let p=f[u];f[u]=f[u+1],f[u+1]=p}ts=new Ye(o,pn({vcol:!0,live:1,probe:[.11,.07,.24]})),ts.material.defines.HAND=1,ts.frustumCulled=!1,ts.visible=!1,Xe.add(ts),b.leftHand=ts;for(let u of[42,43,44])for(let p of["p_out","p_str"]){let d=Ai(p+u,Oi[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&re.door.attach(d)}fl=new Ye(Jt(.01,.01),new el({map:new no(xE()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),fl.frustumCulled=!1,fl.visible=!1,Xe.add(fl),re.strayboot.visible=!1,b.home={recv:{p:re.receiver.position.clone(),q:re.receiver.quaternion.clone()},torch:{p:re.torch.position.clone(),q:re.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])re[u].visible=!1;On.p_birthday.visible=!1,t1=vE()}function pl(n){for(let e of at.sheets)Xe.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();at.top=0,at.sheets=[new Op(N2(),0,!0),...n.map((e,t)=>new Op(e,t+1))],at.top=0}function ml(n){let e=at,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function wE(){for(let n of at.sheets)n.to=0;at.top=0}function _E(n,e,t){let i=Jt(1,1),r=[],a=[],s=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,h,f,u],p)=>{for(let[d,w]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+h[0]*d+f[0]*w,c[1]+h[1]*d+f[1]*w,c[2]+h[2]*d+f[2]*w),a.push(...u),s.push(d+.5,w+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),Xn(new Float32Array(r),new Float32Array(a),new Float32Array(s),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function bE(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],a=8;return n.forEach(([s,o,l],c)=>{for(let h=0;h<a;h++){let f=h/a*2*Vi;if(e.push(s*cr(f),o,s*vn(f)),t.push(cr(f),0,vn(f)),i.push(...l.map(u=>(u/255)**2*255),255),c){let u=(c-1)*a+h,p=(c-1)*a+(h+1)%a;r.push(u,u+a,p,p,u+a,p+a)}}}),Xn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var hl=300,ji=5;function SE(){let n=[];for(let e=0;e<hl-1;e++)for(let t=0;t<ji;t++){let i=e*ji+t,r=e*ji+(t+1)%ji;n.push(i,i+ji,r,r,i+ji,r+ji)}return Xn(new Float32Array(hl*ji*3),new Float32Array(hl*ji*3),new Float32Array(hl*ji*2),new Uint8Array(hl*ji*4),new Uint16Array(n))}var Lp=W(),Dp=W(),mu=W(),Np=W(),q2=W(),gu=W(),Up=W(),zp=W(),e1=W(),cl=W();function ME(){Lp.set(1.625+.235*yt(b.recv),.778,.19+.05*b.recv),Dp.set(-.098,-.03,0).applyQuaternion(re.receiver.quaternion).add(re.receiver.position);let n=Lp.distanceTo(Dp);mu.addVectors(Lp,Dp).multiplyScalar(.5),mu.y-=qr(.02,.42-n*.5),mu.z-=.02,mu.x-=.16-.26*b.recv;let e=zs.geometry.attributes.position,t=zs.geometry.attributes.normal,i=(s,o)=>o.set(0,0,0).addScaledVector(Lp,(1-s)*(1-s)).addScaledVector(mu,2*s*(1-s)).addScaledVector(Dp,s*s),r=.0068,a=40;for(let s=0;s<hl;s++){let o=s/(hl-1);i(o,Np),i(Us(1,o+.01),q2),Up.subVectors(q2,i(qr(0,o-.01),gu)).normalize(),zp.set(0,0,1).cross(Up).normalize(),e1.crossVectors(Up,zp);let l=o*a*2*Vi,c=r*yt(o*14)*yt((1-o)*14);Np.y=qr(Np.y,.7725),gu.copy(Np).addScaledVector(zp,cr(l)*c).addScaledVector(e1,vn(l)*c);for(let h=0;h<ji;h++){let f=h/ji*2*Vi;cl.set(0,0,0).addScaledVector(zp,cr(l)*cr(f)).addScaledVector(e1,vn(l)*cr(f)).addScaledVector(Up,vn(f)),e.setXYZ(s*ji+h,gu.x+cl.x*.0021,gu.y+cl.y*.0021,gu.z+cl.z*.0021),t.setXYZ(s*ji+h,cl.x,cl.y,cl.z)}}e.needsUpdate=t.needsUpdate=!0}var zc=new Ot,wa=W(),$2=new Rt,ns=W(),dl=W(),Fc=W(),X2=(n,e,t,i)=>(ns.copy(e).normalize(),dl.copy(t).addScaledVector(ns,-t.dot(ns)).normalize(),Fc.crossVectors(ns,dl),n.setFromRotationMatrix($2.makeBasis(ns,dl,Fc))),pe={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},Bi=0,TE=n=>{Bi+=n},es={hold:0,k:0,tube:1};function AE(n){let e=b.flash||0;b.flash=e*Dn(-n*7),es.hold=qr(e,es.hold*Dn(-n*1.9));let t=Us(es.hold,1.4)*.34;return es.k+=(t-es.k)*(1-Dn(-n*(t>es.k?5:2))),es.tube+=((b.tubeF??1)-es.tube)*(1-Dn(-n*3)),De.flash.value=K.sway?e:es.k}function i1(n,e){Bi+=n,De.time.value=Bi;for(let x in b.L)b.L[x]+=(b.T[x]-b.L[x])*(1-Dn(-n*(x==="spill"?9:5)));let t=b.L,i=1-.05*(vn(Bi*31)>.93?1:0)-.02*vn(Bi*7.3),r=b.flicker>0?K.sway?vn(Bi*43)+vn(Bi*71)>.1?1:.12:.6:1;b.flicker=qr(0,b.flicker-n),De.lamp.value.set(...du.lamp).multiplyScalar(t.lamp*(1+.012*vn(Bi*13))*r),De.corr.value.set(...du.corr).lerp(wa.set(1,.8,.58),b.dawn).multiplyScalar(t.corr*i*(b.corrF??1)*(b.dip>0?.03:1)),b.dip=qr(0,(b.dip||0)-n);let a=AE(n);De.moon.value.set(...du.moon).lerp(wa.set(1,.93,.82),b.dawn).multiplyScalar(t.moon+a*(b.hut?.25:5)),De.tube.value.set(...du.tube).multiplyScalar(t.tube*(K.sway?b.tubeF??1:es.tube)),De.spill.value.set(...du.spill).multiplyScalar(t.spill*i),De.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(De.moon.value,.012),De.dawn.value=b.dawn,De.away.value.set(qr(0,t.corr)*i*(b.midF??1)*(b.dip>0?.03:1),qr(0,t.corr)*i*(b.farF??1)*(b.dip>0?.03:1),yt(xu(b.door)/1.2)),De.gap.value=t.corr*.95*i*(1-yt(b.door*3));let s=-vn(ie.rotation.y)*cr(ie.rotation.x),o=-cr(ie.rotation.y)*cr(ie.rotation.x),l=1.35-ie.position.x,c=.25-ie.position.z,h=Fp(l,c),f=yt(((s*l+o*c)/h-.35)/.5)*yt((3.2-h)/2)*Us(1,t.lamp);f=qr(f,yt(-ie.rotation.x*1.4-.5)*(h<1?1:0),Us(1,t.tube),Us(1,t.spill*1.4)*(v.at==="open"?.85:.7),b.torch&&b.torchOn?.55:0),ie.position.z<-.1&&(f=.3+.55*Us(1,ie.position.x>-3.6?b.corrF??1:ie.position.x>-9?b.midF??1:b.farF??1));let u=b.hut?b.hut*b.expo:b.expo*Gr(4.1,1,f)*(!b.torch&&["lockRavi","lockLee","low"].includes(v.at)?1.7:1);De.expo.value+=(u-De.expo.value)*(1-Dn(-n*(u<De.expo.value?4:1.3))),b.door+=(b.doorTo-b.door)*(1-Dn(-n*3.4)),b.rattle*=Dn(-n*7),re.door.material?.uniforms&&(re.door.material.uniforms.gain.value=Gr(1,.26,yt(xu(b.door)/1.2))),re.door.rotation.y=b.door+b.rattle*.012*vn(Bi*58),re.bolt.position.x=b.boltX+b.bolt*.083+b.rattle*.002*vn(Bi*77),re.bolt.rotation.x=-b.boltTurn||0,re.handle.rotation.z=-b.handle*.62-b.rattle*.03*vn(Bi*49);for(let x of["lockRavi","lockLee"])b[x]+=(b[x+"To"]-b[x])*(1-Dn(-n*5)),re[x].rotation.y=b[x];b.fanV+=(b.fan-b.fanV)*(1-Dn(-n*.7)),b.fanA=(b.fanA||0)+n*4.4*b.fanV,re.fan0.rotation.y=b.fanA,re.fan1.rotation.y=-b.fanA*.93+1;let p=b.home.recv,d=re.receiver;b.recv+=((b.held?1:0)-b.recv)*(1-Dn(-n*7));let w=yt(b.recv),m=ie.aspect>1,g=v.at==="dial"?.022:0;if(wa.set((m?.125:.07)+g,-.047-g,-.128).applyMatrix4(ie.matrixWorld),X2(zc,ns.set(-.2,-.62,-.74).transformDirection(ie.matrixWorld).clone(),dl.set(.85,-.42,.1).transformDirection(ie.matrixWorld).clone()),d.position.lerpVectors(p.p,wa,w),d.position.y+=vn(w*Vi)*.05,d.quaternion.slerpQuaternions(p.q,zc,w),b.ring&&!b.held&&(d.position.y+=xu(vn(Bi*95))*.0016*b.ring,d.rotation.z+=vn(Bi*88)*.006*b.ring),d.material.uniforms.live.value=w,d.material.uniforms.probe.value.set(.15,.08,.3),b.lent&&!b.held&&(w=yt(b.lent),d.position.lerpVectors(p.p,b.lentAt.p,w),d.position.y+=vn(w*Vi)*.05,d.quaternion.slerpQuaternions(p.q,X2(zc,b.lentAt.m,b.lentAt.o),w),d.material.uniforms.live.value=w),b.held){let x=wa.set(0,0,-1).transformDirection(ie.matrixWorld);zs.visible=(1.72-ie.position.x)*x.x+(.87-ie.position.y)*x.y+(.26-ie.position.z)*x.z>.62*Fp(1.72-ie.position.x,.87-ie.position.y,.26-ie.position.z)}else zs.visible=!0;(w>.002||b.ring||!zs.done)&&(ME(),zs.done=w<=.002&&!b.ring),On.p_dial.material.uniforms.live.value=1,yu.rotation.z=-b.dial;for(let x of at.sheets)x.step(n);K2.rotation.z=-b.minutes/60*2*Vi,J2.rotation.z=-b.minutes/720*2*Vi;let S=re.torch,P=b.home.torch;b.torchK=(b.torchK||0)+((b.torch?1:0)-(b.torchK||0))*(1-Dn(-n*6));let _=yt(b.torchK);b.low=(b.low||0)+((["desk","book","dial","gap"].includes(v.at)||b.stow?1:0)-(b.low||0))*(1-Dn(-n*5)),wa.set((m?-.21:-.098)-.06*b.low,-.158-.17*b.low+.01*vn(Bi*1.4),-.335).applyMatrix4(ie.matrixWorld);let A=dl.set(.02,.1,-1).transformDirection(ie.matrixWorld).clone();if(b.pointK=(b.pointK||0)+((b.point?1:0)-(b.pointK||0))*(1-Dn(-n*3)),b.point&&(b.pointAt||=b.point.clone()).lerp(b.point,1-Dn(-n*5)),b.pointK>.002&&b.pointAt){let x=b.pointAt.clone().sub(wa).normalize();A.lerp(x,b.pointK*yt((A.dot(x)-.55)/.3)).normalize()}if(b.aim||=A.clone(),b.aim.lerp(A,1-Dn(-n*9)).normalize(),Fc.copy(b.aim),ns.set(0,1,0).cross(Fc).normalize(),dl.crossVectors(Fc,ns),zc.setFromRotationMatrix($2.makeBasis(ns,dl,Fc)),_>.001){let x=b.torchFix||=RE();zc.multiply(x),S.position.lerpVectors(P.p,wa,_),S.quaternion.slerpQuaternions(P.q,zc,_)}if(S.material.uniforms.live.value=_,S.material.uniforms.probe.value.set(.04,.03,.12),De.torch.value+=((b.torch&&b.torchOn?1.25*(1-.75*b.low):0)*(b.torchF??1)-De.torch.value)*(1-Dn(-n*22)),b.torchSelf&&!b.torch)De.torch.value+=(.9*(b.torchF??1)-De.torch.value)*(1-Dn(-n*30)),De.torchAt.value.set(1.93,.83,.6),De.torchTo.value.set(-.02,-.015,1).normalize();else if(b.beam){let x=b.beam;x.now=(x.now||0)+(x.k-(x.now||0))*(1-Dn(-n*16)),De.torch.value=x.now*(.95+.05*vn(Bi*23)),(x.cur||=x.to.clone()).lerp(x.to,1-Dn(-n*(x.speed||5))),De.torchAt.value.copy(x.at),De.torchTo.value.copy(x.cur).sub(x.at).normalize()}else{De.torchTo.value.copy(b.aim);let x=b.pointK>.002?b.pointK*Math.max(b.near||0,yt((.62-b.pointAt.distanceTo(ie.position))/.16)):0;De.torchAt.value.copy(wa.set(-.1-.05*x,-.09+.16*x,-.34+.36*x).applyMatrix4(ie.matrixWorld)),x>.01&&(De.torch.value*=1-.5*x,De.torchTo.value.copy(b.pointAt).sub(De.torchAt.value).normalize())}ts.visible=_>.5,ts.visible&&(ts.position.set((m?-.245:-.128)-.06*b.low,-.222-.17*b.low+.01*vn(Bi*1.4),-.215).applyMatrix4(ie.matrixWorld),ts.quaternion.copy(ie.quaternion).multiply(EE));let E=pe.it.on?pe.it:pe.ravi.on?pe.ravi:null;!E&&b.sgt?.on&&(E=b.sgt),t1.visible=!!E&&E.z>-2,E&&t1.position.set(E.x,.006,E.z+(E===b.sgt?0:b.foot??.27));for(let x in pe){let T=pe[x],F=re["fig_"+x];F.visible=T.on,T.on&&(F.position.set(T.x,T.y||0,T.z),F.rotation.set(T.rx||0,T.yaw,T.rz||0),F.material.uniforms.probe.value.set(T.lit??1.1,.06,T.warm||0),F.material.uniforms.gain.value=T.gain??(x==="it"?.07:.5))}}var EE=new Ot().setFromAxisAngle(W(1,0,0),.38).multiply(new Ot().setFromAxisAngle(W(0,0,1),.95)).multiply(new Ot().setFromAxisAngle(W(0,1,0),-.22));function RE(){return new Ot().setFromAxisAngle(W(0,1,0),34*Vi/180).multiply(new Ot().setFromAxisAngle(W(1,0,0),Vi/2)).invert()}function gl(n,e,t=!0){ul.visible=t,n&&(ul.position.copy(n),ul.quaternion.setFromUnitVectors(wa.set(0,1,0),ns.copy(e).normalize()))}var Y2=new Gh,Z2=new kt,uL=W();function Mr(n,e){return Z2.set(n/innerWidth*2-1,1-e/innerHeight*2),Y2.setFromCamera(Z2,ie),Y2.ray}function yl(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,W()):null}function $n(n,[e,t,i,r,a,s]){let o=0,l=99;for(let[c,h,f,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,a],[n.origin.z,n.direction.z,i,s]]){let p=1/(h||1e-9),d=(f-u/2-c)*p,w=(f+u/2-c)*p;if(d>w&&([d,w]=[w,d]),o=qr(o,d),l=Us(l,w),o>l)return null}return o}function Fs(n){let e=n.clone().project(ie);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var vu=(n,e)=>e*innerHeight/(2*Math.tan(ie.fov*Vi/360)*qr(.05,n.distanceTo(ie.position)));function wu(n,e,t){let i=t.map(Fs),r=1/0;for(let a=0;a<i.length;a++){let s=i[a],o=i[a+1]||s,l=o.x-s.x,c=o.y-s.y,h=l*l+c*c,f=h?qr(0,Us(1,((n-s.x)*l+(e-s.y)*c)/h)):0;s.front&&o.front&&(r=Us(r,Fp(n-s.x-l*f,e-s.y-c*f)))}return r}function _u(n,e,t=Mr(n,e)){let i=On.p_dial,r=W(0,0,1).applyQuaternion(i.quaternion),a=wa.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),s=t.at(a,W()),o=s.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:gE(o.y,o.x),r:Fp(o.x,o.y),p:s}}var r1=(n,e)=>{let t=ll(n)-e;return W(cr(t)*.0383,vn(t)*.0383,.004).applyQuaternion(On.p_dial.quaternion).add(On.p_dial.position)};var Vc=[],Y={now:0},I=n=>new Promise(e=>Vc.push({at:Y.now+n,ok:e})),Ge=(n,e=1/0)=>new Promise(t=>Vc.push({test:n,at:Y.now+e,ok:t}));function j2(n){Y.now+=n;let e=Vc;Vc=[];for(let t of e)t.test?.()?t.ok(!0):Y.now>=t.at?t.ok(!1):Vc.push(t)}var Q2=()=>{Vc=[]};var s1={h_light:[0,.1,2.118],y_phone:[0,2.378,1.597],h_phone:[0,4.136,5.518],y_gun:[0,9.813,1.888],h_stupid:[0,11.861,1.994],h_thanks:[0,14.015,.997],h_sunday:[0,15.172,3.945],h_door:[0,19.277,2.733],y_dont:[0,22.17,.999],h_last:[0,23.329,7.5],y_then:[0,30.989,.674],h_found:[0,31.824,5.31],y_look:[0,37.294,2.3],h_look:[0,39.754,5.091],h_face:[0,45.005,4.278],y_who:[0,49.443,1.783],h_batch:[0,51.386,1.043],y_third:[0,52.588,1.507],h_third:[0,54.255,2.926],y_shut:[0,57.341,1.547],y_people:[0,59.047,1.695],h_where:[0,60.902,1.944],y_plank:[0,63.006,4.064],h_twenty:[0,67.23,4.612],y_first:[0,72.002,2.625],h_first:[0,74.787,.977],y_you:[0,75.924,.7],h_draw:[0,76.785,3.832],h_lucky:[0,80.776,.876],s_run:[0,81.812,2.742],h_lee1:[0,84.714,.612],h_lee2:[0,85.486,.812],s_count:[0,86.458,1.434],s_here:[0,88.051,2.113],y_here:[0,90.325,1.413],s_eight:[0,91.897,1.673],s_tan:[0,93.731,.619],s_lim:[0,94.51,.624],s_wee:[0,95.294,.503],s_hafiz:[0,95.957,.735],s_kumar:[0,96.852,.752],s_goh:[0,97.764,.622],s_lee:[0,98.546,.62],s_ravi:[0,99.326,.641],s_ravi2:[0,100.127,.733],r_tan:[0,101.02,.869],r_lim:[0,102.049,.96],r_wee:[0,103.169,.777],r_hafiz:[0,104.106,.755],r_kumar:[0,105.021,1.077],r_goh:[0,106.258,1.403],present:[0,107.821,1.291],r_ravi:[0,109.272,1.048],s_correct:[0,110.48,.95],s_watch:[0,111.59,2.827],y_heard:[0,114.577,3.192],i_relax:[0,117.929,1.324],y_scold:[0,119.413,1.618],i_thanks:[0,121.191,1.118],i_looking:[0,122.469,1.154],i_keep:[0,123.783,1.749],y_tart:[0,125.692,1.513],i_tart:[0,127.364,2.439],y_shoulder:[0,129.963,1.587],i_pain:[0,131.71,.638],i_eyes:[0,132.508,.966],i_fell:[0,133.634,1.312],i_touch:[0,135.106,1.155],i_take:[0,136.421,1.604],i_every:[0,138.185,2.53],y_whowas:[0,140.875,.957],i_wrong:[0,141.992,.902],i_wrong2:[0,143.054,2.279],y_bunk:[0,145.493,1.353],p_lee:[0,147.006,4.704],p_leg:[0,151.87,4.443],i_who:[0,156.473,.878],y_hes:[0,157.512,1.445],i_dont:[0,159.116,1.305],y_why:[0,160.582,.668],i_forgot:[0,161.41,7.5],p_who:[0,169.069,.808],p_voice:[0,170.037,1.891],p_notme:[0,172.089,1.319],i_good:[0,173.568,1.827],q_sun:[0,175.555,1.723],p_sun:[0,177.438,2.084],i_sun:[0,179.682,2.71],q_gun:[0,182.552,1.676],p_gun:[0,184.387,.529],i_gun:[0,185.076,2.322],q_plank:[0,187.559,1.591],p_plank:[0,189.309,2.084],i_plank:[0,191.553,4.026],q_sho:[0,195.739,1.078],p_sho:[0,196.977,.783],i_sho:[0,197.92,.697],y_sho:[0,198.777,1.282],i_sho2:[0,200.219,2.897],q_tart:[0,203.276,1.614],p_tart:[0,205.05,2.386],i_tart2:[0,207.596,1.027],y_tart2:[0,208.783,1.594],i_tart3:[0,210.536,2.795],q_match:[0,213.491,1.257],i_match:[0,214.908,2.757],p_match:[0,217.825,1.113],p_long:[0,219.098,.926],y_cannot:[0,220.184,2.58],p_both:[0,222.924,7.22],y_both:[0,230.305,2.076],i_how:[0,232.541,1.328],y_how:[0,234.028,1.504],i_please:[0,235.692,3.747],p_nomore:[0,239.6,2.798],p_listen:[0,242.557,1.783],i_listen:[0,244.5,1.899],p_down:[0,246.559,1.118],i_down:[0,247.837,1.176],p_still:[0,249.173,1.745],i_sleep:[0,251.078,1.052],p_weak:[0,252.29,2.136],p_weak2:[0,254.586,3.972],p_let1:[0,258.719,4.479],p_let2:[0,263.358,5.115],y_wake:[0,268.633,6.328],t_who:[0,275.121,1.816],p_tell:[0,277.097,3.234],y_said:[0,280.491,4.403],p_lee3:[0,285.054,.74],y_what:[0,285.954,.669],p_story:[0,286.783,2.082],p_rahim:[0,289.024,1.852],y_ravi:[0,291.036,1.178],s_medic:[0,292.374,3.872],s_who:[0,296.407,.938],i_nobody:[0,297.505,2.922],s_first:[0,300.586,3.69],y_said2:[0,304.436,2.929],y_nothere:[0,307.525,2.223],a_came:[0,309.908,2.643],a_out:[0,312.712,3.011],a_nobody:[0,315.883,1.725],s_rahim:[0,317.768,.919],s_know:[0,318.847,2.245],s_wait:[0,321.253,1.824],s_stay:[0,323.237,3.819],m_eat:[0,327.215,2.31],y_wash:[0,329.685,1.518],m_wah:[0,331.363,2.371],y_promise:[0,333.894,1.554],m_quiet:[0,335.608,3.467],m_nice:[0,339.235,2.084],i_cooking:[0,341.479,2.623],s_opened:[0,344.262,5.717],s_died:[0,350.139,2.783],s_counted:[0,353.082,2.884],s_call:[0,356.126,2.027],s_go:[0,358.313,3.107],z_talk:[0,361.58,1.729],z_stay:[0,363.47,2.264],z_late:[0,365.894,1.672],s_back:[0,367.726,.961],s_where:[0,368.847,1.19],y_call:[0,370.198,.714],r_slow:[0,371.072,1.453],y_sorry:[0,372.685,4.239],r_later:[0,377.084,1.859],s_there:[0,379.103,1.681],y_sure:[0,380.944,1.503],y_broke:[0,382.607,1.387],r_carry:[0,384.155,5.018],d_hold:[0,389.333,1.972],d_lift:[0,391.465,2.361],r_plates:[0,393.986,2.837],s_eh:[0,396.984,.583],s_together:[0,397.727,1.876],y_hosp:[0,399.763,1.707],s_seven:[0,401.63,3.736],s_rec:[0,405.526,1.342],s_rec2:[0,407.028,1.544],a_here:[0,408.733,1.681],s_nine:[0,410.574,5.846],s_bed:[0,416.579,5.866],s_batch:[0,422.605,3.938],s_sorry:[0,426.703,1.218],a_home:[0,428.081,1.783],s_can:[0,430.024,.634],s_shout:[0,430.818,6.099],y_sorry2:[0,437.077,1.361],r_stupid:[0,438.597,1.075],jeep:[0,439.832,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],a_cold:[0,314.345,1.37],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6],wet0:[2,.1,.62],wet1:[2,.88,.62],wet2:[2,1.66,.62],wet3:[2,2.44,.62],my0:[2,3.22,.4],my1:[2,3.78,.4],my2:[2,4.34,.4],my3:[2,4.9,.4],inhale:[2,5.46,1.649],lid_off:[2,7.269,.62],lid_on:[2,8.049,.8],handle:[2,9.009,1.1],third:[2,10.269,3.4],sag:[2,13.829,1.4],water:[2,15.389,10.94],drip0:[2,26.489,.304],drip1:[2,26.953,.304],drip2:[2,27.418,.304],drip3:[2,27.882,.304]};var ze,_a,Su,Vp,Hp,Hc,Gp,Os,wl,Gc,o1,Qi={},Mu={},Bp=new Set,ln={ready:!1,vol:1,muffle:0,inside:0},l1={},CE=["voice","fx","lift"],ew=["voice","fx","lift","rain","air","night","fan","dread","zinc","rooms"],IE={rain(){po("rain",.19,{at:[0,2,9]}),po("rain",.11,{via:Gp,at:[0,1.5,-2.4],rate:.93})},night(){po("night",.1,{at:[0,1.5,10]})},zinc(){po("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){po("air",.1,{})},fan(){po("fan",.07,{at:[0,2.7,2.6]})},lift(){let[,n,e]=s1.water,t=Qi.lift,i=t.sampleRate,r=e*i|0,a=ze.createBuffer(1,r,i);a.copyToChannel(t.getChannelData(0).subarray(n*i|0,(n*i|0)+r),0),Qi.water=a,po("water",.3,{at:[4.2,-.2,-2.4]},"water")},rooms(){u1(c1,!0)},dread(){po("dread",0,{},"dread")}},PE={bunk:[.1,1.25],hut:[1.45,.42]},c1="bunk",tw;function u1(n,e){if(c1===n&&!e||(c1=n,!ze||!Qi.rooms))return;let t=Qi.rooms,i=t.sampleRate,[r,a]=PE[n],s=a*i|0,o=ze.createBuffer(2,s,i);for(let l=0;l<2;l++)o.copyToChannel(t.getChannelData(kE(l,t.numberOfChannels-1)).subarray(r*i|0,(r*i|0)+s),l);Hc.buffer=o,tw.gain.value=n==="hut"?.5:.55}var{min:kE}=Math,nw=n=>Promise.all(ew.map(e=>Hr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{l1[e]=t,n?.(),iw(e)}).catch(()=>{e!=="rooms"&&(ln.missing=!0)})));async function iw(n){let e=l1[n];!ze||!e||(l1[n]=null,await new Promise(t=>{ze.decodeAudioData(e,r=>{Qi[n]=r,t()},t)?.catch?.(t)}),Qi[n]?IE[n]?.():n!=="rooms"&&(ln.missing=!0))}var rw=()=>!!(ze&&Qi.voice&&Qi.fx&&(ze.state==="running"||ze.asked)),f1=()=>!ze||!!(Qi.voice&&Qi.fx)||ln.missing;async function Wp(){if(ze){ze.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}ze=new(window.AudioContext||window.webkitAudioContext),ln.ctx=ze,ze.resume();let n=ze.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,_a=ze.createGain(),_a.gain.value=0,_a.gain.linearRampToValueAtTime(1,ze.currentTime+1.2),_a.connect(n);let e=ze.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(ze.destination),ln.out=n,Su=ze.createGain(),Su.connect(_a),Vp=ze.createGain(),Vp.connect(Su),Hp=ze.createGain(),Hc=ze.createConvolver(),Hc.buffer=LE(1.25,3.1,3600);let t=ze.createGain();t.gain.value=.55,tw=t,Hc.connect(t),t.connect(_a),Os=ze.createBiquadFilter(),Os.type="lowpass",Os.frequency.value=900,Os.Q.value=.3,wl=ze.createGain(),wl.gain.value=.8,Gp=Os,Os.connect(wl),wl.connect(Su),Hp.connect(Os);let i=ze.createGain();i.gain.value=.5,wl.connect(i),i.connect(Hc),Gc=ze.createBiquadFilter(),Gc.type="highpass",Gc.frequency.value=240;let r=ze.createBiquadFilter();r.type="lowpass",r.frequency.value=4e3;let a=ze.createBiquadFilter();a.type="peaking",a.frequency.value=1500,a.gain.value=2;let s=ze.createWaveShaper();s.curve=Float32Array.from({length:1024},(c,h)=>Math.tanh((h/512-1)*1.45)*.94),o1=ze.createGain();let o=ze.createStereoPanner?ze.createStereoPanner():ze.createGain();o.pan&&(o.pan.value=.54),Gc.connect(r),r.connect(a),a.connect(s),s.connect(o1),o1.connect(o),o.connect(_a);let l=!1;ze.onstatechange=()=>{ze.state==="running"?l=!0:l&&!ze.asked&&ln.lost?.()},ew.forEach(iw),ln.ready=!0}function LE(n,e,t){let i=ze.sampleRate*n|0,r=ze.createBuffer(2,i,ze.sampleRate);for(let a=0;a<2;a++){let s=r.getChannelData(a),o=0;for(let l=0;l<i;l++){let c=l/i,h=Math.exp(-2*Math.PI*(t*(1-.75*c))/ze.sampleRate);o=o*h+(Math.random()*2-1)*(1-h),s[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])s[l*(1+a*.13)*ze.sampleRate|0]+=.22}return r}function aw(n,e=1.1,t=1.15){let i=ze.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,d1(i,n),i}var d1=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function DE(n,e){let t=ze.currentTime+n;for(let i of[Vp.gain,Hp.gain])i.cancelScheduledValues(t),i.setTargetAtTime(.28,t,.07),i.setTargetAtTime(1,t+e,.45)}var NE={step:[["wet0","wet1","wet2","wet3"],.6,"step0"],drip:[["drip0","drip1","drip2","drip3"],.8,"drip"],mine:[["my0","my1","my2","my3"],.5,"sandal",.3],inhale:[["inhale"],.8,"gasp"],lid_off:[["lid_off"],.6,"tap"],lid_on:[["lid_on"],.6,"tap"],handle:[["handle"],.9,"rattle"],third:[["third"],1,"doorold"],sag:[["sag"],1.2,"bed2"]},UE=0;function U(n,e={}){let t=NE[n==="step0"||n==="step1"?"step":n];t&&(Qi.lift?(n=t[0][UE++%t[0].length],e={...e,g:(e.g??1)*t[1]}):(n=t[2],e={...e,g:(e.g??1)*(t[3]||1)}));let i=s1[n],r=i&&Qi[CE[i[0]]],a=i?i[2]/(e.rate||1):0,s={len:a,stop(){},move(){},gain(){}};if(!ze||!r||ln.hush)return s;let o=!i[0]&&n!=="jeep",l=ze.createBufferSource(),c=ze.createGain(),h=c,f,u=ze.currentTime+(e.delay||0)+.003;if(l.buffer=r,l.playbackRate.value=e.rate||1,c.gain.value=e.g??1,l.connect(c),e.lp){let d=ze.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,c.connect(d),h=d}else if(o&&e.via!=="phone"){let d=ze.createBiquadFilter();d.type="peaking",d.frequency.value=2400,d.Q.value=.7,d.gain.value=3.5,c.connect(d),h=d}if(e.at&&(f=aw(e.at,e.ref,e.roll),h.connect(f),h=f),e.via==="phone")h.connect(Gc);else if(e.via==="out")h.connect(Gp);else{h.connect(Su);let d=(e.wet??(e.via==="head"?0:.5))*(o?.6:1);if(d){let w=ze.createGain();w.gain.value=d,(e.at?f:h).connect(w),w.connect(Hc)}}i[0]||(o&&cu("voice"),e.faint||DE(e.delay||0,a)),l.start(u,i[1],i[2]+.03);let p={len:a,stop(d=.08){try{c.gain.setTargetAtTime(0,ze.currentTime,d/3),l.stop(ze.currentTime+d)}catch{}},move(d){f&&d1(f,d)},gain(d,w=.1){c.gain.setTargetAtTime(d,ze.currentTime,w)}};if(o&&(ln.said=p),e.face&&l.buffer.copyFromChannel){let d=new Float32Array(960),w=l.buffer;p.energy=()=>{let m=ze.currentTime-u;if(m<0||m>=a||!Bp.has(p))return 0;let g=Math.floor((i[1]+m)*w.sampleRate);if(g+d.length>w.length)return 0;w.copyFromChannel(d,0,g);let S=0;for(let P=0;P<d.length;P+=4)S+=d[P]**2;return Math.min(1,Math.sqrt(S/(d.length/4))*7)}}return Bp.add(p),l.onended=()=>{Bp.delete(p),l.disconnect(),c.disconnect(),f?.disconnect()},p}function po(n,e,t,i){if(!Qi[n])return;let r=ze.createBufferSource(),a=ze.createGain(),s=a;if(r.buffer=Qi[n],r.loop=!0,r.playbackRate.value=t.rate||1,a.gain.value=e,r.connect(a),t.at){let l=aw(t.at,3,.8);a.connect(l),s=l}s.connect(t.via===Gp?Hp:Vp),r.start(0,Math.random()*Qi[n].duration);let o=i||n+(t.via?"Out":"");h1[o]!=null&&(a.gain.value=e*h1[o]),Mu[o]={v:a,g:e,s:r,panner:t.at?s:null}}var h1={zinc:0,water:0},_e=(n,e,t=.8)=>{h1[n]=e;let i=Mu[n];i&&i.v.gain.setTargetAtTime(e*i.g,ze.currentTime,t)},Nt=(n,e=1.6)=>{let t=Mu.dread;t&&t.v.gain.setTargetAtTime(n,ze.currentTime,e)};function Ze(n=0,e=.25,t=0){if(!ze)return;let i=ze.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let a=Mu[r];a&&(a.v.gain.cancelScheduledValues(i),a.v.gain.setTargetAtTime(a.g*n,i,e),t&&a.v.gain.setTargetAtTime(a.g,i+t,1.2))}}var bu;function Hi(n){if(!ze)return;if(bu){let c=bu;bu=null,c.g.gain.setTargetAtTime(0,ze.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=ze.createGain(),t=ze.createOscillator();t.frequency.value=425;let i=ze.currentTime,r=ze.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(Gc),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[h,f]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+h),r.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),bu={g:e,o:t};let a=ze.createBufferSource(),s=ze.sampleRate*2,o=ze.createBuffer(1,s,ze.sampleRate),l=o.getChannelData(0);for(let c=0;c<s;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));a.buffer=o,a.loop=!0,a.connect(e),a.start(),bu.n=a}var xl=new G,vl=new G;function sw(n){if(!ze)return;let e=ze.listener,t=ie.position;xl.set(0,0,-1).applyQuaternion(ie.quaternion),vl.set(0,1,0).applyQuaternion(ie.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=xl.x,e.forwardY.value=xl.y,e.forwardZ.value=xl.z,e.upX.value=vl.x,e.upY.value=vl.y,e.upZ.value=vl.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(xl.x,xl.y,xl.z,vl.x,vl.y,vl.z));let i=Mu.zinc,r=t.x>55;i?.panner&&i.riding!==r&&(d1(i.panner,r?[60,2.1,-.4]:[0,2.6,-.3]),i.riding=r);let a=850+1700*ln.muffle+9e3*ln.inside,s=1-Math.exp(-n*8);Os.frequency.value+=(a-Os.frequency.value)*s,wl.gain.value+=(.8+.55*ln.muffle+.3*ln.inside-wl.gain.value)*s}var Wc=n=>{ze&&(ze.asked=n,n?ze.suspend():ze.resume())},ow=()=>{for(let n of Bp)n.stop(.05);Hi(null)},qp=n=>{ln.vol=n,_a&&_a.gain.setTargetAtTime(ln.hush?0:n,ze.currentTime,.1)},Xp=n=>{ln.hush=n,n&&(ln.said?.stop(.05),ln.said=null),_a&&_a.gain.setTargetAtTime(n?0:ln.vol??1,ze.currentTime,n?.03:.12)};var Bn=n=>document.querySelector(n),Gi=Bn("#cap"),Ar=Bn("#hint"),Tu=Bn("#card"),go=Bn("#mark"),Xc=Bn("#form"),Yp=0,Zp=0,Jp=null,cw=()=>rw()&&K.sound?K.captions:2,zE=n=>{let e=n.indexOf(", ");return e>0?[n.slice(0,e),n.slice(e+2)]:/^(On|In|Next|Behind|Below) /.test(n)?["",n]:[n,""]};function tt(n,e="",t=2.6,i=1){if(OE(n),cw()<i)return;if(Gi.style.transition="",Gi.innerHTML="",e){let[a,s]=zE(e),o=document.createElement("b");for(let[l,c]of[[a,"who"],[s,"where"]])if(l){let h=document.createElement("i");h.className=c,h.textContent=l,o.append(h)}Gi.append(o)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",Gi.append(r),Gi.className="on",Yp=Y.now+t}async function ue(n,e=4,t=!1){tt(n,"",e-.25,0),t?await uw(e):await I(e)}var hw=-9;addEventListener("pointerup",()=>{hw=Y.now},!0);var uw=n=>{let e=Y.now;return Sp()?Ge(()=>hw>e+.35,n):I(n)},Bs={on:!1},bl=Bn("#skip"),FE=n=>{let e=5381;for(let t of n)e=(Math.imul(e,33)^t.charCodeAt(0))>>>0;return(e%1679616).toString(36)},fw=new Set(K.read),dw=0;function OE(n){let e=FE(n),t=fw.has(e);!t&&!K.read.includes(e)&&K.read.push(e),t?(bl.hidden=!1,dw=Y.now):Zc()}function Zc(){bl.hidden=!0,Bs.on&&(Bs.on=!1,bl.classList.remove("on"),Xp(!1))}bl.onclick=()=>{if(Bs.on){Bs.on=!1,bl.classList.remove("on"),Xp(!1);return}Bs.on=!0,bl.classList.add("on"),Xp(!0),Jp?.(8)};var BE=()=>{fw=new Set(K.read),Zc()},VE=()=>{Yp=0,Gi.className=""},pw=Bn("#white"),g1=n=>{pw.style.opacity=n*(K.sway?.97:.7)},mw=n=>{v.quick=/^(Turn around|Drag to look b|Somebody is breathing)/.test(n)?2.5:1};function Ei(n,e=6){Zc(),jn=null,mw(n),_l.hidden=!0,Ar.textContent=n,Ar.className="on",Zp=Y.now+e}var _l=Bn("#glint"),jn=null;function on(n,e,{first:t=.5,words:i=2.4,secs:r=1/0,act:a=null}={}){Zc(),ct(),mw(n),jn={text:n,at:e,glintAt:Y.now+t,wordsAt:Y.now+i,end:Y.now+r,act:a}}Ar.onclick=()=>{let n=jn?.act;n&&(Jp?.(10),n())};var gw=()=>jn?.text||Ar.className&&Ar.textContent||null;function y1(){jn&&(jn.glintAt=jn.wordsAt=Y.now)}var ct=()=>{Zp=0,v.quick=1,Ar.className="",jn=null,_l.hidden=!0};function HE(){if(!jn)return;if(Y.now>jn.end){ct();return}if(Y.now>=jn.wordsAt&&!Ar.className&&(Ar.textContent=jn.text,Ar.className=jn.act?"on act":"on",Zp=1/0,ho("hint",{text:jn.text})),Y.now<jn.glintAt)return;let n=typeof jn.at=="function"?jn.at():jn.at;if(!n){_l.hidden=!0;return}let e=n.clone().project(ie),t=(e.x+1)/2*innerWidth,i=(1-e.y)/2*innerHeight,r=e.z<1&&t>14&&t<innerWidth-14&&i>14&&i<innerHeight-14;_l.hidden=!r,r&&(_l.style.left=t+"px",_l.style.top=i+"px")}async function Ri(n,e,t=4.2){Tu.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let a=document.createElement("div");a.className=r,a.textContent=i,Tu.append(a)}Tu.className="on",await uw(t),Tu.className="",await I(1.1)}var hr=null;function et(n,e=1.2){return hr={a:De.shut.value,b:n,t:0,d:e},I(e)}function mo(n){let e=innerWidth>innerHeight,t=v.at==="cradle"||v.at==="dial"?"phone":v.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(v.at)||["edge","bedside"].includes(v.at)&&e?"top":"";t!==mo.place&&(mo.place=t,Ar.toggleAttribute("data-phone",t==="phone"),Ar.dataset.place=Gi.dataset.place=t);let i=innerHeight<510&&e&&(v.at==="book"||v.at==="orders");i!==mo.reading&&(mo.reading=i,Gi.style.top=i?"env(safe-area-inset-top, 0px)":"",Gi.style.bottom=i?"auto":"",Gi.style.left=Gi.style.right=i?"max(58px, env(safe-area-inset-right))":""),Y.now>Yp&&(Gi.className=""),!bl.hidden&&Y.now>dw+(Bs.on?9:6)&&Zc(),HE();let r=Gi.className?Gi.offsetHeight:0;if(r!==mo.tall&&(mo.tall=r,document.documentElement.style.setProperty("--cap",r+"px")),qc&&Yc&&(qc.i.style.transform=`scaleX(${Math.max(0,1-(Y.now-qc.t0)/qc.secs)})`),Y.now>Zp&&(Ar.className="",jn||(v.quick=1)),hr){hr.t=Math.min(1,hr.t+n/hr.d);let a=hr.t*hr.t*(3-2*hr.t);De.shut.value=hr.a+(hr.b-hr.a)*a,hr.t===1&&(hr=null)}}var yw=()=>{BE(),Yc=null,Bn("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),_l.hidden=!0,jn=null,Gi.className=Ar.className=Tu.className="",hr=null,pw.style.opacity=0},Tr=Bn("#say"),Yc=null,qc=null,Au=document.createElement("div");Au.id="hold";Au.hidden=!0;document.body.append(Au);var x1=n=>{Au.hidden=n==null,n!=null&&Au.style.setProperty("--k",Math.min(1,n))};function In(n,e=0){Zc(),Yp-Y.now<1.2&&(Gi.style.transition="none",VE()),yi(null),Tr.innerHTML="",Tr.classList.toggle("long",n.length>4);for(let i of n){let r=document.createElement("button");r.type="button",r.textContent=i.t,r.className=i.act?"act":"",r.dataset.id=i.id,r.onclick=()=>{Tr.dataset.live&&(Jp?.(10),yi(i.id))},Tr.append(r)}if(qc=null,e){let i=document.createElement("i");Tr.append(i),qc={i,t0:Y.now,secs:e}}Tr.hidden=!1,delete Tr.dataset.live,v1();let t=Y.now;return Ge(()=>Y.now-t>.35).then(()=>{Tr.dataset.live=1}),new Promise(i=>{Yc=i})}function yi(n){let e=Yc;Yc=null,e&&ho("choice",{id:n,of:[...Tr.children].map(t=>t.dataset.id)}),Tr.hidden=!0,v1(),e?.(n)}var v1=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!Tr.hidden&&n),e.style.setProperty("--say",Tr.hidden||n?"0px":Tr.offsetHeight+"px")};addEventListener("resize",()=>v1());var Eu=()=>!!Yc,xw=n=>{Jp=n},lw=0,vw=n=>{clearTimeout(lw),go.classList.remove("rest"),lw=setTimeout(()=>go.classList.add("rest"),n)},Tl=n=>{go.hidden=!n,n&&(Bn("#chapters").hidden=!0,vw(9e3))};addEventListener("pointerdown",n=>{!go.hidden&&n.clientY<innerHeight*.16&&vw(4e3)},!0);var Sl={on:!1},Qn={again(){},release(){},face(){}},GE=[["Captions",()=>cw()>K.captions?"on while there\u2019s no sound":["off","voices","voices and sounds"][K.captions],()=>{K.captions=(K.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((K.bright-.75)/.25)]||"normal",()=>{K.bright=K.bright>=1.5?.75:K.bright+.25}],["Sound",()=>["off","half","full"][Math.round(K.sound*2)],()=>{K.sound=K.sound>=1?0:K.sound+.5,qp(K.sound)}],["Movement and flashes",()=>K.sway?"full":"gentle",()=>{K.sway=K.sway?0:1}],["Touch",()=>K.assist?"easier":"normal",()=>{K.assist=K.assist?0:1}]];function ww(){Bn("#task").textContent=Qn.task?.()||"Listen to Ravi.",Bn("#where").hidden=!Qn.where?.();let n=Xc.querySelector("ul");n.innerHTML="";for(let[e,t,i]of GE){let r=document.createElement("li"),a=document.createElement("button");a.type="button",a.innerHTML=`<i>${e}</i><em>${t()}</em>`,a.onclick=()=>{i(),Yn(),ww()},r.append(a),n.append(r)}Bn("#leaveChapter").hidden=!Ka,Bn("#found").textContent=Ka?"Chapter replay":"Endings found \xB7 "+K.found.length+" of "+uo.length}function Vs(n){Sl.on!==n&&(n&&Qn.release(),Sl.on=n,Xc.hidden=!n,Wc(n),n&&ww())}var Ml=Bn("#contents"),m1=Bn("#chapters");function Kp(n){Ml.hidden=!n,m1.hidden=n;let e=Bn("#noticed");e.hidden=!K.clues.length,e.querySelector("ul").innerHTML=K.clues.map(t=>`<li>${kc[t]}</li>`).join(""),n?Ml.querySelector("button").focus():m1.focus()}m1.onclick=()=>Kp(!0);Bn("#closeContents").onclick=()=>Kp(!1);Ml.onclick=n=>{n.target===Ml&&Kp(!1)};for(let n of Ml.querySelectorAll("[data-start]"))n.onclick=()=>{Ml.hidden=!0,Qn.chapter(n.dataset.start)};Bn("#leaveChapter").onclick=()=>{Vs(!1),Qn.chapter(null)};go.onclick=()=>Vs(!0);Xc.querySelector("#back").onclick=()=>Vs(!1);Bn("#where").onclick=()=>{Vs(!1),Qn.face()};Xc.querySelector("#again").onclick=()=>{Vs(!1),Qn.again()};Xc.addEventListener("click",n=>{n.target===Xc&&Vs(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!go.hidden?Vs(!0):document.hidden?Wc(!0):Sl.on||Wc(!1)});var _w=()=>{!go.hidden&&!document.hidden&&Vs(!0)};addEventListener("blur",()=>Qn.release());addEventListener("keydown",n=>{n.key==="Escape"&&(Ml.hidden?go.hidden||Vs(!Sl.on):Kp(!1))});var p1=/[?&]fps/.test(location.search)?Bn("#fps"):null;p1&&(p1.hidden=!1,setInterval(()=>{p1.textContent=`${Math.round(Et.fps)} fps  ${Et.ms.toFixed(1)} ms  x${Et.scale.toFixed(2)}${Et.half?"  steady 30":""}`},400));var V1={};nx(V1,{FOOT:()=>I1,SLEEPERS:()=>th,TARGETS:()=>_o,addTargets:()=>So,bookPoint:()=>Rl,boxAt:()=>Gs,buzz:()=>ge,cancel:()=>Mo,choiceAt:()=>nm,coverAt:()=>wo,down:()=>z1,drawRoll:()=>bo,frameRow:()=>L1,hand5:()=>zw,hangUp:()=>cs,holeMax:()=>Nu,inspect:()=>El,keepTargets:()=>U1,lean:()=>$E,lift:()=>ba,move:()=>F1,newRoll:()=>N1,on:()=>pt,pen:()=>rt,penHold:()=>rm,penRest:()=>Uu,pencilAt:()=>Ow,pick:()=>qw,putBack:()=>zu,putDown:()=>im,quadHit:()=>vo,reframe:()=>D1,resetTouch:()=>sm,rollPage:()=>Rr,stepTouch:()=>B1,touch:()=>ci,up:()=>O1,walk:()=>Ii,writeTick:()=>t4});var{PI:Tw,cos:Iu,sin:Kc,exp:WE}=Math,Hs=(n,e,t)=>new G(n,e,t);function nn([n,e],t,i,r=6){let a=[],s=[],o=[],l=[];for(let[c,h]of[[n[1],0],[e[1],r]])for(let f=0;f<r;f++){let u=f/r*2*Tw;if(a.push(Iu(u)*t,c,Kc(u)*t),s.push(Iu(u),0,Kc(u)),o.push(...i.map(p=>(p/255)**2*255),255),!h){let p=(f+1)%r;l.push(f,f+r,p,p,f+r,p+r)}}return new Ye(Xn(new Float32Array(a),new Float32Array(s),new Float32Array(a.length/3*2),new Uint8Array(o),new Uint16Array(l)),pn({vcol:!0,live:1}))}var ei=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function $p(){let n=nn([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=nn([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var w1=n=>(n.layers.enable(1),n.frustumCulled=!1,n),de={on:!1,at:Hs(0,0,0),arm:Hs(0,0,-1),up:Hs(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1,along:null,pinch:!1,head:Hs(0,0,0)},xi,M1,Al,Aw,Ew,T1,rs,A1,Ru=[],Pu=[];function qE(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],a=32;n.forEach(([o,l,c],h)=>{for(let f=0;f<a;f++){let u=f*2*Tw/a,p=Iu(u),d=Kc(u),w=Kc(5*u+14*o)*.003+Iu(8*u-6*o)*.001;e.push(.009+.16*(o-.09)+p*(l+w),-.007-.06*(o-.09)+d*(l+w),o+.003*Kc(3*u)),t.push(p,d,h<2?-.9:0);let m=c*(.94+w*40);if(i.push(20*m,24*m,14*m,255),h){let g=h*a+f,S=h*a+(f+1)%a;r.push(g-a,S-a,g,S-a,S,g)}}});let s=Xn(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new Ye(s,pn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function Rw(){let{P:n,N:e}=lt.poses(),t=lt.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=_1[0],i[o+1]*=_1[1],i[o+2]*=_1[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let a=(o,l)=>{o=o.slice();let c=0,h=0,f=0;if(l)for(let u=0;u<o.length;u+=3)Math.abs(o[u+2]-b1+.006)<.006&&(c-=o[u],h+=o[u+1],f++);for(let u=0;u<o.length;u+=3)if(o[u]=-o[u],l&&o[u+2]>b1){let p=o[u]-c/f,d=o[u+1]-h/f,w=Math.min(1,.02/Math.hypot(p,d));o[u+2]=b1,o[u]=c/f+p*w,o[u+1]=h/f+d*w}return o},s=o=>{o=a(o);let l=lt.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};Al=[a(n.fist,!0),a(e.fist),s(n.fist)],Aw=[a(n.relax,!0),a(e.relax),s(n.relax)],Ew=[a(n.pinch,!0),a(e.pinch),s(n.pinch)],T1=lt.tips.pinch.i.slice(),T1[0]*=-1,t.attributes.position.array.set(Al[0]),t.attributes.normal.array.set(Al[1]),A1=pn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),rs=pn({vcol:!0,live:1}),ei(rs),mi(rs),mi(A1),xi=w1(new Ye(t,rs)),xi.visible=!1,Xe.add(xi),M1=qE(),xi.add(M1);for(let o=0;o<2;o++){let l=w1($p());w1(l.head),l.visible=!1,Xe.add(l),Ru.push(l)}for(let o=0;o<2;o++){let l=$p();l.visible=!1,l.frustumCulled=!1,Xe.add(l),Pu.push(l)}}var bw=-1,_1=[.37,.335,.32],b1=.045,Sw=Hs(),S1=Hs(),Jc=Hs(),Mw=new Rt,yo=Hs(),Cu=Hs(0,1,0),XE=[[.04,-.026,-.047],[.04,-.012,-.05]],YE=[.018,-.033,-.062];function Cw(n){let e=de.bare||de.whole;M1.visible=!!de.bare,xi.visible=de.on||de.k>.02,de.k+=((de.on?1:0)-de.k)*(1-WE(-n*5));for(let r of Ru)r.visible=!1;if(!xi.visible)return;xi.material=De.bare.value?rs:A1,rs.uniforms.gain.value=de.pinch?.82:1,de.cold?mi(rs,.62,.66,.74,.75):de.dim?mi(rs,.46,.5,.66):de.pinch?mi(rs,.74,.7,.68):mi(rs);for(let r of Ru)r.material=r.head.material=xi.material;de.hold?.();let t=de.pinch?Ew:Aw,i=de.open+(e?2:0)+(de.pinch?4:0);if(i!==bw){bw=i;let r=e?2:0,a=xi.geometry.attributes.position,s=xi.geometry.attributes.normal,o=de.open*de.open*(3-2*de.open);for(let l=0;l<a.array.length;l++)a.array[l]=Al[r][l]+(t[r][l]-Al[r][l])*o,s.array[l]=Al[1][l]+(t[1][l]-Al[1][l])*o;a.needsUpdate=s.needsUpdate=!0}Jc.copy(de.arm).normalize(),S1.copy(de.up).addScaledVector(Jc,-de.up.dot(Jc)).normalize(),Sw.crossVectors(S1,Jc),Mw.makeBasis(Sw,S1,Jc),xi.quaternion.setFromRotationMatrix(Mw),xi.position.copy(de.at).addScaledVector(Jc,de.hold?0:(1-de.k)*.3),xi.updateMatrixWorld(),Ru.forEach((r,a)=>{if(!de.show[a])return;if(r.visible=!0,de.open>.5){if(r.position.copy(yo.set(...YE)).applyMatrix4(xi.matrixWorld),de.pinch){r.position.copy(yo.set(...T1)).applyMatrix4(xi.matrixWorld),r.quaternion.setFromUnitVectors(Cu,de.along),r.position.addScaledVector(de.along,-.004),de.head.copy(r.position).addScaledVector(de.along,.0455);return}r.quaternion.setFromUnitVectors(Cu,yo.set(-.9,0,-.42).normalize().transformDirection(xi.matrixWorld));return}let s=yo.set(1,(de.hold?.48:.1)*(a?1:-1),-.12).normalize().transformDirection(xi.matrixWorld).clone();r.quaternion.setFromUnitVectors(Cu,s),r.position.copy(yo.set(...XE[a])).applyMatrix4(xi.matrixWorld).addScaledVector(s,-.03+.016+(de.hold&&!a?.009:0)+.034*de.pull[a])})}var as=n=>Ru[n].head.localToWorld(yo.set(0,.042,0)).clone(),$c=[1.585,.7735,.545],Iw=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Cu,yo.set(Kc(r),0,Iu(r)))};function Er(n){for(let e of Pu)e.visible=!1;n==="desk"&&Iw(Pu[0],...$c,2.2)}function Pw(n,e){let t=Pu[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Cu,yo.copy(e).normalize())}function jp(n,e,t,i,r=0){for(let a=0;a<2;a++){let s=Pu[a];s.visible=a<n,a<n&&Iw(s,-.022+(n>1?a?.02:-.018:0),.0016,e+(t-e)*i,1.35+(a?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:rn,min:Ma,max:Ta,exp:Qc,hypot:Cl,PI:eh,floor:GL}=Math,pt={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},ge=n=>{try{navigator.vibrate?.(n)}catch{}},P1=W(0,1,0),k1={sx:.2,sy:-.42,sz:-.3},qi=0;function ci(n,e,t,i=.55,r=P1){xn(()=>({at:n,up:r}),e,t),qi=Y.now+i}var er=(n=.12)=>{qi=Y.now+n};async function Ii(n){y.hunt&&n==="d42"&&v.at!=="d43"&&(n="d43");let e=st[v.at].out,t=st[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(v.at)&&!await Ii("d44")||n!=="open"&&!await Ii("open"))||t&&!e&&!["door","open"].includes(v.at)&&!await Ii("open"))return!1;b.held&&!["desk","dial"].includes(n)&&cs(),y.lifted&&zu(),v.at!==n&&((st[n].stand||st[v.at].stand)&&U("cloth",{g:.25}),Cn(),pt.look(n));let i=await ut(n);return i&&e&&n==="open"&&v.at==="open"&&y.phase==="night"&&pt.returned(),i&&n==="book"&&v.at==="book"&&y.phase==="night"&&pt.page(at.top),i}var ZE=n=>!n.at||n.at.includes(v.at)&&v.t>.8;function ba(){b.held||(b.held=!0,b.liftedAt=Y.now,b.hangAsk=0,b.ring=0,U("pick",{at:[1.72,.9,.25],g:.8}),ge(12),xn(()=>({at:W(.012,.012,.022).applyQuaternion(re.receiver.quaternion).add(re.receiver.position),up:W(1,.3,.55).transformDirection(ie.matrixWorld)}),"grip","m"),qi=1/0,pt.lift())}function cs(){b.held&&(b.held=!1,Hi(null),U("clack",{at:[1.72,.85,.25],g:.7}),er(.4),pt.hang())}function im(){return!b.held||Y.now-b.liftedAt<2.4?!1:y.talking&&!(Y.now<b.hangAsk)?(b.hangAsk=Y.now+3.2,Ei("Tap once more to hang up",3),!1):(ct(),cs(),!0)}var os=null,Nu=n=>ll(n)+.24;function JE(n,e){return os={i:n,turn:0,full:!1,back:!1,last:0},qi=1/0,xn(()=>({at:r1(n,b.dial),up:W(0,1,.3),...k1}),"point","i"),{move(t,i){let{a:r,r:a}=_u(t,i);if(a<.014){e=null;return}if(e!==null){let s=Math.atan2(Math.sin(e-r),Math.cos(e-r));Uw(Dt(os.turn+s,0,Nu(n)))}e=r},up(t){if(t.cancelled)os.full=!1;else if(!t.moved){os.auto=!0;return}os.back=!0,er(.2)}}}function Uw(n){let e=os;e.turn=n,b.dial=n,rn(n-e.last)>.13&&(e.last=n,U("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Nu(e.i)-.07&&(e.full=!0,U("tap",{at:[1.71,.85,.33],g:.9}),ge(10))}function KE(n){let e=os;if(e&&(e.auto&&(Uw(Ma(Nu(e.i),e.turn+n*7)),e.full&&e.turn>=Nu(e.i)-.001&&(e.auto=!1,e.back=!0,er(.1))),e.back&&(e.turn=Ta(0,e.turn-n*5.6),b.dial=e.turn,rn(e.turn-e.last)>.24&&(e.last=e.turn,U("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;os=null,e.full&&pt.digit(t)}}var Sa=Kg[0],ls=Kg[1],Gs=n=>({x:650,y:Ns(n)-12}),Rl=n=>{let e=yl(n,1,at.y+.015);return e&&{u:(e.x-at.x)/at.w+.5,v:(e.z-at.z)/at.h+.5,p:e}},Rr={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},zw=()=>K.stroke||{tilt:0,hold:.3},ku=628,Lu=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function L1(){let n=innerWidth>innerHeight,e=Math.tan(Wg()*eh/360),t=at.w/Sa,i,r,a,s;if(n)i=.54,s=0,r=Ma(Ta(innerWidth*.32,150+Lu("l")),innerWidth-748*i-Lu("r")),a=innerHeight-24-Lu("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let p=62+Lu("t"),d=innerHeight-88-Lu("b");i=Ma(innerWidth/668,(d-p)/850),s=384,r=innerWidth/2,a=d-.35*Ta(0,d-p-860*i)}let o=1.351,l=W(0,-Math.sin(o),-Math.cos(o)),c=W(0,Math.cos(o),-Math.sin(o)),h=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(W(1,0,0),(r/innerWidth*2-1)*e*ie.aspect).addScaledVector(c,(1-2*a/innerHeight)*e),u=is(s/Sa,898/ls).addScaledVector(f,-h);st.decide={p:u.toArray(),at:u.clone().add(l).toArray(),look:[.05,.06,.05]}}var $E=(n=1.2)=>(L1(),ut("decide",n));function D1(){v.at==="decide"&&(L1(),v.p.set(...st.decide.p),v.ox=v.oy=0,v.from&&v.from.b.copy(v.p))}function nm(n,e,t=0){let i=Rl(Mr(n,e));if(!i)return"";let r=(c,h)=>Fs(is(c/Sa,h/ls)),a=(c,h,f)=>Cl(c.x-h.x,c.y-h.y)/f,s=a(r(600,ku),r(700,ku),100),o=a(r(650,ku-50),r(650,ku+50),100),l=i.u*Sa;return rn(i.v*ls-ku)*o>Ma(24,62*o*.72)+t?"":l>650-Ta(34,23/s)-t/s&&l<Sa+6?"box":l>44&&l<482+t/s?"name":""}var xo={on:""};function E1(n){if(xo.on!==n)if(xo.on=n,bo(),n){let e=n==="box"?[654,624]:[470,634];rm(),rt.tu=e[0]/Sa,rt.tv=e[1]/ls,rt.tup=.004}else Uu()}var Fw=()=>y.deciding&&!y.verdict||y.paradeChoice&&!y.morningAnswer;function jE(n){let e=nm(n.x0,n.y0),t=!!e;return t&&(E1(e),ge(8),U("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&nm(i,r,9)!==e&&(t=!1,E1(""))},up(i){if(E1(""),!(!t||i?.cancelled||!Fw())){if(y.paradeChoice)y.morningAnswer=e==="name"?"ask":"tick";else{y.verdict=e==="name"?"missing":"present";let r=Gs(5),a=Fs(is(r.x/Sa,r.y/ls));K.stroke={tilt:+Dt((i.x-a.x)/60,-.3,.3).toFixed(3),hold:+Dt(Y.now-n.t0,.12,1.1).toFixed(2)}}ge(18)}}}}var QE=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function N1(n,e=!1){let t=Rr;return t.base=D2([],e),t.total=n.every(i=>i),t.page=QE(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],bo(),t.page}function bo(n=-1,e=1){let t=Rr,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(y.deciding||y.paradeChoice)&&(i.save(),i.fillStyle=xo.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),xo.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),xo.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=xo.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=xo.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),y.secondMark&&Nc(i,578,Gs(5).y,y.secondMark,"#342b26"),y.phase==="roll"&&y.verdict==="missing"&&xt(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((a,s)=>{if(a||s===n){let o=Gs(s);Nc(i,o.x,o.y,s===n?e:1,void 0,1,s===5&&y.phase!=="last"?zw().tilt:0)}}),t.thumb&&k2(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let a=Gs(5);Nc(i,a.x,a.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let s=0;s<16;s++)i.save(),i.translate(a.x+s*37%60-30,a.y+s*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let s=0;s<9;s++)i.save(),i.translate(a.x+s*29%70-35,a.y+s*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&Nc(i,a.x,a.y)}t.total&&(xt(i,"8",440,904,54,"lee","#1b2450"),t.seven||xt(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&P2(i,432,886,44,"#3a3836",5),xt(i,"7",486,904,54,"lee","#3a3836"),xt(i,"1",658,904,50,"lee","#3a3836"));for(let[a,s,o]of t.drops||[]){let l=i.createRadialGradient(a,s,1,a,s,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(a,s,o*1.5,o*1.35,.3,0,7),i.fill()}let r=at.sheets.find(a=>a.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var tm=W(.8,.46,.6).normalize();function Ow(n,e,t=.002,i=!1){let r=is(n,e,t);return i?gl(r.clone().addScaledVector(tm,.1695),tm.clone().negate()):gl(r,tm),r}var rt={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function rm(n=!0){rt.on=n,n?(rt.lay=!1,xn(()=>({at:rt.p.clone().addScaledVector(tm,rt.rub?.07:.06),up:W(-.45,1,.25),...k1}),"pinch","i"),qi=1/0):er(0)}function Uu(){rt.on=!1,rt.lay=!0,er(0)}var Du=null;function e4(){let n=y.phase==="night"&&!y.busy&&!y.corrected&&v.at==="book"&&v.t>=1&&at.top===1&&at.sheets[1]?.f<.05&&(y.reveal||y.read?.has("faizal"))&&!Wi?.h&&!Ci;if(n&&!rt.on){let e=Gs(5);rt.offer=rt.rub=!0,rt.tu=e.x/Sa+.02,rt.tv=e.y/ls+.03,rt.tup=.012,rm()}else!n&&rt.offer&&(rt.offer=!1,Wi?.h?y.rubbing||(rt.on=rt.rub=!1,rt.lay=!0):(rt.rub=!1,Uu()))}function t4(n){Du={i:n,k:0},U("tick",{at:[1.46,.78,.45],g:.8})}function n4(n){Ci?.alone&&(v.at==="book"&&at.top===1?Vw(n):am()),e4();let e=1-Qc(-n*13);if(rt.u+=(rt.tu-rt.u)*e,rt.v+=(rt.tv-rt.v)*e,rt.up+=(rt.tup-rt.up)*e,Du){let t=Du;t.k=Ma(1,t.k+n*2.6);let i=Gs(t.i),r=Ma(1,t.k*2.6),a=Ta(0,(t.k-.38)/.62),s=i.x-20+15*r+(a?33*a:0),o=i.y-2+20*r-46*a;rt.u=rt.tu=s/Sa,rt.v=rt.tv=o/ls,rt.up=6e-4,rt.tup=6e-4,bo(t.i,t.k),t.k===1&&(Rr.ticks[t.i]=1,bo(),Du=null,rt.tup=.018)}if(rt.on)rt.p=Ow(rt.u,rt.v,rt.up,rt.rub);else if(rt.lay){let t=at.sheets[at.top];t&&t.canvas===Rr.page&&t.f<.05?gl(is(v.at==="decide"?.915:.93,.86,.005),W(-.04,.012,-1)):gl(is(1.1,.86,-.012),W(.06,.01,-1))}else gl(null,P1,!1)}var Ci=null;function i4(n){let e=n.x0,t=n.y0,i=Y.now,r=0,a=null,s=Gs(5),o={u:s.x/Sa,v:s.y/ls};return rt.offer=!1,Ci={at:{...o},home:o,begun:!1,sound:0,alone:!1},y.rubbing=rt.rub=!0,rm(),rt.tup=.001,rt.tu=o.u,rt.tv=o.v,{step(l){!a&&(Ci?.begun||Y.now-i>.4)&&Vw(l)},move(l,c){if(a)return a.move(l,c);if(!Ci)return;let h=Rl(Mr(l,c)),f=Cl(l-e,c-t);if(e=l,t=c,r+=f,!h)return;let u=rn(h.u-o.u)>.15||rn(h.v-o.v)>.075;if(u&&!Ci.begun)return Ci=null,y.rubbing=rt.rub=!1,Uu(),a=Hw(n),a.move(l,c);Ci.at.u=Dt(h.u,o.u-.05,o.u+.05),Ci.at.v=Dt(h.v,o.v-.03,o.v+.03),!u&&(Ci.begun||r+(y.scrubs||0)>(rn(l-n.x0)>rn(c-n.y0)?12:42))&&Bw(Ma(f,40)/700)},up(l){if(a)return a.up(l);Ci&&(Ci.begun||(y.scrubs=(y.scrubs||0)+r,U("tap",{at:[1.46,.78,.47],g:.3}),pt.dab()),y.rub>.5&&!y.corrected&&!l?.cancelled?Ci.alone=!0:am())}}}function am(){Ci=null,y.rubbing=rt.rub=!1,y.corrected||Uu()}function Bw(n){if(y.corrected||y.busy||y.phase!=="night")return;let e=Ci;e.begun||(e.begun=!0,pt.pull("rub")),y.rub=Ma(y.rubMax??1,y.rub+n),Rr.ticks[5]=0,Rr.smudge=Ta(.1,y.rub),bo(),Y.now>e.sound&&(e.sound=Y.now+.17,U("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),y.rub>=1&&(y.corrected=!0,am(),pt.rubbed())}function Vw(n){let e=Ci;if(!e)return;if(y.busy||y.phase!=="night"){am();return}let t=Y.now*15;rt.tu=e.at.u+.03*Math.sin(t),rt.tv=e.at.v+.012*Math.sin(t+.5),Bw(n*(e.alone?.36:.27))}function Hw(n){let e=at,t=e.sheets.length-1,i=0,r=null,a=!1,s=n.y0,o=Rl(Mr(n.x0,n.y0));return{step(){a||i||!o||e.top<2||y.phase!=="night"||v.at!=="book"||v.t<1||Y.now-n.t0<.3||(a=!0,ge(8),ct(),kw(o.v),ut("reading",.45))},move(l,c){if(a){st.reading.v=Dt(st.reading.v-(c-s)/innerHeight*.8,.16,.86),s=c,kw(st.reading.v),v.at==="reading"&&v.t>=1?v.p.set(...st.reading.p):v.from&&v.from.b.set(...st.reading.p);return}let h=(n.y0-c)/(innerHeight*.34);if(!i&&rn(h)>.03){if(i=h>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,U("page",{at:[1.4,.78,.45],g:.55,rate:.95}),xn(()=>({at:is(.8,Dt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(eh*Dt(r.f))),up:W(-.2,1,.2),...k1}),"pinch","i"),qi=1/0}r&&(r.to=i>0?Dt(h):Dt(1+h))},up(l){if(a){ut("book",.45);return}if(r){r.held=!1;let c=i>0?r.to:1-r.to;!l.cancelled&&c>.22?(ml(i),pt.page(e.top)):r.to=i>0?0:1,er(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=Rl(Mr(l.x,l.y));c&&c.v>.55&&e.top<t?(ml(1),U("page",{at:[1.4,.78,.45],g:.55}),pt.page(e.top)):c&&c.v<.2&&e.top>1&&(ml(-1),U("page",{at:[1.4,.78,.45],g:.55}),pt.page(e.top))}}}}function kw(n){let e=Math.tan(Wg()*eh/360),t=at.w*(ie.aspect>1?1.06:.86),i=Ta(.13,t/(2*e*ie.aspect)),r=is(ie.aspect>1?.5:.46,n);st.reading.v=n,st.reading.p=[r.x,r.y+i,r.z+.012],st.reading.at=r.toArray()}var Tt=null,C1=new G,Lw=new Ot;function El(n){let e=On[n];if(Tt)return;Tt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Xe.attach(e),Tt.p1=e.position.clone(),Tt.q1=e.quaternion.clone(),y.lifted=n,U("page",{g:.35,rate:1.25});let t=Ps[n].w,i=Ps[n].h,r=Math.tan(ie.fov*eh/360);Tt.d=Ta(t/(2*r*ie.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),xn(()=>({at:W(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:W(.5,.45,.7).transformDirection(ie.matrixWorld)}),"pinch","t"),qi=1/0,pt.find(n)}function zu(){!Tt||!Tt.to||(Tt.to=0,er(.05),U("page",{g:.25,rate:1.1}))}function r4(n){if(!Tt)return;Tt.k+=(Tt.to-Tt.k)*(1-Qc(-n*8));let e=yt(Tt.k),t=Tt.m;C1.set(0,.012+.002*Math.sin(Y.now*1.3),-Tt.d).applyMatrix4(ie.matrixWorld),Lw.copy(ie.quaternion),Tt.to||(Tt.parent.updateWorldMatrix(!0,!1),Tt.p1.copy(Tt.p0).applyMatrix4(Tt.parent.matrixWorld),Tt.parent.getWorldQuaternion(Tt.q1),Tt.q1.multiply(Tt.q0)),t.position.lerpVectors(Tt.p1,C1,e),t.quaternion.slerpQuaternions(Tt.q1,Lw,e),!Tt.to&&Tt.k<.02&&(Tt.parent.add(t),t.position.copy(Tt.p0),t.quaternion.copy(Tt.q0),t.material.uniforms.probe.value.copy(Tt.pr),Tt=null,y.lifted=null)}var a4=(n,e)=>{let t=yl(Mr(n,e),2,.006);return t?W(Dt(t.x,-.4,.42),Dt(t.y,.5,1.95),.004):W(0,1.3,.004)};function s4(n){let e=a4(n.x0,n.y0),t=Y.now,i=!1,r=!1;return xn(()=>({at:e,up:P1,sx:.22,sy:-.34}),"fist","k"),qi=1/0,{step(){if(!i&&!r&&Y.now-t>.34){i=!0,y.pressing=!0,st.press.p[0]=Dt(e.x+.14,-.26,.3),st.press.at[0]=Dt(e.x-.12,-.45,.3);let a=W(Dt(e.x,-.36,.3),Dt(e.y,1.12,1.42),.032);xn(()=>({at:a,up:W(0,.25,1),arm:W(.42,-.75,.55)}),"palm","p"),U("cloth",{g:.3}),ut("press",.7),pt.press(!0)}},move(a,s,o,l){if(i)Gg(o*.5,l*.5);else if(Cl(a-n.x0,s-n.y0)>22&&Y.now-t<.3)return r=!0,Cn(),"look"},up(a){r=!0,i?(y.pressing=!1,pt.press(!1),er(.05),v.at==="press"&&(y.choiceReady&&!y.opened&&!y.corrected?ut("choice",1.35):ut("door",.6))):v.at==="door"&&!a.cancelled&&(lt.tap=1,U("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),b.rattle=Ta(b.rattle,.12),ge(14),er(.5),pt.knock(Y.now))}}}var o4=()=>W(-.385+b.bolt*.083,1.15,.058),jc={at:[-.38,1.15,.05]};function l4(n){let e=yl(Mr(n.x0,n.y0),2,.05)?.x??0,t=b.bolt,i=b.bolt,r=b.bolt,a=0,s=b.bolt,o=Y.now;y.bolting=!0,xn(()=>({at:o4(),up:W(.1,1,.25)}),"pinch","i"),qi=1/0,U("bolt_move",{...jc,g:.35,rate:1.2});let l=h=>{let f=b.bolt;b.bolt=h,rn(h-r)>.16&&(r=h,U("bolt_move",{...jc,g:.7,rate:.92+Math.random()*.16}),ge(8)),(h===0&&f>0||h===1&&f<1)&&(U("bolt_clack",{...jc,g:1}),ge(22))},c=!1;return{step(h){if(c||!y.siege||!b.bolt||i>.97||Y.now-o<.15)return;let f=Ta(0,b.bolt-.42*h);t-=b.bolt-f,l(f),s=f},move(h){rn(h-n.x0)>6&&(c=!0);let f=yl(Mr(h,n.y0),2,.05);if(!f||!c)return;let u=t+(f.x-e)/.083*.82;!y.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=Dt(u,0,y.allowBolt?1:Ta(.46,i)),a*(u-s)>0?s=u:rn(u-s)>.07&&(a=Math.sign(u-s),s=u),l(u)},up(h){if(y.bolting=!1,er(.15),!c&&!h?.cancelled&&y.checkDoor&&!y.doorKnows&&!y.reveal&&Y.now-o<.34){U("knock_me",{...jc,g:1}),ge(14),b.rattle=.12,pt.knock(Y.now);return}!y.allowBolt&&c&&b.bolt>i&&!h?.cancelled&&(U("rattle",{...jc,g:.6}),pt.locked("bolt"));let f=b.bolt,u=!y.allowBolt||h?.cancelled?f>.95&&y.allowBolt?1:0:f>.97?1:f<.1||a<=0?0:f>.4?1:0;u!==f&&(U("bolt_clack",{...jc,g:.9}),ge(18)),b.bolt=u,u||(b.creep=0),u===1&&i<.97&&pt.unbolt()}}}function c4(n){let e=0,t=!1,i=()=>{t||(t=!0,er(.25),ge(10),pt.push())},r=()=>{jp(1,.3,.16,e)};return r(),xn(()=>({at:W(-.022,.012,.335-.14*e),up:W(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),qi=1/0,U("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(a,s){t||(e=Dt((n.y0-s)/(innerHeight*.16)),e>=1&&i())},up(a){!t&&!a?.cancelled&&i()}}}function h4(){let n=Y.now,e=b.bolt>.9&&y.allowBolt,t=!1,i=0;xn(()=>({at:W(-.33,.995-.03*b.handle,.05),up:W(0,.5,1)}),"grip","m"),qi=1/0;let r=()=>{t||(t=!0,pt.open())};return{step(){t||(b.handle=Ma(1,b.handle+.2),e?Y.now-n>.3&&r():Y.now>i&&(i=Y.now+1.1,b.rattle=.7,U("rattle",{at:[-.35,1,.04],g:.7}),ge([10,40,10]),pt.locked()))},move(){},up(a){er(.3),e&&!a.cancelled&&r()}}}var ss=null,I1=.98;function wo(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=I1+(t-I1)*n.scale.x,n.scale.y=1+.1*Math.sin(e*eh),n===re.ravicover&&u4(n.visible,e)}function u4(n,e){let t=re.kitbag;t.position.y=b.bagY-(n?.1*(1-yt(Dt(e*1.3))):0),n&&(t.visible=e>.08)}function f4(n){ss=null;let e=re.ravishape.visible?re.ravishape:re.ravicover,t=0,i=!1;xn(()=>({at:W(2.38-1.2*t,.9-.12*t,2.42),up:W(0,1,0)}),"grip","m"),qi=1/0;let r=0,a=Ma(170,innerHeight*.24);function s(){i=!0,er(.1),wo(e,0),pt.pull(e===re.ravishape?"shape":"cover")}return{move(o,l){i||(t=Dt(Cl(o-n.x0,l-n.y0)/a),rn(t-r)>.3&&(r=t,U("blanket",{at:[1.7,.8,2.5],g:.6})),wo(e,yt(t)*.9),t>=1&&s())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return s();o?.cancelled||(pt.tug?.(),t<.3&&(t=.45,U("blanket",{at:[1.7,.8,2.5],g:.55}),wo(e,yt(t)*.9),ge(9))),er(.1),ss={o:e,k:yt(t)*.9}}}}}var Vn=(...n)=>e=>$n(e,n),R1=new Ot,Qp=new G,em=new G,vo=(n,e=.012)=>t=>{let i=On[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(R1).invert(),Qp.copy(t.origin).sub(C1.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(R1),em.copy(t.direction).applyQuaternion(R1);let r=-Qp.z/em.z;if(!(r>0))return null;let a=Qp.x+em.x*r,s=Qp.y+em.y*r;return rn(a)>=Ps[n].w/2+e||rn(s)>=Ps[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},th=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),d4=()=>y.phase==="night",Ut=()=>d4()&&!y.busy,Gw=()=>Ut()&&b.door<.15,Dw=()=>Gw()||y.morning===1&&b.door<.15,Ww=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function p4(n,e,t){let i=n>=4,r="padlock"+n;if(st[r]||(st[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await Ii(r)||!Ut())return;ci(W(e,.99,t),"pinch","i",.54),U("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),ge(14),pt.find("padlock"+n);let a=y.triedLocks||=new Set;if(a.add(n),a.size!==2||y.lockEcho||(y.lockEcho=!0,await I(1.3),!Ut()||v.at!==r||y.ringing||y.siege))return;let[s,o]=Ww[[...a][0]];U("rattle",{at:[s,1,o],g:1.4,ref:3,rate:.87}),tt("(The first padlock rattles again.)","",2.5,2)}async function m4(){if(!(!await Ii("drawer")||!Ut())&&(ci(W(1.72,.655,.69),"grip","m",.6),U("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),ge([15,65,18]),pt.find("drawer"),v.shake=.12,tt("(The drawer sticks.)","",1.6,2),await I(.82),!(!Ut()||v.at!=="drawer"||y.ringing||y.siege)&&!y.drawerEcho)){y.drawerEcho=!0;for(let n=0;n<2;n++)U("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await I(.4);tt("(Two knocks from inside the drawer.)","",2.8,2)}}function g4(n){if(y.watch!=="drop")return null;let e=!1;return{move(){},step(){if(y.watch!=="drop"||n.moved||y.reported)return;let t=Y.now-n.t0;t>.32&&!e&&(e=!0,ge(9),Ei("Keep holding to report Ravi missing",1/0)),t>=.85&&(y.reported=!0,ge(24))},up(){y.watch!=="drop"||y.reported||(n.cancelled||n.moved||Y.now-n.t0>.32?pt.retryCall():cs())}}}var y4=()=>[.125,.055,-.05].map(n=>de.at.clone().addScaledVector(de.arm,-n)),x4=(n,e)=>{let t=y4();return wu(n,e,t)<Dt(vu(t[1],.062),38,88)};function v4(){qi=1/0,xn(()=>({at:de.at.clone().addScaledVector(de.arm,-.1).addScaledVector(de.up,.01),up:W(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var _o=[{id:"drawer",when:Ut,hit:Vn(1.72,.65,.675,.43,.13,.055),tap:m4},...Ww.map(([n,e],t)=>({id:"padlock"+t,when:Ut,hit:Vn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>p4(t,n,e)})),{id:"checkHand",exact:!0,when:()=>y.checkHand,hit:(n,e,t)=>K.assist||x4(e,t)?.001:null,grab:()=>(y.openingHand=!0,v4(),ge(9),{move(){},up(n){K.assist&&!n.cancelled||(y.openingHand=!1,er(.2))}})},{id:"offHand",when:()=>y.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>y.answerNow,hit:()=>0,tap:()=>{y.triedAnswer=!0,y.answerNow=!1,ge(12)}},{id:"watchPhone",when:()=>y.watch==="lift"||y.watch==="drop",hit:Vn(1.72,.87,.26,.36,.28,.34),grab:g4,tap:()=>{y.watch==="lift"&&ba()}},{id:"tapping",when:()=>y.tapping&&b.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&y.tapping&&y.taps.length<3&&b.held&&Y.now-n.t0>=.8&&(e=!0,ge(18),cs())},up(t){e||t.cancelled||t.moved||!y.tapping||!b.held||y.taps.length>=3||(lt.tap=.8,U("tap",{via:"phone",g:1.6,rate:.8}),ge(12),pt.tapped(Y.now),Ei(["","Two more taps","One more tap","Listen"][y.taps.length],1/0))}}}},{id:"match",when:()=>Ut()&&y.phase==="night"&&y.match==="desk"&&(y.tested||["desk","book","dial"].includes(v.at)),hit:n=>$n(n,[$c[0],$c[1],$c[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(v.at)&&!await Ii("desk")||y.opened||y.reveal||y.match!=="desk"||(ci(W(...$c),"pinch","i",.5,W(.3,1,.2)),pt.take())}},{id:"push",when:()=>Ut()&&y.match==="pocket",at:["gap"],hit:()=>.001,grab:c4},{id:"title",when:()=>y.phase==="title",hit:()=>0,tap:()=>pt.title()},{id:"putback",when:()=>Tt&&Tt.to,hit:()=>0,tap:zu},{id:"decision",exact:!0,when:Fw,at:["decide"],hit:(n,e,t)=>nm(e,t)?.001:null,grab:jE},{id:"tick",when:()=>y.phase==="roll"||y.phase==="last"&&v.at==="book",at:["book"],hit:n=>{let e=Rl(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*ls+12-Ns(0))/62);return t<0||t>7||e.v<.26?null:(_o.row=t,.01)},tap:()=>pt.tick(_o.row)},{id:"rub",when:()=>y.phase==="night"&&Ut()&&!y.corrected&&at.sheets[at.top]?.canvas===Rr.page&&at.sheets[at.top].f<.05,at:["book"],hit:n=>{let e=Rl(n),t=Gs(5);return e&&rn(e.u-t.x/Sa)<.12&&rn(e.v-t.y/ls)<.052?.01:null},grab:i4},{id:"page",when:()=>Ut()&&y.phase!=="last",at:["book"],hit:Vn(1.4,.78,.475,.26,.04,.36),grab:Hw},{id:"book",when:()=>Ut()&&v.at!=="book",hit:n=>v.at==="choice"?$n(n,[1.39,.78,.48,.62,.36,.52]):$n(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(Ut()||y.watch==="dial")&&!os&&!(y.ringing&&!b.held),at:["dial"],hit:n=>{let{r:e}=_u(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=_u(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let a=rn(e.a-ll(r));a=Ma(a,rn(a-2*eh)),a<i&&(i=a,t=r)}return t<0||e.r>.064?null:(b.held||ba(),JE(t,e.a))}},{id:"phone",when:Ut,hit:Vn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(b.held){im();return}if(ge(8),v.at==="dial"||y.ringing&&v.at==="desk")ba();else{let n=y.ringing;await Ii(n?"desk":"dial")&&(n||y.ringing)&&ba()}}},{id:"torch",when:()=>Ut()&&!b.torch,hit:Vn(1.94,.77,.48,.17,.12,.22),tap:async()=>{v.at!=="desk"&&v.at!=="dial"&&!await Ii("desk")||(b.torch=!0,b.torchOn=!0,U("torch",{g:.7}),U("cloth",{g:.3}),ge(12),pt.find("torch"))}},{id:"leaf",when:()=>Ut()&&b.doorTo>.5&&b.door>.7,at:["open","door"],hit:Vn(.43,1.03,.45,.12,2.02,.92),tap:()=>{ci(W(.4,1,.8),"palm","p",.5),pt.shut()}},{id:"follow",at:["hall"],when:()=>Ut()&&y.hunt?.state==="lure",hit:n=>$n(n,[y.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>Ut()&&b.door>.7,at:["open","door"],hit:Vn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>Ut()&&b.door>.7&&st[v.at].out,hit:Vn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:Ut,at:["d"+n],hit:vo("p_str"+n,.02),tap:()=>{let e=On["p_str"+n].position;ci(W(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),U("tap",{at:[e.x,e.y,e.z],g:.4}),pt.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>Ut()&&st[v.at].out,hit:Vn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(v.at!=="d"+n){Ii("d"+n);return}let e=st[v.at].at[0]+.5;ci(W(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)U("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});pt.other(n)}})),{id:"bolt",when:Dw,at:["door"],hit:n=>{let e=$n(n,[-.385+b.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:l4},{id:"handle",when:Dw,at:["door"],hit:n=>{let e=$n(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:h4},{id:"switch",when:Ut,at:["door","lockRavi","orders"],hit:Vn(-.66,1.32,.02,.13,.17,.06),tap:()=>{ci(W(-.65,1.32,.035),"point","i",.5),U("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),pt.switch()}},{id:"gap",when:Gw,at:["door"],hit:Vn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:Ut,at:["door"],hit:n=>b.door<.1?$n(n,[0,1.15,0,.92,1.8,.03]):null,grab:s4},{id:"knockout",when:()=>y.shutOut,hit:n=>$n(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=W(Dt(Mr(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);ci(e,"fist","k",.5),U("knock_me",{at:[e.x,1.3,-.1],g:1}),b.rattle=.12,ge(14),pt.knock(Y.now)}},{id:"door",when:()=>Ut()&&v.at!=="door"&&!st[v.at].out&&b.door<.7,hit:Vn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>Ut()&&!["door","open"].includes(v.at)&&!st[v.at].out&&b.door>.7,hit:Vn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>Ut()&&!b.held,at:["desk","dial"],hit:vo("p_card",.012),tap:()=>El("p_card")},{id:"lever",when:Ut,at:["desk","dial"],hit:Vn(1.575,1.66,.02,.12,.26,.08),tap:()=>{U("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),ge(8),pt.lever()}},{id:"orders",when:Ut,hit:Vn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_photo"].map(n=>({id:n,when:()=>Ut()&&rn(b.lockRavi)>1,at:["lockRavi"],hit:vo(n,.026),tap:()=>El(n)})),{id:"p_birthday",when:()=>Ut()&&rn(b.lockRavi)>1,at:["lockRavi"],hit:vo("p_birthday",.03),tap:()=>El("p_birthday")},{id:"p_cig",when:()=>Ut()&&rn(b.lockLee)>1,at:["lockLee"],hit:vo("p_cig",.03),tap:()=>El("p_cig")},{id:"boots",when:()=>Ut()&&rn(b.lockLee)>1,at:["lockLee","low"],hit:Vn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{v.at!=="low"&&!await Ii("low")||(ci(W(-1.52,.2,.46),"point","i",.9),U("drip",{at:[-1.5,.2,.4],g:.8}),pt.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:Ut,hit:Vn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(v.at!==n){let t=!["lockRavi","lockLee","low"].includes(v.at);if(!await Ii(n))return;if(rn(b[n+"To"])>1||t&&y.found.size<1){n==="lockRavi"&&rn(b.lockRaviTo)>1&&Te(-.76,1.27,.5,.9);return}}rn(b[n+"To"])<1?w4(n,e):n==="lockRavi"&&(U("page",{g:.25}),Te(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>Ut()&&!y.bare,at:["bed"],hit:Vn(1.95,.68,2.55,1.95,.6,1),grab:f4},{id:"bedRavi",when:Ut,hit:Vn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...th.map(n=>({id:"sleep",when:Ut,hit:Vn(...n.box),tap:async()=>{Cl(ie.position.x-n.at[0],ie.position.z-n.at[2])>2.9?await Ii(n.at[2]>4?"aisle":"bed")&&Te(...n.at):pt.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:Ut,hit:Vn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],So=n=>_o.unshift(...n),U1=n=>{let e=new Set(n);for(let t=_o.length;t--;)e.has(_o[t].id)||_o.splice(t,1)};function w4(n,e){let t=rn(b[n+"To"])<1;b[n+"To"]=t?2.6*(b.lockSign||1):0,ci(W(e+.22,1.15,.56),"pinch","i",.5),U(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),pt.noise?.([e,1.2,.5]),ge(12),t&&(pt.find(n),n==="lockRavi"&&Te(-.76,1.27,.5,.9))}var _4=["door","lockRavi","third","him","aisle","window","desk"];function b4(n,e){let t=yl(Mr(n,e),1,0);if(t&&st[v.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||rn(t.x)>2.9)return null;let i=null,r=9;for(let a of _4){let s=Cl(st[a].p[0]-t.x,st[a].p[2]-t.z);s<r&&(r=s,i=a)}return i}var S4=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function qw(n,e){let t=null,i=1/0;for(let[r,a,s]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=Mr(n+r,e+a);for(let l of _o){if(l.exact&&(r||a)||y.phase==="night"&&st[v.at].out&&!S4.has(l.id)||l.when&&!l.when()||l.at&&!ZE(l))continue;let c=l.hit(o,n+r,e+a);c==null||c!==c||c+s<i&&(i=c+s,t=l)}if(t&&!r&&!a)break}return t}function Nw(n){b.held&&!im()||Ii(n)}var Wi=null;function z1(n,e,t,i){if(pt.any(),Wi){if(!i)return;Mo(Wi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:Y.now,moved:!1,h:null,target:null,trip:v.trip};if(Wi=r,b.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(v.at)){r.target={tap(){b.torchOn=!b.torchOn,U("torch",{g:.6,rate:b.torchOn?1:.92}),ge(8)}};return}r.target=qw(e,t),ho("tap",{scene:y.phase,at:[+(e/innerWidth).toFixed(2),+(t/innerHeight).toFixed(2)],hit:r.target?.id||null,meant:gw()}),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function F1(n,e,t){let i=Wi;if(!i||i.id!==n)return;let r=e-i.x,a=t-i.y;i.x=e,i.y=t,Cl(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,a)==="look"&&(i.h=null,i.target=null):i.moved&&y.phase!=="title"&&(v.grab=!0,Gg(r,a))}function O1(n){let e=Wi;if(!e||e.id!==n)return;if(Wi=null,v.grab=!1,!e.moved&&!e.h&&!y.opened&&["d42","d43"].includes(v.at)&&(y.hunt?.calls||y.hunt?.state==="retreat"||Y.now<y.backBy)&&!e.target?.id?.startsWith("count")){Ii("open");return}if(e.h){e.h.up(e);return}if(e.trip!==v.trip)return;if(e.moved){let i=st[v.at].up;i&&v.t>=1&&Ut()&&rn(e.x-e.x0)>innerWidth*.3&&rn(e.x-e.x0)>rn(e.y-e.y0)*1.3&&Nw(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==v.at&&Ii(t.go);else if(Ut()){let i=b4(e.x,e.y),r=st[v.at].up;r?Nw(r):b.held?im():i&&i!==v.at&&Ii(i)}}}var Mo=n=>{if(Wi&&(n==null||n===Wi.id)){let e=Wi;Wi=null,v.grab=!1,e.cancelled=!0,e.h?.up(e)}};function B1(n){Wi?.h&&Wi.trip!==v.trip&&Mo(),Wi?.h?.step?.(n),KE(n),n4(n),r4(n),b.handle>.01&&(b.handle*=Qc(-n*5)),ss&&(ss.k*=Qc(-n*7),wo(ss.o,ss.k),ss.k<.01&&(wo(ss.o,0),ss=null)),b.boltTurn=(b.boltTurn||0)+((y.bolting?.5:0)-(b.boltTurn||0))*(1-Qc(-n*12)),ln.muffle+=((y.pressing?1:v.at==="gap"?.7:v.at==="door"?.25:0)-ln.muffle)*(1-Qc(-n*6)),ln.inside=yt(rn(b.door)/1.2),Y.now>qi&&(Cn(),qi=1/0)}function sm(){Wi=null,xo.on="",os=null,Du=null,ss=null,qi=0,Er(""),rt.on=rt.lay=rt.rub=rt.offer=!1,Ci=null,b.dial=0,Tt&&(Tt.m.material.uniforms.probe.value.copy(Tt.pr),Tt.parent.add(Tt.m),Tt.m.position.copy(Tt.p0),Tt.m.quaternion.copy(Tt.q0),Tt=null),y.lifted=null,Cn(),b.held=!1}var Hn=(...n)=>new G(...n),om={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},lm={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function W1([n,e,t,i]){let r=Hn(...t).normalize(),a=Hn(...i).cross(r).normalize(),s=r.clone().cross(a);return{origin:Hn(...n),pivot:Hn(...e),axes:new bt().set(r.x,a.x,s.x,r.y,a.y,s.y,r.z,a.z,s.z)}}var tr=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function M4(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,a=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=a(t[l]);i[a(t[l+1])]=c,i[a(t[l+2])]=c}let s=new Map;for(let l=0;l<e.count;l++){let c=a(l);s.has(c)||s.set(c,{count:0,at:Hn()});let h=s.get(c);h.count++,h.at.add(Hn().fromBufferAttribute(e,l))}for(let l of s.values())l.at.divideScalar(l.count);let o=[...s.values()].sort((l,c)=>c.count-l.count);return{at:l=>s.get(a(l)),cloth:o[0],head:o[1]}}var Xw={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},H1=Hn(0,1,0);function T4(n,e){let[t,i,r]=Xw[e],a=Hn(...t),s=i*Math.PI/180,o=d=>d.clone().sub(a).applyAxisAngle(H1,-s);if(e==="slump")return o;let l=[],c=[],h=[],f=[];for(let d of[-1,1]){let w=l.length/3;for(let m=0;m<=6;m++)for(let g=0;g<=6;g++){let S=m/6,P=g/6,_=d*(.01+.049*S+P*(.052-.018*S)),A=.032*S-.062*P*(1-S)-.018*P*S,E=r-.076*S*S+.011*Math.sin(P*Math.PI)-.014*P*S+.002,x=Hn(_,A,E).applyAxisAngle(H1,s).add(a);if(l.push(...x.toArray()),c.push(P,S),f.push(_,A,E,4),m&&g){let T=w+m*7+g;h.push(T-8,T-7,T,T-8,T,T-1)}}}let u=new pi;u.setAttribute("position",new qt(new Float32Array(l),3)),u.setAttribute("uv",new qt(new Float32Array(c),2)),u.setAttribute("prop",new qt(new Float32Array(l.length/3*4),4)),u.setAttribute("anatomy",new qt(new Float32Array(f),4)),u.setIndex(h),u.computeVertexNormals();let p=new Ye(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var A4=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:Hn(...n),x:Hn(...e),y:Hn(...t),z:Hn(...e).cross(Hn(...t)).normalize()}));function E4(n,e,t){let{c:i,x:r,y:a,z:s}=A4[e],o=n.clone().sub(i),l=o.dot(a),c=tr(-.006,.075,o.dot(r)),h=t*c*(e?1:.16+.84*tr(.012,.043,l));n.addScaledVector(s,-.034*h).addScaledVector(r,-.021*h).addScaledVector(a,-.26*l*c);let f=(1-tr(-.061,-.034,l))*(1-tr(-.01,.013,o.dot(r)));n.addScaledVector(a,.023*f*t).addScaledVector(r,.012*f*t)}var G1=new WeakMap;function q1(n,e,t,i){let{geometry:r,material:a}=n,s=r.attributes.position;if(G1.has(r))throw Error("Use makeRecruit for a second character");G1.set(r,{pose:e,positions:s.array.slice()});let{origin:o,axes:l}=W1(lm[e]),c=l.clone().transpose(),h=T4(n,e),f=M4(r),u=new Float32Array(s.count*4),p=Hn(),d=Hn(),w=Hn();for(let m=0;m<s.count;m++){p.fromBufferAttribute(s,m),d.copy(p).sub(o).applyMatrix3(c);let{x:g,y:S,z:P}=d,_=Math.abs(g),A=f.at(m),E=0;if(A===f.head){E=1;let x=tr(.04,.096,-S),T=tr(-.068,.008,P),F=1-tr(.009,.023,_),N=x*(1-tr(.012,.048,_)),O=(t.jaw-1)*x+(t.cheek-1)*(1-tr(.015,.062,Math.abs(S+.033)));w.set(g*O,-t.chin*N,t.chin*N+(t.nose-1)*Math.max(0,P-.018)*F*(1-tr(.03,.05,Math.abs(S+.032)))+t.brow*(1-tr(.006,.021,Math.abs(S-.02)))),p.addScaledVector(w.applyMatrix3(l),T*tr(-.142,-.112,S))}else if(A===f.cloth){E=2,d.copy(h(p));let x=(1-tr(.12,.22,Math.abs(d.y+.09)))*(1-tr(.16,.25,Math.abs(d.x)))*(1-tr(.13,.21,d.z)),T=.0028*Math.sin(162*d.y+19*d.x+1.5*Math.sin(44*d.x));w.set(d.x*(t.build-1),0,T),p.addScaledVector(w.applyAxisAngle(H1,Xw[e][1]*Math.PI/180),x)}else e==="sit"&&A.count>550&&A.at.z>.32?(E=5,E4(p,A.at.y<.3?1:0,t.fingerCurl)):A.count>500&&A.count<1300&&e!=="slump"?E=5:A.count<100&&Math.abs(S)<.042&&_<.068&&P>-.02&&(E=3,w.copy(A.at).sub(o).applyMatrix3(c).y>.014&&p.addScaledVector(w.set(0,0,-.022).applyMatrix3(l),1));s.setXYZ(m,p.x,p.y,p.z),u.set([d.x,d.y,d.z,E],4*m)}s.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new qt(u,4)),a.defines.RECRUIT=1,Object.assign(a.uniforms,{portrait:{value:i},eyeMap:{value:Hn(...t.eyes)},mouthMap:{value:Hn(...t.mouth)},complexion:{value:Hn(...t.skin)},crop:{value:Hn(...t.hair)},hairline:{value:t.hairline},fabric:{value:Hn(...t.shirt)}}),a.needsUpdate=!0}function Yw(n,e={},t=n.material.uniforms.portrait?.value){let i=G1.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let a=n.material,s=new a.constructor({glslVersion:a.glslVersion,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,defines:{...a.defines},side:a.side,uniforms:{...a.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])s.uniforms[l]&&(s.uniforms[l]={value:new Float32Array(s.uniforms[l].value.length)});s.uniforms.probe={value:a.uniforms.probe.value.clone()},s.uniforms.gain={value:a.uniforms.gain.value};let o=new Ye(r,s);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),q1(o,i.pose,{...om,...e},t),o}var Ws=(n=0,e=0,t=0)=>new G(n,e,t),cm=()=>new Ot;function Zw(n){let e=n.map(L=>L[0]),t=Object.fromEntries(e.map((L,V)=>[L,V])),i=n.map(L=>L[1]),r=n.map(L=>Ws(L[2],L[3],L[4])),a=e.map(cm),s=r.map(L=>L.clone()),o=new Float32Array(e.length*16),l=Ws(),c=Ws(),h=Ws(),f=Ws(),u=cm(),p=cm(),d=new Rt,w=new Br,m=(L,V)=>r[t[L]].distanceTo(r[t[V]]),g={},S={L:!1,R:!1};for(let L of"LR"){let V=r[t["hand"+L]],X=r[t["idxa"+L]],ee=r[t["fina"+L]],$=X.clone().add(ee).multiplyScalar(.5).sub(V).normalize(),oe=X.clone().sub(ee);oe.addScaledVector($,-oe.dot($)).normalize();let J=Ws().crossVectors($,oe),he=r[t["thub"+L]].clone().sub(V);J.dot(he)<0&&J.negate();let Ae=Ws().crossVectors($,J).normalize();g[L]={curl:Ae,inv:new Rt().makeBasis(Ae,$,J).transpose()}}let P=L=>{let V=t[L],X=i[V];return X<0?s[V]:s[V].copy(r[V]).sub(r[X]).applyQuaternion(a[X]).add(s[X])},_=(L,V)=>(a[t[L]].copy(V),P(L)),A=L=>_(L,a[i[t[L]]]),E=(L,V,X,ee)=>{h.copy(X).applyQuaternion(V),p.setFromUnitVectors(h,ee),L.multiplyQuaternions(p,V)};function x(L,V,X,ee,$,oe){l.copy(ee).sub(L);let J=l.length(),he=(V+X)*.998;J>he&&(J=he),J<.05&&(J=.05),l.normalize();let Ae=(V*V-X*X+J*J)/(2*J),Ue=Math.sqrt(Math.max(0,V*V-Ae*Ae));return c.copy($).addScaledVector(l,-$.dot(l)).normalize(),oe.copy(L).addScaledVector(l,Ae).addScaledVector(c,Ue),f.copy(L).addScaledVector(l,J)}let T={};for(let L of"LR")for(let[V,X]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])T[V+L]=r[t[X+L]].clone().sub(r[t[V+L]]).normalize();let F=Ws(),N=Ws(),O=[m("thighL","shinL"),m("shinL","footL")],Z=[m("armL","foreL"),m("foreL","handL")];return{I:t,W:a,P:s,rest:r,out:o,away:S,place:P,set:_,follow:A,legs:O,arms:Z,turn:(L=0,V=0,X=0,ee="YXZ")=>cm().setFromEuler(w.set(L,V,X,ee)),leg(L,V,X,ee){let $=P("thigh"+L);N.copy(x($,O[0],O[1],V,ee,F)),u.copy(a[t.hips]).slerp(X,.5),E(a[t["thigh"+L]],u,T["thigh"+L],l.copy(F).sub($).normalize()),P("shin"+L),E(a[t["shin"+L]],u,T["shin"+L],l.copy(N).sub(s[t["shin"+L]]).normalize()),_("foot"+L,X),A("toe"+L)},arm(L,V,X){let ee=P("arm"+L);N.copy(x(ee,Z[0],Z[1],V,X,F)),u.copy(a[t["clav"+L]]),E(a[t["arm"+L]],u,T["arm"+L],l.copy(F).sub(ee).normalize()),P("fore"+L),E(a[t["fore"+L]],a[t["arm"+L]],T["fore"+L],l.copy(N).sub(s[t["fore"+L]]).normalize()),a[t["twist"+L]].copy(a[t["fore"+L]]),P("twist"+L),a[t["hand"+L]].copy(a[t["fore"+L]]),P("hand"+L)},palm(L,V,X){let ee=l.copy(V).normalize(),$=c.copy(X).addScaledVector(ee,-X.dot(ee)).normalize();d.makeBasis(h.crossVectors(ee,$),ee,$).multiply(g[L].inv),a[t["hand"+L]].setFromRotationMatrix(d);let oe=a[t["fore"+L]],J=h.copy(T["fore"+L]).applyQuaternion(oe);u.copy(a[t["hand"+L]]).multiply(p.copy(oe).invert());let he=u.x*J.x+u.y*J.y+u.z*J.z;p.set(J.x*he,J.y*he,J.z*he,u.w).normalize(),a[t["twist"+L]].copy(u.identity().slerp(p,.55)).multiply(oe),P("hand"+L)},fingers(L,V,X,ee=V,$=.2){let oe=g[L].curl,J=(he,Ae,Ue)=>{u.setFromAxisAngle(oe,Ue),a[t[he+L]].multiplyQuaternions(a[t[Ae+L]],u),P(he+L)};J("idxa","hand",ee),J("idxb","idxa",ee===V?X:ee*.7),J("fina","hand",V),J("finb","fina",X),J("thua","hand",$*.5),J("thub","thua",$)},commit(){for(let L=0;L<e.length;L++){let V=r[L];d.makeRotationFromQuaternion(a[L]);let X=d.elements;l.copy(V).applyQuaternion(a[L]),X[12]=s[L].x-l.x,X[13]=s[L].y-l.y,X[14]=s[L].z-l.z,o.set(X,L*16)}for(let L of"LR")if(S[L]){for(let V of e)if(V.endsWith(L)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(V)){let X=t[V],ee=V==="fore"+L||V==="twist"+L,$=r[t["fore"+L]],oe=r[t["hand"+L]],J=l.copy(oe).sub($).normalize(),he=ee?.25:0,Ae=d.fromArray(o,(ee?X:t["hand"+L])*16).elements,Ue=Ae.slice(),vt=ee?$:oe,ae=[0,1,2].map(Be=>{let Se=[0,0,0];Se[Be]=he;let ft=[J.x,J.y,J.z][Be]*(ee?1-he:0);return[Se[0]+J.x*ft,Se[1]+J.y*ft,Se[2]+J.z*ft]});for(let Be=0;Be<3;Be++)for(let Se=0;Se<3;Se++)o[X*16+Be*4+Se]=Ue[Se]*ae[Be][0]+Ue[4+Se]*ae[Be][1]+Ue[8+Se]*ae[Be][2];let Ee=[vt.x,vt.y,vt.z],Je=[0,1,2].map(Be=>Ee[Be]-(ae[0][Be]*Ee[0]+ae[1][Be]*Ee[1]+ae[2][Be]*Ee[2]));for(let Be=0;Be<3;Be++)o[X*16+12+Be]=Ue[Be]*Je[0]+Ue[4+Be]*Je[1]+Ue[8+Be]*Je[2]+Ue[12+Be]}}return o}}}var{sin:ti,cos:Y1,max:hs,min:fm,abs:Z1,exp:To,PI:nr,atan2:dm,hypot:j1,random:Il}=Math,me=(n=0,e=0,t=0)=>new G(n,e,t),R4={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},At={get belt(){return Ea},ok:!1,ready:null,ravi:null,boy:null,sgt:null,men:[]},Eo=()=>At.ready||=(async()=>{let n=()=>{},[e,t,i,r,a,s,o]=await Promise.all([Hr("assets/folk.bin.gz").then(_=>_.arrayBuffer()),...["ravi_h","boy_h","sgt_h","folk_hn","folk_b","folk_bn"].map(_=>sl(`assets/${_}.webp`,n))]),l=s2(new Uint8Array(e)),c=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength),h=new DataView(c).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,h))),u={};for(let _ in f.arrays){let A=f.arrays[_];A.length===3&&typeof A[0]=="string"&&(u[_]=new R4[A[0]](c,4+h+A[1],A[2]))}let p=_=>{let A=u[_],E=f.arrays[_+"_lo"],x=f.arrays[_+"_hi"],T=new Float32Array(A.length);for(let F=0;F<A.length;F++)T[F]=E[F%3]+A[F]/65535*(x[F%3]-E[F%3]);return new qt(T,3)},d=(_,A,E,x)=>{let T=new pi;return T.setAttribute("position",p(_)),T.setAttribute("normal",new qt(u[A],4,!0)),T.setAttribute("uv",new qt(u[E],2,!0)),T.setAttribute("ao",new qt(u[x+"_ao"],2,!0)),T.setAttribute("skinIndex",new qt(u[x+"_si"],4)),T.setAttribute("skinWeight",new qt(u[x+"_sw"],4)),T.setIndex(new qt(u[x+"_i"],1)),T},w=_=>{let A=d(_+"_p",_+"_n","h_uv","h");A.setAttribute("eyes",new qt(u.h_eye,4,!0));for(let E of["blink","open","brows","smile"])A.setAttribute(E,new qt(u[_+"_"+E],4,!0));return A};At.ravi=hm(f,w("ravi"),d("b_p","b_n","b_uv","b"),{head:t,hn:a,body:s,bn:o},{tone:me(.47,.325,.235),size:1}),At.boy=hm(f,w("boy"),d("b_p","b_n","b_uv2","b"),{head:i,hn:a,body:s,bn:o},{tone:me(.655,.52,.425),size:.945});let m=u.b_uv3=u.b_uv.slice();for(let _=0;_<m.length;_+=2)m[_]>.84*65535&&m[_]<.955*65535&&m[_+1]>.545*65535&&m[_+1]<.7*65535&&(m[_]+=.063*65535,m[_+1]+=.158*65535);At.sgt=hm(f,w("sgt"),d("b_p","b_n","b_uv3","b"),{head:r,hn:a,body:s,bn:o},{tone:me(.545,.4,.29),size:1.035,more:d("c_p","c_n","c_uv","c")});let g=u.b_uv4=u.b_uv.slice();for(let _=0;_<g.length;_+=2)g[_]>.84*65535&&g[_]<.955*65535&&g[_+1]>.545*65535&&g[_+1]<.7*65535&&(g[_]=.874*65535,g[_+1]=.575*65535);let S=d("b_p","b_n","b_uv4","b"),P={ravi:At.ravi.meshes.head.geometry,boy:At.boy.meshes.head.geometry};At.men=[["boy",[.62,.47,.35],1],["ravi",[.4,.27,.19],.97],["boy",[.6,.45,.34],.955],["ravi",[.47,.32,.23],1.02],["ravi",[.55,.38,.27],.96]].map(([_,A,E])=>hm(f,P[_],S,{head:_==="boy"?i:t,hn:a,body:s,bn:o},{tone:me(...A),size:E,fur:3})),At.boy.root.traverse(_=>{_.renderOrder=3});for(let _ of[t,i,r,a,s,o])qn.initTexture(_);for(let _ of[!0,!1])At.ravi.place(_),At.boy.place(_),At.sgt.place(_),qn.compile(Xe,ie);return At.ok=!0})().catch(n=>(console.warn("folk",n),At.ready=null,!1));function hm(n,e,t,i,{tone:r,size:a,more:s,fur:o=s?5:9}){let l=Zw(n.bones),c=new Wt,h=me(),f={},u={};for(let[_,A,E,x]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn],...s?[["more",s,i.body,i.bn]]:[]]){f[_]=[!1,!0].map(F=>r2({tex:E,nor:x,head:_==="head",hut:F,bones:l.out,tone:r,look:h}));let T=u[_]=new Ye(A,f[_][0]);T.frustumCulled=!1,c.add(T)}let p=e.attributes.position,d=e.index.array,w=[],m=_=>p.getY(_)>1.6&&(p.getY(_)>1.7||p.getZ(_)<.105)&&(!s||p.getY(_)<1.75);for(let _=0;_<d.length;_+=3)(m(d[_])||m(d[_+1])||m(d[_+2]))&&w.push(d[_],d[_+1],d[_+2]);let g=new pi;for(let _ in e.attributes)g.setAttribute(_,e.attributes[_]);g.setIndex(w);let S=Array.from({length:o},(_,A)=>{let E=(A+1)/10,x=new Ye(g,null);return x.frustumCulled=!1,x.mats=f.head.map(T=>a2(T,E)),x.material=x.mats[0],c.add(x),x});c.scale.setScalar(a),c.visible=!1,Xe.add(c);let P={root:c,b:l,look:h,size:a,meshes:u,mats:f,aim:f.head[0].uniforms.aim.value,hut:!1,each(_){for(let A in f)for(let E of f[A])_(E.uniforms)},place(_){P.hut=_;for(let A in f)u[A].material=f[A][+_],u[A].layers.set(_?1:0);for(let A of S)A.material=A.mats[+_],A.layers.set(_?1:0);c.layers.set(_?1:0)},pose(_){_(l),l.commit()}};return f.head[1].uniforms.aim.value=P.aim,P}function Xr(n={}){return e=>{let{P:t,rest:i,I:r,turn:a,set:s,follow:o}=e,l=n.bow||0,c=n.lean||0,h=n.sway||0;t[r.hips].copy(i[r.hips]).add(me(h*.02,-.012-.02*l-(n.go||0)*(.022+.016*Z1(ti(n.phase||0))),-.02*l)),s("hips",a(.02,0,h*.02)),s("spine",a(.05+.1*l+c*.4,0,-h*.015)),s("chest",a(.02+.22*l+c,(n.turn||0)*.12,-h*.03)),s("neck",a(.1+.42*l+c+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),s("head",a(.02+.85*l+c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[f,u]of[["L",1],["R",-1]]){e.W[r["clav"+f]].copy(e.W[r.chest]),e.place("clav"+f);let p=e.place("arm"+f).clone(),d=n.droop||0,w=n.go||0,m=(n.phase||0)+(u<0?nr:0),g=w*ti(m),S=w*hs(0,Y1(m));e.arm(f,p.clone().add(me(u*(.075-.02*l),-.505+.03*Z1(g),.06+.05*l-.13*g)),me(u*.35,-.1,-1)),e.palm(f,me(u*.06,-1,.1+.1*l),me(-u*.9,0,-.25)),e.fingers(f,.28+d,.42,.2,.22),e.leg(f,me(u*(.105-.02*w),i[r.footL].y+.085*S,u*.015*(1-w)+.25*g-.03*w),a(.55*S-.28*hs(0,g)+.5*w*hs(0,-ti(m))*(1-hs(0,Y1(m))),u*.16*(1-.7*w),0),me(u*.12,0,1))}}}var Q1=n=>(n%=2*nr,n>nr?n-2*nr:n<-nr?n+2*nr:n),vi=(n,e,t)=>hs(e,fm(t,n)),Ao=n=>(n=vi(n,0,1),n*n*(3-2*n)),J1=new Ot,Pl=me(),Fu=me(),jw=me();function C4(n,e,t,i){if(i<.002)return;let r=e==="L"?1:-1,a=n.P[n.I["arm"+e]],s=n.P[n.I["hand"+e]].clone().sub(a),o=Pl.copy(t).normalize(),l=Ao(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),h=s.clone().normalize().lerp(o,l).normalize().multiplyScalar(s.length()*(1-l)+c*l).add(a);n.arm(e,h,me(r*.5,-1,-.25));let f=h.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,Fu.copy(f).addScaledVector(o,l*.8).normalize().clone(),me(-r*(1-l)-r*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function pm(n,e,t,i,r,a){if(t<.01)return;let{P:s,I:o,W:l}=n,c=e==="L"?1:-1,h=e==="L"?"R":"L",f=Ao(t),u=l[o.chest],p=ti(i*5.2)*.014,d=me(c*.055,.075+p,.085+.5*p).applyQuaternion(u).add(s[o["arm"+h]]);d.lerp(s[o["hand"+e]],1-f),d.addScaledVector(me(0,0,1).applyQuaternion(u),.16*f*(1-f)),n.arm(e,d,me(c*.6,-1,.35*f-.3)),n.palm(e,r.clone().normalize().lerp(me(-c*.86,.12,-.42).applyQuaternion(u),f),a.clone().normalize().lerp(me(-c*.3,-.62,-.72).applyQuaternion(u),f)),n.fingers(e,.28+.32*f+p*6,.42+.1*f,.2+.35*f,.2)}function I4(n,e){if(e<.01)return;let{P:t,I:i}=n,r=n.W[i.head],a=Ao(e),s=me(-.155,-.045,.085).applyQuaternion(r).add(t[i.head]);s.lerp(t[i.handR],1-a),n.arm("R",s,me(-.9,-.7,.1)),n.palm("R",me(.16,.86,-.3).applyQuaternion(r),me(.93,-.1,-.3).applyQuaternion(r)),n.fingers("R",.25+.65*a,.4+.6*a,.2+.6*a,.4);let o=me(.22,-.66,.7).applyQuaternion(r).normalize(),l=me(-.96,-.08,.26).applyQuaternion(r);l.addScaledVector(o,-l.dot(o)).normalize(),b.lentAt={p:me(-.118,.018,.058).applyQuaternion(r).add(t[i.head]),m:o,o:l}}function nh(n={}){return e=>{let{P:t,rest:i,I:r,turn:a,set:s,follow:o}=e,l=n.h??.1,c=n.slump||0,h=n.foot??.52;t[r.hips].set(0,l,0),s("hips",a(-.2-.1*c,0,0));let f=n.fold||0;s("spine",a(.12+.25*c+.3*f,0,0)),s("chest",a(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),s("neck",a(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),s("head",a(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[u,p]of[["L",1],["R",-1]]){let d=(n.spread||[.2,.24])[p<0?1:0],w=h+(p<0?.06:0),m=i[r.footL].y+(n.floor||0);n.hurt&&p<0?e.leg(u,me(-.23,m-.01,.8),a(-.45,-.5,0),me(-.3,1,.1)):e.leg(u,me(p*d,m,w),a(0,p*.3,0),me(p*.42,1,.5));let g=t[r["shin"+u]].clone();e.W[r["clav"+u]].copy(e.W[r.chest]),e.place("clav"+u),e.place("arm"+u);let S={at:g.clone().add(me(-p*.06,.06,.16)),f:me(-p*.35,-.45,.8),n:me(-p*.2,-.8,-.4),curl:.5},P=n["arm"+u],_=(typeof P=="function"?P(S,e):P)||S;e.arm(u,_.at,_.pole||me(p*.9,-.35,-.3)),e.palm(u,_.f,_.n),e.fingers(u,_.curl??.4,(_.curl??.4)+.15,_.idx??(_.curl??.4)*.8,_.thumb??.25)}}}function ey(n,e,t,i={},r=1){let a=jw.copy(e),s=a.x-n.root.position.x,o=a.z-n.root.position.z,l=Q1(dm(s,o)-n.root.rotation.y),c=dm(n.root.position.y+t-a.y,j1(s,o));return i.turn=(i.turn||0)+(vi(l,-1.05,1.05)-(i.turn||0))*r,i.nod=(i.nod||0)+(vi(c,-.45,.5)-(i.nod||0))*r,i.ex=vi(l-i.turn,-.5,.5),i.ey=vi(c-i.nod,-.3,.3),i}function Jw(n,e){return t=>{let i=n>0;return t.at.add(me(.015*n,i?.065:.098,i?-.245:-.255)),t.pole=me(n*.43,-.56,-.85),t.f=me(i?-.37:.55,-.13,1),t.n=me(-n*.27,-1,-.13),t.curl=(i?.6:.69)+.085*e,t.idx=i?.49:.54,t.thumb=i?.31:.23,t}}var P4=[["idxa","idxb"],["fina","finb"],["thua","thub"]];function k4({I:n,P:e,out:t}){for(let i of"LR")for(let r of P4){let a=e[n[r[0]+i]],s=r[0]==="thua"?.93:.84;for(let o of r){let l=16*n[o+i];for(let c=0;c<15;c++)t[l+c]*=s;t[l+12]+=(1-s)*a.x,t[l+13]+=(1-s)*a.y,t[l+14]+=(1-s)*a.z}}}var Bt={loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function Qw(n,e,t,i,r){if(!At.ok||!Bt.on){At.ok&&(At.ravi.root.visible=At.boy.root.visible=!1);return}Bt.t+=n;let a=Bt.t;b.foot=0,Bt.ravi.ear=(Bt.ravi.ear||0)+((i.ear?1:0)-(Bt.ravi.ear||0))*(1-To(-n*5)),Bt.ravi.rub=(Bt.ravi.rub||0)+((i.rub?1:0)-(Bt.ravi.rub||0))*(1-To(-n*4));for(let[s,o]of[["ravi",At.ravi],["it",At.boy]]){if(s==="ravi"){if(ty(!1),Ea&&(Ea.visible=!1),M.on&&M.pose){t.fig_ravi.visible=!1,U4(n,t);continue}o.b.away.L=!1}let l=e[s],c=t["fig_"+s],h=Bt[s],f=s==="ravi"&&!ie.layers.test(um);if(o.each(T=>{T.dead.value=f?i.dead??i.mood.dead:s==="it"&&l.x>55?.16:l.dead||0,T.bump.value=s==="it"?1-.85*fm(1,2*hs(0,(l.dead||0)-.5)):1,T.shine.value=f?i.shine??i.mood.shine:l.x<55&&l.shine||0}),c.visible=!1,s==="ravi"&&!ie.layers.test(um)){if(o.meshes.body.visible=!Bt.nobody,i.state==="sit"){D4(n,i,!0);continue}if(i.state==="lie"){H4(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){h.turn=h.nod=h.go=0,h.x=h.z=void 0;continue}let u=ie.layers.test(um);(o.hut!==u||!o.set)&&(o.place(u),o.set=!0);let p=n?j1(l.x-(h.x??l.x),l.z-(h.z??l.z)):0,d=p<.25&&n?fm(1,p/n/.45):0;h.x=l.x,h.z=l.z,h.go=(h.go||0)+(d-(h.go||0))*(1-To(-n*7)),h.phase=(h.phase||0)+p*6.2,o.root.position.set(l.x,h.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let w=i.state==="stand",m=w&&i.follow,g=w&&i.stare&&s==="ravi"?.2:0,S=m?ey(o,ie.position,1.6*o.size,h,n?1-To(-n*(i.stare?6:2.4)):1):Object.assign(h,{turn:0,nod:0,ex:0,ey:0});h.loom=(h.loom||0)+((g?Bt.loom:0)-(h.loom||0))*(n?1-To(-n*2.2):1);let P=s==="it"?r.bow:h.loom,_=ti(a*1.5),A=s==="it"&&l.x>55;if(A){let T=Ao((l.yaw-.9)/.7),F=Ao(T*6)-Ao(T*1.25),N=ti(a*2.1)*.012+ti(a*3.7)*.006;o.root.position.y=.11,o.root.rotation.set(0,.29,0),S.ex=.04+.23*F+.11*T,S.ey=.17*(1-T)+.012*_,o.pose(nh({h:.696,floor:.14,foot:.39,spread:[.16,.18],turn:.54+.54*T,tilt:-.048+N,nod:.046-.122*T+.012*_,slump:.3+.022*_+N,armL:Jw(1,T),armR:Jw(-1,T)})),k4(o.b)}else o.pose(T=>{Xr({bow:P,turn:S.turn,nod:S.nod+g+.008*_,tilt:s==="it"&&!A?.17*(l.dead||0):0,lean:.01*_,sway:.35*ti(a*.53),go:h.go,phase:h.phase,droop:s==="it"?.1:0})(T),s==="it"?C4(T,"L",r.aim,r.arm):(pm(T,"R",h.rub,a,me(-.06,-1,.1),me(.9,0,-.25)),I4(T,h.ear||0))});s==="ravi"&&(b.lent=h.ear>.02?h.ear:0,b.lent&&(o.root.updateMatrixWorld(),b.lentAt.p.applyMatrix4(o.root.matrixWorld),b.lentAt.m.transformDirection(o.root.matrixWorld),b.lentAt.o.transformDirection(o.root.matrixWorld))),a>Bt.blinkAt+.18&&(Bt.blinkAt=a+2.2+Il()*3.4);let E=i.stare||s==="it"?0:a>Bt.blinkAt&&a<Bt.blinkAt+.18?ti((a-Bt.blinkAt)/.18*nr):0,x=A?.19+.48*S.ey+.025*_:hs(E,s==="it"?P*.55:0);o.look.set(x,A?.034+.018*_:hs(w?i.mouth*.9:0,s==="it"?.24*hs(0,(l.dead||0)-.5)*2:0),A?-.11:0),o.each(T=>{T.grin.value=0}),o.aim.set(S.ex,-(S.ey-g-(s==="it"?0:.8*h.loom))),o.each(T=>{T.gain.value=(l.gain??.5)*(u?ih.hut:ih.bunk)[s],T.probe.value.set(l.lit??1.1,.06,l.warm||.3),T.soaked.value=s==="it"?1:.8})}}var L4=(n,e,t)=>(n.turn=(n.turn||0)+(vi(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=vi(e-n.turn,-.4,.4),n.ey=0,n);function D4(n,e,t){let i=At.ravi,r=Bt.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-nr/2,0);let a=e.follow?ey(i,e.mark||ie.position,1.24,r,n?1-To(-n*(e.ease||(e.stare?7:2.6))):1):L4(r,Q1((e.glance||0)+(e.face??-nr/2)+nr/2),n?1-To(-n*3):1),s=e.stare&&e.follow?.16:0,o=ti(Bt.t*1.4),l=u=>({at:me(u*.155,.7,.3),f:me(-u*.2,-.35,1),n:me(0,-1,-.3),curl:.42,thumb:.2});i.pose(u=>{nh({h:.575,foot:.4,turn:a.turn,nod:a.nod+s-.1+.008*o,slump:.25+.02*o,spread:[.17,.19],armL:l(1),armR:l(-1)})(u),pm(u,"R",Bt.ravi.rub,Bt.t,l(-1).f,l(-1).n)});let c=e.lids||0,h=Bt.t;h>Bt.blinkAt+.18&&(Bt.blinkAt=h+2.2+Il()*3.4);let f=e.stare?0:h>Bt.blinkAt&&h<Bt.blinkAt+.18?ti((h-Bt.blinkAt)/.18*nr):0;i.look.set(hs(c,f),e.mouth*.9,0),i.aim.set(a.ex,-(a.ey-s)),i.each(u=>{u.gain.value=ih.bunk.ravi*.4,u.probe.value.set(1,.06,.3),u.soaked.value=.8})}var ih={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},um=new Ba;um.set(1);var Ou={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,look:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,rub:0,face:{}},K1={at:me(),arm:me()},t8=new Rt,N4=me(.435,.475,.267),Aa=null;function ty(n){Aa&&(Aa.visible=n),n||(M.tip=null)}function Kw(n,e,t){if(!Aa){Aa=nn([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let r=nn([[0,.021,0],[0,.074,0]],.004,[226,222,210]),a=nn([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);Aa.add(r,a),Aa.traverse(s=>{s.layers.set(1),s.frustumCulled=!1,ei(s.material)}),Xe.add(Aa)}n.root.updateMatrixWorld(),Aa.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=jw.copy(t).transformDirection(n.root.matrixWorld);Aa.quaternion.setFromUnitVectors(Fu.set(0,1,0),i),Aa.visible=!0,(M.tip||=me()).copy(Aa.position).addScaledVector(i,.08),M.follow?.()}var $w=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||me(0,-1,-.3)).clone().lerp(e.pole||me(0,-1,-.3),t)});function ny(n){let e=Ou,t=e.was!==M.pose;e.t+=n,t&&(e.was=M.pose,e.face={},e.out=0,e.shut=!1);let i=o=>n&&!t?1-To(-n*o):t?1:0,r=(o,l,c)=>{e[o]+=(l-e[o])*i(c)},a=M.voice?.energy?.()||0;r("open",a,a>e.open?32:16),r("rub",M.rub||0,4),r("brow",M.brow+.32*a,4.6),r("smile",M.smile,4.6),r("glance",M.glance+.02*ti(e.t*1.6),4.6),r("bow",M.nod+.017*ti(e.t*2.3)+.05*e.open,4.6),r("tilt",M.tilt*1.4+.012*ti(e.t*1.23),4.6),r("up",vi((M.arm+.62)/.46,0,1)+.06*ti(e.t*1.9),3.2),e.t>e.next&&(e.next=e.t+.55+Il()*1.8,e.dart=(Il()-.5)*.1);let s=e.wink||.17;(e.t>e.blinkAt+s||!e.blinkAt)&&(e.blinkAt=e.t+(Il()<.16?.12:1.3+4.6*Il()**1.7),e.wink=.13+.13*Il()**2),M.gaze&&e.t>e.blinkAt-.05&&e.t<e.blinkAt&&(e.blinkAt=e.t+.5),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+s?ti(((e.t-e.blinkAt)/s)**.8*nr):0,r("look",M.gaze?1:0,14),M.gaze&&(e.gaze||=me()).copy(M.gaze)}function U4(n,e){let t=At.ravi,i=Ou,r=M.pose,a=e["ravi_"+r];if(r==="carried")return F4(n,t,e);for(let f of["lean","sit","fallen","slump"])e["ravi_"+f].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),ny(n),t.root.visible=!0;let s=!!a.userData.turn;r==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,nr-.1,0)):(t.root.position.set(a.position.x,s?0:a.position.y,a.position.z),t.root.rotation.set(0,.814+(a.userData.turn||0),0)),M.moved&&(s||r==="slump")&&(M.moved(t.root.position),t.root.rotation.y+=M.moved.turn),e_(t);let o=r==="slump",l=vi(i.ey,0,.42),h=(r==="lean"?.21:.045+.075*vi(i.smile,0,1))+.28*l;t.look.set(o?1:h+(1-h)*i.blink,i.open*.9,i.brow*.7),t.aim.set(i.ex,-i.ey),t.each(f=>{f.grin.value=o?0:vi(i.smile,0,1)*.75,f.gain.value=1.25,f.soaked.value=o||s?1:.35,f.dead.value=M.cold?.46:0,f.probe.value.set(.5,.3,.3)})}function z4(n,e,t){let i=e.x-n.root.position.x,r=e.z-n.root.position.z,a=j1(i,r);return[vi(Q1(dm(i,r)-n.root.rotation.y)-t.turn,-.42,.42),vi(dm(n.root.position.y+.8-e.y,a)-t.nod*.6,-.3,.42)]}function e_(n){let e=Ou,t=M.pose,i=.01*ti(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(B4()),$1(n),X1(n);let r=n.root,a=r.position.y===0,s=ey(n,ie.position,.8,e.face,.08),o=1-fm(1,Z1(e.glance)*2.2);if(e.turn=vi(s.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=s.nod*o*.7,e.ex=vi(s.ex*o+e.dart+vi(e.glance*.25,-.12,.12),-.5,.5),e.ey=vi(s.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,e.look>.01){let d=z4(n,e.gaze,e);e.ex+=(d[0]-e.ex)*e.look,e.ey+=(d[1]-e.ey)*e.look}if(t==="lean"){e.ex=0,e.ey=.42;let d=P=>me(0,.008,.105).applyQuaternion(P.W[P.I.head]).add(P.P[P.I.head]),w=P=>(_,A)=>{let E=d(A),x=me(0,-.18,1).applyQuaternion(A.W[A.I.head]);return{at:E.clone().addScaledVector(x,.055).add(me(P*.085,-.125,-.02)),f:me(-P*.42,.78,.42),n:me(-P*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:me(P,-.8,-.1)}};n.pose(nh({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.2,.22],turn:.1,nod:-.18,armL:w(1),armR:w(-1)}));let m=n.b,g=d(m),S=m.W[m.I.head];return Kw(n,g.addScaledVector(me(0,-.2,1).applyQuaternion(S).normalize(),-.012),me(.1,-.16,1).applyQuaternion(S).normalize()),X1(n)}let l=vi(e.up,0,1.05),c={at:me(-.13,.115+.2,.4),f:me(.25,-.25,1),n:me(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:me(-.9,-.5,-.3)},h={at:me(-.175,.115+.4,.34),f:me(.36,.8,.28),n:me(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:me(-.75,-.9,-.1)},f=a?(d,w)=>n_(w,.06,.07):$w(c,h,Ao(l)),u=N4,p=d=>{if(e.out<.002)return d;let w=M.offerAt?n.root.worldToLocal(Pl.copy(M.offerAt)).clone():n.root.worldToLocal(me(u.x,u.y,u.z).applyQuaternion(J1.setFromAxisAngle(Pl.set(0,1,0),r.rotation.y-.814)).add(Fu.set(r.position.x,a?-.04:r.position.y,r.position.z)));return $w(d,{at:w,f:me(-.12,.35,1),n:me(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:me(.7,-1,-.2)},Ao(e.out))};if(n.root.updateMatrixWorld(),n.pose(d=>{nh({hurt:a,h:a?.095:.115,foot:a?.44:.5,floor:a?0:-.402,slump:(a?.55:.3)+i,fold:a?0:.16,spread:a?[.17,.25]:[.2,.22],turn:e.turn,nod:e.nod+e.bow-(a?.32:.22),tilt:e.tilt,armL:p,armR:f})(d),e.rub>.01&&pm(d,"L",e.rub,e.t,me(-.35,-.45,.8),me(-.2,-.8,-.4))}),a&&$1(n),!a&&!M.nosmoke){let d=n.b,w=d.P[d.I.idxbR].clone().lerp(d.P[d.I.finbR],.5),m=w.clone().sub(d.P[d.I.handR]).normalize(),g=me(.62,-.1,-.72).applyQuaternion(J1.identity()),S=me().crossVectors(d.P[d.I.idxaR].clone().sub(d.P[d.I.finaR]).normalize(),m).normalize();S.dot(Pl.set(0,.2,1))<0&&S.negate(),Kw(n,w.addScaledVector(m,.012).addScaledVector(S,-.022),S.addScaledVector(m,.25).normalize())}else ty(!1);X1(n)}function F4(n,e,t){let i=Ou,r=M.litter;for(let a of["lean","sit","fallen","slump"])t["ravi_"+a].visible=!1;(!e.hut||!e.set)&&(e.place(!0),e.set=!0),ny(n),e.b.away.L=!1,ty(!1),e.pose(a=>{Xr({nod:.12+.02*ti(i.t*1.1),turn:.22,droop:.2})(a);let s=a.P[a.I.chest];a.arm("R",s.clone().add(me(-.02,-.1,.17)),me(-1,-.4,.2)),a.palm("R",me(.9,.1,.25),me(.1,-.1,-1)),a.fingers("R",.35,.5,.3,.2)}),e.root.visible=!0,e.root.rotation.set(-nr/2,0,r.yaw,"YXZ"),e.root.quaternion.setFromAxisAngle(Pl.set(0,1,0),r.yaw).multiply(J1.setFromAxisAngle(Fu.set(1,0,0),-nr/2)),e.root.position.set(r.x-ti(r.yaw)*-.86,r.y+.135,r.z-Y1(r.yaw)*-.86),$1(e),e.look.set(.3+.7*i.blink,0,.3),e.aim.set(.1,-.05),e.each(a=>{a.grin.value=.15,a.gain.value=1.25,a.soaked.value=1,a.probe.value.set(.5,.3,.3)})}function t_(n={}){return e=>{let{P:t,rest:i,I:r,turn:a,set:s,follow:o}=e,l=ti((n.t||0)*2.3),c=n.work||me(0,.34,.5);t[r.hips].set(0,.5+.006*l,-.06),s("hips",a(.22,0,0)),s("spine",a(.42,0,0)),s("chest",a(.7,0,.03*l)),s("neck",a(.74+(n.nod||0)*.4,(n.turn||0)*.5,0)),s("head",a(.86+(n.nod||0),n.turn||0,0)),o("eyeL"),o("eyeR"),e.leg("R",me(-.13,i[r.footL].y+.03,-.36),a(1.05,-.1,0),me(-.1,-.5,1)),e.leg("L",me(.17,i[r.footL].y,.34),a(0,.2,0),me(.2,.6,1));for(let[h,f]of[["L",1],["R",-1]])e.W[r["clav"+h]].copy(e.W[r.chest]),e.place("clav"+h),e.place("arm"+h),e.arm(h,c.clone().add(me(f*.085,.05+f*.016*l,f*.02*l)),me(f*.9,-.3,-.3)),e.palm(h,me(-f*.45,-.55,.7),me(-f*.5,-.8,-.2)),e.fingers(h,.55+.1*f*l,.6,.45,.3)}}var O4=n=>n.P[n.I.thighR].clone().lerp(n.P[n.I.shinR],.66),n_=(n,e=0,t=0)=>{let i=n.P[n.I.shinR].clone().sub(n.P[n.I.thighR]).normalize();return{at:O4(n).addScaledVector(i,-.115-t).add(me(-.015+t*.3,.125+e,0)),f:i.clone().add(me(.1,-.42,0)),n:me(.1,-1,-.15),curl:.62,idx:.55,thumb:.5,pole:me(-1,.1,-.5)}},Ea=null;function $1(n){if(!Ea){Ea=new Wt;let a=nn([[0,-.024,0],[0,.024,0]],.108,[104,88,58],20),s=nn([[0,-.017,0],[0,.017,0]],.015,[168,158,120],8);s.position.set(0,0,.11);let o=nn([[0,0,0],[0,-.12,0]],.01,[104,88,58],6);o.position.set(.03,.01,.112),o.rotation.set(-.35,0,.5),Ea.add(a,s,o),Ea.traverse(l=>{l.layers.set(1),l.frustumCulled=!1,l.material&&(ei(l.material),l.material.uniforms.gain.value=1.15)}),Xe.add(Ea)}n.root.updateMatrixWorld();let e=n.b,t=e.P[e.I.thighR].clone().applyMatrix4(n.root.matrixWorld),i=e.P[e.I.shinR].clone().applyMatrix4(n.root.matrixWorld),r=i.sub(t);Ea.position.copy(t).addScaledVector(r,.66).add(Pl.set(0,-.006,0)),Ea.quaternion.setFromUnitVectors(Fu.set(0,1,0),r.normalize()),Ea.visible=!0}function X1(n){let e=n.b;n.root.updateMatrixWorld(),K1.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),K1.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function iy(n,e){let t=Ou;return t.was!==M.pose&&ny(0),t.out=n,t.shut=e,At.ravi.root.visible&&M.pose&&e_(At.ravi),K1}function B4(){return n=>{let{P:e,rest:t,I:i,turn:r,set:a,follow:s}=n;e[i.hips].set(0,.095,0),a("hips",r(-.34,0,.03)),a("spine",r(.16,0,.04)),a("chest",r(.42,.05,.09)),a("neck",r(.66,.1,.16)),a("head",r(.84,.2,.3)),s("eyeL"),s("eyeR"),n.leg("R",me(-.17,t[i.footL].y-.01,.84),r(-.45,-.45,0),me(-.4,1,.1)),n.leg("L",me(.24,t[i.footL].y,.52),r(0,.45,0),me(.55,1,.3));let o=n_(n),l={R:[o.at,o.f,o.n,o.curl,o.idx,o.thumb,o.pole],L:[me(.185,.315,.265),me(-.25,-.1,1),me(-.3,-.95,.1),1.25,1.1,.7,me(1,-.35,-.3)]};for(let[c,h]of[["L",1],["R",-1]]){let f=l[c];n.W[i["clav"+c]].copy(n.W[i.chest]),n.place("clav"+c),n.place("arm"+c),n.arm(c,f[0],f[6]||me(h*.9,.1,-.5)),n.palm(c,f[1],f[2]),n.fingers(c,f[3],f[3]+.2,f[4],f[5])}}}var V4=Xr({nod:-.05});function H4(n){let e=At.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(r=>{V4(r),pm(r,"R",Bt.ravi.rub,Bt.t,me(-.06,-1,.1),me(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=Pl.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(r=>{r.grin.value=0,r.gain.value=ih.bunk.ravi*.42,r.probe.value.set(1,.06,.3),r.soaked.value=.8})}var{sin:Gn,cos:G4,exp:Yr,random:fs,max:W4,min:m8,PI:kl,abs:g8}=Math,ni=(n,e,t)=>new G(n,e,t),i_=["lean","sit","fallen","slump"],M={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:ni(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:ni(4.42,-1.22,-1.46),beamAim:ni(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:ni(0,0,0),moveTo:ni(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:ni(5.6,1.1,-1.5),medicAim:ni(4.3,.07,-2.25),jump:0},Vu={lean:ni(),sit:ni()},bn={},gm=[];async function xm(n,e={}){if(!lm[n])throw Error("Unknown recruit pose");if(!await sh())throw Error("Character assets unavailable");let t=re[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await sl(e.texture,()=>{}):void 0;return Yw(t,e,i)}var sh=()=>M.ready||=Promise.all([c2(),sl(om.texture,()=>{}).catch(()=>null),Eo()]).then(([n,e])=>(gm=n,q4(e),M.ok=!0,!0)).catch(n=>(console.warn("hut",n),M.ready=null,!1));function us(n,e){return n.layers.set(1),n.frustumCulled=!1,Xe.add(n),bn[e]=n,n}var rh=(n,e)=>Ln(n,e,{transparent:!0,depthWrite:!1,blending:Wa});function q4(n){for(let o of gm)re[o].layers.set(1),re[o].visible=!0;lt.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-kl/2],[-24,0,kl/2],[0,26,kl]]){let h=new Ye(Jt(90,40),lu(-2));h.position.set(o,6,l),h.rotation.y=c,us(h,"sky"+c)}let e=`uniform float dense,fine,drip;float h(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}   // no sine, and the rows come round again: after a few minutes the numbers got so big that the rain went out
void main(){float a=0.,s=P.x+P.z;for(int i=0;i<2;i++){float g=float(i),x=(s+P.y*(.035+.03*g))*fine*(1.+.37*g)+g*3.7,c=floor(x),q=h(c+g*71.),v=6.5+3.*q,y=P.y*(.85+.5*q)+time*v+q*19.,r=mod(floor(y),61.),f=fract(y),w=max(fwidth(x),.001);
a+=step(dense,h(c*1.7+r*13.+g*5.))*smoothstep(.5,.0,abs(fract(x)-.5)/max(.42,min(w,1.)))*smoothstep(0.,.12,f)*smoothstep(.9,.35,f)*(.25+.5*q)*min(1.,.8/w);}
vec3 c=(moon*.15+vec3(1.,.82,.56)*tube.g*.030+vec3(1.,.58,.25)*spill.g*.05+lamp*.004+vec3(.6,.7,1.)*flash*.09)*a;
if(drip>.5){float x=P.x/.076,k=floor(x),t=fract(time*(1.1+.7*h(k))+h(k+5.)),y0=2.70-4.9*t*t*.9,b=smoothstep(.055,.02,abs(fract(x)-.5)*max(1.,.02/max(fwidth(x),.001)))*smoothstep(.012+.13*t,.0,abs(P.y-y0))*step(.25,h(k*3.3+mod(floor(time*(1.1+.7*h(k))+h(k+5.)),61.)));c+=b*(moon*.5+vec3(1.,.82,.56)*tube.g*.16+lamp*.05+vec3(.6,.7,1.)*flash*.3);}
o=vec4(c*expo*.55,1.);}`;for(let[o,l,c,h,f]of[[-1.92,.93,5,62,1],[-3.4,.9,16,44,0],[-6.2,.86,26,30,0]]){let u=new Ye(Jt(c,7),rh(e,{dense:{value:l},fine:{value:h},drip:{value:f}}));u.position.set(0,2.6,o),us(u,"rain"+o)}let t=new Ye(Jt(9,7),rh(e,{dense:{value:.9},fine:{value:40},drip:{value:0}}));t.rotation.y=kl/2,t.position.set(7.5,2.4,-2),us(t,"rainside");let i=$p();ei(i.material),ei(i.head.material),us(i,"stick"),i.head.layers.set(1),us(new Ye(Jt(.13,.17),rh("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),us(new Ye(Jt(.05,.05),rh("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new Ye(eR(.053,.015,.036),pn({tex:Qa(Q4()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,us(r,"box");let a=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,h]of a){let f=new Ye(Jt(2.6*h,2.6*h),rh("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),us(f,"camp"+o).face=!0}us(Z4(),"beads").visible=!1;let s=new Ye(Jt(.07,.07),rh("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));s.position.set(-.35,.578,.52),s.rotation.x=-kl/2,us(s,"lens");for(let o of["lean","sit"]){let l=re["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}re.extra.userData.far=re.extra.position.clone(),re.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(lm)){let c=re[o==="door"?"fig_ravi":"ravi_"+o];if(n&&q1(c,o,om,n),o==="slump"||o==="door")continue;let h=c.material;h.defines.RAVI=h.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:u,axes:p}=W1(l);Object.assign(h.uniforms,{eyeMid:{value:f},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(re).filter(o=>o.material===re.ravi_slump.material).length>1&&(re.ravi_slump.material=re.ravi_slump.material.clone()),re.ravi_slump.material.defines.SOAKED=1,re.ravi_slump.material.needsUpdate=!0,K4(re.ravi_sit.geometry,a_(re.ravi_sit.geometry,[.432,.15,.44])),a_(re.ravi_slump.geometry,[-.346,-.048,-.21]),Vu.lean.set(...o_.lean),Vu.sit.set(...o_.sit),M.follow=()=>{bn.ember.position.copy(M.tip),bn.ember.visible=M.ember>.02}}var X4=.07,r_=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var Y4=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(r_[0],-1)+e(r_[1],1))/2},ah=64,ym=[],Hu=[[0,1,0],[0,-1,0]],Bu=8;for(let n=0;n<Bu;n++)Hu.push([Math.cos(n*kl*2/Bu),0,Math.sin(n*kl*2/Bu)]);function Z4(){let n=Hu.length,e=new Float32Array(ah*n*3),t=new Float32Array(ah*n*3),i=new Uint8Array(ah*n*4),r=[];for(let s=0;s<ah;s++){let o=3.72+1.12*((s+fs()*.8)/ah),l=s%2?1:-1,c=.0032+fs()*.0042,h=s%3?[112,126,136]:[84,72,55];ym.push({x:o,z:Y4(o)+l*(.03+fs()*fs()*.1),r:c,long:.85+fs()*.5,v:.45+fs()*.75,y:0,dy:0}),Hu.forEach((f,u)=>{t.set(u>1?[f[0]*.8,.6,f[2]*.8]:f,(s*n+u)*3),i.set([...h.map(p=>p*(u?.58:1)),255],(s*n+u)*4)});for(let f=0;f<Bu;f++){let u=s*n+2+f,p=s*n+2+(f+1)%Bu;r.push(u,s*n,p,p,s*n+1,u)}}let a=new Ye(Xn(e,t,new Float32Array(ah*n*2),i,new Uint16Array(r)),pn({vcol:!0,live:1}));return ei(a.material),c_(a),a}function c_(n){let e=n.geometry.attributes.position,t=Hu.length;ym.forEach((i,r)=>Hu.forEach((a,s)=>e.setXYZ(r*t+s,i.x+a[0]*i.r*i.long,X4+i.r*.5+i.y+a[1]*i.r*(i.y>.004?1.5:.6),i.z+a[2]*i.r))),e.needsUpdate=!0}function J4(n){let e=bn.beads;if(!e?.visible)return;if(M.jump){for(let i of ym){let r=Math.abs(i.x-4.36);i.dy=W4(i.dy,i.v*M.jump*Yr(-r*1.7))}M.jump=0}let t=!1;for(let i of ym)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&c_(e)}var h_={sit:!0,lean:!0,fallen:!0};function a_(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,a=new Int32Array(r),s=new Map,o=[];for(let p=0;p<r;p++){let d=[0,1,2].map(w=>Math.round(t[p*3+w]*2e3)).join();s.has(d)||(s.set(d,o.length),o.push(o.length)),a[p]=s.get(d)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let d=l(a[i[p]]);o[l(a[i[p+1]])]=d,o[l(a[i[p+2]])]=d}let c=1,h=0;for(let p=0;p<r;p++){let d=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);d<c&&(c=d,h=l(a[p]))}let f=[],u=[];for(let p=0;p<i.length;p+=3)(l(a[i[p]])===h?u:f).push(i[p],i[p+1],i[p+2]);return i.set([...f,...u]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:r,id:a,par:o,rest:f}}function K4(n,{p:e,n:t,id:i,par:r,rest:a}){let s=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let d=0;d<t;d++)s[i[d]]=ni(e[d*3],e[d*3+1],e[d*3+2]);let c=new Map;for(let d=0;d<a.length;d+=3)for(let w=0;w<3;w++){let m=i[a[d+w]],g=i[a[d+(w+1)%3]],S=Math.min(m,g)*65536+Math.max(m,g);c.set(S,(c.get(S)||0)+1),o.has(m)||o.set(m,[]),o.has(g)||o.set(g,[]),o.get(m).push(g),o.get(g).push(m)}let h=[],f=ni(.43,.24,.305);for(let[d,w]of c)if(w===1)for(let m of[d%65536,d/65536|0])s[m].distanceTo(f)<.075&&l[m]&&(l[m]=0,h.push(m));for(;h.length;){let d=h.shift();for(let w of o.get(d)){let m=l[d]+s[d].distanceTo(s[w]);m<l[w]-1e-6&&m<.34&&(l[w]=m,h.push(w))}}let u=n.attributes.prop,p=u.array;for(let d=0;d<t;d++)p[d*4+3]=255*yt((.3-l[i[d]])/.14);u.needsUpdate=!0,n.cuffs=l.filter(d=>!d).length}var $4=ni(.35,.32,.07),ry=ni(.314,-.275,.909),u_=ni(.32,.585,.74).normalize(),mm=ry.clone().cross(u_).normalize(),s_=Math.acos(ry.clone().normalize().dot(u_)),j4=(n,e)=>{let t=re["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},ay=n=>(de.whole=n&&Bt.on&&At.ok,Bt.on&&At.ok?iy(0,n):null);function Ro(n,e){if(Bt.on&&At.ok){de.whole=!0;let a=iy(n,e);return{at:a.at.clone(),arm:a.arm.clone()}}de.whole=!1;let t=re.ravi_sit,i=t.material.uniforms.offer.value;i[0]=mm.x,i[1]=mm.y,i[2]=mm.z,i[3]=s_*n,j4("sit",e);let r=ry.clone().normalize().applyAxisAngle(mm,s_*n);return t.updateMatrixWorld(),{at:$4.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var o_={lean:[.31,.895,.23],sit:[.3,.99,.31]};function Q4(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function eR(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],a=[],s=[],o=[];return i.forEach(([l,c,h,f,u,p,d,w,m],g)=>{let S=ni(f,u,p).cross(ni(d,w,m)).normalize(),P=g===2||g===3;for(let[_,A]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+f*_+d*A,c+u*_+w*A,h+p*_+m*A),a.push(S.x,S.y,S.z),s.push(P?_+.5:.5+_*.02,P?A+.5:.06);o.push(g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3)}),Xn(new Float32Array(r),new Float32Array(a),new Float32Array(s),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Co(n){M.on=n,u1(n?"hut":"bunk"),n||_e("water",0,.3),b.hut=n?M.expo:0,ie.layers.set(n?1:0),ie.far=60,De.bare.value=n?1:0,De.lampAt.value.set(1.162,1.07,.292),lt.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(pe.it.on=pe.ravi.on=!1,De.gap.value=0)}function Nn(n){if(M.pose=n,M.voice=M.gaze=null,M.glance=M.nod=M.tilt=M.brow=M.smile=M.clasp=0,M.arm=-.12,M.rub=0,M.blinkAt=hn+1.35,M.shiftAt=hn+.6,M.eyeX=M.eyeY=0,M.curl=M.curlTo=M.lift=M.liftTo=0,M.seek=!1,M.move.set(0,0,0),M.moveTo.set(0,0,0),h_[n]){let e=re["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&Ro(0)}}function tR(n){let e=re["ravi_"+M.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,a=e.focus.value,s=M.pose==="fallen",o=M.pose==="sit",l=hn-M.blinkAt;i[0]=yt(l/.065)*(1-yt((l-.075)/.115)),l>.19&&(M.blinkAt=hn+(s?1.2:2.4)+fs()*2.6),hn>=M.shiftAt&&(M.shiftAt=hn+.55+fs()*1.8,M.eyeX=(fs()-.5)*.003,M.eyeY=(fs()-.7)*.002);let c=1-Yr(-n*4.6),h=1-Yr(-n*21),f=M.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-Yr(-n*(f>i[1]?32:16))),i[2]+=(M.brow+.32*f-i[2])*c,i[3]+=(M.smile-i[3])*c,a[0]+=(M.eyeX+Dt(M.glance-t[0],-.4,.4)*.007-a[0])*h,a[1]+=(M.eyeY-.008*M.nod-a[1])*h,t[0]+=(M.glance+.02*Gn(hn*1.6)-t[0])*c,t[1]+=(M.nod+.017*Gn(hn*2.3)+.044*i[1]-t[1])*c,r[0]+=(M.arm+.035*Gn(hn*1.9)-r[0])*(1-Yr(-n*3.2)),r[1]+=((M.clasp?.05:.52+.27*Gn(hn*4.3))-r[1])*c,r[2]+=(M.tilt+(s?.013:.009)*Gn(hn*1.23)-r[2])*c,s){let u=e.offer.value,p=1-Yr(-n*(M.curlTo>M.curl?15:7));M.curl+=(M.curlTo-M.curl)*p,M.move.lerp(M.moveTo,1-Yr(-n*7)),u[0]=M.curl,u[1]=M.move.x+(M.seek?.022*Gn(hn*3.1):0),u[2]=M.move.y+(M.seek?.02+.016*Gn(hn*4.7+1):0),u[3]=M.move.z+(M.seek?.052*Gn(hn*2.3):0),M.lift+=(M.liftTo-M.lift)*(1-Yr(-n*5))}if(o){let u=G4(r[0]),p=Gn(r[0]);Vu.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),Vu.sit.applyQuaternion(re.ravi_sit.quaternion).add(re.ravi_sit.position)}}var nR=ni(0,1,0),f_=ni(),l_=ni(),iR=new Ot,hn=0,Ll=(n,e,t)=>f_.set(n,e,t).applyMatrix4(ie.matrixWorld).clone();function d_(n){if(!M.on)return;hn+=n;for(let i of i_){let r=re["ravi_"+i];if(r.visible=M.pose===i,r.visible&&r.userData.q){let a=.006*Gn(hn*1.3)+.003*Gn(hn*.53);r.rotation.set(a,r.userData.turn||0,.5*a),r.position.y=r.userData.y+.002*Gn(hn*1.3)}if(i==="fallen"&&r.visible){let a=.01*Gn(hn*2.1)+.006*Gn(hn*5.3);r.rotation.set(a,.5*a,a),r.position.y=(r.userData.y0??=r.position.y)+M.lift}}h_[M.pose]&&tR(n),M.mid?re.extra.position.set(...M.mid):M.near?re.extra.position.set(-.35,-.46,-3.3):re.extra.position.copy(re.extra.userData.far),re.extra.visible=M.extra,re.hutphone.visible=M.handset,re.morningphone.visible=!M.handset,re.huttorch.visible=M.torch,bn.lens.visible=M.torch;for(let i in bn)i.startsWith("rain")&&(bn[i].visible=M.rain>.02);for(let i in bn)bn[i].face&&(bn[i].quaternion.copy(ie.quaternion),bn[i].visible=!M.morning);M.flame+=(M.flameTo-M.flame)*(1-Yr(-n*(M.flameTo>M.flame?16:9)));let e=M.flame*(.9+.07*Gn(hn*19)+.05*Gn(hn*31+1)+.03*Gn(hn*47));b.L.lamp=b.T.lamp=0,De.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),De.lampAt.value.copy(M.at).add(f_.set(.002*Gn(hn*23),.022,.002*Gn(hn*17))),bn.stick.visible=M.stick>0,bn.stick.visible&&(bn.stick.position.copy(M.base||=ni(1,1,.5)),bn.stick.quaternion.setFromUnitVectors(nR,l_.copy(M.at).sub(M.base).normalize())),bn.flame.visible=M.flame>.02,bn.flame.position.copy(M.at).y+=.021,bn.flame.quaternion.copy(ie.quaternion),bn.box.visible=M.box,M.box&&(bn.box.position.copy(Ll(-.068,-.145-.2*(1-yt(M.boxK??1)),-.44)),bn.box.quaternion.copy(ie.quaternion).multiply(iR.setFromAxisAngle(l_.set(1,.25,.1).normalize(),.75)));let t=Bt.on&&At.ok?M.tip:Vu[M.pose];M.ember+=(M.emberTo-M.ember)*(1-Yr(-n*2.4)),bn.ember.visible=!!t&&M.ember>.02,t&&(bn.ember.position.copy(t),bn.ember.quaternion.copy(ie.quaternion),bn.ember.material.uniforms.k.value=M.ember*(.8+.2*Gn(hn*9))),M.beam+=(M.beamTo-M.beam)*(1-Yr(-n*6)),De.torch.value=(M.pose==="fallen"?.52:1)*M.beam*(.94+.06*Gn(hn*27)),De.own.value=M.own?1:0,M.own||(De.torchAt.value.copy(M.beamAt),De.torchTo.value.copy(M.beamAim).sub(M.beamAt).normalize()),M.medic+=(M.medicOn-M.medic)*(1-Yr(-n*4)),De.medic.value=M.medic*(.96+.04*Gn(hn*21)),De.medicAt.value.copy(M.medicAt),De.medicTo.value.copy(M.medicAim).sub(M.medicAt).normalize(),J4(n);for(let i of i_)re["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);De.amb.value.multiplyScalar(1.4),b.hut=M.expo,De.gap.value=0}var Gu=()=>{let n=ie.layers.mask,e={};ie.layers.set(1);for(let t of gm)e[t]=re[t].visible,re[t].visible=!0;qn.compile(Xe,ie),qn.render(Xe,ie);for(let t of gm)re[t].visible=e[t];ie.layers.mask=n};var{sin:p_,cos:m_,PI:Io,exp:g_,abs:S8,min:rR,max:M8}=Math,we={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},vm=(n,e)=>pn({tex:Qa(n),pic:!0,live:1,probe:e});function y_(n,e,t,i){let r=new Wt,a=.86,s=2.03,o=n*2.985,l=[.05,.16,.3],c=new Ye(Jt(a+.16,s+.09),vm(i,l));c.position.set(o,(s+.09)/2,e),c.rotation.y=-n*Io/2,Xe.add(c);let h=new Ye(Jt(a,s),vm(t,l));return h.position.set(-a/2,s/2,0),r.add(h),r.position.set(o-n*.012,0,e-n*a/2*-1),r.rotation.y=-n*Io/2,Xe.add(r),r.leaf=h,r.jamb=c,r.base=r.rotation.y,r}var aR=`float hr(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}float h(float p){return fract(sin(p*127.1)*43758.5);}
float f1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=i.x+i.y*57.;return mix(mix(h(a),h(a+1.),f.x),mix(h(a+57.),h(a+58.),f.x),f.y);}
float f2(vec2 p){return f1(p)*.55+f1(p*2.1+3.7)*.30+f1(p*4.3+9.1)*.15;}
void main(){float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7,x=P.z*(88.+47.*float(i)),c=floor(x),y=P.y*(1.1/k)+time*(6.+float(i)*1.4)+h(c+float(i)*31.)*7.,r=mod(floor(y),61.);a+=.55*step(.74,hr(c*1.7+r*13.+float(i)*7.))*smoothstep(.5,.0,abs(fract(x)-.5)*k*1.6)*fract(y)*(1.-fract(y))*3.;}
float day=smoothstep(.0,1.,dawn),rainy=smoothstep(.98,.6,dawn);vec2 Q=vec2(P.z,P.y);
// a camera set for a dark room: the morning outside is hazy and a little too bright
float far=1.34+.16*f2(vec2(Q.x*2.2,1.))+.10*f2(vec2(Q.x*9.,3.)),near=1.12+.42*f2(vec2(Q.x*3.1+4.,7.))+.16*f2(Q*vec2(19.,15.));
vec3 sky=mix(vec3(.78,.70,.50),vec3(.44,.50,.52),smoothstep(1.2,2.05,Q.y))+vec3(.5,.36,.16)*exp(-length(vec2(Q.x-1.62,Q.y-1.55))*2.6);
float leaf=f2(Q*vec2(46.,38.));vec3 trees=mix(vec3(.030,.040,.018),vec3(.13,.15,.055),leaf*leaf)+vec3(.12,.10,.05)*smoothstep(.95,1.5,Q.y);
trees*=mix(1.,.55,step(.80,f2(vec2(Q.x*26.,2.)))*smoothstep(1.15,1.0,Q.y));
float g=max(.02,.93-Q.y);vec2 G=vec2((Q.x-1.36)/g,1./g);vec3 land=mix(vec3(.20,.19,.085),vec3(.36,.33,.17),f2(G*vec2(7.,2.6)));land=mix(land,vec3(.52,.50,.40),.55*smoothstep(.62,.80,f2(G*vec2(1.3,.55)+3.)));land=mix(land,vec3(.38,.36,.30)*(.85+.3*f2(Q*60.)),smoothstep(.20,.17,Q.y));
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function x_(n,e,t,i,r){let s=[],o=[],l=[],c=[];for(let u=0;u<=28;u++){let p=u/28*2*Io;for(let d of[0,e])s.push(p_(p)*n,d,m_(p)*n),o.push(p_(p),0,m_(p)),l.push(u/28,d/e);if(u){let d=u*2;c.push(d-2,d,d-1,d-1,d,d+1)}}let h=u=>new Float32Array(u),f=new Ye(Xn(h(s),h(o),h(l),new Uint8Array(s.length/3*4).fill(255),new Uint16Array(c)),vm(t,i));if(r){let u=new Ye(Jt(n*2,n*2),vm(r,i));u.rotation.x=-Io/2,u.position.y=e*.84,f.add(u),f.top=u}return f}function v_(){we.third=y_(-1,1.36,$g(!0),jg()),y_(1,1.46,$g(!1),jg());let n=new Ye(Jt(.86,2.03),Ln(aR));n.position.set(-2.976,1.015,1.36),n.rotation.y=Io/2,n.visible=!1,Xe.add(n),we.out=n;let e=we.hole=new Ye(Jt(.86,2.03),Ln("void main(){o=vec4(0.);gl_FragDepth=.99999;}",null,{colorWrite:!1,depthFunc:uc}));e.position.copy(n.position),e.rotation.copy(n.rotation),e.renderOrder=2,e.visible=!1,Xe.add(e),we.sun=new Ye(Jt(2.3,1.5),Ln("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:Wa})),we.sun.rotation.x=-Io/2,we.sun.position.set(-1.8,.012,1.36),we.sun.renderOrder=2,we.sun.visible=!1,Xe.add(we.sun);let t=we.tin=x_(.068,.15,F2(),[.1,.1,.35],O2());t.position.set(-.93,1.553,.42),t.rotation.y=-.95,Xe.add(t);let i=we.lidMesh=x_(.07,.014,Qg(),[.12,.1,.35],Qg(!0));t.add(i),i.position.y=.148,we.boots=new Wt;for(let[s,o]of[[0,.12],[.15,-.05]]){let l=new Ye(re.strayboot.geometry,pn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));l.position.set(s,0,0),l.rotation.y=1.45+o,we.boots.add(l)}we.boots.position.set(1.18,0,1.8),Xe.add(we.boots),we.boots.visible=!1,we.stain=new Ye(Jt(1.55,.66),Ln(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),we.stain.rotation.x=-Io/2,we.stain.position.set(2.02,.578,2.52),we.stain.renderOrder=2,we.stain.visible=!1,Xe.add(we.stain);let r=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];we.wire=new Wt;for(let s=1;s<r.length;s++){let o=W(...r[s-1]),l=W(...r[s]),c=l.clone().sub(o),h=nn([[0,0,0],[0,c.length(),0]],.0052,[70,66,60]);h.position.copy(o),h.quaternion.setFromUnitVectors(W(0,1,0),c.normalize()),we.wire.add(h)}Xe.add(we.wire);let a=[[1.79,.785,.15],[1.66,.782,.2],[1.55,.782,.33],[1.57,.782,.43],[1.63,.783,.47]];we.torn=new Wt;for(let s=1;s<a.length;s++){let o=W(...a[s-1]),l=W(...a[s]),c=l.clone().sub(o),h=nn([[0,0,0],[0,c.length()+.003,0]],s===a.length-1?.0028:.0055,s===a.length-1?[214,138,84]:[84,78,70]);h.position.copy(o),h.quaternion.setFromUnitVectors(W(0,1,0),c.normalize()),we.torn.add(h)}we.torn.visible=!1,Xe.add(we.torn),we.shade=new Ye(Jt(1.7,2.05),Ln("uniform float k;float mn(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}void main(){vec2 q=vec2((T.x-.5)*1.7,T.y*2.05);float h=(length((q-vec2(.022,1.575))*vec2(1.22,.94))-.108);float n=max(abs(q.x-.008)-.058,abs(q.y-1.44)-.07);float w=mix(.190,.225,smoothstep(1.36,1.15,q.y))-.05*smoothstep(1.0,.75,q.y);vec2 t=abs(q-vec2(0.,.70))-vec2(w-.07,.66-.07);float b=length(max(t,0.))+min(max(t.x,t.y),0.)-.07;float d=mn(mn(h,n,.05),b,.07);float s=.040+.030*smoothstep(1.5,.2,q.y);o=vec4(vec3(.004,.006,.010),smoothstep(s,-s,d)*k*smoothstep(.0,.25,T.y));}",{k:{value:0}},{transparent:!0,depthWrite:!1})),we.shade.position.set(-2.955,1.03,1.3),we.shade.rotation.y=Io/2,we.shade.visible=!1,Xe.add(we.shade),we.drop=new Ye(Jt(.006,.02),Ln("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:Wa})),we.drop.visible=!1,Xe.add(we.drop)}function sy(){Object.assign(we,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),we.third.rotation.y=we.third.base,we.third.k=0,we.out.visible=!1,we.wire.visible=!0,we.torn.visible=!1,we.drop.visible=!1,we.shade.on=!1,we.boots.visible=!1,we.tin.visible=!0,we.stain.visible=!1}var w_=(n,e,t)=>{we.falling={at:n.clone(),v:0,y:e,done:t}};function __(n,e){if(!we.third)return;let t=we.third;t.k=(t.k||0)+(we.thirdTo-(t.k||0))*(1-g_(-n*2.2)),t.rotation.y=t.base+t.k*1.75,we.out.visible=t.k>.01,we.hole.visible=t.k>.5&&!!we.passing;let i=De.dawn.value>.95?t.k:0;we.sun.visible=i>.02,we.sun.material.uniforms.k.value=i,we.lid+=(we.lidTo-we.lid)*(1-g_(-n*7)),we.lidMesh.position.set(.1*we.lid,.143+.1*we.lid,.1*we.lid),we.lidMesh.rotation.z=-.9*we.lid,we.lidMesh.visible=we.lid<.8;let r=rR(1,De.flash.value*(K.sway?2.2:3.6));we.shade.visible=!!we.shade.on&&r>.02,we.shade.material.uniforms.k.value=r*.76;let a=we.falling;a&&(a.v+=9.8*n,a.at.y-=a.v*n,we.drop.visible=!0,we.drop.position.copy(a.at),we.drop.quaternion.copy(e.quaternion),a.at.y<=a.y&&(we.falling=null,we.drop.visible=!1,a.done?.()))}var{atan2:Dl,hypot:bm,max:hy,min:uy,abs:fy,exp:qs,sin:Wu,PI:Xs,random:sR}=Math,b_=(n,e,t)=>hy(e,uy(t,n)),_m=n=>(n%=2*Xs,n>Xs?n-2*Xs:n<-Xs?n+2*Xs:n),k={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:W(0,0,0)},Ys,Po,oh=k.mood={dead:0,shine:0},Sm=()=>Bt.on&&At.ok,qu=W(.21935,.70285,.2398),ly=Dl(.727,.687);async function S_(){let n=await xm("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,Xe.add(n),n}async function Nl(){if(k.ok)return!0;await Eo(),Ys=await S_(),Po=await S_();let n=Po.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let r=0;r<t.length;r+=3){let a=(e.getY(t[r])+e.getY(t[r+1])+e.getY(t[r+2]))/3,s=bm(e.getX(t[r])-.17,e.getY(t[r])-.7,e.getZ(t[r])-.19);a>.585&&s<.25&&i.push(t[r],t[r+1],t[r+2])}return n.setIndex(oR(e,i)),Po.children.forEach(r=>{r.visible=!1}),k.ok=!0}function oR(n,e){let t=new Map,i=[],r=h=>{let f=[n.getX(h),n.getY(h),n.getZ(h)].map(u=>Math.round(u*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},a=h=>{for(;i[h]!==h;)h=i[h]=i[i[h]];return h},s=e.map(r);for(let h=0;h<s.length;h+=3)i[a(s[h])]=a(s[h+1]),i[a(s[h+1])]=a(s[h+2]);let o=0,l=9;for(let h=0;h<e.length;h++){let f=bm(n.getX(e[h])-qu.x,n.getY(e[h])-qu.y,n.getZ(e[h])-qu.z);f<l&&(l=f,o=a(s[h]))}let c=[];for(let h=0;h<e.length;h+=3)a(s[h])===o&&c.push(e[h],e[h+1],e[h+2]);return c}var lR=new Rt,cR=new Rt,hR=new Rt,uR=W(2.6,.775,2.49);function fR(n){let e=W(.684,.092,-.724).normalize(),t=W(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),r=W(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),a=W(1,.2,0),s=a.cross(r).normalize(),o=r.clone().cross(s).normalize();k.pillow={m:hR.makeBasis(s,o,r),at:uR},Po.quaternion.setFromRotationMatrix(cR.makeBasis(s,o,r).multiply(lR.makeBasis(e,t,i).invert())),Po.position.set(2.6,.775,2.49).sub(qu.clone().applyQuaternion(Po.quaternion))}function dR(){let n=k.state,e=re.ravishape;re.ravicover.visible=re.kitbag.visible=!1,e.visible=n==="lie",re.ravioff.visible=n!=="lie",we.stain.visible=n!=="lie",n==="lie"&&(wo(e,.235),e.scale.y=.8,e.position.y=.51)}function Yt(n,e={}){Object.assign(k,{state:n,mark:null,ease:0,air:null,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,ear:0,gain:.5,bright:0,dead:null,shine:null},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),k.lids=1-k.eyes,k.turn=k.turned,k.ok&&(dR(),n==="sit"&&(Ys.rotation.y=k.yaw=Dl(ie.position.x-k.x,ie.position.z-k.z)-ly,k.face=k.yaw+ly),n==="stand"&&e.yaw==null&&(k.yaw=cy())),we.boots.visible=n==="lie",k.unseen=0,Mm(0)}var L8=W(0,0,0),Xi={k:0,was:-1};function pR(n){let e=re.ravishape,t=e.geometry,i=t.attributes.position;if(!Xi.i){Xi.i=[],e.updateMatrixWorld();let h=W(0,0,0);for(let f=0;f<i.count;f++){h.fromBufferAttribute(i,f).applyMatrix4(e.matrixWorld);let u=(h.x-2.18)/.26,p=(h.z-2.52)/.24,d=qs(-(u*u+p*p))*uy(1,hy(0,(h.y-.56)/.1));d>.03&&Xi.i.push([f,i.getX(f),i.getY(f),i.getZ(f),d])}}let r=k.air==null?null:k.time-k.air,a=5.3,s=r==null?0:r%a/a,o=r==null?Xi.hold??.35:s<.38?.5-.5*Math.cos(s/.38*Xs):.5+.5*Math.cos((s-.38)/.62*Xs);if(Xi.k+=(o-Xi.k)*(1-qs(-n*(r==null?7:9))),r!=null&&(Xi.hold=Xi.k),fy(Xi.k-Xi.was)<.002)return;Xi.was=Xi.k;let l=t.attributes.normal,c=.034*Xi.k;for(let[h,f,u,p,d]of Xi.i)i.setXYZ(h,f,u+c*d,p);i.needsUpdate=!0,e.rotation.z=.0016*(Xi.k-.5)}var cy=()=>Dl(ie.position.x-k.x,ie.position.z-k.z);k.breathK=()=>Xi.k;var ii=()=>k.state==="stand"?W(k.x+Wu(k.yaw)*.1,k.boy?1.5:Sm()?1.56:1.45,k.z+Math.cos(k.yaw)*.1):k.state==="sit"&&Sm()?W(k.x-.1,1.235,k.z):k.state==="sit"?(Ys.updateMatrixWorld(),qu.clone().applyMatrix4(Ys.matrixWorld)):W(2.6,.82,2.49),oy=new G,wm=new G;function Zt(n=1.12){if(k.state==="gone")return!1;oy.set(0,0,-1).applyQuaternion(ie.quaternion);let e=ii();wm.copy(e).sub(ie.position);let t=wm.length(),i=Math.atan(.42/t),r=Math.atan(Math.tan(ie.fov*Xs/360)*ie.aspect);return fy(_m(Dl(wm.x,wm.z)-Dl(oy.x,oy.z)))<r*n+i}function Mm(n){if(!k.ok||b.stay)return;let e=k.state;k.unseen=Zt()?0:k.unseen+n,k.time=(k.time||0)+n,Ys.visible=e==="sit"&&!Sm(),Po.visible=e==="lie"&&!Sm(),pe.ravi.on=e==="stand"&&!k.boy,pe.it.on=e==="stand"&&k.boy,!k.stare&&k.eyes&&k.time>(k.blinkAt||0)&&(k.blinkAt=k.time+2.4+sR()*3.5);let t=k.stare?9:k.time-(k.blinkAt||0)+.2,i=t>0&&t<.2?Wu(t/.2*Xs):0;e==="lie"&&pR(n),k.lids+=(1-k.eyes-k.lids)*(1-qs(-n*9));let r=k.voice?.energy?.()||0;if(k.mouth+=(r-k.mouth)*(1-qs(-n*(r>k.mouth?32:14))),e==="sit"||e==="lie"){let a=(e==="sit"?Ys:Po).material.uniforms,s=a.expression.value;if(s[0]=k.lidsNow=hy(k.lids,i),s[1]=k.mouth,s[2]=.12*k.mouth,s[3]=0,e==="sit"){Ys.position.set(k.x,.565,k.z);let o=k.follow?_m(cy()-ly-Ys.rotation.y):0;fy(o)>.75&&(Ys.rotation.y+=(o-Math.sign(o)*.75)*(1-qs(-n*1.2)));let l=ii(),c=Dl(ie.position.y-l.y,bm(ie.position.x-l.x,ie.position.z-l.z)),h=a.gaze.value,f=n?1-qs(-n*(k.stare?7:2.6)):1;h[0]+=(b_(k.follow?o:k.glance||0,-.8,.8)-h[0])*f,h[1]+=(b_(k.follow?-c*.8:.22,-.4,.4)+.05*k.mouth-h[1])*f,a.gesture.value[0]=-.62+.02*Wu(k.time*1.3),a.gesture.value[2]=.02*Wu(k.time*.9)}else k.turn+=(k.turned-k.turn)*(1-qs(-n*2)),fR(k.turn)}if(e==="stand"){if(we.passing=!!k.to&&k.x<-1.6,k.to){let s=k.to[0]-k.x,o=k.to[1]-k.z,l=bm(s,o),c=uy(l,n*(k.speed||.55));l>.01?(k.x+=s/l*c,k.z+=o/l*c,k.stride=(k.stride||0)+c,k.yaw+=_m(Dl(s,o)-k.yaw)*(1-qs(-n*6)),k.stride>.42&&(k.stride=0,k.onStep?.())):(k.to=null,k.arrived?.())}else k.follow&&(k.yaw+=_m(cy()-k.yaw)*(1-qs(-n*(k.stare?5:1.6))));let a=k.boy?pe.it:pe.ravi;Object.assign(a,{x:k.x,z:k.z,yaw:k.yaw,y:k.y||0,lit:1,warm:0,rx:(k.stoop||0)*Math.cos(k.yaw),rz:-(k.stoop||0)*Wu(k.yaw),gain:k.boy?k.bright||.24:k.gain||.5}),k.boy&&Object.assign(a,{dead:k.dead??0,shine:k.shine??oh.shine})}}function ko(){Object.assign(k,{state:"gone",mark:null,ease:0,to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),k.ok&&Mm(0)}var Ul=(n,e,t=.55)=>new Promise(i=>{k.speed=t,k.to=[n,e],k.arrived=()=>{k.arrived=null,i()}});var Cr;function Tm(){Cr?.canvas.remove(),Cr=null}function M_(){Tm();let n=document.createElement("canvas");n.style.pointerEvents="none",n.setAttribute("aria-hidden","true");let e=n.getContext("2d");if(!e)return;let t=Cr={canvas:n,c:e,start:1/0,cut:1/0,hits:[]};fetch("assets/sunday.webp?v=2eff214dc7").then(i=>i.blob()).then(async i=>{if(Cr!==t)return;let r=new Image,a=URL.createObjectURL(i);try{if(r.src=a,await r.decode(),Cr!==t)return;t.img=r,document.querySelector("#white").before(n)}finally{URL.revokeObjectURL(a)}}).catch(()=>{})}function T_(){Cr&&(Cr.start=Y.now)}function A_(){Cr&&(Cr.cut=Y.now)}function E_(){Cr?.hits.push(Y.now)}function R_(){if(!Cr?.img||Y.now<Cr.start)return;let{canvas:n,c:e,img:t,start:i,cut:r,hits:a}=Cr,s=n.clientWidth,o=n.clientHeight;if(!s||!o)return;let l=Math.min(devicePixelRatio,1.75,1600/Math.max(s,o));n.width!==Math.round(s*l)&&(n.width=Math.round(s*l)),n.height!==Math.round(o*l)&&(n.height=Math.round(o*l));let c=Y.now-i,h=Y.now>=r,f=Math.max(s,o),u=(s-f)/2,p=h?Math.max(o-f,.52*o-.7*f):(o-f)*.46;e.setTransform(l,0,0,l,0,0),e.fillStyle="#000",e.fillRect(0,0,s,o),e.globalAlpha=Math.min(1,c*1.6);let d=t.width;if(e.drawImage(t,1,h?d+1:1,d-2,d-2,u,p,f,f),e.globalAlpha=1,e.save(),e.translate(u,p),e.scale(f/1e3,f/1e3),h){let m=Y.now-(a[a.length-1]??r),S=1-((a.length?1.05-a.length*.1:.44)-m)/.32;a.length<5&&S>=0&&S<1&&(e.fillStyle="rgba(246,229,191,.85)",e.beginPath(),e.ellipse(550,152+551*S*S,2.1,3+13*S,0,0,Math.PI*2),e.fill());for(let P of a)for(let _=0;_<3;_++){let A=(Y.now-P-_*.095)/.82;if(A<0||A>1)continue;let E=4+112*Math.sqrt(A);for(let x of[0,1])e.beginPath(),e.ellipse(550,703+x*2,E,.24*E,0,0,Math.PI*2),e.strokeStyle=x?"#ffe6b8":"#160c04",e.globalAlpha=(1-A)*.76,e.lineWidth=1.7,e.stroke()}}else for(let m=0;m<5;m++){let g=(c*.26+m*.2)%1;for(let S=0;S<9;S++){let P=g+S*.018;if(P>1)break;let _=412+39*m+18*Math.sin(P*6+c+m),A=465-210*P,E=e.createRadialGradient(_,A,0,_,A,18+P*36);E.addColorStop(0,"rgba(255,235,198,"+.034*Math.sin(P*Math.PI)+")"),E.addColorStop(1,"rgba(255,235,198,0)"),e.fillStyle=E,e.fillRect(_-55,A-55,110,110)}}e.restore();let w=e.createLinearGradient(0,o*.66,0,o);w.addColorStop(0,"transparent"),w.addColorStop(1,"rgba(0,0,0,.92)"),e.fillStyle=w,e.fillRect(0,0,s,o)}var Jr=(n,e,t)=>new G(n,e,t),mR=n=>Math.max(0,Math.min(1,n)),hh=n=>(n=mR(n),n*n*(3-2*n)),{hypot:O8}=Math,Ne={bow:0,arm:0,aim:Jr(1,0,0),bowTo:0,armTo:0},No=Jr(.178,1.325,.005),zl=Jr(.205,1.03,.015),Em=Jr(.185,.84,.235),C_=Jr(0,1.425,.025),Zr=null,Am=[-1,-1,9];function k_(){let n=re.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,r=e.length/3,a=new Int32Array(r),s=new Map,o=[],l=w=>{for(;o[w]!==w;)w=o[w]=o[o[w]];return w};for(let w=0;w<r;w++){let m=[0,1,2].map(g=>Math.round(e[w*3+g]*1e4)).join();s.has(m)||(s.set(m,o.length),o.push(o.length)),a[w]=s.get(m)}let c=1.195;for(let w=0;w<i.length;w+=3){let m=[i[w],i[w+1],i[w+2]];m.some(g=>e[g*3+1]>c)||(o[l(a[m[0]])]=l(a[m[1]]),o[l(a[m[1]])]=l(a[m[2]]))}let h=new Set;for(let w=0;w<r;w++)(e[w*3]>.1&&e[w*3+2]>.24&&e[w*3+1]>.7&&e[w*3+1]<.95||e[w*3]>.206&&e[w*3+1]<1.1)&&h.add(l(a[w]));for(let w of[...h])for(let m=0;m<r;m++)if(l(a[m])===w&&e[m*3]<0){h.delete(w);break}let f=new Float32Array(r),u=new Float32Array(r),p=new Float32Array(r),d=0;for(let w=0;w<r;w++){let m=e[w*3],g=e[w*3+1],S=e[w*3+2];if(g<=c+.001){if(h.has(l(a[w]))){f[w]=1,d++;let P=(m-zl.x)*(Em.x-No.x)+(g-zl.y)*(Em.y-No.y)+(S-zl.z)*(Em.z-No.z);u[w]=hh(P/.33/.16+.5)}}else g<1.42&&m>.08&&(f[w]=hh((m-.112)/.055)*hh((1.415-g)/.11));p[w]=hh((g-1.395)/.075)*hh((.135-Math.abs(m))/.03)}Zr={p:e.slice(),n:t.slice(),a:f,f:u,b:p,c:r,count:d,stride:n.attributes.normal.itemSize}}var lh=new Ot,Xu=new Ot,gR=new Ot,I_=new Ot,Lo=Jr(),Do=Jr(),ch=Jr(),P_=Jr();function Rm(n){Zr||k_();let e=Ne.aim.x+Ne.aim.y*3+Ne.aim.z*7;if(!n&&Math.abs(Ne.bow-Am[0])<.001&&Math.abs(Ne.arm-Am[1])<.001&&(Math.abs(e-Am[2])<.001||Ne.arm<.001))return;Am=[Ne.bow,Ne.arm,e];let t=re.fig_it.geometry,i=t.attributes.position,r=t.attributes.normal,a=i.array,s=r.array,{a:o,f:l,b:c,c:h,stride:f}=Zr,u=Ne.aim.clone().normalize(),p=hh(Ne.arm);lh.setFromUnitVectors(zl.clone().sub(No).normalize(),u),lh.slerpQuaternions(I_,lh.clone(),p),Xu.setFromUnitVectors(Em.clone().sub(zl).normalize(),u),Xu.slerpQuaternions(I_,Xu.clone(),p),P_.copy(zl).sub(No).applyQuaternion(lh).add(No),gR.setFromAxisAngle(Jr(1,0,0),.78*Ne.bow);for(let d=0;d<h;d++){let w=d*3,m=d*f;if(!o[d]&&!c[d])continue;if(Lo.set(Zr.p[w],Zr.p[w+1],Zr.p[w+2]),Do.set(Zr.n[m],Zr.n[m+1],Zr.n[m+2]),o[d]){let S=Lo.clone(),P=Do.clone();ch.copy(S).sub(No).applyQuaternion(lh).add(No);let _=P.clone().applyQuaternion(lh);l[d]&&(ch.lerp(S.clone().sub(zl).applyQuaternion(Xu).add(P_),l[d]),_.lerp(P.clone().applyQuaternion(Xu),l[d])),Lo.lerp(ch,o[d]),Do.lerp(_,o[d])}c[d]&&(ch.copy(Lo).sub(C_).applyAxisAngle(Jr(1,0,0),.78*Ne.bow*c[d]).add(C_),ch.z+=.012*Ne.bow*c[d],Lo.copy(ch),Do.applyAxisAngle(Jr(1,0,0),.78*Ne.bow*c[d])),a[w]=Lo.x,a[w+1]=Lo.y,a[w+2]=Lo.z;let g=127/(Do.length()||1);s[m]=Do.x*g,s[m+1]=Do.y*g,s[m+2]=Do.z*g}i.needsUpdate=r.needsUpdate=!0}function L_(n){Ne.bow+=(Ne.bowTo-Ne.bow)*(1-Math.exp(-n*1.6)),Ne.arm+=Math.max(-n*.6,Math.min(n*.34,Ne.armTo-Ne.arm)),re.fig_it.visible&&Rm()}function Ra(){Ne.bow=Ne.bowTo=Ne.arm=Ne.armTo=0,Zr&&Rm(!0)}var D_=()=>(Zr||k_(),Zr.count);var N_={h_light:"Eh, Tan. Got light or not?",y_phone:"That thing still works?",h_phone:"Still working lah. One wire, straight to our bunk. Tonight who got to answer? You and me, idiot.",y_gun:"That gun damn heavy, you know.",h_stupid:"Who ask you to take my turn? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday come my house. My mum\u2019s cooking. You wash the plates.",h_door:"Eh. You know why our bunk got three doors?",y_dont:"Don\u2019t start.",h_last:"Last time got one recruit. Rahim. Same march as us. Sergeant asked, Rahim here or not? Somebody shouted, here!",y_then:"Then?",h_found:"Next morning they found him. In this drain. Until now nobody knows who shouted.",y_look:"That night nobody go and look for him?",h_look:"Look for what? Everybody\u2019s here, what. They say he still calls for help from the range.",h_face:"Then you go out and find him. And somebody else comes back, wearing your face.",y_who:"Who told you all this rubbish?",h_batch:"Last batch lah.",y_third:"Then the third door?",h_third:"For him lah. In case he follows us in.",y_shut:"Can shut up or not.",y_people:"Eh. Got people.",h_where:"Where? You need glasses lah.",y_plank:"That plank cracked just now, you know. Go round by the range road?",h_twenty:"Twenty minutes. Sergeant counts us in five. One by one should be okay lah.",y_first:"Then you go first. Before it breaks.",h_first:"You go first.",y_you:"You.",h_draw:"Aiyah, draw lah. I break one match. Long one goes first.",h_lucky:"Wah, lucky.",s_run:"Lightning! Everybody, back to the bunk! Run!",h_lee1:"Tan!",h_lee2:"TAN!",s_count:"Five. Six. Seven.",s_here:"Tan! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Ong.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Tan.",s_ravi:"Ravi.",s_ravi2:"Ravi?",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Tan. Ravi. You two watch the phone tonight.",y_heard:"I heard you shout just now. I should have waited.",i_relax:"Relax lah.",y_scold:"You can scold me, you know.",i_thanks:"Thanks, bro.",i_looking:"Looking for what?",i_keep:"Why you keep looking at me?",y_tart:"Last one. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Shoulder still pain?",i_pain:"Pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in, what.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I take.",i_every:"Bunk 44. Everybody\u2019s here.",y_whowas:"Who was it?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Sleep lah.",y_bunk:"Bunk 44.",p_lee:"Tan? Tan! Come out here, faster! Bring the medic! It\u2019s Ravi! I\u2019m at the hut!",p_leg:"My leg kena trapped. I just got out. Tan, got a lot of blood.",i_who:"Who is it?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"You forgot already? He still calls for help from the range. You send Sergeant out there, the one who comes back won\u2019t be Sergeant.",p_who:"Who\u2019s that?",p_voice:"Tan. That\u2019s my voice.",p_notme:"Tan, that\u2019s not me!",i_good:"See? He\u2019s good, right?",q_sun:"What are we doing on Sunday?",p_sun:"My house! You wash the plates!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried the gun today?",p_gun:"You!",i_gun:"You lah. My turn, but you carried.",q_plank:"What happened at the plank?",p_plank:"It broke. I shouted for you.",i_plank:"I fell in. I climbed out. You never even wait for me.",q_sho:"Which shoulder?",p_sho:"Right lah!",i_sho:"Left.",y_sho:"Since when left?",i_sho2:"Both pain lah. Carry so much stuff today.",q_tart:"Who gets the last tart?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You eat lah.",y_tart2:"You always fight me for it.",i_tart3:"I told you already. My stomach pain.",q_match:"Where\u2019s your match?",i_match:"The short one? Drop already, in the water.",p_match:"In my pocket.",p_long:"It\u2019s long.",y_cannot:"Cannot be. I pulled the long one.",p_both:"Both also long. I never broke any. You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",y_both:"He says both matches were long.",i_how:"How would he know that?",y_how:"How would you not know?",i_please:"Don\u2019t tell Sergeant. Please. I don\u2019t want to go out again.",p_nomore:"Tan. No more questions. Please.",p_listen:"Tan. Listen to me.",i_listen:"Tan. Listen to me.",p_down:"Don\u2019t put down.",i_down:"Put down.",p_still:"Tan? You still there?",i_sleep:"Good. Sleep.",p_weak:"Tan. I blacked out.",p_weak2:"Never mind if you don\u2019t believe me. Just don\u2019t put down, can?",p_let1:"Tan. It\u2019s Ravi. I\u2019m at the hut. Got a lot of blood.",p_let2:"Just now, the one who answered. That\u2019s not me. Don\u2019t put down, can?",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here, what.",p_tell:"Tan. When Sergeant counted, what did you tell him?",y_said:"I said you\u2019re here. I heard you shout. I still said you\u2019re here.",p_lee3:"Tan.",y_what:"What?",p_story:"The story I told you just now.",p_rahim:"That\u2019s what happened to Rahim.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, start the Land Rover! Range road, all the way round!",s_who:"Who\u2019s out there?",i_nobody:"Nobody, Sergeant. He had a bad dream.",s_first:"Tan. At the track just now, you checked he was there or not?",y_said2:"No, Sergeant. I just said he\u2019s here.",y_nothere:"He\u2019s not here. He\u2019s at the hut.",a_came:"You said he\u2019s here. So I came.",a_out:"Don\u2019t make me go out again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to.",s_wait:"Rahim. Wait for me.",s_stay:"Hafiz, stay on the phone, keep Ravi talking! Tan, with me!",m_eat:"Tan, eat more. You so skinny.",y_wash:"Auntie, later I wash.",m_wah:"Wah. Since when you so hardworking?",y_promise:"Ravi made me promise.",m_quiet:"This boy, ah. Since yesterday come home, so quiet.",m_nice:"Boy. Nice or not?",i_cooking:"Relax lah. My mum\u2019s cooking.",s_opened:"They opened the range just now. They found Ravi in the hut. The phone was still in his hand.",s_died:"The medic thinks he died early Saturday morning.",s_counted:"I counted him myself. I saw his face.",s_call:"Tan. Who did he call?",s_go:"Tan, you know the way. Go! I\u2019m right behind you.",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi. Don\u2019t sleep. They\u2019re coming.",z_late:"Ravi? Ravi, can you hear me?",s_back:"I came back.",s_where:"Where\u2019s his buddy?",y_call:"Ravi!",r_slow:"Damn slow, you all.",y_sorry:"Sorry, bro. I heard you. I heard you both times.",r_later:"Later then I scold you.",s_there:"Tan! He\u2019s there or not?",y_sure:"He\u2019s here, Sergeant.",y_broke:"You said you broke it.",r_carry:"You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_eh:"Eh.",s_together:"This time we go back together.",y_hosp:"In hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, it was me who shouted. You were my buddy. I thought you were right behind me.",s_bed:"Then I saw your bed. Empty. I should have told them. Every hour it got harder to say.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"Sorry, bro.",a_home:"Can go home already?",s_can:"Can.",s_shout:"Rahim. It was me who shouted. I thought you were right behind me. Sorry, bro.",y_sorry2:"Sorry, bro.",r_stupid:"Stupid."};var Oe={hand:null,on:!1,x:.1,y:1.45,z:-.7,k:0},hi,U_=new G;function z_(n){if(hi||(hi=new Ye(Jt(3.4,3.4),Ln("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.040,.014,d)*2.4+exp(-d*d*42.)*.8+exp(-d*d*7.)*.08*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:Wa})),hi.frustumCulled=!1,hi.visible=!1,hi.layers.enable(1),Xe.add(hi)),Oe.k+=((Oe.on?1:0)-Oe.k)*(1-Math.exp(-n*9)),hi.visible=Oe.k>.01,!hi.visible)return;Oe.hand?hi.position.copy(Oe.hand):hi.position.set(Oe.x,Oe.y,Oe.z),hi.quaternion.copy(ie.quaternion),hi.scale.setScalar(Math.min(1,hi.position.distanceTo(ie.position)/1.7)),Oe.hand&&hi.position.addScaledVector(U_.copy(ie.position).sub(hi.position).normalize(),.08);let e=Oe.hand&&Oe.dir?Oe.dir.dot(U_.copy(ie.position).sub(hi.position).normalize()):1;hi.material.uniforms.k.value=Oe.k*(.22+.78*Math.max(0,e)**1.5)*(.93+.07*Math.sin(Y.now*23))}var F_=()=>{Oe.on=!1,Oe.hand=null,Oe.k=0,hi&&(hi.visible=!1)};var{sin:Fl,cos:B_,max:my,min:Im,abs:yR,exp:xR,PI:Ol,atan2:Zu,hypot:dy,random:vR}=Math,Sn=(n=0,e=0,t=0)=>new G(n,e,t),Cm=n=>Zu(Fl(n),B_(n)),Yu=(n,e,t)=>my(e,Im(t,n)),V_=new Ba;V_.set(1);var be={on:!1,x:0,z:0,y:0,yaw:0,aim:Sn(),face:null,book:!1,torch:!0,voice:null,path:[],pace:1.35,lit:1,bow:0,t:0,go:0,phase:0,turn:0,nod:0,mouth:0,blinkAt:0,up:1,onStep:null};function ir(n,e,t={}){Eo(),Object.assign(be,{on:!0,x:n,z:e,y:0,face:null,book:!1,torch:!0,path:[],pace:1.35,lit:1,bow:0,go:0,up:1,chase:!1,wet:!1,low:!1,carry:0},t),t.yaw==null&&(be.yaw=Zu(be.aim.x-n,be.aim.z-e)),be.turn=be.nod=0}function wi(){be.on=!1,be.voice=null,be.path=[],At.sgt&&(At.sgt.root.visible=!1);for(let n in ds)ds[n].root.visible=!1}var ri=(...n)=>{be.path=n.map(e=>Sn(e[0],0,e[1]))};var ds={};function wR(n){let e=n?"hut":"bunk";if(ds[e])return ds[e];let t=new Wt,i=new Wt,r=new Wt,a=[74,80,56],s=(o,l,c=0,h=0,f=0,u=0,p=0)=>(l.position.set(c,h,f),l.rotation.set(u,0,p),o.add(l),l);s(i,nn([[0,-.085,0],[0,.055,0]],.0165,a,10)),s(i,nn([[0,.038,0],[0,.062,0]],.0195,a,10)),s(i,nn([[0,0,0],[0,.04,0]],.0205,a,12),0,.046,-.004,Ol/2),s(i,nn([[0,0,0],[0,.003,0]],.0185,[255,244,214],12),0,.046,.034,Ol/2);for(let[o,l,c,h,f]of[[.15,.215,.004,[40,52,44],.008],[.15,.215,.004,[40,52,44],-.008],[.144,.207,.012,[214,206,186],0]]){let u=nn([[0,-l/2,0],[0,l/2,0]],Math.SQRT1_2,h,4),p=new Wt;u.rotation.y=Ol/4,p.scale.set(o,1,c),p.position.z=f,p.add(u),r.add(p)}return t.add(i,r),t.traverse(o=>{o.frustumCulled=!1,o.layers.set(n?1:0),o.material&&(n?ei(o.material):o.material.uniforms.probe.value.set(.5,.3,.4))}),Xe.add(t),ds[e]={root:t,torch:i,book:r}}b.sgt=be;var j8=Sn(0,1,0),_R=Sn(),O_=Sn(),uh=Sn(),py=new Ot;function H_(n){let e=be,t=At.sgt;if(!t)return;if(!e.on){t.root.visible=!1;for(let N in ds)ds[N].root.visible=!1;Oe.hand=null;return}e.t+=n;let i=ie.layers.test(V_),r=N=>n?1-xR(-n*N):1;(t.hut!==i||!t.set)&&(t.place(i),t.set=!0),e.chase&&dy(Oe.x-e.x,Oe.z-e.z)>(e.go>.1?.06:.3)&&(e.path=[uh.set(Oe.x,0,Oe.z).clone()]);let a=0,s=null,o=e.path[0];if(o&&n){let N=o.x-e.x,O=o.z-e.z,Z=dy(N,O),L=Im(Z,e.pace*n*Im(1,.35+Z*2.4));Z<.03?e.path.shift():(e.x+=N/Z*L,e.z+=O/Z*L,a=L,s=Zu(N,O))}let l=n?Im(1,a/n/.8):0;e.go+=(l-e.go)*r(8);let c=Math.floor(e.phase/Ol);e.phase+=a*5,e.onStep&&a&&Math.floor(e.phase/Ol)!==c&&e.onStep(e.x,e.z);let h=e.face||e.aim,f=Zu(h.x-e.x,h.z-e.z),u=s!=null&&e.go>.3?s+Yu(Cm(f-s),-.5,.5):yR(Cm(f-e.yaw))>.45||e.go>.2?f:e.yaw;e.yaw+=Cm(u-e.yaw)*r(e.go>.2?7:3.4);let p=e.y+1.7,d=Cm(f-e.yaw),w=Zu(p-h.y,dy(h.x-e.x,h.z-e.z));e.turn+=(Yu(d,-1,1)-e.turn)*r(5),e.nod+=(Yu(w,-.4,.55)-e.nod)*r(5);let m=e.voice?.energy?.()||0;e.mouth+=(m-e.mouth)*r(m>e.mouth?32:14),e.up+=((e.torch?1:0)-e.up)*r(5),e.bend=(e.bend||0)+(e.bow-(e.bend||0))*r(2.2),t.root.visible=!0,t.root.position.set(e.x,e.y,e.z),t.root.rotation.set(0,e.yaw,0);let g=Fl(e.t*1.45),S=B_(e.yaw),P=Fl(e.yaw),_=_R.copy(e.aim).sub(O_.set(e.x,e.y+1.4,e.z)).normalize(),A=Sn(_.x*S-_.z*P,_.y,_.x*P+_.z*S),E=null,x=null;t.pose(N=>{if(Xr({bow:e.bend,turn:e.turn,nod:e.nod*.9+.008*g+.02*e.mouth,lean:.008*g,sway:.28*Fl(e.t*.47),go:e.go,phase:e.phase})(N),e.up>.01){let O=e.up*e.up*(3-2*e.up),Z=N.P[N.I.handR].clone(),L=Sn(-.215,1.255+.006*g,.3).addScaledVector(Sn(A.x,0,A.z),.05);L.y+=.02*Fl(e.phase*2)*e.go,e.lowK=(e.lowK||0)+((e.low?1:0)-(e.lowK||0))*r(4),L.lerp(uh.set(-.26,1.06,.16),e.lowK);let V=Z.lerp(L,O);N.arm("R",V,Sn(-.55,-1,-.25));let X=Sn(A.x*.25+.3,.05,.85).normalize(),ee=Sn(1,-.05,-.35).normalize();N.palm("R",Sn(-.06,-1,.1).lerp(X,O),Sn(.9,0,-.25).lerp(ee,O)),N.fingers("R",.28+.95*O,.42+.75*O,.2+.8*O,.22+.25*O),E=N.P[N.I.handR].clone().addScaledVector(X,.085).addScaledVector(ee,.035)}if(e.carry)for(let[O,Z]of[["L",1],["R",-1]])N.arm(O,Sn(Z*.285,.8+.012*Fl(e.phase*2)*e.go,e.carry*.12),Sn(Z*.8,-.3,-.6)),N.palm(O,Sn(-Z*.1,-.5,e.carry),Sn(-Z,-.1,0)),N.fingers(O,1.2,1.3,1.1,.7);if(e.book){let O=Sn(.225,1.12+.004*g,.235);N.arm("L",O,Sn(.6,-1,-.4)),N.palm("L",Sn(-.55,.12,.8),Sn(-.55,.8,-.15)),N.fingers("L",.35,.35,.3,.5),x=N.P[N.I.handL].clone().add(Sn(-.05,.055,.075))}}),t.root.updateMatrixWorld();let T=wR(i);for(let N in ds)ds[N].root.visible=ds[N]===T;T.torch.visible=!!E&&e.up>.5,T.book.visible=!!x,E?(E.applyMatrix4(t.root.matrixWorld),T.torch.position.copy(E),py.setFromUnitVectors(O_.set(0,0,1),uh.copy(A).transformDirection(t.root.matrixWorld)),T.torch.quaternion.copy(py),uh.set(0,.046,.036).multiplyScalar(1).applyQuaternion(py).add(E),(Oe.hand||=Sn()).copy(uh),(Oe.dir||=Sn()).copy(A).transformDirection(t.root.matrixWorld),b.beam?.his&&b.beam.at.copy(uh)):Oe.hand=null,x&&(T.book.position.copy(x.applyMatrix4(t.root.matrixWorld)),T.book.rotation.set(-.95,e.yaw+Ol-.15,.12,"YXZ")),e.t>e.blinkAt+.17&&(e.blinkAt=e.t+1.8+vR()*3.6);let F=e.t>e.blinkAt&&e.t<e.blinkAt+.17?Fl((e.t-e.blinkAt)/.17*Ol):0;t.look.set(my(F,.16+.4*my(0,e.bend)),e.mouth*.9,0),t.aim.set(Yu(d-e.turn,-.45,.45),-Yu(w-e.nod,-.3,.3)),t.each(N=>{N.grin.value=0,N.gain.value=(i?1.25:1.5)*.3*e.lit,N.probe.value.set(1.15,.1,.42),N.soaked.value=i||e.wet?.8:.25})}var Ir=[1.95,.75,2.55],rr=[1.72,.88,.24],Pm=0,Ca=()=>Y.now>=Pm,G_=()=>{Pm=0};async function Wn(n,e,t,i=.3){for(;!Ca();)await Ge(Ca);let r=U(n,t),a=r.len||1.5;return Pm=Y.now+a+i,tt(N_[n],e,a+.7),r}var mn=async(n,e=.3)=>{let t=await Wn(n,"You",{via:"head",g:1,wet:.35},e);await I(t.len+e)},St=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Wn(n,"Sergeant",{at:be.on?[be.x,be.y+1.62,be.z]:e,g:2.3,wet:.8,...i},t);be.voice=r,await I(r.len+t),be.voice===r&&(be.voice=null)};async function gy(n,e=.5,t={}){if(!b.held)return!1;let i=await Wn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!b.held)return i.stop(),!1;let r=await Ge(()=>!b.held,i.len+e);return r&&(i.stop(),Pm=Y.now),!r}async function W_(n,e,t){for(await I(Math.random()*3);;)if(t()){let i=U("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});y.breaths.push(i),await I(i.len+.3+Math.random()*1.4)}else await I(.4)}var q_=()=>{for(let n of y.breaths)n.stop(.25);y.breaths=[]},un=async(n,e)=>{await I(n),e()};var Ju=new G;function Kr(n,e,t,i,r,a){let s=2*Math.PI*r/4,o=Math.max(a-2*r,0),l=Math.PI/4;Ju.copy(e),Ju[i]=0,Ju.normalize();let c=.5*s/(s+o),h=1-Ju.angleTo(n)/l;return Math.sign(Ju[t])===1?h*c:o/(s+o)+c+c*(1-h)}var km=class n extends io{constructor(e=1,t=1,i=1,r=2,a=.1){let s=r*2+1;if(a=Math.min(e/2,t/2,i/2,a),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:a},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new G,c=new G,h=new G(e,t,i).divideScalar(2).subScalar(a),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,w=new G,m=.5/s;for(let g=0,S=0;g<f.length;g+=3,S+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*a,f[g+1]=h.y*Math.sign(l.y)+c.y*a,f[g+2]=h.z*Math.sign(l.z)+c.z*a,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:w.set(1,0,0),p[S+0]=Kr(w,c,"z","y",a,i),p[S+1]=1-Kr(w,c,"y","z",a,t);break;case 1:w.set(-1,0,0),p[S+0]=1-Kr(w,c,"z","y",a,i),p[S+1]=1-Kr(w,c,"y","z",a,t);break;case 2:w.set(0,1,0),p[S+0]=1-Kr(w,c,"x","z",a,e),p[S+1]=Kr(w,c,"z","x",a,i);break;case 3:w.set(0,-1,0),p[S+0]=1-Kr(w,c,"x","z",a,e),p[S+1]=1-Kr(w,c,"z","x",a,i);break;case 4:w.set(0,0,1),p[S+0]=1-Kr(w,c,"x","y",a,e),p[S+1]=1-Kr(w,c,"y","x",a,t);break;case 5:w.set(0,0,-1),p[S+0]=Kr(w,c,"x","y",a,e),p[S+1]=1-Kr(w,c,"y","x",a,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function Y_(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),a={},s={},o=n[0].morphTargetsRelative,l=new pi;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.morphAttributes[d]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in a){let f=X_(a[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in s){let f=s[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let w=0;w<s[h].length;++w)p.push(s[h][w][u]);let d=X_(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function X_(n){let e,t,i,r=-1,a=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?sr:h.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*t}let s=new e(a),o=new qt(s,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<t;d++){let w=h.getComponent(u,d);o.setComponent(u+f,d,w)}}else s.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var bR=new Float64Array(1),dD=new Int32Array(bR.buffer);var{sin:Bl,cos:yy,max:SR,min:Dm,abs:vD,PI:Vl,SQRT1_2:MR,hypot:Z_,atan2:Lm}=Math,$r=(n=0,e=0,t=0)=>new G(n,e,t),J_=$r(),Qt={mode:"",x:0,z:0,yaw:0,work:$r(0,.34,.5),lit:1,go:0,phase:0,t:0,talk:0,voice:null,was:null},TR=new Rt,Uo=null,Ku=null,xy=()=>At.men[2];function AR(){let n=new Wt,e=nn([[0,-.04,0],[0,.04,0]],.0665,[226,222,210],18);n.add(e);for(let[t,i]of[[.046,0],[.046,1]]){let r=nn([[0,-t/2,0],[0,t/2,0]],.0085,[176,30,26],4);r.rotation.z=i?Vl/2:0,r.position.set(0,0,.0655),n.add(r)}return n.traverse(t=>{t.layers.set(1),t.frustumCulled=!1,t.material&&(ei(t.material),t.material.uniforms.gain.value=1.1)}),Xe.add(n),n}function ER(){let n=new Wt,e=a=>{let s=nn([[0,-1.16,0],[0,1.16,0]],.0185,[150,118,76],10);s.rotation.x=Vl/2,s.position.x=a,n.add(s)};e(-.285),e(.285);let t=new Wt,i=new Wt,r=nn([[0,-.93,0],[0,.93,0]],MR,[104,110,78],4);r.rotation.y=Vl/4,t.scale.set(.56,1,.018),t.add(r),i.rotation.x=Vl/2,i.add(t),n.add(i);for(let a of[-.72,.72])for(let s of[-.285,.285]){let o=nn([[0,-.1,0],[0,0,0]],.01,[60,62,64],8);o.position.set(s,0,a),n.add(o)}return n.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,a.material&&ei(a.material)}),Xe.add(n),n}function RR(n){let e=new Wt,t=r=>{for(let a=0;a<14;a++){let s=a/14*2*Vl,o=nn([[0,-.0056,0],[0,.0056,0]],.0013,[22,20,18],5);o.position.set(r+.0235*yy(s),.0195*Bl(s),0),o.rotation.z=s,e.add(o)}};t(-.032),t(.032);let i=(r,a,s,o=0,l=0)=>{let c=new Wt,h=nn([[0,-a/2,0],[0,a/2,0]],.0013,[22,20,18],5);h.rotation.z=Vl/2,c.add(h),c.position.set(r,.004,l),c.rotation.y=o,e.add(c)};i(0,.018,0);for(let r of[-1,1])i(r*.062,.11,0,Vl/2,-.052);return e.traverse(r=>{r.layers.set(n?1:0),r.frustumCulled=!1,r.material&&(n?ei(r.material):r.material.uniforms.probe.value.set(.3,.2,.3))}),Xe.add(e),e}var $u=new Map;function K_(n,e){let t=n.root.uuid+e;$u.has(t)||$u.set(t,RR(e));let i=$u.get(t),r=n.b,a=r.W[r.I.head],s=$r().copy(r.P[r.I.eyeL]).add(r.P[r.I.eyeR]).multiplyScalar(.5).add(J_.set(0,-.002,.034).applyQuaternion(a));i.visible=!0,n.root.updateMatrixWorld(),i.position.copy(s).applyMatrix4(n.root.matrixWorld),i.quaternion.copy(n.root.quaternion).multiply(a),i.scale.setScalar(n.size)}var Hl=[];function $_(n){Nm(),Hl=n.map(e=>({go:0,phase:0,t:e.i*2.1,yaw:0,pace:1.1,lit:1,bow:.1,...e,p:At.men[e.i]})).filter(e=>e.p)}function Nm(){for(let n of Hl)n.p.root.visible=!1;for(let n of $u.values())n.visible=!1;Hl=[]}function CR(n){for(let e of Hl){let t=e.p;t.hut&&t.place(!1),e.t+=n;let i=c=>n?1-Math.exp(-n*c):1,r=0,a=null;if(e.to&&n){let c=e.to[0]-e.x,h=e.to[1]-e.z,f=Z_(c,h),u=Dm(f,e.pace*n);f<.04?e.to=null:(e.x+=c/f*u,e.z+=h/f*u,r=u,a=e.back?null:Lm(c,h))}e.go+=((r&&n?Dm(1,r/n/.8):0)-e.go)*i(8),e.phase+=r*5.4;let s=e.face?Lm(e.face.x-e.x,e.face.z-e.z):e.yaw,o=a??s;e.yaw+=Lm(Bl(o-e.yaw),yy(o-e.yaw))*i(a==null?4:7),t.root.visible=!0,t.root.position.set(e.x,0,e.z),t.root.rotation.set(0,e.yaw,0);let l=Lm(Bl(s-e.yaw),yy(s-e.yaw));t.pose(c=>{if(Xr({bow:e.bow,turn:SR(-1,Dm(1,l)),nod:.05,lean:.01*Bl(e.t*1.4),sway:.4*Bl(e.t*.6),go:e.go,phase:e.phase})(c),e.hands)for(let[h,f]of[["L",1],["R",-1]])c.arm(h,$r(f*.13,1.24,.26),$r(f,-.8,-.1)),c.palm(h,$r(-f*.2,.8,.3),$r(0,.1,1)),c.fingers(h,.2,.3,.1,.3)}),t.look.set(e.wide?0:.22,e.wide?.7:0,e.wide?.6:0),t.aim.set(0,0),t.each(c=>{c.grin.value=0,c.gain.value=.4*e.lit,c.probe.value.set(1,.1,.4),c.soaked.value=0,c.dead.value=0,c.shine.value=0}),e.specs&&K_(t,!1)}}function fh(n){!n&&!Ku||(Ku||=ER(),Ku.visible=!!n,n&&(Ku.position.set(n.x,n.y,n.z),Ku.rotation.set(n.pitch||0,n.yaw,0,"YXZ")))}function ju(){Qt.mode="";for(let n of $u.values())n.visible=!1;Qt.voice=null,xy()&&(xy().root.visible=!1),Uo&&(Uo.visible=!1),fh(null)}function j_(n){Hl.length&&CR(n);let e=Qt,t=xy();if(!t)return;if(!e.mode){Uo?.visible&&ju();return}e.t+=n,t.hut||t.place(!0);let i=p=>n?1-Math.exp(-n*p):1,r=e.was&&n?Z_(e.x-e.was[0],e.z-e.was[1]):0;e.was=[e.x,e.z],e.go+=((r&&n?Dm(1,r/n/.7):0)-e.go)*i(7),e.phase+=r*5.4;let a=e.voice?.energy?.()||0;e.talk+=(a-e.talk)*i(a>e.talk?32:14),t.root.visible=!0,t.root.position.set(e.x,0,e.z),t.root.rotation.set(0,e.yaw,0),t.pose(p=>{if(e.mode==="kneel")return t_({t:e.t,work:e.work,nod:-.12+(e.up||0),turn:e.turn||0})(p);if(Xr({bow:.1,lean:.05*e.go,sway:.3*Bl(e.t*.6),go:e.go,phase:e.phase})(p),e.mode==="carry")for(let[d,w]of[["L",1],["R",-1]])p.arm(d,$r(w*.285,.8+.012*Bl(e.phase*2)*e.go,-.12),$r(w*.8,-.3,-.6)),p.palm(d,$r(-w*.1,-.6,-.5),$r(-w,-.1,0)),p.fingers(d,1.2,1.3,1.1,.7)}),t.root.updateMatrixWorld(),t.look.set(.16,e.talk*.9,0),t.aim.set(0,0),t.each(p=>{p.grin.value=0,p.gain.value=.42*e.lit,p.probe.value.set(.9,.12,.36),p.soaked.value=.9}),K_(t,!0),Uo||=AR(),Uo.visible=!0;let s=t.b.P[t.b.I.armL].clone(),o=t.b.P[t.b.I.foreL].clone(),l=o.sub(s);Uo.position.copy(s).addScaledVector(l,.46).applyMatrix4(t.root.matrixWorld),l.normalize().transformDirection(t.root.matrixWorld);let c=J_.set(1,.15,.35).transformDirection(t.root.matrixWorld),h=l,f=c.addScaledVector(h,-c.dot(h)).normalize(),u=$r().crossVectors(h,f);Uo.matrixAutoUpdate=!0,Uo.quaternion.setFromRotationMatrix(TR.makeBasis(u,h,f))}var{random:af,hypot:nf,atan2:Ia,sin:Mn,cos:ui,max:Wl,min:_i,abs:Fm,PI:ur}=Math,B={walk:!1,hold:!1,held:!1,step:0,on:!1},ps=[-.35,-3.3],an=W(.43,.4,.97),sb=W(.47,.24,.98),vy=["road0","road1","road2","road3","road4","road5"];Object.assign(st,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.43,.54,1],look:[.5,.4,.4],hut:1},asks:{p:[.56,.92,.3],at:[.74,1.34,-1.7],look:[.6,.4,.4],hut:1},palm:{p:[.55,.8,.4],at:[.548,.572,.64],look:[.3,.3,.3],hut:1,fov:44},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},drain:{p:[3.36,.92,-2.5],at:[4.2,-.72,-1.86],look:[.8,.35,.5],hut:1,mid:[-.6,1.5,-4.6]},inside:{p:[.62,1.5,-.3],at:[.45,.78,1.35],look:[9,1,1],hut:1,mid:[-.2,1.5,-2.6]},sure:{p:[0,1,0],at:[0,1,1],look:[9,1,1],hut:1},lost:{p:[-1.05,1.5,-4.25],at:[.9,1.2,-3.2],look:[9,1,1],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},ridePalm:{p:[60,1.18,0],at:[60.005,1.056,-.3],look:[.17,.15,.16],hut:1,fov:45},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var Q_=[.42,1.25],eb=[-1.4,-2.38],Ty=n=>{let e=n.x-Q_[0],t=n.z-Q_[1];return n.x=eb[0]-t,n.z=eb[1]+e,n};Ty.turn=-ur/2;var cn=(n,e,t)=>{let i=W(n,e,t);return y.late?i:Ty(i)},wy={},IR={kneel:{p:[.5,1.02,-.28],at:[.62,.46,.92]},face:{p:[.4,.95,-.12],at:[.56,.55,1]}};for(let n of["within","kneel","face","asks","palm"])wy[n]={...st[n]};function ob(){let n=e=>e&&cn(...e).toArray();for(let e in wy){let t={...wy[e],...y.late?{}:IR[e]};Object.assign(st[e],{p:n(t.p),at:n(t.at),mid:n(t.mid)})}M.moved=y.late?null:Ty,an.copy(cn(.43,.4,.97)),sb.copy(cn(.47,.24,.98))}var PR=()=>M.on&&U("mud"+(B.foot=((B.foot||0)+1)%3),{at:[v.p.x,.05,v.p.z],g:.9}),Js=async(n,e=.35)=>{let t=await Wn(n,"You",{via:"head",g:1},e);await I(t.len+e)},Fo=(n,e=!0)=>{b.flash=n,I(.1).then(()=>{b.flash=n*.7}),I(.22).then(()=>{b.flash=Wl(b.flash,n*.9)}),e&&U("thunder"+(af()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-_i(1,n)*.5,ref:6})},ql=(n,e,t=.9)=>{let i=v.yaw+v.ox;return ui(i-Ia(-(n-v.p.x),-(e-v.p.z)))>t},zo=null;function sf(n){let e=re.staticE.geometry,t=e.attributes.position,i=e.attributes.prop;if(!zo){zo={p:t.array.slice(),i:[]};for(let r=0;r<t.count;r++){let a=t.getX(r),s=t.getY(r),o=t.getZ(r);a>3.2&&a<5.1&&s>.012&&s<.085&&i.getZ(r)>.55&&i.getZ(r)<.65&&o>-2.56&&o<-1.94&&zo.i.push(r)}}for(let r of zo.i){let a=zo.p[r*3],s=zo.p[r*3+1],o=zo.p[r*3+2];if(!n)t.setXYZ(r,a,s,o);else if(o>-2.255)t.setXYZ(r,4.9,-.6,-2.2);else{let c=a-4.98,h=s-.05;t.setXYZ(r,4.98+c*ui(.62)-h*Mn(.62),.05+c*Mn(.62)+h*ui(.62),o+.1*c)}}t.needsUpdate=!0}var Xl=n=>{b.torch=b.torchOn=n,M.own=n,M.beamTo=n?1.75:0;for(let e of[re.torch,...re.torch.children])n?e.layers.enable(1):e.layers.disable(1);b.leftHand?.layers[n?"enable":"disable"](1)},ms=n=>{Object.assign(b.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(b.L,b.T)},dh=null;function Yl(n){if(!dh){if(!n)return;dh=new Wt;for(let[e,t,i,r]of[[-.27,.07,.02,.06],[.25,.07,-.03,-.12],[-.01,.2,0,.22],[.05,.07,.29,1.5]]){let o=[],l=[],c=[],h=[],f=[];for(let p=0;p<=10;p++)for(let d=0;d<=18;d++){let w=d/18*2*ur,m=(p/10-.5)*ur,g=_=>Math.sign(_)*Fm(_)**.62,S=1+.05*Mn(w*3+e*9);o.push(g(ui(m))*g(ui(w))*.27*S,g(Mn(m))*.07,g(ui(m))*g(Mn(w))*.15*S);let P=W(ui(m)*ui(w)/.235,Mn(m)/.088,ui(m)*Mn(w)/.135).normalize();if(l.push(P.x,P.y,P.z),c.push(d/18,p/10),h.push(40,35,25,255),d<18&&p<10){let _=p*19+d;f.push(_,_+18+1,_+1,_+1,_+18+1,_+18+2)}}let u=new Ye(Xn(new Float32Array(o),new Float32Array(l),new Float32Array(c),new Uint8Array(h),new Uint16Array(f)),pn({vcol:!0,live:1}));ei(u.material),u.position.set(e,t,i),u.rotation.set(0,r,0),u.frustumCulled=!1,u.layers.set(1),dh.add(u)}Xe.add(dh)}dh.visible=!!n,n&&dh.position.set(an.x,0,an.z)}function Qr(n,e,t,i={}){Object.assign(pe.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,dead:.8,shine:.7,...i}),re.fig_it.layers.enable(1)}async function kR(n,e){let t=pe.it.dead,i=pe.it.shine;for(let r=0;r<e&&pe.it.on;r+=.05){let a=yt(_i(1,r/e));pe.it.dead=t+(n-t)*a,pe.it.shine=i*(1-.8*a),await I(.05)}}var Oo=()=>Ia(v.p.x-pe.it.x,v.p.z-pe.it.z);async function _y(n,e){let t=pe.it.yaw,i=Math.atan2(Mn(n-t),ui(n-t));for(let r=0;r<e;r+=.03)pe.it.yaw=t+i*yt(r/e),await I(.03);pe.it.yaw=t+i}function lb(n){let e=n.clone().sub(W(pe.it.x,1.3,pe.it.z)).normalize(),t=ui(pe.it.yaw),i=Mn(pe.it.yaw);Ne.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}var Gl=()=>[.06,0,-.1].map(n=>de.at.clone().addScaledVector(de.arm,-n)),Zs=()=>{let n=At.ravi;if(!n?.root.visible)return sb;let e=t=>n.b.P[n.b.I[t]].clone().applyMatrix4(n.root.matrixWorld);return e("handL").lerp(e("finaL"),.8)},Qu=(n,e,t,i=80)=>K.assist||wu(e,t,n)<Wl(i,_i(140,vu(n[0],.1)))?.001:null;So([{id:"onward",when:()=>M.on&&(B.walk||B.going),hit:n=>{let e=n.direction,t=pe.it.x-v.p.x,i=pe.it.z-v.p.z;return(e.x*t+e.z*i)/(nf(e.x,e.z)*nf(t,i)||1)>.3?.5:null},tap:()=>{B.walk?B.tapped=!0:B.early=!0}},{id:"toRavi",when:()=>M.on&&B.see,hit:n=>$n(n,[an.x,.35,an.z,1.3,1.2,1.3]),tap:()=>{B.tapped=!0}},{id:"takeHand",exact:!0,when:()=>M.on&&B.take,hit:(n,e,t)=>Qu([Zs()],e,t),tap:()=>{B.tapped=!0}},{id:"listen",when:()=>M.on&&B.listen,hit:()=>.5,tap:(...n)=>{B.tapped=!0}},{id:"feel",when:()=>M.on&&B.feel,hit:()=>.5,tap:()=>{B.tapped=!0}},{id:"tear",when:()=>M.on&&!!B.tear,hit:()=>0,grab:n=>{let e=B.tear,t=!1,i=r=>{t&&r===1||B.tear!==e||Y.now-e.start<.4||(r===1&&(t=!0),e.hits+=r,e.slip=_i(1.4,e.slip+.9*r),U("cloth",{via:"head",g:.8+.3*r,rate:1.2}),ge(r===1?30:12),K.sway&&(v.jolt=.3*r))};return{move(r,a){nf(r-n.x0,a-n.y0)>60&&i(1)},up(r){!t&&!r.moved&&i(K.assist?.5:.34)}}}},{id:"calm",when:()=>M.on&&Y.now<B.calm,hit:(n,e,t)=>B.keep&&Qu([Zs()],e,t,130)?null:0,grab:()=>({move(){},up(){}})},{id:"keepHand",exact:!0,when:()=>M.on&&B.keep,hit:(n,e,t)=>Qu([Zs()],e,t,130),grab:()=>(B.held=K.assist?!B.held:!0,{move(){},up(){K.assist||(B.held=!1)}})},{id:"holdHand",exact:!0,when:()=>M.on&&B.hold,hit:(n,e,t)=>Qu(Gl(),e,t),grab:()=>(B.held=K.assist?!B.held:!0,{move(){},up(){K.assist||(B.held=!1)}})},{id:"openHand",exact:!0,when:()=>M.on&&B.open,hit:(n,e,t)=>Qu(Gl(),e,t),tap:()=>{B.tapped=!0}},{id:"offHand",when:()=>M.on&&(B.take||B.open||(B.hold||B.keep)&&!B.held),hit:()=>.9,tap:()=>{ge(6),y1()}}]);async function LR(){let n=0;for(;B.on&&!B.found;){let e=y.late?"z_late":n%3===1?"z_stay":"z_talk";if(!B.quiet){let t=nf(v.p.x-.45,v.p.z-1),i=t<7.5;U(e,{at:[.45,.3,.95],g:n<2?2.2:1.3,ref:1.1,roll:.75,lp:2600,wet:.2}),i&&n<2&&tt(y.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi. Don\u2019t sleep. They\u2019re coming.":"Ravi. Ravi, talk to me.",t<6.5?"Hafiz, from the telephone":"Hafiz, from a telephone somewhere ahead",2.6,1),i&&n++}await I((n<2?6.5:10)+af()*3)}}async function DR(){for(;B.on&&!B.beside&&!B.alone;){be.aim.set(v.p.x+2.5,.7,v.p.z+.6);let n=W(v.p.x+1,0,v.p.z-.3).sub(W(-.5,0,-3)).normalize(),e=v.p.clone().add(W(-3.1,0,-.55));Oe.x+=(e.x-Oe.x)*.03,Oe.z+=(e.z-Oe.z)*.03,Oe.y=1.42+.05*Mn(Y.now*5),!B.looked&&B.step>0&&ql(Oe.x,Oe.z,.82)&&(B.looked=!0,ue("I looked behind me. This time, somebody really was there.",3)),await I(.03)}}async function cb(n=0){for(let t in B)delete B[t];Object.assign(B,{step:0,on:!0}),y.phase="rescue",y.busy=!0,De.shut.value<.9&&await et(1,.6),Ze(.35,.4),_e("fan",0,.2);let e=null;if(sh().then(t=>{e=t?"yes":"no"}),n==="jeep"?await Ri("","The Land Rover",1.2):(ob(),$R(2),await Ri(y.late?"0035":"0005",y.late?"A tree was lying across the range road, so we went on foot. Hafiz was still calling Ravi\u2019s name.":"A tree was lying across the range road, so we went on foot. Hafiz was still on the line.",4.6)),await Ge(()=>e,14),e!=="yes"){B.on=!1,await ue(y.late?"We found Ravi under the phone. We were too late.":"We found Ravi under the phone. He was still breathing.",4);return}if(M.cold=!!y.late,mi(lt.mesh.material),Gu(),Co(!0),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),Nn("slump"),ms(),sf(!0),Ra(),b.stay=!0,n==="jeep"){B.step=n,_e("rain",1.7,.8),_e("night",.7,1),await zm(),B.on&&(B.on=!1,by());return}Xt(vy[n]||vy[0]),B.step=n,Qr(...ps,.25),Ne.bow=Ne.bowTo=1,n||(pe.it.on=!1),!y.late&&!n&&(Nn(""),Yl(!0)),Xl(!0),v.onStep=PR,_e("zinc",.12,.6),_e("water",1.2,.8),_e("rain",1.7,.8),_e("rainOut",1.2,.8),_e("night",.7,1),Object.assign(Oe,{on:!0,x:v.p.x-3,y:1.45,z:v.p.z-.6}),U("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await et(0,1.4),(n===0||!n)&&ir(Oe.x,Oe.z,{aim:W(v.p.x+2,.9,v.p.z),wet:!0,chase:!0,pace:2.2,lit:1.15,onStep:(t,i)=>U("mud"+(B.foot2=((B.foot2||0)+1)%3),{at:[t,.05,i],g:.7})}),n||await St("s_go",[Oe.x,1.55,Oe.z],.2,{g:2.4,ref:2.4}),LR(),DR(),n==="under"?(Xt("road5"),B.beside=!0,await nb()):n==="match"?(b.point=cn(.43,.5,1.05),Xt("face"),mh(!0),Nn("sit"),M.brow=-.4,M.tilt=-.1,M.arm=-.5,B.beside=B.found=!0,Oe.on=!1,M.medicOn=.32,M.beamTo=.55,await pb(),await My(),await zm(!0)):n==="face"?(b.point=cn(.43,.5,1.05),Xt("kneel"),B.beside=B.found=!0,Oe.on=!1,M.beamTo=.6):n==="outside"?(B.beside=B.found=!0,Nn("")):n==="dark"?await tb():(await NR(),y.late?(B.on&&await zR(),B.on&&await qR(),B.on&&await nb()):B.on&&await tb()),n==="outside"?(await My(),await zm()):n!=="match"&&(y.late?await jR():await YR()),B.on&&(B.on=!1,by())}var by=()=>{Hm(!1),Vm(!1),Zn(0),y.gag=null,v.extra.set(0,0,0),v.rollTo=0,M.cold=de.cold=de.dim=!1,Yl(!1),mi(lt.mesh.material),rf&&re.ravi_sit.userData.turn&&mh(!1),M.offerAt=null,b.point=null,b.near=0,de.along=null,de.pinch=!1,M.offerAt=null,de.hold=null,de.on=!1,de.k=0,Xl(!1),ju(),M.moved=null,sf(!1),Ra(),re.fig_it.layers.disable(1),pe.it.on=!1,b.stay=!1,Oe.on=!1,Oe.k=0,wi(),M.medicOn=M.medic=0,M.own=!1,Cn(),Gm()},hb=()=>B.found?an.clone():W(ps[0],1.2,ps[1]),ub=()=>{wi(),ju(),M.moved=null,B.on&&(B.on=!1,by()),zo&&sf(!1),rf&&re.ravi_sit?.userData.turn&&mh(!1)};async function NR(){let n=0;for(;;){B.walk=!0,B.going=!1,B.tapped=!!B.early,B.early=!1;let e=Y.now;if(n||(n=1,I(.8).then(()=>{B.walk&&!B.tapped&&on("Tap ahead to walk to the hut",W(ps[0],1.2,ps[1]),{first:0,words:1})})),Ge(()=>B.tapped||!B.on,4.5).then(i=>{!i&&B.walk&&Y.now-e>4.2&&(on("Tap ahead to walk to the hut",W(ps[0],1.2,ps[1]),{first:0,words:0}),ql(...ps,.6)||Te(ps[0],1.15,ps[1],.7))}),await Ge(()=>B.tapped||!B.on,24),!B.on)return;B.walk=!1,B.going=!0,ct(),B.step++;let t=vy[B.step];if(B.step===5&&(v.breath=2.2,Nt(.22,1.5)),await ut(t,B.step===5?2.2:1.9),!B.on)return;if(B.step===1&&(pe.it.on=!0,await I(.4),Fo(1.1),ge(18),await I(.7),await ue("Somebody was standing beside the hut.",2.4)),B.step===2){B.alone=!0;let i=Oe.x;for(let r=0;r<20;r++)Oe.x=i-r*.12,await I(.03);wi(),Oe.on=!1,Oe.k=0,pe.it.on=!1,tf(),await I(1.1),Fo(1.1),ge(18),await I(.8),await ue("He wasn\u2019t there any more.",2.2)}if(B.step===3&&!y.late){if(await UR())return;continue}if(B.step===3&&(Ze(.5,1),await I(.35),tf(.9),await I(.9),await ue("Sergeant said he was right behind me. I couldn\u2019t see his torch.",3.4),ql(-9,-5.3,.7)&&(tt("(Nobody.)","",2,2),await I(1))),B.step===4&&(_e("night",.1,1),await I(.3),tf(1.2,1.2),await I(.5),tf(1.2,.9),U("inhale",{at:[v.p.x-.9,1.5,v.p.z-.2],g:.7,ref:.6,delay:.8}),ge([14,400,14]),await I(1.9)),B.step===5)break}B.going=!1}async function UR(){let n=[4,.2,-2.3];B.quiet=!0,Ze(.4,.8),await I(.5);let e=async(o,l)=>{let c=await Wn(o,"Ravi, from the drain",{at:n,g:3,ref:3.4,wet:.6},.3);await I(c.len+l)};await e("h_lee1",.5),await e("h_lee2",.6),ge([20,60,20]),U("z_talk",{at:[.45,.3,.95],g:2.6,ref:1.6,roll:.7,lp:2600,wet:.2}),tt("Ravi. Ravi, talk to me.","Hafiz, from the telephone in the hut",2.4,1),await I(2.3);let t=B.grab={},i=()=>B.grab===t;K.sway&&(I(5).then(()=>{i()&&U("h_lee2",{at:n,g:3,ref:3.4,wet:.6})}),I(K.assist?15:9).then(()=>{i()&&yi("voice")}));let r=await In([{t:"Go to his voice, at the drain",id:"voice",act:!0},{t:"Go to the telephone in the hut",id:"hut",act:!0}],K.sway?K.assist?15:9:0);if(B.grab=null,B.quiet=!1,r==="hut")return await ue("The same two shouts. Exactly the same. Somebody didn\u2019t want me to find Ravi.",3.8),!1;y.slow=y.drain=!0,B.quiet=!0,_e("water",2,1.4),_e("rain",1,1),await ut("drain",3.4),v.breath=2.2,ql(4.05,-2.35,.8)===!1&&Te(4.05,-.35,-2.35,.8),await I(.5),await Js("y_ravi",.6),Ze(.1,.6),await I(1.5);let a=[4.22,-1.78];Qr(...a,0,{y:-2.98,dead:1,shine:1,gain:.3,lit:.8}),pe.it.yaw=Oo(),Ne.bow=Ne.bowTo=.9,v.grab||Te(a[0],-.9,a[1],1.1);let s=async(o,l,c)=>{for(let h=0;h<c;h+=.03)pe.it.y=o+(l-o)*yt(h/c),await I(.03)};return await s(-2.98,-2.82,1.6),await I(.9),ge([10,40,20]),Ne.bow=Ne.bowTo=-1.05,U("inhale",{via:"head",g:.9}),Nt(.5,.1),U("heart",{via:"head",g:.8}),await s(-2.82,-2.89,1.3),fb("From the water"),await I(1.6),(async()=>{for(let o=0;o<.62&&B.on;o+=.03){let l=yt(_i(1,o/.5));Zn(.35+.9*l,0,Y.now),v.extra.set((a[0]-v.p.x)*.55*l*l,-1.55*l*l,(a[1]-v.p.z)*.55*l*l),await I(.03)}})(),U("grip",{via:"head",g:1.4}),U("mud1",{via:"head",g:1.2}),ge([80,40,200]),v.jolt=K.sway?1:.2,K.sway&&(v.shake=.6),v.grab||Te(pe.it.x,-.6,pe.it.z,.3),await I(.5),await et(1,.09),Zn(0),v.extra.set(0,0,0),Xl(!1),pe.it.on=!1,_e("water",2.4,.1),Ze(.25,.2),Nt(.1,1),await ue("The same two shouts. Exactly the same. He didn\u2019t want me to find Ravi.",3.8),await ue("I pulled myself out by what was left of the plank. I don\u2019t know how long it took.",3.6),B.step=5,B.going=!1,Xt("lost"),Xl(!1),ms(ph),_e("water",1.1,1),v.breath=1.8,Ze(.5,1),await et(0,1),await ue("The torch was gone. If nobody found Ravi, Rahim could keep his place.",4),!0}function tf(n=.6,e=2.2){U("mud"+(B.foot2=((B.foot2||0)+1)%3),{at:[v.p.x-e,.05,v.p.z-.25],g:n,ref:1.6})}async function zR(){B.beside=!0,Ze(.35,.8),B.quiet=!0;let n=[Mn(v.yaw+v.ox),ui(v.yaw+v.ox)],e=(o,l=0)=>[v.p.x-n[0]*o+n[1]*l,v.p.z-n[1]*o-n[0]*l];tf(1,.7),await I(.55),M.beamTo=.05,Ze(0,.1),_e("water",.1,.2),U("grip",{at:[...e(.3)].toSpliced(1,0,1.2),g:1.1}),ge([40,30,90]),v.jolt=K.sway?.6:.15,v.breath=2.8,tt("(A wet hand closes over the torch.)","",2.6,0);let[t,i]=e(.47,.04);Qr(t,i,0,{dead:1,shine:1,gain:.22,lit:.95}),pe.it.yaw=Oo(),v.grab||(v.ox*=.2,Te(t,1.47,i,.3)),Ne.bow=Ne.bowTo=.05,b.stay=!0,U("inhale",{via:"head",g:1}),await I(1.7),fb(),await I(1.5);let r=B.grab={},a=()=>B.grab===r;K.sway&&I(7).then(()=>{a()&&yi("still")});let s=await In([{t:"Pull the torch away",id:"pull",act:!0},{t:"Don\u2019t move",id:"still",act:!0}]);B.grab=null,s==="pull"?(v.jolt=.7,U("cloth",{via:"head",g:1.2,rate:1.3}),M.beamTo=M.beam=1.1,pe.it.gain=.34,Nt(.5,.05),U("heart",{via:"head",g:.8}),ge([60,40,140]),K.sway&&(v.shake=.4),v.grab||Te(pe.it.x,1.46,pe.it.z,.2),await I(1.9),M.beamTo=.05,U("grip",{via:"head",g:.9}),Nt(.12,.6),pe.it.gain=.22,await ue("He only held on harder.",2.2)):(U("drip",{via:"head",g:.9}),await I(1.2),tt("(His hand is shaking.)","",2.6,2),Nt(.1,1),await I(2.4))}var ph={moon:.085,spill:.015,amb:.28},Om=.02,FR={inside:[[-.74,-2.97],[-.38,-2.26],[-.04,-1.59],[.23,-1.06]],lost:[[-.37,-1.33],[-.55,-2.11],[-.72,-2.84],[-.86,-3.42]]},ef=null;function Vm(n){if(!ef){if(!n)return;ef=new Wt;let e=l=>{let c=Mn(l*127.1)*43758.5;return c-Math.floor(c)},t=[],i=[],r=[],a=[],s=[];for(let l=0;l<150;l++){let c=l%2?.09:-.09,h=e(l),f=_i(1,h+.04+.1*e(l+40)),u=.002+.006*e(l+80)**2,p=c+.03*(e(l+120)-.5),d=t.length/3,w=4;for(let m=0;m<=w;m++){let g=h+(f-h)*m/w,S=u*Mn(ur*(m+.25)/(w+.5));for(let P of[-1,1])t.push(.46+(an.x+.25-.46)*g+.05*Mn(g*9)+p+P*S,.02+2e-4*l/9,.92+(an.z+.15-.92)*g),i.push(0,1,0),r.push(P,g),a.push(20-10*g,4+2*g,3+g,255);if(m<w){let P=d+m*2;s.push(P,P+1,P+2,P+1,P+3,P+2)}}}let o=new Ye(Xn(new Float32Array(t),new Float32Array(i),new Float32Array(r),new Uint8Array(a),new Uint16Array(s)),pn({vcol:!0,live:1}));ei(o.material),o.material.uniforms.gain.value=.5,o.frustumCulled=!1,o.layers.set(1),ef.add(o),Xe.add(ef)}ef.visible=!!n}var jr=null;function Hm(n){if(!jr){if(!n)return;jr=new Wt;let e=nn([[0,0,-.16],[0,0,0]],.017,[34,42,30],12),t=nn([[0,0,0],[0,0,.045]],.026,[30,36,28],14),i=new Ye(new wc(.021,.021,.004,18).rotateX(ur/2).translate(0,0,.047),Ln("void main(){o=vec4(1.,.93,.74,1.);}"));jr.add(e,t,i),jr.traverse(r=>{r.layers.set(1),r.frustumCulled=!1,r.material&&r!==i&&ei(r.material)}),Xe.add(jr)}jr.visible=!!n}async function tb(){if(!y.slow){B.beside=!0,Ze(.35,.8),Vm(!0),Nn(""),Yl(!0),await ut("inside",2.3),await I(.3),await ue("The phone was off the hook. There was nobody under it.",3),await Js("y_ravi",.6),B.quiet=!0;let n=[.02,-1.02];Qr(...n,0,{dead:1,shine:1,gain:.3,lit:1}),pe.it.yaw=Oo(),Ne.bow=Ne.bowTo=.1,v.grab||Te(.34,.02,.55,1.3,!0),await I(.9),await ue("Drag marks. From the phone, out to the mud.",2.4),Ze(.1,1),_e("water",.2,1),v.grab||Te(n[0]+.02,.1,n[1]+.1,1.25,!0),await I(1.9),ge([14,300,14]),await I(.5);let e=W(n[0]-v.p.x,0,n[1]-v.p.z).normalize(),t=[v.p.x+e.x*.5,v.p.z+e.z*.5];Qr(...t,0,{dead:1,shine:1,gain:.24,lit:.95}),pe.it.yaw=Oo(),M.beamTo=.05,U("grip",{via:"head",g:1.3}),U("inhale",{via:"head",g:1}),Ze(0,.05),Nt(.5,.05),U("heart",{via:"head",g:.8}),ge([40,30,90]),v.jolt=K.sway?.7:.15,v.breath=2.8,v.grab||(v.ox=v.ox%(2*ur),Te(t[0],1.47,t[1],2.2,!0)),tt("(A wet hand closes over the torch.)","",2.2,0),await I(2.2),U("torch",{via:"head",g:1}),Xl(!1),M.beam=0,ms(ph),Yl(!1),Nn("slump"),pe.it.gain=Om,Nt(.14,.6),await I(.5),U("thump",{via:"head",g:1}),U("cloth",{via:"head",g:1}),v.jolt=K.sway?.8:.1,ge([60,30,60]),await et(1,.12),pe.it.on=!1,v.glance=null,v.ox=Ia(-(1.5-v.p.x),-(.9-v.p.z))-v.yaw,v.oy=.05,await ue("He had my torch, and he\u2019d hidden Ravi. If nobody found Ravi, he could keep his place.",4.4),await et(0,.5)}for(let n of[()=>OR(y.slow?"lost":"inside"),HR,GR,WR])B.on&&!B.lost&&await n();B.on&&B.lost&&await BR()}async function OR(n){let e=FR[n],t=K.assist?1.8:1,i=-1,r=Y.now+1.6,a=0,s=null,o=0;y.slow&&(Yl(!1),Nn("slump")),Ze(.35,1),_e("zinc",n==="inside"?.25:.1,.8),_e("rain",1,.8),B.listen=!0,B.tapped=!1,v.breath=2;let l=()=>{let h=Ia(-(an.x-v.p.x),-(an.z-v.p.z))-v.yaw-v.ox;return Ia(Mn(h),ui(h))},c={front:"Somebody is breathing, low down in front of you. Tap to crawl there",left:"Somebody is breathing, on your left. Turn to it",right:"Somebody is breathing, on your right. Turn to it",back:"Somebody is breathing, behind you. Turn round"};for(;B.on;){await I(.04);let h=l(),f=Fm(h)<(s==="front"?.42:.34)?"front":Fm(h)>2.2?"back":h>0?"left":"right";if(Y.now>a&&(a=Y.now+(o?4:2.9),U("sleep1",{at:[an.x,.35,an.z],g:2.6,ref:1.2,roll:.8,rate:o?.98:1.25})),f!==s&&(s=f,on(c[f],f==="front"?W(an.x,.45,an.z):null,{first:.1,words:0}),f==="front"&&ge(12)),B.tapped){if(B.tapped=!1,f==="front")break;ge(6),y1()}if(Y.now>r){let u=K.sway?4:2,p=i<u;if(p&&i++,i===4){if(o=1,await VR(n),!B.on||B.lost)return;i=0,s=null,B.listen=!0,r=Y.now+4,v.grab||Te(an.x,.6,an.z,.8,!0);continue}r=Y.now+(i===0?4.2:3.6)*t;let[d,w]=e[_i(i,3)];U("mud"+i%3,{at:[d,.05,w],g:1.2,ref:1.4}),Qr(d,w,0,{dead:1,shine:1,gain:Om}),pe.it.yaw=Oo(),Ne.bow=Ne.bowTo=.12,p&&!ql(d,w,.5)&&tt(["(A wet step, behind you.)","(Another one. Nearer.)","(Nearer.)","(Right behind you.)"][_i(3,i)],"",2,0),I(.35).then(()=>{B.listen&&(pe.it.gain=.46,Fo(1.5+.2*i),ge(18),Nt(.1+.1*i,.4),I(.55).then(()=>{B.listen&&(pe.it.gain=Om)}))})}}B.listen=!1,ct()}function Bm(){return K.sway?(y.slow=!0,B.fails=(B.fails||0)+1,B.lost=B.fails>1):!1}async function BR(){y.late=y.lost=!0,ct(),B.listen=B.feel=B.keep=B.held=!1,B.tear=B.grab=y.gag=null,Zn(0),v.extra.set(0,0,0),v.rollTo=0,Cn(),pe.it.on=!1,b.stay=!1,wi(),Hm(!1),Vm(!1),Yl(!1),Nn("slump"),ob(),M.cold=!0,mi(lt.mesh.material),ms(),Xl(!0),M.beam=M.beamTo=0,B.found=B.beside=!0,B.quiet=!1,Oe.on=!1,Ze(0,.2),Nt(0,.5),_e("zinc",.9,2),_e("water",.4,1),_e("rain",1,1),Xt("within"),v.breath=1.2,b.point=cn(.42,.44,1.02),M.medicAt.copy(cn(1.6,1.7,-2.4)),M.medicAim.copy(cn(.42,.3,1)),await I(1.6),await ue("When I opened my eyes, they\u2019d carried Ravi in, out of the rain.",3.6),Ay(),M.medicOn=.35,M.beamTo=.62,await et(0,1.4),Ze(.8,1),await I(1.2),await ut("kneel",1.7),await db()}async function VR(n){B.listen=!1,ct();let e=Bm(),t=[Mn(v.yaw+v.ox),ui(v.yaw+v.ox)],i=[v.p.x-t[0]*.46,v.p.z-t[1]*.46];Qr(...i,0,{dead:1,shine:1,gain:.5}),pe.it.yaw=Oo(),Fo(1.8),U("grip",{via:"head",g:1.4}),U("inhale",{via:"head",g:1}),Nt(.5,.05),ge([80,40,200]),v.jolt=K.sway?1:.2,v.grab||Te(i[0],1.47,i[1],2.4,!0);for(let r=0;r<.9;r+=.03)Zn(_i(1,r*2.4),0,Y.now),await I(.03);await et(1,.35),Zn(0),pe.it.on=!1,Nt(.1,1),await ue(e?"I couldn\u2019t breathe.":"I couldn\u2019t breathe. I don\u2019t know how long I was on the floor.",e?2:3.6),!e&&(await ue("Ravi was still breathing. Slower now.",2.6),Xt(n),await et(0,.9))}async function HR(){let n=[-.42,-2.27],e=W(-.17,.78,-2.27);if(pe.it.on=!1,U("cloth",{via:"head",g:.8}),Ze(.3,.8),await ut("kneel",2.1),await I(.3),B.feel=!0,B.tapped=!1,on("Tap to feel for his hand",null,{words:.2}),await Ge(()=>B.tapped||!B.on,14),B.feel=!1,ct(),!B.on)return;let t=0;xn(()=>({at:e.clone().lerp(v.p,.3*t).add(W(0,.012*Mn(Y.now*23)*(B.tear?1:0),0)),up:W(0,1,.2),sx:.2,sy:-.44,sz:-.08}),"grip","m"),await I(.5),U("grip",{via:"head",g:.5}),ge(20),Ze(.15,.8),_e("rain",.5,.8),await ue("His hand was cold.",2.3),Qr(...n,0,{y:-.62,dead:1,shine:1,gain:Om}),pe.it.yaw=Oo(),Ne.bow=Ne.bowTo=.05;let i=e.clone().sub(W(n[0],.7,n[1])),r=ui(pe.it.yaw),a=Mn(pe.it.yaw);Ne.aim.set(i.x*r-i.z*a,i.y,i.x*a+i.z*r).normalize(),Ne.arm=Ne.armTo=1,await I(.35),pe.it.gain=.55,Fo(2.2);for(let l=1;l<9;l++)I(l*.62).then(()=>{(B.tear||l<4)&&(b.flash=Wl(b.flash,.5+af()*.5))});ms({...ph,moon:.5}),U("inhale",{via:"head",g:1}),U("heart",{via:"head",g:.9}),Nt(.5,.05),ge([80,40,200]),v.jolt=K.sway?.8:.2,v.grab||Te(n[0],.86,n[1],2.2,!0),await I(.9),U("a_came",{at:[n[0],.85,n[1]],g:1.6,ref:.7}),tt("You said he\u2019s here. So I came.","Rahim",3,0);let s=B.tear={hits:0,need:3,slip:0,start:Y.now},o=K.assist?9:14;if(on(K.assist?"Tap again and again to get your hand back":"Swipe hard, again and again, to get your hand back",null,{words:.5}),await Ge(()=>(t=s.slip,s.slip*=.94,v.extra.set(-.1*_i(1,(Y.now-s.start)/6),0,0),s.hits>=s.need||Y.now-s.start>o||!B.on)),B.on&&s.hits<s.need&&K.sway){if(B.tear=null,ct(),Bm(),Zn(1,0,Y.now),U("grip",{via:"head",g:1.4}),ge([80,40,200]),await et(1,.3),Zn(0),Cn(),v.extra.set(0,0,0),pe.it.on=!1,Ne.arm=Ne.armTo=0,ms(ph),Nt(.12,.6),_e("rain",1,.6),await ue("He wouldn\u2019t let go.",2.2),B.lost)return;await ue("Ravi was still breathing. Slower now.",2.6),await et(0,.6);return}B.tear=null,B.calm=Y.now+1.9,ct(),U("cloth",{via:"head",g:1.3,rate:1.5}),U("gasp",{via:"head",g:1}),ge(40),v.extra.set(0,0,0),t=1.5,await I(.18),Cn(),Nt(.12,.6),pe.it.gain=.1,ms(ph),await I(.12),pe.it.on=!1,Ne.arm=Ne.armTo=0,_e("rain",1,.6),await I(.9)}async function GR(){let e=K.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand",t=K.sway?1:.35;ms({...ph,moon:.4,amb:.7}),Fo(1),v.grab||Te(an.x,.5,an.z,1.4,!0),B.keep=!0,B.held=!1,on(e,Zs,{first:.1,words:.5});let i=0,r=!1,a=0,s=0,o=0,l=Y.now,c=Y.now,h=0,f=!0,u=()=>xn(()=>({at:Zs(),up:W(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),p=()=>{let A=v.yaw+v.ox,E=[-Mn(A),-ui(A)],x=[ui(A),-Mn(A)],T=innerWidth>innerHeight?.24:.15;Qr(v.p.x+E[0]*.5-x[0]*T,v.p.z+E[1]*.5-x[1]*T,0,{y:v.p.y-1.6,dead:1,shine:1,gain:.42}),pe.it.yaw=Oo(),Ne.bow=Ne.bowTo=0,U("inhale",{via:"head",g:.9}),I(.62).then(()=>{pe.it.on=!1})};for(;i<7.2&&B.on;){await I(.03);let A=Y.now,E=_i(.1,A-l);if(l=A,f&&K.sway&&A-c>(K.assist?16:9)&&(f=!1,a=.3),x1(i/7.2),B.held)r||(r=!0,u(),ct(),ge(16),U("cloth",{via:"head",g:.5}),f&&(f=!1,await ue("This one was warm.",1.7),l=Y.now,Js("y_call",.1))),i+=E,a=Wl(.05*_i(1,i),a-E*.3),i>[1.5,3.2,4.7,5.9][s]&&(s++,a=_i(.42,a+.24),U("grip",{via:"head",g:1.2}),U("cloth",{via:"head",g:1.2}),U("heart",{via:"head",g:.9}),ge([50,30,90]),v.jolt=K.sway?.6:.1,K.sway&&(v.shake=.5),Nt(.16+.07*s,.1),Fo(1.2),v.rollTo=K.sway?.05*(s%2?1:-.6):0,s===1?tt("(Somebody has you by the shoulder.)","",2.2,0):p()),i>3.6&&!o&&(o=1,U("a_nobody",{via:"head",g:1.1}),tt("Nobody came back for me.","Next to your ear",2.6,0));else{if(r&&(r=!1,Cn(),ge(10),on(K.assist?e:"Don\u2019t let go. Press and hold Ravi\u2019s hand",Zs,{first:0,words:0})),!f&&(a+=E*.42*t,A-h>5&&(h=A,tt("(He\u2019s dragging you away.)","",2.2,0),U("drag",{via:"head",g:1})),a>.95)){if(U("grip",{via:"head",g:1.3}),await et(1,.2),a=.1,i=Wl(0,i-2),v.extra.set(0,0,0),Zn(0),B.drags=(B.drags||0)+1,B.drags%2===0&&(Bm(),B.lost))break;await ue(B.drags===2?"I crawled back to him. He was breathing slower.":"I crawled back to him.",2),await et(0,.3),on(e,Zs,{first:0,words:0}),l=Y.now}!K.sway&&A-c>40&&(B.held=!0)}v.extra.set(a*t,.1*a*t,-.12*a*t),f||Zn(.56+.34*_i(1,a*2),0,Y.now)}if(x1(null),v.rollTo=0,!B.on||B.lost){Zn(0),v.extra.set(0,0,0);return}let d=[-5.6,1.5,-5.2];Object.assign(Oe,{on:!0,x:d[0],y:1.45,z:d[2]}),Oe.k=0,ir(d[0],d[2],{aim:W(-1,.8,-2.6),wet:!0,lit:1,pace:2.1,onStep:(A,E)=>U("mud"+(B.foot2=((B.foot2||0)+1)%3),{at:[A,.05,E],g:.8})}),B.held=!0;let w=.6,m=!1,g=!1;(async()=>{for(;!g;){if(w+=((m?1:.55)-w)*.06,Zn(w,0,Y.now),y.gag){w=1;break}await I(.03)}})(),v.grab||Te(-2.4,1.1,-3.4,1.3,!0),await St("s_there",d,.05,{g:3,ref:3}),B.keep=!1,ct(),m=!0,U("inhale",{via:"head",g:1}),U("heart",{via:"head",g:.9});let S=B.grab={},P=K.sway?K.assist?11:5:0;P&&I(P).then(()=>{B.grab===S&&yi("shut")});let _=await In([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"sure",act:!0}],P);if(B.grab=null,_==="shut"){let A=y.gag={k:1,slip:0,hits:0,need:2,start:Y.now,t:Y.now,limit:30};U("grip",{via:"head",g:1.4}),ge([60,30,120]),tt("(His hand closes over your mouth.)","",2.4,0),on(K.assist?"Tap again and again to pull it off":"Swipe hard, again and again, to pull it off",null,{words:.4}),await Ge(()=>A.hits>=A.need||Y.now-A.start>(K.assist?20:13)||!B.on);let E=A.hits>=A.need;if(y.gag=null,ct(),!E&&(Bm(),B.lost)){g=!0,await et(1,.4),await ue("I couldn\u2019t breathe.",2);return}U("gasp",{via:"head",g:1})}Object.assign(st.sure,{p:st.kneel.p,at:st.kneel.at}),v.at="sure",g=!0;for(let A=w;A>.5;A-=.08)Zn(A,1,Y.now),await I(.03);await Js("y_here",.15),ri([-1.98,-3.42]),await ue("This time I was sure.",2.4)}async function WR(){let n=[-1.98,1.52,-3.42];v.grab||Te(be.x,1.35,be.z,1.2),await Ge(()=>nf(be.x-n[0],be.z-n[2])<.25,3),Oe.x=n[0],Oe.z=n[2],await St("s_back",n,.3,{g:1.9}),U("cloth",{via:"head",g:.8}),tt("(The hand lets go.)","",2,2),Nt(0,2),Ze(.6,1.4);for(let l=.5;l>0;l-=.03)Zn(l,1,Y.now),v.extra.multiplyScalar(.86),await I(.03);Zn(0),v.extra.set(0,0,0),await I(.5);let e=W(be.x,1.6,be.z),t=W(v.p.x-e.x,0,v.p.z-e.z).normalize();v.grab||Te(e.x,1.56,e.z,1.6,!0),Oe.on=!1,U("clack",{at:n,g:.5}),M.beamAt.copy(e).addScaledVector(t,.52).setY(.88),M.beamAim.copy(e),M.beamTo=.9,be.face=W(v.p.x,1.2,v.p.z),await ue("He turned his torch on his own face, so I could see it was him.",3.2),M.beamTo=0,Cn(),be.face=null,b.point=cn(.43,.5,1.05),M.medicAt.copy(cn(1.6,1.7,-2.4)),M.medicAim.copy(cn(.42,.3,1)),M.medicOn=.07,Ay(),v.grab||Te(an.x-.1,.8,an.z-.05,1.5,!0),await I(2.4);let i=[-2.1,-2.66],r=cn(.6,.3,.66);Qr(...i,0,{dead:.6,shine:.35,gain:.62}),pe.it.yaw=Ia(r.x-i[0],r.z-i[1]),Ne.bow=Ne.bowTo=.45,lb(r),Ne.arm=Ne.armTo=.8,wi();let a=ui(pe.it.yaw),s=Mn(pe.it.yaw),o=Ne.aim.clone().multiplyScalar(.585).add(W(.185,1.345,.02));Hm(!0),jr.position.set(i[0]+o.x*a+o.z*s,o.y,i[1]-o.x*s+o.z*a),jr.lookAt(r),M.beamAt.copy(jr.position).setY(.88),M.beamAim.copy(r),Object.assign(Oe,{on:!0,x:jr.position.x,y:jr.position.y,z:jr.position.z}),U("torch",{at:[i[0],1.1,i[1]],g:1.2}),M.beam=.3,M.beamTo=1,ge(14),await I(1.7),await ue("He held my torch, so the medic could see.",3),Qt.up=-.95,Qt.turn=-.5,await ue("The medic looked up at him, once. Then he went back to work.",1.5),Qt.up=Qt.turn=0,await I(1.5),B.found=!0,B.beside=!0}var fb=(n="Next to your ear")=>{U("a_cold",{via:"head",g:1.1}),tt("It\u2019s so cold.",n,2.4,0)};async function qR(){let n=[v.p.x+1.55,1.52,v.p.z-1.15],e=[pe.it.x,pe.it.z];Object.assign(Oe,{on:!0,x:n[0]+2.2,y:1.45,z:n[2]-1.4}),Oe.k=0,ir(n[0]+1.9,n[2]-1.2,{aim:W(e[0],1,e[1]),wet:!0,lit:1.15,pace:1.5,onStep:(t,i)=>U("mud"+(B.foot2=((B.foot2||0)+1)%3),{at:[t,.05,i],g:.8})}),ri([n[0],n[2]]),Oe.x=n[0],Oe.z=n[2],await I(.9),await St("s_back",n,.7,{g:1.9}),Nt(0,2),M.beamTo=.9,pe.it.gain=.34,U("cloth",{via:"head",g:.6}),kR(.42,2.8),be.face=W(e[0],1.4,e[1]),v.grab||Te(e[0]+.35,1.44,e[1]-.15,1.2),_y(Ia(n[0]-e[0],n[2]-e[1]),1.8),(async()=>{for(let t=0;t<20;t++)pe.it.x+=.022,pe.it.z+=.012,await I(.05)})(),await I(1.6),v.grab||Te(n[0],1.55,n[2],1.2),await I(.7),await ue("I looked at his face first. It was really him.",2.8),Ze(.6,1),Nn("slump"),Yl(!1),be.face=null,await _y(Ia(an.x-pe.it.x,an.z-pe.it.z)-(y.late?1.35:.35),1.4),lb(an),Ne.armTo=1,U("cloth",{at:[pe.it.x,1.2,pe.it.z],g:.9}),ge([12,60,24]),v.grab||Te(...y.late?[.1,1.05,-2.6]:[pe.it.x-.1,1.22,pe.it.z+.22],.7),await I(2.9),B.quiet=!1,on("Shine the torch where he\u2019s pointing",null,{words:.8,secs:7}),await Ge(()=>ql(an.x,an.z,.95),6),ql(an.x,an.z,.95)||Te(an.x,.62,an.z,1),await I(.8),ct()}async function nb(){B.see=!0,B.tapped=!1,v.breath=1.6,y.late||(await Js("y_call",.1),await ue("He\u2019d crawled out to meet our lights, and blacked out. I\u2019d walked right past him.",3.8)),on("Tap to go to him",W(an.x,.72,an.z),{words:1.2}),await Ge(()=>B.tapped,9),B.see=!1,ct(),Ne.armTo=0,await I(.9),y.late&&await ut("within",1.5),Ze(.8,1),_e("zinc",y.late?.9:.3,1),_e("water",.4,1),B.found=!0,b.point=cn(.42,.44,1.02),Object.assign(Oe,{on:!1}),wi(),M.medicAt.copy(cn(1.6,1.7,-2.4)),M.medicAim.copy(cn(.42,.3,1)),M.medicOn=.35,M.beamTo=.62,await ut("kneel",1.7),Ay(),y.late&&await ue("Ravi was slumped under the phone.",2.6),await db()}async function db(){B.take=!0,B.tapped=!1,on("Tap his hand to take it",Zs,{words:1.6}),await Ge(()=>B.tapped,14),B.take=!1,ct(),U("cloth",{via:"head",g:.5}),xn(()=>({at:Zs(),up:W(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),ge(16),await I(1)}async function Ay(){let n=cn(1.06,0,1),e=cn(.6,.32,.66);Object.assign(Qt,{mode:"kneel",x:n.x,z:n.z,yaw:Ia(e.x-n.x,e.z-n.z),lit:1.1,up:0,turn:0}),U("mud1",{at:[n.x,.1,n.z],g:1}),U("clack",{at:[n.x,.2,n.z],g:.8,rate:.8}),U("cloth",{at:[e.x,.3,e.z],g:.9,delay:.5}),y.late||fh({x:cn(-.52,0,.35).x,y:.11,z:cn(-.52,0,.35).z,yaw:ur/2}),y.late||tt("(The medic drops down beside his leg.)","",2.6,2)}var Sy=async(n,e=.5,t={})=>{let i=await Wn(n,"Ravi",{at:cn(.44,.62,1).toArray(),g:2,wet:.2,ref:1.2,face:!0,...t},e);M.voice=i,await I(i.len+e),M.voice=null},rf=null;function XR(n){let e=re.ravi_sit.geometry.attributes.position;if(!Um.cig){Um.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),a=e.getZ(t);t>=ib[0]&&t<=ib[1]&&Um.cig.push([t,i,r,a])}}for(let[t,i,r,a]of Um.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,r,a);e.needsUpdate=!0}var Um={},ib=[7448,7475];function mh(n){XR(n);let e=re.ravi_sit;rf||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(rf.p),e.userData.y=rf.y,e.userData.turn=0)}async function YR(){Fo(1.6),await I(.05),mh(!0),Nn("sit"),M.brow=-.4,M.tilt=-.1,M.arm=-.5,M.nod=.25,Cn(),b.point=cn(.43,.55,1.08),ut("face",.7),M.medicAt.copy(cn(1.7,1.5,-1.2)),M.medicAim.copy(cn(.42,.55,1)),M.medicOn=.32,M.beamTo=.55,await I(1.4),M.nod=0,M.smile=.35,await Sy("r_slow",.7),await Js("y_sorry",.6),M.smile=.5,await Sy("r_later",.8),M.smile=.1,await pb(!0),await My(),await zm(!0)}async function ZR(){M.offerAt=cn(.425,.575,.7),Object.assign(de,{on:!0,k:1,open:0,bare:!1,pinch:!1,show:[!1,!1]});let n=0;de.hold=()=>{let e=Ro(n,!0);de.at.copy(e.at).addScaledVector(e.arm,-.018),de.arm.copy(e.arm),de.up.set(0,1,0)},b.point=de.at;for(let e=1;e<=24;e++)n=yt(e/24),await I(.03)}async function JR(){let n=W(60.11,1.04,-.31);Object.assign(de,{on:!0,k:1,open:0,bare:!0,whole:!1,pinch:!0,pull:[-.9,-.9],show:[!1,!1]}),de.arm.set(.92,-.38,-.12).normalize(),de.up.set(.1,.75,.65),de.along=W(-1,.06,0).normalize(),de.at.copy(n),de.hold=null,b.point=de.at,M.beamTo=0,M.medicAt.set(59.87,1.38,.03),M.medicAim.copy(n),M.medicOn=.5,Xt("ridePalm"),mi(lt.mesh.material,3.3,2.3,1.75),de.dim=!0,await et(0,.75),await ue("Ravi\u2019s leg was bandaged. He nudged me with his fist.",3.2),B.open=!0,B.tapped=!1,on("Tap his hand to open it",()=>Gl()[0],{words:1.6}),await Ge(()=>B.tapped,14),B.open=!1,ct(),de.show=[!0,!1];for(let e=1;e<=26;e++)de.open=yt(e/26),await I(.03);if(ge(14),U("tap",{g:.4,rate:1.8}),await ue(y.knows?"He\u2019d kept it.":"This was supposed to be the short one.",2.4),rb(!0),await I(1.6),await ue(y.knows?"Just like he said. Both long.":"Both long. Either way, I\u2019d have gone first.",2.7),!y.knows){await Js("y_broke",.3);let e=await Wn("r_carry","Ravi",{via:"head",wet:.15},.4);await I(e.len+.4)}await et(1,.65),rb(!1),de.show=[!1,!1],Object.assign(de,{on:!1,k:0,bare:!1,pinch:!1,hold:null,open:0}),b.point=null,M.medicOn=M.medic=0,M.beamTo=0,Xt("jeep")}var rb=n=>{if(!n){M.stick=0,Cn();return}M.stick=1,xn(()=>{let e=de.along.clone(),t=W(0,1,0).transformDirection(ie.matrixWorld),i=ie.position.clone().sub(de.head).normalize();return M.at.copy(de.head).addScaledVector(t,-.062).addScaledVector(i,.018),M.base=M.at.clone().addScaledVector(e,-.046),{at:M.base.clone().addScaledVector(e,-.005),up:W(.5,.5,.8).transformDirection(ie.matrixWorld),sx:.2,sy:-.46,sz:-.02}},"pinch","i")};async function pb(n){await ZR(),U("mud0",{at:cn(1.2,.1,-1).toArray(),g:1}),U("clack",{at:cn(1,.2,-.4).toArray(),g:.8,rate:.7,delay:.5}),M.medicOn=.7;let e=[Qt.x,.9,Qt.z],t=async(p,d=.3)=>{Qt.up=-.5,Qt.turn=.5;let w=Qt.voice=await Wn(p,"Medic",{at:e,g:1.9,wet:.4,ref:1.4},d);await I(w.len+d),Qt.voice=null,Qt.up=Qt.turn=0};b.near=.75,B.hold=!n,B.held=!!n;let i=()=>K.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";n||on(i(),()=>Gl()[0],{first:.2,words:.8});let r=0,a=0,s=Y.now,o=!1,l=0,c=0,h=0,f=Y.now,u=()=>xn(()=>({at:de.at.clone().addScaledVector(de.arm,-.05).add(W(0,.035,0)),up:W(0,1,.2),...y.late?{sx:.26,sy:-.42,sz:-.12}:{sx:.12,sy:-.52,sz:-.05}}),"grip","m");for(;r<6.4&&B.on;){await I(.04);let p=Y.now,d=p-s;s=p,B.held?(o||(o=!0,a=p,u(),ct(),M.nod=0,M.brow=.3,ge(14),l=0),r+=d,r>1.2&&c<1&&(c=1,Js("q_sun",.2).then(async()=>{M.smile=.6,await Sy("r_plates",.3),M.smile=.2})),r>2.4&&c<2&&(c=2,U("drag",{at:cn(.6,.1,.5).toArray(),g:1,rate:.9}),tt("(They push the stretcher in beside him.)","",2.4,2)),r>4.6&&c<3&&(c=3,U("drag",{at:cn(.6,.1,.5).toArray(),g:1,rate:.8}))):(o&&(o=!1,Cn(),ge(10),p-a<.7&&!K.assist&&on("Keep holding his hand",()=>Gl()[0],{first:0,words:0})),l+=d,M.nod=_i(.5,l*.22),M.brow=-.6,l>1.6&&p-h>6&&p-f>3&&(h=p,await t("d_hold",.1),s=Y.now,on(i(),()=>Gl()[0],{first:0,words:0})),p-f>26&&(B.held=!0))}ct(),await t("d_lift",.1),v.jolt=.5,U("grip",{at:cn(.5,.4,.8).toArray(),g:.8}),ge([20,40,60]),B.hold=!1,await et(1,.9),Cn(),de.hold=null,de.on=!1,de.k=0,Ro(0),mh(!1),Nn("")}async function My(){let e=-2.45,t=()=>{let s=.8+.012*Mn(Qt.phase*2)*Qt.go;Object.assign(M.litter||={},{x:e,y:s,z:-4.55,yaw:-ur/2}),fh(M.litter),Qt.x=e-1.42,Qt.z=-4.55,be.x=e+1.42,be.z=-4.55};Object.assign(st.outside,{p:[-.75,1.55,-1.75],at:[-2.35,1.02,-4.55]}),M.medicOn=M.medic=0,mh(!1),Nn("carried"),Xt("outside"),Ze(1,.8),_e("zinc",.3,.6),_e("water",.9,.8),Hm(!1),Vm(!1),Qr(-2.75,-4.55-.78,.35,{dead:.42,shine:.14}),Ne.bow=Ne.bowTo=1,Ne.arm=Ne.armTo=0,ir(e+1.42,-4.55,{aim:W(e-4,1.1,-4.55),wet:!0,lit:1.2,torch:!1,yaw:-ur/2,carry:1}),be.up=0,Object.assign(Qt,{mode:"carry",yaw:-ur/2,lit:1.1,was:null}),t(),Object.assign(Oe,{on:!0,x:-9.6,y:1,z:-5.6}),Oe.k=.8,ms({moon:.5}),M.own=!0,M.beamTo=1.15,b.point=null,b.near=0;let i=async(s,o)=>{let l=0,c=Y.now;for(let h=0;h<s/o;){await I(.016);let f=_i(.1,Y.now-c);c=Y.now,h+=f,e-=f*o,t(),h>l&&(l+=.52,U("mud"+(B.foot=((B.foot||0)+1)%3),{at:[e+1.4,.05,-4.55],g:.8}))}};await et(0,1.2),await i(.75,.62),await I(.5),await ue("They had Ravi. Nobody had Rahim.",2.8);let r=[e+1.4,1.55,-4.55];v.grab||Te(-2.45,1.22,-4.55-.4,1.2),be.face=W(pe.it.x,1.4,pe.it.z),await St("s_rahim",r,1.1,{g:2,ref:2.2}),Ne.bowTo=0,await I(1.9),await St("s_together",r,1.1,{g:2,ref:2.2}),be.face=null,v.grab||Te(-3.4,1.1,-4.55,2.4);let a=!1;(async()=>{await I(1.1);for(let s=Y.now,o=0;!a;){await I(.016);let l=_i(.1,Y.now-s);s=Y.now;let c=Ia(Mn(-ur/2-pe.it.yaw),ui(-ur/2-pe.it.yaw));pe.it.yaw+=c*_i(1,l*2.6),!(Fm(c)>.9)&&(pe.it.x-=l*.8,(o+=l)>.55&&(o=0,U("mud1",{at:[pe.it.x,.1,pe.it.z],g:.8})))}})(),I(3.4).then(()=>et(1,1.8)),await i(4.2,.78),a=!0,ju(),Nn(""),M.own=!1,be.carry=0,wi(),await I(.2)}var Yi=null,ab="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function KR(){Yi=new Wt;let n=(d,w,m,g,S=0,P=0)=>(d.position.set(w,m,g),d.rotation.set(P,S,0),d.layers.set(1),d.frustumCulled=!1,Yi.add(d),d);n(new Ye(Jt(7,2.2),Ln(ab+`
    uniform float pass,lx;
    uniform sampler2D tDet;
    void main(){
      vec2 pane=T*vec2(7.,2.2);
      float y=pane.y;
      // Soft, distant gaps in the forest. Near trunks move faster than
      // the far canopy, while the condensation stays on the vinyl.
      vec2 farUV=vec2(pane.x*.88+time*.42,y*.81);
      float leaf=texture(tDet,farUV).r*.45+.28;
      float crown=n(farUV.x*2.)*.55+n(farUV.x*6.+y)*.20+leaf*.25;
      float haze=smoothstep(.41,1.41,y+.48-crown);
      vec3 c=mix(vec3(.002,.003,.004),vec3(.013,.024,.040),haze);
      float track=pane.x+time*4.5;
      for(int i=0;i<2;i++){
        float u=track*(.44+.25*float(i))+y*.07-time*.78;
        float id=floor(u);
        float centre=.25+.5*h(id+7.);
        float line=abs(fract(u)-centre-.078*y*(h(id)-.5));
        float trunk=1.-smoothstep(.018,.064+.085*h(id+3.),line);
        c*=1.-trunk*(.32+.34*float(i));
      }
      vec2 lampPos=vec2((T.x-lx)*7.,y-1.12);
      float radius=length(lampPos);
      float halo=exp(-radius*4.7);
      c+=vec3(1.,.54,.25)*pass*(.65*exp(-radius*21.)+.081*halo);
      float mist=texture(tDet,pane*vec2(.92,.47)).r;
      c*=.95+.10*mist;
      // A few joined trails bend sideways as they run down the window.
      float stream=pane.x*8.+.105*sin(14.*y+pane.x*6.)+.047*sin(38.*y);
      float seed=h(floor(stream));
      float trail=1.-smoothstep(.004,.029,abs(fract(stream)-.5));
      float tip=fract(seed*17.-time*(.09+.19*seed))*1.7+.2;
      float run=trail*step(.63,seed)*smoothstep(tip-.02,tip+.01,y)*exp(-7.*abs(y-tip));
      run*=smoothstep(.3,.65,mist);
      c+=vec3(.024,.039,.057)*run*(.58+halo*pass);
    // Each bead has its own starting height, speed and short, fading tail.
    for(int i=0;i<2;i++){
      vec2 uv=T*vec2(153.,18.)*(1.+.62*float(i));
      uv.x+=.14*sin(uv.y*1.2)+uv.y*.18;
      float col=floor(uv.x);
      uv.y+=h(col+9.)*13.+time*(.14+1.35*pow(h(col+2.),4.));
      float id=col+mod(floor(uv.y),61.)*173.;
      vec2 d=fract(uv)-vec2(.21+.58*h(id),.12+.55*h(id+18.));
      float size=.025+.112*h(id+2.);
      float bead=length(d*vec2(1.,2.5))/size;
      float tail=exp(-abs(d.x)*27.-abs(d.y)*6.)*step(0.,d.y);
      float rim=smoothstep(.38,.85,bead)*(1.-smoothstep(.85,1.22,bead));
      c+=vec3(.014,.020,.027)*(.65+2.4*pass)*(.26*tail+rim*(.23+.7*step(d.y,0.)))*step(.51,h(id+5.));
    }
      c+=vec3(.10,.14,.22)*flash;
      o=vec4(grade(c),1.);
    }`,{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e={value:0},t={value:.5},i={value:0};Yi.view=Yi.children[0].material,Yi.view.uniforms.pass=e,Yi.view.uniforms.lx=t;let r=new Map;function a(d,w,m,g,S,P=0,_=0,A=0){d.index&&(d=d.toNonIndexed()),d.rotateX(P).rotateY(_).rotateZ(A).translate(m,g,S),r.has(w)||r.set(w,[]),r.get(w).push(d)}let s=(d,w,m,g,S,P,_,A=.005,E=0,x=0)=>a(new km(S,P,_,2,A),d,w,m,g,E,0,x),o=(d,w,m,g,S,P=0,_=0)=>a(new wc(g,g,S,12),"steel",d,w,m,P,0,_),l=Math.PI/2,c=Jt(3.8,2.4,40,16),h=c.attributes.position;for(let d=0;d<h.count;d++){let w=h.getX(d),m=h.getY(d);h.setZ(d,.048*Math.cos((w+.06)*5.8)+.008*Math.sin(33*w+3*m)-.064*m*m)}c.computeVertexNormals(),n(new Ye(c,Ln(`
    uniform sampler2D tDet;
    uniform float pass;
    void main(){
      float fold=texture(tDet,O.xy*vec2(1.7,.34)).r;
      vec3 base=vec3(.013,.016,.011)*(.5+fold)*(.86+N.z*.4);
      o=vec4(grade(base*(.27+.58*pass)),1.);
    }`,{pass:e})),0,1.99,-.9,0,-l),s("canvas",0,1.9,-1.84,3.8,.39,.075,.032),s("canvas",0,.71,-1.84,3.8,.65,.072,.03);for(let d of[1.025,1.717])s("binding",0,d,-1.792,3.8,.042,.024),o(0,d+(d>1.5?.08:-.07),-1.74,.025,3.8,0,l);for(let d of[-1.55,-.48,.6,1.68]){s("canvas",d,1.38,-1.84,.132,.84,.08,.028);for(let m of[-1,1])s("binding",d+m*.058,1.37,-1.79,.022,.68,.015);o(d,1.28,-1.714,.026,1.06,-.09),o(d,1.87,-1.57,.026,.34,1.01),o(d,1.93,-.63,.026,1.65,l);for(let m of[1.08,1.65])s("web",d,m,-1.7,.093,.058,.087,.013),o(d,m,-1.65,.011,.012,l);let w=d+.158;s("web",w,1.84,-1.68,.048,.26,.024,.006,.15),s("steel",w,1.737,-1.64,.065,.048,.016),s("web",w-.009,1.668,-1.62,.043,.153,.014,.004,.22,-.13),o(w-.014,1.62,-1.596,.006,.009,l)}s("paint",0,.4,-1.47,3.65,.4,.5,.036);for(let d=-3;d<=3;d++){let w=.05+d*.46;s("seat",w,.628,-1.46,.458,.127,.53,.047),s("seat",w,.839,-1.625,.458,.308,.128,.048,-.14),s("binding",w,.653,-1.201,.404,.009,.011);for(let m of[.78,.88])s("binding",w,m,-1.56-(m-.84)*.14,.366,.006,.009);for(let m of[-1,1])o(w+m*.16,.555,-1.218,.012,.02,l)}for(let d of[-1,1]){o(0,.6+d*.14,-.5-d*.277,.018,3.4,0,l);for(let w of[-.18,.18])o(w,.6+d*.14,-.5-d*.277,.024,.055,0,l)}let f={steel:[.039,.045,.042],paint:[.037,.044,.033],canvas:[.057,.061,.037],binding:[.012,.014,.011],web:[.092,.084,.052],seat:[.028,.033,.025]};for(let[d,w]of r){let m=Ln(`
      uniform sampler2D tDet;
      uniform float pass,lx,wetk;
      void main(){
        vec3 n=normalize(N), v=normalize(eye-P);
        vec2 uv=O.xy+vec2(.31,.79)*O.z;
        vec4 grain=texture(tDet,uv*7.);
        float wear=texture(tDet,uv*1.2).r;
        vec3 base=vec3(${f[d].join(",")});
        float gloss=${d==="steel"?"1.0":d==="seat"?".46":".11"};
        float sweep=exp(-2.4*abs(O.x-(lx-.5)*4.));
        vec3 key=normalize(vec3((lx-.5)*3.-O.x,1.56-O.y,-1.05-O.z));
        vec3 fill=normalize(vec3(-.72,.56,.38));
        vec3 light=vec3(.10,.15,.215)*(.31+.69*max(0.,dot(n,fill)));
        light+=vec3(1.,.61,.28)*pass*(.08+.86*sweep)*(.24+.76*max(0.,dot(n,key)));
        float edge=pow(1.-abs(dot(v,n)),3.);
        float spec=pow(max(0.,dot(n,normalize(v+key))),32.);
        vec3 c=base*light*(.51+.59*wear+.4*grain.g);
        c+=gloss*(vec3(.012,.022,.037)*edge+vec3(.14,.091,.042)*pass*spec);
        // Long soft reflections of the side windows across curved metal.
        vec3 rv=reflect(-v,n);
        float strip=1.-smoothstep(.07,.23,abs(rv.y-.16+.06*O.y));
        float bevel=smoothstep(.42,.98,abs(rv.x));
        c+=gloss*bevel*strip*vec3(.034,.062,.102)*(.6+.7*wear);
        c+=base*vec3(.13,.072,.037)*pass*sweep*(.3+.7*edge);
        #ifdef SEAT
          // Water pools only on the horizontal cushion. The upright vinyl
          // stays dark, with narrow runs leading down to the crease.
          vec2 q=O.xz-vec2(.05,-1.425);
          float top=smoothstep(.46,.88,n.y)*smoothstep(.64,.68,O.y);
          float bank=length(q*vec2(5.4,6.6))+.08*sin(q.x*65.+q.y*19.)+.12*(wear-.5);
          float pool=top*(1.-smoothstep(.88,1.02,bank));
          float damp=(1.-smoothstep(.38,.99,length(vec2(q.x*5.4,(O.y-.73)*5.1))));
          float drip=texture(tDet,O.xy*vec2(3.4,.14)).r;
          damp*=smoothstep(.41,.65,drip)*step(O.z,-1.5);
          float shadow=(1.-wetk)*exp(-dot(q,q)*17.);
          c*=.72+.28*smoothstep(.69,.98,O.y);
          c*=1.-.76*shadow;
          c*=1.-wetk*(.54*pool+.31*damp);
          float glint=exp(-abs(q.x-(lx-.5)*.78+.025*(grain.b-.5))*31.);
          float shine=.33+.45*grain.r+.22*wear;
          float reflection=exp(-abs(q.x+.04+.008*sin(121.*q.y+grain.r))*36.);
          vec3 lightOnWater=vec3(.011,.019,.030)*(.15+.6*shine+reflection*shine)
            +vec3(.11,.085,.056)*glint*pass;
          c+=wetk*(pool+.12*damp)*lightOnWater;
        #endif
        o=vec4(grade(c),1.);
      }`,{pass:e,lx:t,wetk:i});d==="seat"&&(m.defines.SEAT=1),n(new Ye(Y_(w),m),0,0,0)}let u=Jt(3.4,.62,54,24),p=u.attributes.position;for(let d=0;d<p.count;d++){let w=p.getX(d),m=p.getY(d);p.setZ(d,(1-(m/.31)**2)*(-.036+.006*Math.sin(51*w+4*m)))}n(new Ye(u,Ln(ab+`
    uniform float pass;
    void main(){
      float edge=min(T.y,1.-T.y);
      float seam=1.-smoothstep(.002,.005,abs(edge-.062));
      float thread=step(.37,fract(T.x*285.));
      float fold=n(48.*T.x+2.*sin(6.*T.y)+n(15.*T.y));
      float weave=.84+.16*h(floor(T.x*1100.)+153.*floor(T.y*240.));
      float sag=smoothstep(0.,.30,edge);
      float strap=abs(abs(T.x-.5)-.048);
      vec3 canvas=vec3(.034,.04,.026)*(.42+.58*sag)*(.5+.55*fold)*weave;
      canvas*=1.+seam*(thread-.44);
      vec3 webbing=vec3(.011,.014,.009)*(.75+.3*thread+.4*smoothstep(.006,.008,strap));
      canvas=mix(webbing,canvas,smoothstep(.008,.009,strap));
      o=vec4(grade(canvas*(.23+1.08*pass)),1.);
    }`,{pass:e})),0,.6,-.5,0,-1.1),Yi.wetk=i,Yi.position.set(60,0,0),Xe.add(Yi)}async function $R(n){for(let e=0;e<n;e++)U("jeep",{via:"head",g:.8}),await I(3.7)}async function zm(n=!1){Yi||KR(),Yi.visible=!0,Ze(.5,.6),_e("zinc",.4,.6),_e("water",0,.6),Xl(!1),M.beam=0,M.expo=2.6,ms({moon:.2,spill:0,amb:.7}),Oe.on=!1,Oe.k=0,wi(),Xt("jeep"),Ne.bow=Ne.bowTo=.15,Qr(60.05,-1.44,.9,{y:-.4,gain:.59,lit:.5});let e=!0,t=!1,i=0;(async()=>{for(;e;)U("jeep",{via:"head",g:.85}),await I(3.6)})(),(async()=>{for(;e;)v.shake=Wl(v.shake,.05+af()*.07),await I(.35+af()*.5)})();let r=s=>{Yi.view.uniforms.pass.value=s},a=async(s=1)=>{for(let o=0;o<=1;o+=.022)i=s*Mn(o*ur)**2,r(i),Yi.view.uniforms.lx.value=-.1+1.2*o,M.beamAt.set(58.7+2.7*o,1.75,-.55),M.beamAim.set(60.05,1.12,-1.42),M.beam=M.beamTo=i*.8,await I(.03);r(0),M.beam=M.beamTo=0};Yi.wetk.value=0,n&&await JR(),await et(0,1.2),ue("Sergeant was driving. He kept looking in the mirror, at the seat across from me.",4),await a(),await I(1.2),_y(1.6,3),await a(),await I(.6),await ue("We drove past our bunk, and the third door, to the medical centre.",2.8),pe.it.on=!1,Yi.wetk.value=1,U("drip",{at:[60,.6,-1.3],g:1}),await a(1.1),U("drip",{at:[60,.6,-1.3],g:1}),await ue("When I looked back at Rahim, his seat was empty. And wet.",3.6),await et(1,1.4),e=!1,Yi.visible=!1,await I(.4)}async function jR(){de.cold=!0,await ue("His hand was cold.",2.2),_e("night",.1,1),await In([{t:"Try to wake Ravi",id:"wakeRavi",act:!0}]),await Js("y_ravi",.6),Qt.work=W(0,.42,.4),Te(Qt.x,1.02,Qt.z,1.1),Qt.up=-.95,Qt.turn=.55,await I(1.3);let n=!0;(async()=>{for(let l=0;n;l+=.03)Qt.turn=.55+.3*Mn(l*4.2)*Wl(0,1-l/2.4),await I(.03)})(),await ue("I looked at the medic. He shook his head.",3.4),n=!1,Qt.up=-.1,Qt.turn=0,ut("kneel",1.2),await I(1),Cn();let e=ay(!0),t=e?e.at.clone():W(.117,.112,1.107),i=e?e.arm.clone():W(.62,.42,.62).normalize(),r=W(0,1,0);r.addScaledVector(i,-r.dot(i)).normalize(),e&&Object.assign(st.other,{p:[t.x-.1,.74,t.z-.46],at:[t.x-.055,t.y-.02,t.z-.05]});let a=ur*.94;if(e){let l=W(...st.other.p).sub(t),c=l.addScaledVector(i,-l.dot(i)).normalize().negate();a=Ia(W(0,0,0).crossVectors(r,c).dot(i),r.dot(c))}let s=l=>{de.arm.copy(i),de.at.copy(t).addScaledVector(i,-.018),de.up.copy(r).applyAxisAngle(i,l)},o=re.ravi_slump.geometry;o.setDrawRange(0,o.parts[1]),Object.assign(de,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),s(0),M.beamTo=.5,ut("other",1.6),await ue("His other hand was shut.",2.6);for(let l=1;l<=26;l++)s(a*yt(l/26)),await I(.03);de.show=[!0,!1],B.open=!0,B.tapped=!1,on("Tap his hand to open it",()=>Gl()[0],{words:1.6}),await Ge(()=>B.tapped,14),B.open=!1,ct();for(let l=1;l<=34;l++)de.open=yt(l/34),await I(.03);ge(14),await I(.8),await ue("His match. It was as long as mine.",3.2),await ue("He never broke one. He wanted me to go first.",4),await et(1,1.8),de.on=!1,de.k=0,ay(!1),o.setDrawRange(0,o.parts[0])}var{random:lf,max:gh,min:of,abs:QR,PI:qm,sin:Zl,cos:eC,atan2:Ey,hypot:tC}=Math,mb=W(0,1,0),Bo=[.2,1,.15],Ke={};async function fi(n,e=.45,t={}){let i=await Wn(n,"Ravi",{at:Ke.voice||Bo,g:2.1,wet:.15,ref:1.2,face:!!M.pose,...t},e);M.voice=i,await I(i.len+e),M.voice=null}var fr=async(n,e=.35)=>{let t=await Wn(n,"You",{via:"head",g:1},e);await I(t.len+e)},yh=(n,e=!0)=>{b.flash=n,I(.1).then(()=>{b.flash=n*.75}),I(.22).then(()=>{b.flash=gh(b.flash,n*.9)}),e&&U("thunder"+(lf()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},yb=n=>{Object.assign(b.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},Ry=()=>Ll(-.068+.03*Ke.k,-.132+.007*Ke.k,-.43);function nC(){let n=()=>(Ke.lit?W(-.42,.9,-.05):W(-.92,.34,-.12)).normalize().transformDirection(ie.matrixWorld);M.stick=1,xn(()=>{let e=M.at.clone().addScaledVector(n(),-.046);return M.base=e,{at:e,up:Ke.lit?W(.75,.55,.35).transformDirection(ie.matrixWorld):W(-.3,1,.2),sx:Ke.lit?.44:.3,sy:Ke.lit?-.56:-.46,sz:Ke.lit?-.12:-.02}},"pinch","i")}var iC=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(a,s){t||!Ke.strike||(i=gh(i,Math.hypot(a-n.x0,s-n.y0)/e),Ke.k=.8-1.65*Dt(i),!r&&i>.18&&(r=!0,U("strike",{at:[.95,.95,.45],g:1,rate:.95+lf()*.1}),ge(10)),i>=1&&(t=!0,Ke.struck=!0))},up(a){if(!(t||!Ke.strike)){if(Ke.k=.8,K.assist&&!a?.cancelled){t=!0,r||U("strike",{at:[.95,.95,.45],g:1}),Ke.struck=!0;return}a?.cancelled||!r||(Ke.tries++,M.flame=.95,ge(12),Ei("Swipe farther across the box",1/0))}}}};So([{id:"strike",when:()=>M.on&&Ke.strike,hit:()=>.001,grab:iC},{id:"draw",when:()=>M.on&&Ke.draw,hit:()=>.001,grab:n=>{let e=a=>{let s=as(a),o=Fs(s);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(Ke.pick>=0||t[i]>86)return Ke.pick<0&&Ei("Touch either red match head",1/0),{move(){},up(){}};Ke.pick=i,sC(i),ge(8),ct();let r=a=>{Ke.pulled=gh(Ke.pulled,a),de.pull[i]=Ke.pulled};return Ke.pulled=0,de.pull[1-i]=0,{move(a,s){Ke.draw&&r(Dt(tC(a-n.x0,s-n.y0)/of(96,innerHeight*.13),0,.98))},async up(a){if(Ke.draw){if(a.cancelled){de.pull[i]=Ke.pulled=0,Ke.pick=-1,Cn(),Ei("Touch either red match head",1/0);return}for(;Ke.draw&&Ke.pulled<1;)r(of(1,Ke.pulled+.08)),await I(.03)}}}}}]);async function Xm(){for(let o in Ke)delete Ke[o];Object.assign(Ke,{k:.8,tries:0}),y.phase="hut";let n=sh(),e=!1;if(await Ri("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ge(()=>e,14),e!=="yes")return;Gu(),Co(!0),mi(lt.mesh.material,.46,.38,.33),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Nn("lean"),yb({moon:.3,spill:.22}),Object.assign(b.L,b.T),Xt("hut"),_e("fan",0,.1),_e("zinc",1,1.2),_e("water",.35,1.2),_e("rain",.7,1),_e("rainOut",0,.1),_e("night",.8,1),v.onStep=()=>M.on&&U("mud"+(Ke.step=((Ke.step||0)+1)%3),{at:[v.p.x,.05,v.p.z],g:.9}),await et(0,1.8),await ue("My buddy Ravi and I told Sergeant we had to pee.",3.2),await ue("Goh watched the rifles and the machine gun. We took the short cut to the hut, to smoke.",4.6),await fi("h_light",.3),M.box=!0;for(let o=0;o<=12;o++)M.boxK=o/12,await I(.03);M.at.copy(Ry()),Ke.lit=!1,nC(),Ke.strike=!0;let t=Y.now,i=!1;for(;!Ke.struck;)M.at.copy(Ry()),!i&&Y.now-t>.6&&!Ke.tries&&(i=!0,on("Swipe across the box",()=>M.at,{first:0,words:1})),await Ge(()=>Ke.struck,.001);Ke.strike=!1,ct(),U("flare",{at:[.9,1,.45],g:1.1}),ge([10,20,30]),M.flame=1.6,M.flameTo=1,Ke.lit=!0,M.expo=2;let r=Ry(),a=W(.375,.925,.285);await I(.45);for(let o=1;o<=40;o++)M.at.lerpVectors(r,a,yt(o/40)).y+=.05*Zl(o/40*qm),o===8&&(M.box=!1),await I(.028);await I(.35),M.emberTo=1,U("puff",{at:Bo,g:.5,rate:1.5}),await I(1.1),M.emberTo=.5;let s=W(.6,1,.33);for(let o=1;o<=24;o++)M.at.lerpVectors(a,s,yt(o/24)),await I(.03);U("puff",{at:Bo,g:.8}),await ue("One match, two cigarettes. Two matches left in the box.",3.2),M.flameTo=.55,await I(.5),M.flame=0,M.flameTo=0,U("fizz",{at:[.6,1,.3],g:.8}),M.stick=0,Cn(),await I(.35),Nn(""),await I(.6),Nn("sit"),M.expo=2.5,U("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])b.tubeF=o,b.L.tube=b.T.tube=1,await I(.07);U("tap",{at:[-.3,.6,.5],g:.9}),await I(.4),b.tubeF=1,await I(.7),_b(),M.smile=.35,M.tilt=.035,M.arm=-.22,M.brow=.3,M.glance=.38,v.grab||Te(...re.hutphone.position.toArray(),1.1),await I(.8),await fr("y_phone",.25),M.smile=.7,M.arm=-.5,await fi("h_phone",.5),M.glance=0,lC(),await I(.4),M.smile=0,M.brow=.5,M.tilt=-.07,M.rub=0,await ue("Before the march, Ravi showed me the bruise on his right shoulder.",3.8),await ue("He\u2019d lose his weekend if he reported it. I took his turn carrying the gun.",4.4),await fr("y_gun",.25),M.smile=.8,M.brow=-.2,M.tilt=.05,await fi("h_stupid",.7),M.smile=.35,M.brow=.5,M.nod=.1,await fi("h_thanks",.8),M.nod=0,M.emberTo=1,U("puff",{at:Bo,g:.5}),await I(1),M.emberTo=.45,M.smile=.85,M.arm=-.5,await fi("h_sunday",.8),M.smile=.3,M.brow=.4,M.arm=-.3,await fi("h_door",.3),await fr("y_dont",.3),M.tilt=.05,await fi("h_last",.4),Cy(0),await fr("y_then",.3),M.smile=0,M.brow=.2,M.glance=.3,await fi("h_found",.6),Cy(1),M.glance=0,await fr("y_look",.3),M.brow=.6,await fi("h_look",.5),await fr("y_then",.3),M.arm=-.6,M.tilt=-.06,_e("zinc",.55,1),_e("night",.3,1),await fi("h_face",.8),Cy(2),await fr("y_who",.3),M.smile=1,M.brow=.8,await fi("h_batch",.5),await fr("y_third",.4),M.smile=.1,M.brow=.1,M.glance=-.42,await fi("h_third",.7),M.glance=0,await fr("y_shut",.5),await xb(),await vb(),await wb(),await bb()}var rC=[[-7,-9.4],[-4.8,-6.65],[-3.05,-4.3]];function Py(n,e,t={}){Object.assign(pe.it,{on:!0,x:n,z:e,yaw:Math.atan2(ie.position.x-n,ie.position.z-e),y:0,lit:.5,warm:0,gain:.1,rx:0,rz:0,dead:.9,shine:0,...t}),re.fig_it.layers.enable(1),b.stay=!0}var Ym=()=>{pe.it.on=!1,b.stay=!1};async function Cy(n){Py(...rC[n]),Ne.bow=Ne.bowTo=.9,await I(.05),yh([.5,.6,.75][n],n>1),await I(.42),K.sway||await Ge(()=>De.flash.value<.09,3),Ym()}async function xb(){Ke.listening=!0,M.smile=.2,M.glance=-.42,_e("zinc",.3,.5),_e("rain",.25,.5),await ut("field",1),await I(.6),Py(-.35,-3.3,{shine:.8}),Ne.bow=Ne.bowTo=1,yh(1),ge(22),await I(.5),Ne.bowTo=0,b.flash=.8,await I(.5),b.flash=.9,ge([14,60,30]),await I(.55),K.sway||await Ge(()=>De.flash.value<.09,3),Ym(),await I(.6),await fr("y_people",.2),M.glance=-.3,await fi("h_where",.5),yh(.8),await I(1.3),Ra(),ut("talk",.9),M.glance=0,_e("zinc",1,.8),_e("rain",.7,.8),Ke.listening=!1,await I(.8)}async function vb(){M.smile=0,M.brow=.4,await fr("y_plank",.3),M.glance=.6,await fi("h_twenty",.4),M.glance=0,await ue("The short cut was two old planks over a deep drain. The rain was filling it up.",4),await fr("y_first",.2),M.brow=-.3,await fi("h_first",.15),await fr("y_you",.15),M.brow=.6,M.smile=.4,await fi("h_draw",.4),M.glance=-.8,M.arm=-.7,b.tubeF=.25,U("cloth",{at:Bo,g:.6}),U("tap",{at:Bo,g:.6,rate:1.9,delay:.7}),await ue("He turned away to break it.",2.4),b.tubeF=.7,M.glance=0}async function wb(){let n=W(.62,.84,.16),e=0;M.glance=0,M.brow=.2,b.tubeF=.42,v.drawn=!1,ut("draw",1.5),Object.assign(de,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),de.hold=()=>{let a=Ro(e,!0);de.at.copy(a.at).addScaledVector(a.arm,-.018),de.arm.copy(a.arm),de.up.copy(a.arm).cross(mb).normalize().lerp(mb,1-e)},U("cloth",{at:Bo,g:.5});for(let a=1;a<=24;a++)e=yt(a/24),await I(.03);aC(),await I(1.9),Ke.draw=!0,Ke.pick=-1,Ke.pulled=0,I(.6).then(()=>{Ke.draw&&Ke.pick<0&&on("Pull out one match",()=>as(0).lerp(as(1),.5),{first:0,words:1.2})}),await Ge(()=>Ke.pulled>=1),Ke.draw=!1,ct(),M.gaze=de.at,v.drawn=!0;let t=Ke.pick,i=as(t);de.show[t]=!1,ge(16),U("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=Ll(.015,-.024,-.38);M.at.copy(i),M.base=null,oC();for(let a=1;a<=20;a++)M.at.lerpVectors(i,r,yt(a/20)),await I(.03);de.pull[1-t]=-.9,await I(.5),U("cloth",{at:Bo,g:.4});for(let a=23;a>=0;a--)e=yt(a/24),a===15&&(de.on=!1,de.k=0,de.hold=null,de.show=[!1,!1]),a<=15&&Ro(e,!1),await I(.03);M.gaze=null,await ue("Long. So I went first.",2.2),await fi("h_lucky",.3),M.gaze=W(.52,.3,.3),I(1).then(()=>{M.gaze=null}),await ue("He put the other one in his pocket, quickly. He didn\u2019t show me.",3.4);for(let a=1;a<=14;a++)M.at.lerpVectors(r,Ll(.12,-.42,-.3),yt(a/14)),await I(.03);M.stick=0,Cn(),U("cloth",{via:"head",g:.3}),de.show=[!1,!1],de.on=!1,de.k=0,de.hold=null,Ro(0),await ut("hut",1.2)}async function aC(){let n=()=>ie.position.clone(),e=W(3.6,1.3,-3.4),t=Y.now,i=()=>!de.on||v.drawn||Ke.pick>=0;M.gaze=de.at,await Ge(i,1.5);for(let r=0;!i()&&(M.gaze=n(),await Ge(i,r?1.6+lf()*1.8:1.3),!i());r++)M.gaze=r%2?de.at:e,M.glance=r%2?0:.1,await Ge(i,r%2?.7:.55),M.glance=0;v.drawn||(M.gaze=de.at)}var sC=n=>xn(()=>({at:as(n).add(W(0,.001,0)),up:W(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),oC=()=>{M.stick=1,xn(()=>{let n=W(-.3,.95,.05).normalize().transformDirection(ie.matrixWorld);return M.base=M.at.clone().addScaledVector(n,-.046),{at:M.base,up:W(1,.25,.35).transformDirection(ie.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},lC=()=>{v.grab||Te(.19,.99,.2,1.25)};async function _b(){for(;M.on&&M.pose==="sit"&&b.T.tube&&(await I(5+lf()*6),!!b.T.tube);)Ke.listening||(b.tubeF=.25,await I(.07),b.tubeF=1,await I(.09),b.tubeF=.5,await I(.05),b.tubeF=1)}async function cC(){for(let n=0;n<3.2&&M.on;n+=.03)g1(n<.3?n/.3:n<1.5?1:1-yt((n-1.5)/1.7)),await I(.03);g1(0)}async function bb(){U("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),tt("(A whistle, from the track.)","",2,2),M.smile=0,M.brow=-.6,M.glance=.65,await I(1.1),v.grab||Te(4,1.1,-5,1.6),await St("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),b.T.tube=0,b.tubeF=0,U("torch",{at:[-.3,.6,.5],g:.9}),M.emberTo=M.ember=0,M.torch=!1,Nn(""),Ke.phase="cross",v.breath=2.4,M.expo=3,await ut("hutout",1.1),_e("zinc",.35,.6),_e("rain",1.6,.4),_e("water",1.1,.4),M.beamAt.set(3.6,1.35,-2.1),M.beamAim.set(4.3,.05,-2.3),M.beamTo=1.4,await ue("Ravi was right behind me.",2),await ut("plank",1.4),U("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await ut("across",1.5),yh(1.2,!1),U("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let t of[3.2,2.4,2.9,1.7])b.flash=t,await I(.09);U("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),tt("(Behind you, wood snaps.)","",2.4,2),v.shake=.5,ge([30,40,60]),M.beamTo=0,sf(!0),await I(1.1),Ke.voice=[4.1,-.7,-1.9],await fi("h_lee1",.6,{g:2.4,ref:1.8}),on("Drag to look back",null,{words:.3,secs:7});let n=()=>Math.cos(v.yaw+v.ox-Math.atan2(v.p.x-4.1,v.p.z+1.9))>.45;await Ge(n,2.8),!n()&&(v.grab||QR(v.ox)>.5)&&await Ge(n,3.6);let e=n();e&&(ct(),cC(),Te(4.1,-.35,-2.2,1.1),await ue("I couldn\u2019t see anything. Only white.",1.9)),await fi("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),ct(),e&&(Te(4.1,-.35,-2.2,.6),await ue("When it cleared, I couldn\u2019t see him. Only the drain.",2.8)),ut("flee",9),await ue("I heard him. Both times. Over that thunder, nobody else did.",3.4),await ue("I told myself he was shouting at me to run.",3.1),await ue("I was scared. So I ran.",2.4),Nt(.2,.6),await fC()}function hC(){let n=new Wt,e=[26,26,27],t=(i,r,a,s,o,l=0,c=e,h=8)=>{let f=nn([[0,-r/2,0],[0,r/2,0]],i,c,h);f.position.set(a,s,o),f.rotation.x=l,n.add(f)};return t(.008,.24,0,.47,0),t(.024,.3,0,.22,0,0,[32,32,33],10),t(.026,.2,0,-.03,0,0,e,4),t(.008,.15,0,0,.055),t(.007,.05,0,.07,.035,qm/2),t(.007,.05,0,-.07,.035,qm/2),t(.017,.15,0,0,-.085,1.25,e,4),t(.015,.1,0,-.1,-.055,1,e,4),t(.024,.27,0,-.27,-.012,.06,[32,32,33],4),n.traverse(i=>{i.layers.set(1),i.frustumCulled=!1,i.material&&ei(i.material)}),Xe.add(n),n}var Wm,gb=0;function Iy(n){let e=++gb;if(!n){Wm?.forEach(s=>{s.p.root.visible=!1,s.gun.visible=!1});return}if(!At.men.length)return;Wm||=At.men.slice(0,4).map(s=>({p:s,gun:hC()}));let t=W(Oe.x-v.p.x,0,Oe.z-v.p.z).normalize(),i=W(-t.z,0,t.x),r=v.p.clone(),a=Y.now;Wm.forEach((s,o)=>Object.assign(s,{d:[1.95,2.45,3.1,3.7][o],s:[-.68,.8,-.82,.98][o],off:[6.4,5.4,4.2,3.4][o],yaw:Ey(t.x,t.z)+[1.9,-1.7,.5,-.6][o],n:lf()*6})),(async()=>{let s=Y.now;for(;e===gb;){let o=Y.now-a,l=Y.now-s;s=Y.now,Wm.forEach((c,h)=>{let f=gh(0,o-c.off),u=of(1,f*1.6),p=r.clone().addScaledVector(t,c.d+f*2.1).addScaledVector(i,c.s+f*(c.s<0?-.35:.35)),d=c.p,w=u?0:gh(0,Zl(of(1,gh(0,(o-.3-h*.5)/1.1))*qm));d.hut||d.place(!0),d.root.visible=c.gun.visible=f<2.6,!(f>=2.6)&&(u&&(c.yaw+=Math.atan2(Zl(Ey(t.x,t.z)-c.yaw),eC(Ey(t.x,t.z)-c.yaw))*of(1,l*6)),d.root.position.set(p.x,0,p.z),d.root.rotation.set(0,c.yaw,0),c.phase=(c.phase||c.n)+l*9*u,d.pose(m=>{Xr({bow:.1+.35*w,lean:.1*u+.008*Zl(o*2+c.n),sway:.4*Zl(o*.7+c.n),turn:u?0:.3*Zl(o*.5+c.n),go:u,phase:c.phase})(m);let g=1.1-.3*w+.015*Zl((c.phase||0)*2)*u;m.arm("R",W(-.13,g,.25),W(-.7,-1,-.2)),m.palm("R",W(.7,.3,.55),W(.4,-.2,.8)),m.fingers("R",.9,1,.9,.4),m.arm("L",W(.15,g+.17,.27),W(.8,-1,-.1)),m.palm("L",W(-.6,.5,.5),W(-.5,-.3,.8)),m.fingers("L",.9,1,.9,.4),c.y=g}),d.root.updateMatrixWorld(),c.gun.position.set(.01,c.y+.09,.315).applyMatrix4(d.root.matrixWorld),c.gun.quaternion.copy(d.root.quaternion).multiply(uC),d.look.set(.12,0,0),d.each(m=>{m.grin.value=0,m.gain.value=.36,m.probe.value.set(.9,.1,.3),m.soaked.value=.9}))}),await I(.016)}})()}var uC=new Ot().setFromEuler(new Br(0,0,-1.02));async function fC(){for(let r=0;r<7;r++)U("mud"+r%3,{via:"head",g:.7,delay:r*.27});await et(1,.5),await I(1.5),Ke.voice=null,Xt("track"),Oe.on=!0,Object.assign(Oe,{x:v.p.x+4.4,y:1.62,z:v.p.z-.9}),Oe.k=1,ir(v.p.x+3,v.p.z-.62,{aim:W(v.p.x+2,.9,v.p.z+.5),wet:!0,lit:1.25,pace:1.4}),b.beam=null,M.beamAt.set(v.p.x-1.5,1.75,v.p.z+.5),M.beamAim.set(v.p.x+2.4,1.35,v.p.z-.52),M.beamTo=.6,Iy(!0);for(let r=0;r<4;r++)U("clack",{at:[v.p.x+1.4,.4,v.p.z+.5-r*.4],g:.5,delay:.3+r*.5,rate:.8});await et(0,.6),tt("(The track. Everybody is grabbing his rifle. Goh has the machine gun.)","",2.4,2),await I(1.2);let n=[v.p.x+2.2,1.6,v.p.z-.5];be.aim.set(v.p.x+2.4,1,v.p.z-1.2),await St("s_count",n,.15,{ref:3}),be.aim.set(v.p.x+1,.15,v.p.z-.1),be.face=v.p.clone(),ri([v.p.x+1.75,v.p.z-.38]),ge(12),v.grab||Te(v.p.x+1.75,1.5,v.p.z-.38,1.2),await St("s_here",n,.1,{ref:3}),Nt(0,1),await ue("He was right behind me. He had to be.",2.2);let e=!1;(async()=>{for(;!e;)await Ge(()=>e,6),e||await St("s_here",n,.1,{ref:3})})(),await In([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"},{t:"Look back for him first",id:"look",act:!0}])==="look"&&(e=!0,Te(v.p.x-2,1.3,v.p.z+.2,.7),await I(.9),tt("(Rain, and the drain. Nobody.)","",1.2,2),await I(1.6),Py(v.p.x-3.1,v.p.z+.42,{gain:.16,dead:.5}),Ne.bow=Ne.bowTo=1,ge(18),yh(.75,!1),await I(.95),await ue("Somebody was standing there, in the rain. Who else could it be?",2.8),Ym(),Ra(),e=!1,await St("s_here",n,.1,{ref:3}),Te(v.p.x+1.75,1.5,v.p.z-.38,.7),await I(.4),y.looked=!0),e=!0,y.lied=!0,ge(20),await fr("y_here",.25),Ze(.35,.3),Object.assign(pe.ravi,{on:!0,x:v.p.x-.7,z:v.p.z-.12,yaw:1.4,y:0,lit:.9,warm:0,gain:.16,rx:0,rz:0,dead:.25,shine:.9}),re.fig_ravi.layers.enable(1),b.stay=!0,b.beam=null,U("mud1",{at:[v.p.x-.8,.1,v.p.z-.1],g:1}),_e("rain",.5,.2),_e("night",.1,.2),await I(.6),U("inhale",{at:[v.p.x-.35,1.55,v.p.z-.06],g:1.1,ref:.5}),U("drip",{via:"head",g:.7,delay:.7}),tt("(Somebody is breathing, right behind you.)","",2.8,2),await I(1.3),on("Turn around",null,{words:.3});let i=()=>{let r=v.yaw+v.ox,a=Math.atan2(-(pe.ravi.x-v.p.x),-(pe.ravi.z-v.p.z));return Math.cos(r-a)>.86};await Ge(i,5)||Te(pe.ravi.x,1.45,pe.ravi.z,1.5),await Ge(i,4),ct(),ge([14,60,14]),pe.ravi.yaw=Math.atan2(v.p.x-pe.ravi.x,v.p.z-pe.ravi.z),U("heart",{via:"head",g:.6}),Nt(.26,.1),await I(1.5),yh(.5,!1),await I(.35),M.beamAt.set(v.p.x+.9,1.75,v.p.z-.5),M.beamAim.set(pe.ravi.x,1.5,pe.ravi.z),M.beamTo=.62,Object.assign(pe.ravi,{gain:.5,lit:.95,dead:0,shine:0}),Nt(0,.6),_e("rain",1.6,.8),_e("night",1,.8),await I(.9),tt("(Ravi. Soaking wet.)","",2.6,0),U("cloth",{at:[pe.ravi.x,1,pe.ravi.z],g:.8}),U("clack",{at:[v.p.x+.3,.6,v.p.z],g:.8,rate:.8,delay:1}),await I(2.9),await St("s_eight",n,.2,{ref:3}),Ze(1,1),await et(1,.8),Iy(!1),wi(),re.fig_ravi.layers.disable(1),pe.ravi.on=!1,b.stay=!1,Oe.on=!1,Oe.k=0;for(let r=0;r<8;r++)U("mud"+r%3,{via:"head",g:.6-r*.05,delay:r*.26});Gm(),await I(.5),await ue("He took the last rifle and ran behind me. He\u2019d made it across. I never asked him how.",3.8)}var Sb=()=>{Iy(!1),wi(),M.on&&Gm()},Mb=()=>Ke.strike?M.at.clone():Ke.draw?as(0).lerp(as(1),.5):null;function Gm(){mi(lt.mesh.material),Ym(),Ra(),de.hold=null,de.on=!1,de.k=0,Co(!1),v.onStep=null,v.breath=1,Hi(null),Cn(),M.stick=0,M.box=!1,M.near=M.extra=!1,M.mid=null,M.beam=M.beamTo=0,b.tubeF=1,Nn(""),_e("zinc",0,.4),_e("rain",1,.6),_e("rainOut",1,.4),_e("night",1,.6),_e("fan",1,.6),Object.assign(b.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(b.L,b.T)}async function Tb(n){for(let t in Ke)delete Ke[t];Object.assign(Ke,{k:.8,tries:0}),y.phase="hut",await sh(),Gu(),Co(!0),mi(lt.mesh.material,.46,.38,.33),Object.assign(M,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),Nn("sit"),yb({tube:1}),Object.assign(b.L,b.T),Xt("hut"),_e("fan",0,.1),De.shut.value=0,_b();let e=[xb,vb,wb,bb];for(let t of e.slice(n))await t()}var Pa=n=>document.querySelector(n),cf=()=>{},Eb=n=>{cf=n},Jm={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner. In our bunk, his bed was empty. It was soaking wet.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","Twice at the drain. Twice on the phone. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found Ravi. In our bunk, his bed was empty and soaking wet. That phone had one wire. It could never have been a wrong number.","You let him answer the phone, both times."],both:["Both of us","He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]},dC={match:" By then you knew which one was Ravi, because of the match.",asked:" You\u2019d asked them both, and only one of them sounded like Ravi.",none:" You never asked them anything first."};function pC(n){let e=a=>K.ways.includes(a),t=a=>K.found.includes(a),i=y.askedBefore||y.asked?.size||y.caught,r={wrong:i?null:["I never asked either of them anything.","retry"],nobody:i||y.first==="let"?null:["I never asked either of them anything.","retry"],present:["I was awake both times. I could have climbed down.","retry"],both:[y.first==="let"?"I was awake the first time it rang. I could have climbed down.":y.forcedDown?"The first time, he stopped me. I should have fought harder.":"I only believed him the second time he called.","retry"]}[n];return y.lost?["I was right next to him. I should have fought harder.","rangeAgain"]:r||[[!e("match"),"I still had my match. I never thought to ask about his.","retry"],[!e("tin"),"I never looked inside Ravi\u2019s locker.","bunkAgain"],[!e("third"),"There was one door I never tried.","bunkAgain"],[!t("present"),"He offered to answer the phone for me. I wonder what he would have said.","retry"],[!t("wrong")&&!t("nobody"),"I keep thinking about it. What if I\u2019d believed the one next to me?","retry"],[!t("both"),"If he had to call me twice, would we still have made it?","retry"]].filter(a=>a[0]).map(a=>a.slice(1))[0]||["","retry"]}var Ab={seven:"0% 0%",both:"100% 0%",present:"0% 100%",nobody:"100% 100%",wrong:"50% 100%"},Zm=new Map;function mC(n,e){if(n.querySelector(".still")?.remove(),!Ab[e])return;let i=document.createElement("div");i.className="still",i.setAttribute("aria-hidden","true"),i.style.backgroundPosition=Ab[e];let r=e==="wrong"?"sunday":"epilogues";r==="sunday"&&(i.style.backgroundSize="100% auto"),n.querySelector("article").prepend(i),Zm.has(r)||Zm.set(r,fetch("assets/"+r+".webp?v=2eff214dc7").then(a=>{if(!a.ok)throw Error(r);return a.blob()}).then(a=>URL.createObjectURL(a))),Zm.get(r).then(a=>{i.style.backgroundImage="url("+a+")"}).catch(()=>{Zm.delete(r),i.remove()})}function gC(){return y.waited?["I held on until I couldn\u2019t hear him breathing. I never called for anybody.","The second time, you stayed on the line and said nothing."]:y.first==="let"?["He called twice. The first time, I let someone else answer. The second time, I heard him beg me to stay.","You let him take the first call and hung up on the second."]:y.missedSecond?["I can still hear that phone ringing. I waited for it to stop.",y.forcedDown?"He ended the first call. You let the second one ring.":"You hung up once and let the second call ring."]:y.forcedDown?["The first time, he cut the line. The second time, I put the phone down myself.","He ended the first call. You ended the second."]:Jm.nobody.slice(1)}function xh(n){if(y.ended)return;y.ended=!0;let[e]=Jm[n],[t,i]=n==="nobody"?gC():n==="both"&&y.lost?["He went back for his buddy after nine years. I went back the same night, and I was still too slow. Both of us were late.","You got Sergeant the first time Ravi called. In the dark, Rahim stopped you twice, and Ravi ran out of time."]:n==="seven"&&y.slow?["Ravi was in hospital for two months. He still limps. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.",Jm.seven[2]+(y.drain?" At the range you followed the wrong voice, and he waited longer.":" At the hut you waited too long in the dark, and so did he.")]:Jm[n].slice(1);K.nights++,uo.includes(n)&&!K.found.includes(n)&&K.found.push(n),K.resume={at:"phone",tin:!!y.tin},Yn();let r=w2(n);Tl(!1);let a=Pa("#outcome");mC(a,n),a.querySelector("h1").textContent=e,a.querySelector("p").textContent=t,a.querySelector("aside").textContent=i+(n==="seven"&&dC[y.how]||"");let s=Object.keys(kc).filter(c=>y.noticed?.has(c)),[o,l]=pC(n);Pa("#clues").hidden=!s.length,Pa("#clues ul").innerHTML=s.map(c=>`<li>${kc[c]}</li>`).join(""),Pa("#wonder").textContent=o,Pa("#rangeAgain").hidden=!y.lost;for(let c of a.querySelectorAll("button"))c.classList.toggle("next",c.id===l);ho("end",{how:n,route:y.how,late:!!y.late,saw:s,ways:[...K.ways]}),Pa("#archive").textContent=uo.includes(n)?"ENDING "+r+" OF "+uo.length+" FOUND":"BUNK 44",a.hidden=!1,a.scrollTop=0,a.querySelector("#"+l).focus({preventScroll:!0})}var Km=n=>()=>{Pa("#outcome").hidden=!0,n()};Pa("#rangeAgain").onclick=Km(()=>{K.resume={at:"range",late:!1,first:y.first,knows:!!y.knows,tin:!!y.tin,how:y.how||"none",forcedDown:!!y.forcedDown},Yn(),cf(),$m()});Pa("#retry").onclick=Km(()=>{K.resume={at:"phone",tin:!0},Yn(),cf(),$m()});Pa("#bunkAgain").onclick=Km(()=>{K.resume={at:"bunk"},Yn(),cf(),$m()});Pa("#full").onclick=Km(()=>{K.resume=null,Yn(),cf(),$m()});var $m=()=>Qn.begin?.();var{random:ea,abs:ff,max:bh,min:Vo,PI:jm,atan2:Kl,hypot:ky,sin:Ny,cos:Pb}=Math;xw(ge);var gs=(...n)=>e=>$n(e,n);async function kb(){for(;;){if(!y.ringing||b.held||!Ca()){b.ring=0,await I(.12);continue}U("ring",{at:rr,g:.85,wet:.6}),tt("(The phone.)","",2,2),b.ring=1;let n=()=>b.held||!y.ringing;await Ge(n,1.65),b.ring=0,await Ge(n,1.2)}}async function Lb(){for(;;)await I(20),(y.phase==="night"||y.phase==="call")&&b.minutes++,y.breaths.length>20&&y.breaths.splice(0,10)}var Db=()=>y.phase==="night"&&!y.busy&&!y.hold&&Ca()&&Y.now>y.listen;async function yC(){for(;;)await I(22+ea()*34),await Ge(Db,30)&&mf(ea()<.5?.5:.9)}function wh(n,e=.3){y.thunder?.gain(n*y.thunder.full,e);for(let t of y.breaths)t.gain(.5*n,e)}function mf(n=1){b.flash=n,un(.11,()=>{b.flash=n*.8}),y.thunder=U("thunder"+(ea()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6}),y.thunder.full=.35+n*.4}var vh=[{lamp:1.25,corr:.5,moon:.42,amb:.5,tube:0},{lamp:1.05,corr:.24,moon:.22,amb:.3,tube:0},{lamp:.92,corr:.13,moon:.12,amb:.18,tube:0}],Uy=[{dead:0,shine:0},{dead:0,shine:.22},{dead:.3,shine:.62}];function ta(n,e){Object.assign(b.T,vh[n]),e&&Object.assign(b.L,b.T),Object.assign(oh,Uy[n])}var Qm=(n,e=0)=>{let t=Kl(k.x-v.p.x,k.z-v.p.z)+e;return{x:v.p.x+Ny(t)*n,z:v.p.z+Pb(t)*n}},df=()=>W(-.17,-.02,.03).applyMatrix4(ie.matrixWorld).toArray(),ka=(n,e,t)=>{y.wet=1-(y.wet||0),U("step"+y.wet,{at:[n,.05,e],g:t})};function Nb(){Oc("fri"),Nm(),ya(null),Tm(),ub(),Sb(),Ra(),ow(),Q2(),yw(),sm(),G_(),F_(),wi(),ko(),sy(),Object.assign(b,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(b.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(oh,Uy[0]),Bc([]),re.receiver.visible=!0,re.ravicover.visible=re.kitbag.visible=!0,re.ravioff.visible=re.ravishape.visible=!1,De.sat.value=1,De.shut.value=0,De.hut.value=0,y.breaths=[],Nt(0),Ze(1,.5),_e("fan",1,.5)}var gf=()=>N1([1,1,1,1,1,1,1,1]);function Sh(){Nb(),Mp(),y.breaths=[],y.phase="title",Tl(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,pl([gf(),Uc()[0]]),Xt("cover"),Ei(K.atRoll?"Tap to begin \xB7 Bunk 44, 2230":K.resume?.at==="phone"?`Tap to resume \xB7 ${K.resume.late?"0020":"2350"}`:K.resume?.at==="sunday"?"Tap to replay \xB7 Sunday dinner":K.resume?.at==="ride"?"Tap to replay \xB7 The Land Rover":K.resume?.at==="range"?"Tap to resume \xB7 The range road":K.resume?.at==="dawn"?"Tap to resume \xB7 0700":K.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),Nl()}Eb(Sh);var n0=()=>{let n=at.sheets[0];n.f=n.to=1,n.bend(),at.top=1},zy=async()=>{},Ub=n=>{zy=n};pt.title=async()=>{if(y.phase!=="title"||y.opening)return;y.opening=!0,ct(),zy(),Ge(()=>ln.missing,40).then(t=>t&&Ei("Some sounds could not load. Captions are on.",6)),U("cover",{at:[1.4,.78,.5],g:.9}),ge(14),ml(1),Tl(!0),kb(),Lb(),yC();let n=!1;Nl().then(()=>{n=!0});let e=K.resume;if(await I(1),await et(1,.8),await Ge(()=>n&&f1(),2)||(Ei("One moment. The voices are still loading.",20),await Ge(()=>n&&f1(),13),ct()),e?.at==="phone")return y.tin=!!e.tin,y.forcedDown=!!e.forcedDown,y.askedBefore=!!e.asked,e.late?xf(e.late,!0):yf(!0);if(e?.at==="sunday")return Ho("wrong");if(e?.at==="ride")return t0("jeep");if(e?.at==="dawn")return Object.assign(y,{late:!!e.late,slow:!!e.slow,drain:!!e.drain,lost:!!e.lost,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how,forcedDown:!!e.forcedDown}),De.shut.value=1,Xb();if(e?.at==="range")return Object.assign(y,{forcedDown:!!e.forcedDown,late:!!e.late,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how}),t0();e||K.atRoll?(delete K.atRoll,await xC()):(await Xm(),K.resume={at:"bunk"},Yn()),Ly()};async function xC(){let n=Sp();n&&Ei("Tap to move on",5),y.titled=!0,await Ri("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),n||(await ue("Ravi\u2019s right shoulder was hurt. I\u2019d carried the gun for him.",3.8),await ue("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await ue("Behind me, the plank broke. He shouted my name twice. I was scared. I ran.",4.4)),await ue("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6,n)}Qn.chapter=n=>{v2(n),Sh(),n&&pt.title()};Qn.begin=()=>pt.title();Qn.again=()=>{K.resume=null,Yn(),Sh()};Qn.task=()=>y.phase==="hut"?Ke.strike?"Swipe across the matchbox to light a match.":Ke.draw?"Pull out one match.":"You\u2019re Tan. Listen to your buddy Ravi.":y.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":y.phase==="night"?"Look around for as long as you like. Tap your bunk, above Ravi\u2019s, to go to sleep.":y.pressure?"Swipe his hand away, tap it, or shout for Hafiz.":y.phase==="call"?y.truth?"Tell them the truth.":y.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":y.ringing?"The phone is ringing. Only the range hut can call it.":"You\u2019re in your bunk, above Ravi\u2019s. Listen.":y.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";Qn.where=()=>y.phase==="hut"?Mb():y.phase==="night"?W(...st.upper.at):y.phase==="call"&&!b.held&&!y.live&&!y.truth?W(...rr):y.phase==="rescue"?hb():null;Qn.face=()=>{let n=Qn.where();n&&Te(n.x,n.y,n.z,1,!0)};var hf=n=>th.find(e=>e.n===n).at,Jl={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},Lr=(n,e,t=1.1,i=5)=>{be.aim.set(...e),b.beam||={at:W(...n),to:W(...e),k:0},b.beam.at.set(...n),b.beam.to.set(...e),b.beam.k=t,b.beam.speed=i,b.beam.his=be.on,Object.assign(Oe,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function _h(n,e,t,i={}){for(let r=0;r<n;r++){let a=r/bh(1,n-1);U("boot"+r%3,{at:e.map((s,o)=>s+(t[o]-s)*a),g:i.g??.75}),await I(i.gap??.42)}}async function Ly(){y.phase="roll",b.minutes=1350,b.T.lamp=b.L.lamp=0,b.T.tube=0,pl([gf(),Uc()[0]]),n0(),at.sheets.forEach(s=>s.bend()),Xt("parade"),Er(""),Yt("sit",{follow:!1}),k.glance=0,De.sat.value=.94,Ze(.7,.5),ir(-.25,4.35,{aim:W(2.3,.8,5.5),book:!0,wet:!0}),Lr([.45,1.55,5],[2.3,.8,5.5],1.1),k.eyes=1,!K.nights&&!y.titled&&await Ri("2230","Bunk 44. Lights out.",2.6),Te(.05,1.34,4.2,1.6),await et(0,1.4);let n=K.seen.roll;n||await ue("He always checked every face himself.",2.4);let e=n?["hafiz","goh"]:["tan","wee","hafiz","lim","kumar","goh"];for(let[s,o]of e.entries()){let l=hf(o),c=[Jl[o][0]*.55,Jl[o][2]-(Jl[o][2]>4?.55:.1)];v.grab||Te(c[0]+(l[0]-c[0])*.32,1.32,c[1]+(l[2]-c[1])*.32,s?.55:.8),Lr(Jl[o],[l[0],l[1]+.1,l[2]],1.2,7),ri(c),await I(s?.28:.6),St("s_"+o,Jl[o],.05),await I(.62);let h=await Wn("r_"+o,"",{at:[l[0]*.85,l[1],l[2]],g:1.7,wet:.7},.05);await I(h.len+(s<2?.4:.12)),s%2&&U("boot"+s%3,{at:[0,.1,Jl[o][2]-.5],g:.7})}let t=[.52,1.58,2.22];ri([.1,2.6],[t[0],t[2]]),_h(3,[.1,.1,3],[.5,.1,2.2]),Lr(t,[v.p.x+.22,1.12,v.p.z],1,6),be.face=W(v.p.x,1.52,v.p.z),v.grab||Te(...t,1.4),await I(.9),await St("s_lee",t,.1),await In([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await mn("present",.3);let i=ii();be.face=null,Lr([.7,1.58,1.72],i.toArray(),1.15,4),v.grab||Te(i.x,i.y,i.z,1.3),await St("s_ravi",[.7,1.58,1.72],.1),_e("fan",.4,.8),Ze(.4,.8),k.stare=1,k.glance=0;let r=W(.7,1.58,1.72),a=Kl(r.x-k.x,r.z-k.z)-Kl(.727,.687);k.glance=Math.atan2(Math.sin(a-k.yaw),Math.cos(a-k.yaw)),await I(3.2),k.voice=await Wn("r_ravi","Ravi",{at:i.toArray(),g:1.7,wet:.5,face:1},.1),await I(k.voice.len+1.5),k.voice=null,await St("s_correct",[.7,1.58,1.72],.4),Ze(.8,1),Lr([.75,1.5,1],[1.4,.78,.48],1,6),U("cover",{at:[1.4,.78,.5],g:.9}),be.face=W(v.p.x,1.5,v.p.z),v.grab||Te(be.x,1.5,be.z,1),await I(.4),await St("s_watch",[.4,1.6,.8],.2),be.face=null,ri([-.42,1.75],[-.4,.75],[.05,.05],[.35,-1.7]),Lr([.1,1.5,.55],[0,1,-.6],1,6),U("latch",{at:[-.4,1,0],g:.9}),b.doorTo=1.15,b.T.spill=.55,U("door_open",{at:[0,1,0],g:.7,rate:1.1}),await _h(4,[.2,.1,.5],[.3,.1,-1.6]),b.beam.k=0,Oe.on=!1,wi(),b.doorTo=0,await I(.7),U("doorold",{at:[0,1,0],g:.6}),b.T.spill=0,await I(.6),b.beam=null,k.stare=0,k.follow=!1,k.glance=.25,b.T.lamp=1.2,U("tap",{at:[1.2,1,.3],g:.5}),await ut("him",1.6),await mn("y_heard",.6),await ar("i_relax",.9),await mn("y_scold",.8),k.follow=!0,await ar("i_thanks",.9),await ue("Ravi always scolds me.",2.6),await et(1,.7),Yt("lie",{eyes:0,turned:.4}),b.T.lamp=1.5,Xt("desk"),Er("desk"),await ue("After a night march, you have to shout to wake anybody. In two minutes they were all asleep, except the two of us.",4.8),zb()}async function ar(n,e=.4,t="Ravi",i={}){y.phase==="night"&&(wh(.3,.2),y.listen=bh(y.listen,Y.now+5));let r=await Wn(n,t,{at:ii().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);k.voice=r,await I(r.len+e),k.voice===r&&(k.voice=null),y.phase==="night"&&!y.hold&&wh(1,1)}var i0=(n,...e)=>k.state==="gone"?null:ar(n,...e);async function zb(){y.phase="night",K.seen.roll=!0,Yn(),y.found=new Set,y.busy=!1,b.torch=b.torchOn=!0,ta(0),Ze(1,1.4),_e("fan",1,1),th.forEach((n,e)=>{e!==1&&e!==4&&W_(n.at,e%3,()=>y.phase==="night"&&!y.hold)}),v.onStep=_C,wC(),await et(0,1.2),vC(),SC(),Ei("Drag to look. Tap things to check them.",6)}var xs=n=>{y.found.has(n)||(y.found.add(n),y.foundAt=Y.now)};async function vC(){let n=Y.now;for(;y.phase==="night";){if(await I(.15),y.busy||y.hold)continue;let e=y.found.size;k.state==="lie"?(y.stage===0&&!k.eyes&&k.turned===1&&k.unseen>2&&Y.now>y.listen&&(k.turned=.4,k.mark=null),y.stage===0&&k.unseen>1&&(e>=2||Y.now-n>18)?(y.stage=1,k.eyes=1):y.stage===1&&k.unseen>1.6&&(e>=3||Y.now-n>30)?(y.stage=2,k.turned=1,k.turn=1,k.stare=1,U("sag",{at:Ir,g:.5})):y.stage===2&&k.unseen>1.6&&(e>=4||Y.now-n>42)&&(y.stage=3,e0())):k.state==="sit"&&Zt(.7)&&!y.told&&Y.now-(y.sat||0)>6&&e>=3?(y.told=!0,await I(.8),y.phase==="night"&&!y.busy&&i0("i_keep",.3)):k.state==="sit"&&!y.roamed&&k.unseen>2&&Y.now-(y.sat||0)>7&&(e>=5||Y.now-n>54)?(y.roamed=Y.now,y.spotted=!1,U("sag",{at:Ir,g:.7}),Yt("stand",{x:-.3,z:3.75,stare:1,gain:.26,shine:.9}),k.stare=1,Ze(.35,.6),ka(.5,2.9,.5),un(.8,()=>{k.state==="stand"&&ka(-.3,3.7,.6)}),U("drip",{at:[-.3,.1,3.7],g:.7,delay:1.5})):k.state==="stand"&&y.roamed&&!y.spotted&&Y.now-y.roamed<16?Zt(.6)?(y.spotted=!0,ge([14,60,14]),U("heart",{via:"head",g:.5}),Ze(.1,.2)):!y.bare&&Gy(1.9,2.3,.4)&&(y.bare=!0,tt("(His bed is empty.)","",2.4,0)):k.state==="stand"&&k.unseen>1.4&&(e0(),Ze(1,1.5))}}function e0(n={}){Yt("sit",{stare:1,...n}),k.stare=1,y.sat=Y.now,U("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function wC(){let n=()=>y.phase!=="night"||k.state!=="lie"||y.hold||Y.now<y.listen;for(;y.phase==="night";){if(n()){await I(.1);continue}let e=U("sleep1",{at:Ir,g:.62,ref:.9,roll:1.2,rate:.92});k.air=k.time,await Ge(n,(e.len||5.3)+.02)&&(e.stop(.12),k.air=null)}k.air=null}function _C(){y.phase==="night"&&(U("mine",{at:[v.p.x,.05,v.p.z]}),k.state==="lie"&&ky(v.p.x-Ir[0],v.p.z-Ir[2])<1.75&&(y.listen=bh(y.listen,Y.now+1.1)))}function r0(n){if(y.phase!=="night"||k.state==="gone")return .8;y.loud++;let e=ol("hold"+y.loud,[2.6,3.2,4]),t=!y.heard&&k.state==="lie";return k.state==="stand"?.8:(un(.18,()=>{y.listen=bh(y.listen,Y.now+e)}),k.mark=W(...n),k.ease=0,bC(e),t&&(y.heard=!0,un(.7,()=>{Ca()&&tt("(Ravi\u2019s breathing stops.)","",2.4,2)}),un(e+.5,()=>{Db()&&k.state==="lie"&&tt("(It starts again.)","",2,2)})),t?2.6:.9)}async function bC(n){let e=y.look={},t=k.state;t==="lie"&&(k.eyes=1,k.turned=1);let i=()=>y.look!==e||k.state!==t,r=ol("eyes"+y.loud,[.6,.85,1.2]),a=Y.now+n+20,s=()=>t!=="lie"||ie.position.distanceTo(ii())<2.1,o=0,l=Y.now;for(;o<r&&Y.now<a;){if(await I(.05),i())return;o=Zt(.5)&&s()?o+Y.now-l:0,l=Y.now}t==="lie"?y.stage===0&&(k.eyes=0):(k.ease=1.5,k.mark=null,await I(3),y.look===e&&(k.ease=0))}pt.noise=r0;async function SC(){if(await Ge(()=>y.phase!=="night"||y.found.size>=3||Y.now-(y.foundAt||y.t0||Y.now)>40,30),y.phase==="night"){for(let n=0;y.phase==="night"&&n<3;n++){if(await Ge(()=>!y.busy&&Ca()&&k.state!=="stand"||y.phase!=="night",60),y.phase!=="night")return;on("Done looking? Climb up to your bunk",W(...st.upper.at),{words:.8,secs:11,act:TC}),n&&!v.grab&&Te(st.upper.at[0],st.upper.at[1]-.25,st.upper.at[2],.7);let e=y.found.size;await I(n?14:16),y.found.size>e&&y.more!==4&&(y.more=(y.more||0)+1,n--)}await Ge(()=>!y.busy||y.phase!=="night",60),y.phase==="night"&&(y.busy=!0,await ue("I\u2019d been up since five. I\u2019d only close my eyes until the phone rang.",2.4),yf(!1))}}var Pr=()=>y.phase==="night"&&!y.busy,kr=n=>async e=>{if(Pr()){y.busy=!0,ct();try{await n(e)}finally{y.busy=!1}}},MC=[1.95,1.52,2.5,1.95,.86,1.12],TC=kr(async()=>{ct(),yf(!1)});So([{id:"myBunk",when:Pr,hit:gs(...MC),tap:kr(async()=>{if(ct(),!y.sure){y.sure=!0,await ue(y.found.has("lockRavi")?"My bunk. I could sleep now. Or look around first.":"My bunk. I could sleep now. Or look in Ravi\u2019s locker first, next to the door.",3.6);return}yf(!1)})},{id:"him",when:()=>Pr()&&k.state!=="gone",hit:n=>{let e=ii();return k.state==="stand"?$n(n,[k.x,1,k.z,.6,1.7,.5]):k.state==="sit"?$n(n,[k.x,.8,k.z,.8,1.1,.7]):$n(n,[2,.72,2.5,1.9,.5,1])},tap:kr(CC)},{id:"tin",when:()=>Pr()&&ff(b.lockRavi)>1,at:["lockRavi","tin"],hit:n=>$n(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:kr(AC)},{id:"slip",when:()=>Pr()&&ff(b.lockRavi)>1,at:["lockRavi","tin"],hit:vo("p_note",.026),tap:kr(async()=>{El("p_note"),xs("slip"),ks("slip"),await I(1.1),await ue("His slip to go home for the weekend.",2.6),await ue("If the medic saw that shoulder, he couldn\u2019t go.",3.2),zu(),await I(.6)})},{id:"third",when:Pr,hit:gs(-2.98,1.05,1.36,.1,2.1,.95),tap:kr(EC)},{id:"second",when:Pr,hit:gs(2.98,1.05,1.46,.1,2.1,.95),tap:kr(async()=>{v.at!=="desk"&&await ut("desk"),Te(2.9,1.2,1.4,1.2),xs("second"),await ue("The way out. It was pouring.",2.6)})},{id:"first",when:Pr,hit:gs(0,1.05,0,.95,2.1,.08),tap:kr(async()=>{await ut("door"),xs("first"),U("rattle",{at:[-.35,1,.04],g:.6}),await I(r0([-.35,1,.04])),await ue("The way in. Sergeant had locked up for the night.",3)})},{id:"boots",when:()=>Pr()&&we.boots.visible,hit:gs(1.26,.1,1.8,.5,.3,.5),tap:kr(async()=>{await ut("boots",1.1),xs("boots"),U("drip",{at:[1.3,.1,1.8],g:.8}),ci(W(1.18,.115,1.8),"point","i",1),await ue("His boots. Soaking wet.",2.6),await i0("i_fell",.4)})},{id:"phoneLook",when:Pr,hit:gs(1.72,.92,.24,.36,.4,.3),tap:kr(async()=>{await ut("cradle",1),xs("phone"),ci(W(1.7,.9,.3),"palm","p",.8),await ue("The other end of the one at the hut. One wire, going out under the door. Nobody else can call it.",4.8)})},{id:"matchLook",when:()=>Pr()&&["desk","cradle","cover"].includes(v.at),hit:gs(1.585,.785,.545,.13,.06,.12),tap:kr(async()=>{xs("match"),ci(W(1.585,.7735,.545),"pinch","i",1.1,W(.3,1,.2)),await ue("My match. The long one.",2.2),await ue("I never saw the one he kept.",2.2)})},{id:"bookLook",when:()=>Pr()&&v.at!=="cover",hit:gs(1.4,.78,.475,.27,.06,.37),tap:kr(async()=>{await ut("cover",1),xs("book"),await ue("The roll call book. Eight names, eight ticks.",3)})},{id:"sleepers",when:Pr,hit:n=>{for(let e of th){let t=$n(n,e.box);if(t!=null)return y.who=e,t}return null},tap:kr(async()=>{let n=y.who;v.at!=="aisle"&&n.at[2]>4&&await ut("aisle"),Te(...n.at,1.2),await ue({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function AC(){if(await ut("tin",1),y.tin||(ci(W(-.95,1.73,.42),"grip","m",.8),U("lid_off",{at:[-.95,1.7,.4]}),we.lidTo=1,await I(r0([-.95,1.7,.4]))),y.tin){await ue("Still one left.",1.8);return}y.tin=!0,pa("tin"),xs("tin"),y.hold=!0,await ue("Pineapple tarts, from his mum. One left.",3),await ue("We fight over the last one every time.",2.8),y.busy=!0,wh(.15,.6),(k.state==="stand"||Zt(1))&&await Ge(()=>!Zt(1),3),await I(ol("tin",[.1,.7,1.5])),e0(),U("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),tt("(Behind you, wet cloth moves.)","",2.8,2),Ze(.45,.6),un(1.4,()=>{Zt(.8)||Ei("Turn around",6)}),await Ge(()=>Zt(.72),6)||(Te(...ii().toArray(),1.5),await Ge(()=>Zt(.72),3)),ct(),ge([12,50,12]),await I(1.5),await i0("i_looking",.5),y.sat=Y.now,Ze(1,1),y.hold=!1,wh(1,1)}async function EC(){await ut("third",1.5),xs("third"),U("handle",{at:[-2.9,.95,1.5],g:.8}),ge([10,40,10]),await I(r0([-2.9,.95,1.5])),await ue("The third door. Locked.",2),await ue("Somebody scratched a name in the paint, a long time ago.",3),ks("name"),pa("third"),y.hold=!0,wh(.1,.6),await Ge(()=>!Zt(1.05),2),Ze(.2,.6),await I(ol("third",[.3,.9,1.7]));let n=(t,i,r)=>{y.wet=1-(y.wet||0),U("step"+y.wet,{at:[t,.05,i],g:r})},e=ol("steps",[.55,.7,.9]);Zt(1.05)||(k.state!=="stand"&&(U("sag",{at:Ir,g:.7}),await I(.8)),n(.7,1.9,.6),await I(e),n(.1,1.75,.7),await I(e)),Zt(1.05)||(Yt("stand",{x:-.45,z:1.62,stare:1}),k.stare=1,n(-.4,1.6,.8)),await I(.7),we.shade.on=!0,mf(.9),un(.24,()=>{b.flash=bh(b.flash,.85)}),un(2.4,()=>{we.shade.on=!1}),U("inhale",{at:[-.6,1.5,1.55],ref:.8}),await I(1.95),await i0("i_touch",.2),un(.5,()=>{!Zt(.75)&&y.hold&&on("He\u2019s right behind you",null,{words:0,secs:6})}),un(1.9,()=>{y.hold&&!v.grab&&!Zt(.9)&&Te(k.x,1.45,k.z,1.5)}),await Ge(()=>Zt(.7),7)?(ct(),ge([14,60,14]),await I(1.8)):await RC(n,e),Ze(1,1),y.hold=!1,wh(1,1)}async function RC(n,e){if(ct(),k.state==="stand"){tt("(Wet steps, going back to his bed.)","",3.4,2);for(let[t,i,r]of[[.15,1.75,.7],[.75,1.9,.55]]){if(Zt(.9)){ge([14,60,14]);return}Yt("stand",{x:t,z:i,stare:1}),k.stare=1,n(t,i,r),await I(e)}Zt(.9)||(e0(),U("sag",{at:Ir,g:.8})),await I(1)}}async function CC(){for(k.state==="lie"?(k.turned=1,await ut("asleep",1.2)):k.state==="sit"?await ut("him",1.1):Te(...ii().toArray()),xs("him");;){let n=[];if(y.askedShoulder||n.push({t:"\u201CShoulder still pain?\u201D",id:"shoulder"}),y.tin&&!y.askedTart&&n.push({t:"\u201CLast one. You want?\u201D",id:"tart"}),y.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await ue(k.state==="lie"?"He was only pretending to sleep.":"He kept looking at me.",2.6);return}let e=await In(n);if(e==="leave"||!e)return;if(e==="shoulder"&&(y.askedShoulder=!0,await mn("y_shoulder",.5),k.eyes=1,await ar("i_pain",.5),k.rub=1,U("cloth",{at:ii().toArray(),g:.6}),await ue("He rubbed it. The left one.",2.8),ks("shoulder"),k.rub=0),e==="tart"&&(y.askedTart=!0,await mn("y_tart",.6),k.eyes=1,await ar("i_tart",.6),await ue("He\u2019s never said no to that before.",2.6),ks("tart")),e==="torch"){y.shone=!0;let t=ii();U("torch",{g:.7}),b.beam={at:W(v.p.x-.1,v.p.y-.12,v.p.z),to:t.clone(),k:1.25,speed:40},ge(10),await I(.35),k.eyes=1,k.stare=1,k.shine=.5,Ze(.3,.4),await I(4.2),await ar("i_eyes",.4),await ue("An hour later, his face was still wet.",2.8),ks("face"),U("torch",{g:.6}),b.beam.k=0,await I(.5),b.beam=null,k.stare=0}}}async function IC(){let n=[-.95,1.6,.45],e=["lockRavi","lockLee"].filter(r=>ff(b[r+"To"])>1),t=(r,a,s)=>{y.wet=1-(y.wet||0),U("step"+y.wet,{at:[r,.05,a],g:s})},i=ol("dark",[.5,.65,.85]);if(y.hold=!0,v.onStep=null,y.tin&&we.lidTo&&(Ze(.3,.5),await I(.6+i),we.lidTo=0,U("lid_on",{at:n,g:1.2}),tt("(The lid goes back on the tin.)","",3,2),await I(1.3)),e.length){Ze(.3,.5),await I(.4+i);for(let r of e)b[r+"To"]=0;U("locker_shut",{at:n,g:.6}),y.tin||tt("(A locker door closes.)","",3,2),await I(1.2)}e.length||y.tin?(t(-.2,1.3,.6),await I(i),t(.6,1.7,.55),await I(i+.2),U("sag",{at:Ir,g:.7}),await I(1.1)):y.loud||(await I(.5+i),U("step0",{at:[1.15,.05,1.5],g:.35}),tt("(One wet step, next to your bunk.)","",2.6,2),await I(2.8)),await PC(i),y.hold=!1,Ze(1,.6)}async function PC(n){Ze(.14,.8),_e("fan",.12,.6),await I(.7),ka(1.5,1.5,.5),await I(n+.25),ka(2,1.72,.6),await I(.5);let e=a=>U("inhale",{at:[2.3,1.72,1.98],g:a,ref:.5});e(1),tt("(Somebody is breathing, next to your face.)","",3,2),await I(2),ta(2,!0),Xt("pillow"),Yt("stand",{x:2.19,z:1.9,stare:1,dead:.42,shine:.8,gain:.8}),k.stare=1;let t=y.over={},i=()=>y.over===t;(async()=>{for(let a=0;i();a++){if(await I(3.4),!i())return;e(.9),a===3&&K.sway&&yi("keep")}})();let r=await In([{t:"Open your eyes",id:"open",act:!0},{t:"Keep them shut",id:"keep",act:!0}]);y.over=null,r==="open"?(await et(.5,.5),await I(.15),await et(0,.3),ge([20,40,70]),Nt(.3,.2),U("heart",{via:"head",g:.6}),U("drip",{at:[2.25,1.6,2],g:.9,delay:.9}),await I(2.7),await et(1,.1),Nt(0,.6),await I(.5),ka(1.9,1.7,.6),U("sag",{at:Ir,g:1,delay:.6}),Yt("lie",{eyes:0}),await I(1.5),await et(0,.3),await I(1.1),await ue("When I looked again he was back in bed. He only wanted to see if I was asleep. That\u2019s what I told myself.",4),await et(1,.8)):(await I(.6),U("drip",{via:"head",g:1}),ge(14),tt("(A drop of cold water lands on your cheek.)","",3,2),await I(2.4),e(1),await I(1.5),ka(1.9,1.7,.6),await I(n),ka(1.5,1.8,.5),await I(.4),U("sag",{at:Ir,g:.8}),Yt("lie",{eyes:0}),await I(1.1),await ue("He only wanted to see if I was asleep. That\u2019s what I told myself.",3.2)),_e("fan",1,1)}async function yf(n){if(y.phase==="call")return;y.phase="call",y.busy=!0,ct(),b.torch=b.torchOn=!1,n?(pl([gf(),Uc()[0]]),n0(),at.sheets.forEach(i=>i.bend()),Er("desk"),K.seen.call?await Ri("2350","Bunk 44",1.4):await Ri("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await ut("him",1),await et(1,.9),await IC(),K.resume={at:"phone",tin:!!y.tin},Yn(),await Ri("2350","Bunk 44",2)),b.minutes=1430,ta(1),Xt("top"),Yt("lie",{eyes:1}),q_(),Ze(.8,1),y.ringing=!0,await et(0,1.1),await I(1.6),K.seen.call||(tt("The label says RANGE HUT. The range is closed.","",3.4,0),await I(3.2)),await Ge(()=>!b.ring,2),await ar("i_take",.3,"Ravi, below you");let[e,t]=await Fb();if(e==="let")return pa("let"),Vb(1,t);ct(),await Bb(t),await Fy(),Hb()}async function Fb(){let n=y.rise={up:0},e=()=>y.rise===n,t=K.assist?1.5:1,i=In([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}],K.sway?12.1*t+2.3:0);(async()=>(await I(4.5*t),e()&&(n.up=1,await Ob(.44),e()&&(n.up=2,tt("(He\u2019s standing at the phone.)","",2.6,2),K.sway&&(await I(4.2*t),e()&&(k.follow=!0,k.stare=1,ge([12,50,20]),U("heart",{via:"head",g:.5}),await I(3.4*t),e()&&yi("let")))))))();let r=await i;return y.rise=null,[r,n.up]}async function Ob(n){U("sag",{at:Ir,g:1}),Yt("stand",{x:1.02,z:2.02,yaw:jm,follow:!1}),k.onStep=()=>{U("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.8}),U("drip",{at:[k.x,.05,k.z],g:.6,delay:.12})},v.grab||Te(1.4,1.1,.8),await Ul(1.34,1.04,n),k.follow=!1,k.yaw=jm*.93}async function Bb(n){if(!n)return ut("desk",2.2);y.upright=!0,k.to=k.arrived=null,await et(1,.4),U("blanket",{at:[1.9,1.5,2.3],g:.6}),await I(.5),Yt("stand",{x:.84,z:1.5,stare:1}),k.stare=1,Xt("desk"),ka(.9,1.5,.6),await et(0,.4)}async function Fy(){b.held||ba(),await I(.7),y.ringing=!1}async function Vb(n,e=0){e?e===1&&(k.follow=!1,await Ul(1.34,1.04,.5)):(await I(.3),await Ob(.5)),k.follow=!1,k.stare=0,k.yaw=jm*.93,await I(.4),y.ringing=!1,U("pick",{at:rr,g:.9}),k.ear=1,await I(.7);let t=U(n>1?"p_let1":"p_lee",{at:rr,g:.55,lp:1500});if(tt(n>1?"(The voice is much weaker now.)":"(A small voice in the receiver. Too far to hear the words.)","",t.len,2),await I(t.len+.35),await ar("i_every",.5),k.ear=0,await I(.35),U("clack",{at:rr,g:.8}),await I(.9),await mn("y_whowas",.5),k.follow=!0,k.stare=1,await I(1.4),n===2&&await ue("He never asked who it was. Either time.",3.5),await ar(n>1?"i_wrong2":"i_wrong",.8),n>1)return Ho("present");await ue("That phone only had one wire. I was too tired to think about it.",3.4),await I(.4),await et(1,1),xf("let")}async function xf(n,e){if(y.late=!0,y.first=n,y.busy=!0,K.resume={at:"phone",tin:!!y.tin,late:n,forcedDown:!!y.forcedDown,asked:!!(y.askedBefore||y.asked?.size)},Yn(),e?(y.phase="call",ct(),pl([gf(),Uc()[0]]),n0(),at.sheets.forEach(r=>r.bend()),Er("desk"),await Ri("0020",n==="let"?"The man in Ravi\u2019s bed said it was a wrong number.":"Ravi had called from the range hut. The line went dead.",3.6)):await Ri("0020","Half an hour later",2),b.minutes=1460,ta(1),n==="down")return LC();Xt("top"),Yt("lie",{eyes:0}),y.ringing=!0,await et(0,1),await I(1.8),await Ge(()=>!b.ring,2),await ar("i_take",.3,"Ravi, below you");let[t,i]=await Fb();if(t==="let")return Vb(2,i);await Bb(i),await Fy(),Vy()}var dr=[.74,.77];async function Oy(){let n=[["stand",1.02,2.1],["stand",.92,1.62],["stand",.84,1.22]],e=y.upright?2:0;for(k.path=n;y.live&&!y.beside;){if(await Ge(()=>!y.live||y.beside||k.unseen>2.2&&!y.hold&&!y.scare&&Ca(),60),!y.live||y.beside)return;if(k.unseen<=2.2)continue;let[t,i,r]=n[Vo(e,n.length-1)];e<n.length&&(Yt(t,{x:i,z:r,stare:1}),k.stare=1,U("step0",{at:[i,.05,r],g:.35}),U("drip",{at:[i,.05,r],g:.5,delay:.3}),e++),k.unseen=0,await I(3)}}var Pn=(n,e=.4,t)=>gy(n,e,{who:"On the phone",...t}),Pi=(n,e=.4)=>ar(n,e,y.beside?"Next to you":Zt(.7)?"In front of you":"Behind you"),vs=(n=1.1)=>{v.grab||Te(...ii().toArray(),n)},a0=()=>{v.grab||Te(1.7,.95,.25,1)};async function Hb(){Hi("open"),await mn("y_bunk",.3),Ze(.55,1),await Pn("p_lee",.3),await Pn("p_leg",.35),y.upright||(U("sag",{at:Ir,g:1.2}),Yt("sit",{stare:0})),await I(.5),y.live=!0,await Pi("i_who",.5),un(.2,()=>{Zt(.8)||Ei("Drag to look behind you",5)}),await mn("y_hes",.7),vs(),await Ge(()=>Zt(.7),1.6)||(v.ox=0,vs(1.6),await Ge(()=>Zt(.7),1)),await ue("He wasn\u2019t looking at me. He was looking at the phone.",3.2),await Pi("i_dont",.4),ct(),await mn("y_why",.25),await Pi("i_forgot",.35),await Pn("p_who",.45),await Pn("p_voice",.35),await Pn("p_notme",.3),k.stare=1,_e("fan",.16,.25),Ze(.16,.3),await I(1.05),await Pi("i_good",.3),_e("fan",1,1),Ze(.55,.9),await ue("If I sent Hafiz out to check, who would come back wearing his face?",3.4),K.seen.call=!0,Yn(),Oy(),Gb()}var Rb={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await Pn("p_sun",.3),await Pi("i_sun",.4)}},gun:{t:"\u201CWho carried the gun today?\u201D",ask:"q_gun",run:async()=>{await Pn("p_gun",.35),await Pi("i_gun",.4)}},plank:{t:"\u201CWhat happened at the plank?\u201D",ask:"q_plank",run:async()=>{await Pn("p_plank",.4),await Pi("i_plank",.5)}},sho:{t:"\u201CWhich shoulder?\u201D",ask:"q_sho",run:async()=>{await Pn("p_sho",.4),k.rub=1,await Pi("i_sho",.6),await mn("y_sho",.4),await Pi("i_sho2",.5),k.rub=0}},tart:{t:"\u201CWho gets the last tart?\u201D",ask:"q_tart",when:()=>y.tin,run:async()=>{await Pn("p_tart",.4),await Pi("i_tart2",.5),await mn("y_tart2",.4),await Pi("i_tart3",.5)}}};async function Gb(){y.asked||=new Set;let n="top",e=()=>Y.now-y.idle;for(y.idle=Y.now,kC();y.live;){let t=Object.entries(Rb).filter(([o,l])=>!y.asked.has(o)&&(!l.when||l.when())),i=t.length&&y.asked.size<3,r=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})).slice(0,4),...y.found?.has("match")||y.asked.size>=2?[{t:"\u201CWhere\u2019s your match?\u201D",id:"match"}]:[],{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0},{t:"Pull the wire so no one else picks up",id:"wire",act:!0}];if(y.want)return y.want=!1,Ib();if(y.scare){await Ge(()=>!y.scare);continue}let a=await In(r);if(!y.live)return;if(a==="wait"||!a){await Ge(()=>!y.scare);continue}if(a==="pressure"){n="top",await Cb();continue}if(a==="ask"||a==="back"){n=a==="ask"?"ask":"top";continue}if(a==="sergeant")return Hy();if(a==="down")return Dy();if(a==="wire")return OC();if(a==="match")return Ib();n="top",y.talking=!0;let s=Rb[a];y.asked.add(a),pa("ask"),a==="sho"&&ks("shoulder"),a==="tart"&&ks("tart"),await mn(s.ask,.35),await s.run(),y.asked.size>=3&&await Pn("p_nomore",.5),y.talking=!1,y.idle=Y.now,y.asked.size>=2&&!y.both&&await Cb()}}async function kC(){let n=0;for(;y.live;){if(await I(.5),!y.live)return;if(y.talking||y.scare||!Eu()){y.idle=Y.now;continue}let e=Y.now-y.idle;e>9&&!y.both&&n<1&&(n=1,Pn("p_still",.3)),e>17&&!y.both&&(yi("pressure"),n=1)}}async function Cb(){if(y.both=y.scare=!0,!b.held){y.scare=!1;return}a0(),Ze(.15,.5),await I(.5),gy("p_listen",.2,{who:"On the phone"}),await I(.34),U("i_listen",{at:ii().toArray(),g:1.6,wet:.4}),await I(1.7),k.state!=="gone"&&Zt(1)&&await Ge(()=>!Zt(1),2.2),k.y=-9,Yt("stand",{x:dr[0],z:dr[1],gain:.72,stare:1}),k.y=-9,ta(2),v.grab||Te(1.5,.9,2.3,1.3),await I(1.1),Gy(1.9,2.3,.7)||tt("(His bed is empty.)","",2,0),await I(.9),await Pn("p_down",.35),v.glance=null,y.beside=!0,U("i_down",{at:df(),g:1.3,wet:0,ref:.5,lp:3600}),tt("Put down.","In your other ear",2.4,0),ge([10,30,60]),await I(.9),k.y=0,Yt("stand",{x:dr[0],z:dr[1],gain:.72,stare:1}),k.stare=1,await Ge(()=>Zt(.6),1.6)||Te(...ii().toArray(),1.6),await Ge(()=>Zt(.6),2.6),Nt(.35,.3),v.shake=.22,ge([30,40,80]),Wb(),await I(1.7),await NC(),y.scare=!1,y.idle=Y.now}async function Wb(){for(Rr.drops=[];y.beside&&(y.live||y.truth)&&!k.boy;){let n=ii();if(n.y-=.1,n.x+=.3,n.z-=.16,await I(1.3+ea()*1.6),!y.beside||k.boy)return;w_(n,.782,()=>{U("drip",{at:[1.35,.78,.5],g:Ca()?.9:.3}),Rr.drops.push([650+(ea()-.5)*74,628+(ea()-.5)*60,12+ea()*20]),Rr.drops.length>14&&Rr.drops.shift(),bo()})}}async function Ib(){for(y.talking=!0,ci(W(1.585,.7735,.545),"pinch","i",1.2,W(.3,1,.2)),U("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),Er(""),ge(10),await I(.5),await mn("q_match",.4),await Pi("i_match",.6),await Pn("p_match",.9),await Pn("p_long",.6),await mn("y_cannot",.5),await Pn("p_both",.8),await ue("I never heard it break.",2.4),ks("match"),pa("match"),ta(2),y.beside||(y.beside=!0,Yt("stand",{x:dr[0],z:dr[1],gain:.72,stare:1})),vs(1.3),await Ge(()=>Zt(.7),2),y.stop=!0,Ze(.2,.5),await mn("y_both",.4),k.stare=1,Ze(0,.25),_e("fan",0,.3),await I(2.2),await Pi("i_how",1.6),await mn("y_how",.4),await I(2.8),await Pi("i_please",.55),Ze(.5,1.2),_e("fan",1,1.5),y.caught=!0,y.talking=!1,a0();;)if(await In([{t:"Wake the bunk and get help",id:"sergeant",act:!0}])==="sergeant")return Hy()}async function Dy(){if(y.live=!1,pa("down"),ct(),cs(),Ze(.8,1),await I(1),vs(),await Ge(()=>Zt(.8),2),await Pi("i_sleep",.6),await ue("He was right there. I wanted to believe him.",3.4),y.late)return Ho("nobody");await et(1,.9),xf("down")}async function LC(){if(y.forcedDown)return DC();if(y.beside=!1,Yt("sit",{eyes:1}),Xt("desk"),y.ringing=!0,await et(0,.9),await I(1.4),on("Tap the phone to answer",W(...rr),{words:1.8,secs:24}),y.canLift=!0,await Ge(()=>b.held||y.gaveUp,26),y.canLift=!1,ct(),!b.held)return y.missedSecond=!0,y.ringing=!1,Ho("nobody");y.ringing=!1,await I(.6),Vy()}async function DC(){y.beside=!1,y.ringing=!1,ta(2,!0),Xt("pillow"),Yt("stand",{x:2.19,z:1.9,stare:1,dead:.42,shine:.8,gain:.8}),k.stare=1,Ze(.3,.4),await et(0,.9),U("drip",{at:[2.25,1.6,2],g:.8}),await I(1),await ue("He hadn\u2019t moved. Each time I opened my eyes, he was looking at me.",3.6),y.ringing=!0,await I(1),k.follow=!1,k.stare=0,k.yaw=Kl(rr[0]-k.x,rr[2]-k.z),await I(1.2),await Ge(()=>!b.ring,2);let n=K.sway?K.assist?18:11:1/0,e=y.rise={};Ge(()=>y.rise!==e,n).then(i=>{!i&&y.rise===e&&yi("still")});let t=await In([{t:"Get to the phone before him",id:"down",act:!0},{t:"Keep still",id:"still",act:!0}],n<99?n:0);if(y.rise=null,t!=="down")return k.follow=!0,k.stare=1,await Ge(()=>!b.ring,3),y.ringing=!1,await I(1.6),await ar("i_sleep",.8,"Next to you"),y.missedSecond=!0,Ho("nobody");await et(1,.22),U("blanket",{at:[1.9,1.5,2.3],g:.9}),await I(.45),Yt("stand",{x:.84,z:1.4,stare:1}),k.stare=1,y.upright=!0,Xt("desk"),await et(0,.25),await Fy(),Vy()}async function NC(){await ut("cradle",.8);let n=W(1.34,1.02,.24),e=y.pressure={tipAt:n,start:Y.now,limit:K.assist?14:9},t=()=>y.pressure===e;ya(n),U("cloth",{at:[1.25,1,.38],g:.85}),_e("fan",.14,.35);let i=In([{t:"Shout for Hafiz",id:"sergeant",act:!0}]);un(.5,()=>{t()&&on("Swipe or tap his hand away",()=>n,{first:0,words:.1})}),un(1.45,()=>{t()&&Pn("p_still",.15)});for(let[a,s]of[[.4,.22],[3.8,.33],[5.1,.42],[6.2,.5],[7.1,.56],[7.9,.62]])un(a,()=>{t()&&U("heart",{via:"head",g:s})});un(4,()=>{t()&&(U("drip",{at:rr,g:.8}),ge(18))}),Ge(()=>!t()||K.sway&&Y.now-e.start>=e.limit).then(()=>{t()&&yi("cut")});let r=await i;if(y.pressure=null,ct(),b.hangAsk=0,r==="cut"){y.live=!1,qb(n),await I(1.5),Ge(()=>y.pressed!==n,14).then(o=>{o||yi("back")});let s=await In([{t:"Shout for Hafiz",id:"sergeant",act:!0},{t:"Put the receiver back",id:"back",act:!0}]);return y.pressed=null,s==="back"?(y.forcedDown=!0,y.beside=y.scare=!1,pa("down"),cs(),ya(null),Nt(.04,.6),await ut("desk",.62),Ze(.7,.6),vs(),await ar("i_wrong",.6,"Next to you"),await ue("He followed me back to my bunk, and stood there until I lay down. Each time I breathed in to shout, he put his hand back.",4.8),await et(1,.8),xf("down")):(y.both=!0,y.scare=!1,pf(n))}if(await By(n),_e("fan",1,.8),Nt(.04,.6),await ut("desk",.62),r==="sergeant")return y.scare=!1,Hy();U("crackle",{via:"phone",g:.5}),await ue("He looked at the others, asleep. Then he looked at me.",3.2),UC()}function qb(n){y.pressed=n,n.y=.858,ya(n),U("tap",{at:rr,g:1}),Hi(null),Ze(.2,.2),_e("fan",0,.2),ge([30,45,80]),tt("(The line goes dead.)","",1.8,0)}async function By(n){let e=n.x,t=n.y,i=Y.now;y.pressed=null,U("cloth",{at:rr,g:1.2,rate:1.4}),ge(30),K.sway&&(v.jolt=.24),await Ge(()=>{let r=Vo(1,(Y.now-i)/.22);return n.x=e-.55*r*r,n.y=t+.14*r,ya(n),r>=1}),ya(null)}async function UC(){let n=()=>Eu()&&!y.talking&&!y.scare&&Ca();for(let e=0;e<3&&y.live;e++){if(await I(e?9:6),await Ge(()=>!y.live||n(),60),!y.live)return;let t=i=>{b.T.lamp=i,K.sway&&(b.L.lamp=i)};if(K.sway)for(let i of[.3,.9,.12,.7,0])t(i),U("tap",{at:[1.5,1.1,.2],g:.12,rate:2.2}),await I(.07);else t(0),await I(.8);if(Ze(.08,.1),_e("fan",0,.15),await I(.8),!y.live){t(vh[2].lamp);return}if(Yt("stand",{...Qm([.62,.5,.42][e],[0,.3,-.12][e]),gain:.72,stare:1,dead:.36+.14*e,shine:.8+.1*e}),k.stare=1,ka(k.x,k.z,.7),await I(.55),U("inhale",{at:df(),g:1,ref:.5}),e===1&&(U("i_down",{at:df(),g:1.1,wet:0,ref:.5,lp:3e3}),tt("Put down.","In the dark",2,0)),await I(1),!y.live){t(vh[2].lamp);return}if(v.grab||Te(...ii().toArray(),K.sway?.25:.9),t(.55),Nt(.34,.15),ge([30,40,80]),U("heart",{via:"head",g:.6}),K.sway&&(v.shake=.25),await I(2),!y.live)return;b.T.lamp=vh[2].lamp-.12*e,Nt(.08,1.4),Ze(.4,1.4),_e("fan",.5,1.4)}}async function zC(){y.both=!0,_e("fan",.14,.3),U("cloth",{at:[1.25,1,.38],g:.85}),await ut("cradle",.7);let n=W(1.34,1.02,.24),e=y.pressure={tipAt:n,start:Y.now,limit:1.9},t=()=>y.pressure===e;ya(n);let i=In([{t:"Knock his hand away",id:"push",act:!0}]);un(1.9,()=>{t()&&(e.start=-99,qb(n),e.down=!0)}),un(2.6,()=>{t()&&on("Swipe or tap his hand away",()=>n,{first:0,words:.1})}),un(6.4,()=>{if(t())for(let a=0;a<5;a++)U("boot"+a%3,{at:[.1,.1,-3+a*.4],g:.9,delay:a*.24})}),un(8,()=>{t()&&yi("free")}),await i;let r=e.down;y.pressure=null,ct(),await By(n),Hi("open"),U("crackle",{via:"phone",g:.6}),Ze(.6,.6),_e("fan",1,.8),await ut("desk",.6),r&&await Pn("p_still",.5)}function FC(){let n=y.pressure;if(!n||n.down)return;let e=Y.now-n.start,t=Vo(1,e/n.limit);n.tipAt.set(1.697-.35*Math.exp(-e*2.1),.991-.117*t-.026*Math.exp(-((e-2.3)**2)/.15)+.002*Ny(4*e),.217+.035*(1-t)),ya(n.tipAt)}async function OC(){y.live=!1,pa("wire"),a0(),await ut("cradle",.8),ci(W(1.86,.74,.05),"grip","m",1),await I(.55),we.cut=!0,we.wire.visible=!1,we.torn.visible=!0,U("rattle",{at:[1.86,.6,.05],g:1}),U("crackle",{via:"phone",g:.9}),ge([30,30,60]),v.jolt=.7,await I(.8),Hi(null),cs(),Ze(.7,1),await I(1.1),await ut("desk",.8),vs(),await Ge(()=>Zt(.8),2.4),await Pi("i_sleep",.7),await ue(y.both?"He\u2019d said the ghost called from the hut. I couldn\u2019t risk sending Hafiz.":"He was right there. So the one on the phone had to be the ghost.",3.8),await ue("I lay there staring at the loose wire.",2.4),Ho("wrong")}async function Vy(){Hi("open"),Ze(.5,1),await mn("y_bunk",.4),await Pn(y.first==="let"?"p_let1":"p_weak",1),y.first==="let"&&await ue("Half an hour. That was how long it took him to reach the phone again.",3),await Pn(y.first==="let"?"p_let2":"p_weak2",.6),y.live=!0,!y.upright&&k.state!=="sit"&&Yt("sit",{}),y.late=!0,Oy();let n=0;for(let[e,t]of[[11,"(He\u2019s breathing slower now.)"],[21,"(You can hardly hear him.)"]])un(e,()=>{y.live&&Ca()&&tt(t,"",2.8,2)});for(K.sway&&Ge(()=>!y.live,K.assist?46:32).then(e=>{!e&&y.live&&yi("gone")});;){let e=await In([{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0}]);if(e==="sergeant")return pf();if(e==="down")return Dy();if(e==="gone")return BC();if(++n>6)return Dy()}}async function BC(){y.live=!1,y.waited=!0,ct(),Ze(.1,.5),_e("fan",.1,.5),tt("(The breathing on the line has stopped.)","",3,0),await I(3.2),vs(),await Ge(()=>Zt(.8),2),await Pi("i_sleep",.9),Ho("nobody")}async function Hy(){return y.late||y.gagged?pf():(y.gagged=!0,await VC()?pf():HC())}async function VC(){y.live=!1,y.scare=!0,ct();let n=U("y_wake",{via:"head",g:1,wet:.35});tt("Every","You",1,1),await I(.42),n.stop(.02);let e=y.gag={k:0,slip:0,hits:0,need:3,start:Y.now,limit:K.assist?14:9},t=()=>y.gag===e,i=()=>K.sway?Vo(1,(Y.now-e.start)/e.limit):.25;if(U("grip",{via:"head",g:1.4}),U("cloth",{via:"head",g:1}),ge([60,30,120]),v.jolt=K.sway?.8:.2,Ze(0,.04),_e("fan",0,.04),Nt(.5,.05),b.T.lamp=y.beside?.5:.03,e.t=Y.now,y.beside||(y.beside=!0,un(.55,()=>{t()&&(b.T.lamp=.5)})),k.stare=1,Yt("stand",{...Qm(.46),gain:.85,stare:1,dead:.5,shine:.9}),v.ox*=.2,!v.grab){let a=ii();Te(a.x,a.y-(innerWidth>innerHeight?-.03:.1),a.z,.28)}tt("(A wet hand closes over your mouth.)","",2.6,0),un(.7,()=>{t()&&on(K.assist?"Tap again and again to pull it off":"Swipe hard, again and again, to pull it off",null,{first:9,words:.1})}),un(1.5,()=>{t()&&Pn("p_still",.2)}),un(4.4,()=>{t()&&(U("i_down",{at:df(),g:1.3,wet:0,ref:.5,lp:3600}),tt("Put down.","In your ear",2.2,0))});for(let a=.5,s=0;a<e.limit;a+=bh(.42,.95-s++*.05))un(a,()=>{t()&&U("heart",{via:"head",g:.35+.55*i()})});await Ge(()=>(De.shut.value=.58*i()**2,e.hits>=e.need||K.sway&&Y.now-e.start>e.limit));let r=e.hits>=e.need;if(y.gag=null,ct(),Nt(.04,.5),r){U("cloth",{via:"head",g:1.3,rate:1.5}),U("gasp",{via:"head",g:1.1}),ge(40);for(let a=0;a<.24;a+=.03)Zn(1-a/.24,1+a*5,Y.now),De.shut.value*=.6,await I(.03);return Zn(0),De.shut.value=0,b.T.lamp=vh[2].lamp,Yt("stand",{x:dr[0],z:dr[1],gain:.72,stare:1}),k.stare=1,v.ox=v.oy=0,v.grab||Te(dr[0],1.46,dr[1],.35),Ze(.6,.6),_e("fan",1,.8),y.scare=!1,await I(.25),!0}return await et(1,.5),Zn(0),!1}async function HC(){return U("tap",{at:rr,g:1}),Hi(null),ge([30,45,80]),await I(.9),y.forcedDown=!0,y.beside=y.scare=!1,pa("down"),cs(),ya(null),b.T.lamp=vh[2].lamp,await ue("I couldn\u2019t breathe. I don\u2019t remember getting back to my bunk.",3.8),xf("down")}async function pf(n){y.live=!1,n&&(await By(n),Hi("open"),U("crackle",{via:"phone",g:.6}),await ut("desk",.5)),ta(2),y.truth=!0,y.how=y.caught?"match":y.asked?.size?"asked":"none",pa(y.late?"late":"first"),ct(),Ze(.6,.6),Nt(0,.6),await mn("y_wake",.3),y.late&&await ue("This time he let me shout. That was how I knew it was too late.",3.6),y.beside||(y.beside=!0,Zt(1)&&await Ge(()=>!Zt(1),1.5),Yt("stand",{x:dr[0],z:dr[1],gain:.72,stare:1})),k.stare=1,(!y.both||y.late)&&Wb();for(let c of["tan","hafiz","lim"])U("blanket",{at:hf(c),g:.8,delay:ea()*.6});for(let c=0;c<6;c++)U("mine",{at:[0,.05,3.6-c*.6],g:1.6,delay:.5+c*.2});let e=W(v.p.x,1.3,v.p.z);$_([{i:0,x:.85,z:4.9,to:[.3,3.25],face:e,specs:1},{i:3,x:-.9,z:5.1,to:[-.62,2.95],face:e,pace:1.3},{i:4,x:-.85,z:5.9,to:[-.15,4.05],face:e,pace:.9}]),b.T.spill=.22,v.grab||Te(.12,1.38,3.2,1.1),await I(.9),await Wn("t_who","Ong",{at:[.3,1.5,3.3],g:2,wet:.5},.3).then(c=>I(c.len+.9)),v.grab||Te(1.4,1.05,.4,1);for(let c=0;c<4;c++)U("tap",{at:[.55,1.3,.15],g:.8,rate:1.5,delay:.2+c*.28});tt("(Somebody is trying the light switch. Nothing happens.)","",2.6,2),await I(1.9),y.late?(await mn("y_ravi",.8),tt("(Only rain.)","",2.4,2),await I(2.2),await ue("Somebody shouted, here. This time it was me.",3.4)):(n?await Pn("p_still",.4):!y.both&&b.held&&await zC(),a0(),await Pn("p_tell",.5),await In([{t:"\u201CI said you\u2019re here.\u201D",id:"said"}]),await mn("y_said",1.8),await Pn("p_lee3",.3));let t=[.05,1.55,.35];U("latch",{at:[-.4,1,0],g:1.1}),b.doorTo=1.15,b.T.spill=.6,U("door_open",{at:[0,1,0],g:1,rate:1.25});for(let c=0;c<5;c++)U("boot"+c%3,{at:[.1,.1,-1.6+c*.4],g:.9,delay:c*.2});ir(.3,-1.5,{aim:W(v.p.x,1.1,v.p.z),wet:!0,pace:2.1,lit:1.7}),ri([.12,-.35],[-.02,.62]),Lr(t,[v.p.x,1.05,v.p.z],1,9),be.face=W(v.p.x,1.25,v.p.z),v.grab||Te(...t,1.5),await I(1);let i=[.95,1.62,1.66];await St("s_medic",[.02,1.6,.5],.15),U("jeep",{via:"out",g:.48});for(let c=0;c<6;c++)U("boot"+c%3,{at:[.2-c*.3,.1,-.8-c*.4],g:.8-c*.1,delay:c*.22});for(let c=0;c<4;c++)U("boot"+c%3,{at:[.1+c*.25,.1,.6+c*.3],g:1,delay:c*.3});be.pace=1.5,be.low=!0,ri([.1,1.35],[.52,2.02]),v.grab||I(.7).then(()=>Te(...i,1)),await I(1.3),await St("s_who",i,.4),vs(1.3),await ar("i_nobody",.5,"Next to you");let r=ii();Lr(i,r.toArray(),1,5),be.face=null,await I(1.9),Lr(i,[v.p.x,v.p.y-.32,v.p.z],.85,4),be.face=W(v.p.x,v.p.y,v.p.z),v.grab||Te(...i,1),await I(1.4),Lr(i,r.toArray(),1,4),be.face=null,vs(1),await I(1.5),k.stare=1,v.grab||Te(be.x,1.52,be.z,1),await I(.6),be.face=W(v.p.x,v.p.y,v.p.z),Lr(i,[v.p.x,v.p.y-.34,v.p.z],.7,4),await St("s_first",i,.4),y.looked&&await ue("I\u2019d looked. I\u2019d seen somebody.",2.2),await In([{t:"\u201CNo, Sergeant. I just said he\u2019s here.\u201D",id:"first"}]),await mn("y_said2",.7),await mn("y_nothere",.4),vs(1.5),await Ge(()=>Zt(.8),1.5),b.beam.k=0,Oe.on=!1;for(let c of[.1,1,0])De.lamp.value.multiplyScalar(c),b.T.lamp=c,b.L.lamp=c,await I(.07);b.T.lamp=b.L.lamp=0,b.T.spill=.12,Ze(0,.1),_e("fan",0,.1),ct(),v.glance=null,await I(.9),ka(k.x,k.z,.8),await I(.55),U("inhale",{at:df(),g:1.2,ref:.5}),U("drip",{via:"head",g:.8,delay:.5});let a=Qm(.44);Yt("stand",{...a,boy:!0,stare:1,dead:1,shine:.8,bright:.22}),k.boy=!0,k.stare=1,v.grab||Te(a.x,1.5,a.z,.5),await I(1.9);for(let c of Hl)Object.assign(c,{to:[c.x+(c.x<0?-.15:.2),c.z+1.3],back:1,pace:1.7,hands:1,wide:1,face:W(v.p.x-.5,1.4,v.p.z)});U("gasp",{at:[.3,1.5,3.6],g:1.6,rate:1.15}),Lr([v.p.x-.75,1.05,v.p.z+.25],W(k.x,1.5,k.z).toArray(),.34,40),b.beam.now=.34,b.beam.cur=b.beam.to.clone(),ge([40,60,140]),v.shake=K.sway?.55:.15,Nt(.55,.08),U("heart",{via:"head",g:.8}),y.beside=!1,await I(2.5),Nt(.16,1.6);let s=()=>[k.x,1.45,k.z];await uf("a_came",1.1),Nt(.05,2.5),Ze(.4,2),k.follow=!0;for(let c=0;c<24;c++){let h=.44+.48*Vo(1,c/18);Object.assign(k,Qm(h)),k.dead=1-.45*c/24,k.shine=.8-.6*c/24,c%9===4&&ka(k.x,k.z,.6),await I(.05)}b.T.lamp=.26,await uf("a_out",.35),await uf("a_nobody",.7),v.grab||Te(be.x,1.5,be.z,1.1),be.bow=.22,await St("s_rahim",i,1.2,{g:1.7}),await St("s_know",i,.35,{g:1.7}),U("handle",{at:[-2.9,1,1.4],g:1}),U("third",{at:[-2.9,1,1.4],g:1.2,delay:.5}),we.thirdTo=1,_e("rainOut",2.2,.8),_e("rain",1.6,1),b.T.moon=1.3,await I(.7),mf(.8),k.follow=!1,v.grab||Te(-2.9,1.2,1.4,1.1),k.onStep=()=>U("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.9});let o=[],l=Ul(-1.2,1.42,.62);for(let c=0;c<6;c++)un(.4+c*.5,()=>{o.push([c%2,.55-c*.32,.95+c*.09+(c%2?.07:-.07),-jm/2]),Bc(o)});await I(1.6),await l,await Ul(-2.72,1.36,.62),await Ul(-3.7,1.36,.62),ko(),re.ravioff.visible=we.stain.visible=!0,re.ravicover.visible=re.kitbag.visible=!1,be.bow=0,be.pace=1.9,Lr([-.6,1.6,1],[-2.9,1,1.36],1.2,5),ri([.25,1.75],[-.95,1.3]),await St("s_wait",[-.6,1.6,1],.3,{g:2.6}),be.face=W(v.p.x,v.p.y,v.p.z),y.late?await ue("I handed Hafiz the phone. He kept calling Ravi\u2019s name.",3.5):await St("s_stay",[-.4,1.6,1],.4),be.face=null,ri([-2.4,1.36],[-3.7,1.36]),await _h(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),y.caught||(ci(W(1.585,.7735,.545),"pinch","i",.9,W(.3,1,.2)),U("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),await ue("I took my match off the desk. I don\u2019t know why.",2.6)),await et(1,.8),y.knows=!!y.caught,K.resume={at:"range",late:!!y.late,first:y.first,knows:y.knows,tin:!!y.tin,how:y.how},Yn(),t0()}async function t0(n){return Nm(),y.live=y.truth=!1,b.held=!1,Hi(null),b.beam=null,Oe.on=!1,wi(),ko(),await cb(n),K.resume={at:"dawn",late:!!y.late,slow:!!y.slow,drain:!!y.drain,lost:!!y.lost,first:y.first,knows:!!y.knows,tin:!!y.tin,how:y.how,forcedDown:!!y.forcedDown},Yn(),Xb()}async function Xb(){y.phase="end",Tl(!0),y.late?await Jb():await Zb(),xh(y.late?"both":"seven")}var uf=async(n,e)=>{let t=await Wn(n,"The boy",{at:[k.x,1.45,k.z],g:1.8,wet:.6,ref:1.3},e);await I(t.len+e)};async function Ho(n){y.phase="end",ct(),y.live=y.truth=!1,De.shut.value<.9&&await et(1,.9),b.held=!1,re.receiver.visible=!0,ya(null),Object.assign(oh,Uy[0]),b.beam=null,Oe.on=!1,Hi(null),n==="wrong"&&await GC(),n==="nobody"&&await WC(),n==="present"&&await qC(),Tm(),xh(n)}async function GC(){M_(),ko(),Ze(0,.6),_e("fan",.5,1),await Ri("Sunday","Ravi\u2019s house. His mum had set my usual place.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=ie.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]],r=async()=>{for(;y.phase==="end"&&!y.hushed;)U(ea()<.5?"tap":"clack",{at:i([ea()*1.4-.7,.8,-.8]),g:.22,rate:1.7+ea()*.6}),await I(.5+ea()*1.1)};T_(),r();let a=async(l,c)=>{let h=await Wn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await I(h.len+c)},s=l=>mn(l,.4);await a("m_eat",.5),await s("y_wash"),await a("m_wah",.4),await s("y_promise"),tt("(She laughs.)","",1.8,2),await I(1.6),await a("m_quiet",.7),await a("m_nice",1.4);let o=await Wn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await I(o.len+.4),y.hushed=!0,_e("fan",0,.4),await I(1.3),tt("(She stops chewing.)","",2,2),await I(1.16),A_(),await I(.44);for(let l=0;l<5;l++)E_(),U("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||tt("(Water is dripping from his chair.)","",3.4,2),await I(.95-l*.1);await I(.6)}async function WC(){Oc("mon"),ko(),b.dawn=1,b.T.lamp=0,b.T.tube=0,b.T.moon=.9,y.forcedDown||y.waited?(await ue("In the morning Ravi was up before me, laughing with Ong.",3.4),await ue("Every time I opened my mouth to tell them, he looked at me.",3.2)):(await ue("In the morning I told Ong a ghost called me. He laughed. Ravi laughed also.",4.4),await ue("So I told myself I\u2019d been right.",2.8)),await ue("At the gate, the guard checked his photo twice. Then he waved him through.",4.3),re.ravicover.visible=re.kitbag.visible=re.ravishape.visible=!1,re.ravioff.visible=we.stain.visible=!0,Xt("him"),Bc([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),Ze(.4,.5),_e("rain",0,.5),_e("rainOut",0,.5),await Ri("Monday","Bunk 44",2.2),await et(0,1.4),U("drip",{at:[1.6,.1,2.1],g:1}),tt("(His bed is empty. The mattress is soaking wet.)","",3.6,0),await I(1),U("drip",{at:[1.5,.1,2.1],g:1}),await I(2.8);let n=[.2,1.3,1.9];ir(-.1,3.1,{aim:v.p.clone(),torch:!1,lit:1.25}),ri([.12,2.25]),v.grab||Te(.12,1.52,2.25,1.2),await I(1.1),await St("s_opened",n,.7,{g:1.6}),await St("s_died",n,.9,{g:1.6}),await St("s_counted",n,1.2,{g:1.6}),v.grab||Te(1.7,.75,2.3,1.2),U("drip",{at:[1.6,.1,2.1],g:1}),v.grab||Te(be.x,1.5,be.z,1.2),be.face=W(...rr),v.grab||Te(...rr,1.1),await I(1.2),await ue("The line from the hut ended here. I was on duty that night.",3.8),be.face=v.p.clone(),v.grab||Te(be.x,1.5,be.z,1.1),await I(1.4),await St("s_lee",n,1.4,{g:1.6}),await et(1,1.2)}async function qC(){Oc("sat"),await ue("I was so tired. I was asleep before I thought about it.",3.4),b.dawn=1,b.T.lamp=0,Ze(.35,.5),_e("rain",0,.5),_e("rainOut",0,.5),Xt("top"),Yt("stand",{x:1,z:1.15,follow:!0,stare:1}),k.stare=1,b.minutes=420,U("koel",{at:[2,3,12],g:.5,ref:4}),ir(.08,.55,{aim:W(1,1.4,1.15),book:!0,torch:!1}),await Ri("0700","Roll call",2),await et(0,1.4),await I(.8);let n=[.1,1.6,.7];v.grab||Te(k.x-.22,1.36,k.z-.1,1.1),await St("s_ravi",n,.8,{g:1.8}),await ar("r_ravi",.7),await St("s_correct",n,1.4,{g:1.8}),await et(1,1.2)}async function Yb(n,e){Oc("sat"),ko(),sy(),Bc([]),sm(),b.held=!1,re.receiver.visible=!0,b.door=b.doorTo=0,b.dawn=n,Object.assign(b.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:n<1?.25:.3,amb:n<1?1.2:1.35}),Object.assign(b.L,b.T),b.tubeF=1,De.sat.value=1,b.minutes=420,Ze(.35,.5),_e("rain",n<1?.8:0,.5),_e("rainOut",n<1?.8:0,.5),_e("fan",.6,.6),re.ravicover.visible=re.kitbag.visible=re.ravishape.visible=!1,re.ravioff.visible=we.stain.visible=!0,Xt("parade"),n===1&&U("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),ir(-.3,4.6,{aim:W(...hf("kumar")),book:!0,torch:!1,lit:1.25}),await Ri("0700",e,3);let t=Jl.kumar;ri([-.25,3]),_h(2,[.2,.1,4],[-.2,.1,3.2]),et(0,1.6),await I(.5);for(let r of["kumar","goh"]){be.aim.set(...hf(r)),v.grab||Te(be.x+.3,1.4,be.z,.9),await St("s_"+r,t,.1);let a=hf(r),s=await Wn("r_"+r,"",{at:[a[0]*.85,a[1],a[2]],g:1.7,wet:.7},.05);await I(s.len+.4)}let i=[.45,1.6,2.2];return ri([i[0],i[2]+.1]),be.aim.copy(v.p),_h(2,[.1,.1,3],[.45,.1,2.3]),v.grab||Te(...i,1),await St("s_lee",i,.1),await In([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await mn("present",.6),be.aim.set(1.9,.7,2.4),v.grab||Te(1.9,.7,2.4,.9),await St("s_ravi",i,.5),i}var ys=[-2.35,1.36],Gy=(n,e,t=.5)=>{let i=v.yaw+v.ox-Kl(-(n-v.p.x),-(e-v.p.z));return ff(Kl(Ny(i),Pb(i)))<t};async function Zb(){let n=await Yb(1,"The rain had stopped. Ravi was in the operating theatre."),e=!1;I(8).then(()=>{e||St("s_ravi2",n,.1)}),await In([{t:"\u201CIn hospital, Sergeant.\u201D",id:"hospital"}]),e=!0,await mn("y_hosp",.6),be.aim.copy(v.p),v.grab||Te(be.x,1.5,be.z,1),await St("s_seven",n,.7),U("cover",{at:[n[0],1.2,n[2]],g:.9}),be.book=!1,await I(1),await ue("He closed the book. He didn\u2019t leave.",2.6),be.aim.set(ys[0],1.4,ys[1]),be.bow=.3,await St("s_rec",n,1),Ze(.12,1),_e("fan",.1,1),await I(2.4),Yt("stand",{x:ys[0],z:ys[1],boy:!0,follow:!1,bright:.2,gain:.4,dead:.46,shine:.22}),Ne.bow=Ne.bowTo=.8,await St("s_rec2",n,1.4),await uf("a_here",.4),ge([12,50,20]),v.grab||Te(ys[0],1.35,ys[1],1.2),await Ge(()=>Zt(.8),3),await I(1.2);let t=[-1.22,1.55,1.86];v.grab||Te(-1.95,1.3,1.62,1.4),be.bow=.12,be.pace=.8,ri([t[0],t[2]]),_h(3,[.4,.1,2.2],[-1.2,.1,1.86],{gap:.55}),await I(1.4),await St("s_nine",t,.8,{g:1.9}),un(3.4,()=>{v.grab||Te(ys[0]+.12,1.42,ys[1]+.06,1.6)}),await St("s_bed",t,.9,{g:1.9}),v.grab||Te(-1.95,1.34,1.66,1.3),await ue("Nine years ago, they must have asked him first. Since then he\u2019s checked every face.",3.6),await St("s_batch",t,1.6,{g:1.9}),await St("s_sorry",t,1.8,{g:1.9}),Ne.bowTo=0,await I(1.6),await uf("a_home",1.1),await St("s_can",t,.9,{g:1.9}),U("handle",{at:[-2.9,1,1.4],g:.8}),U("third",{at:[-2.9,1,1.4],g:1.1,delay:.4}),we.thirdTo=1,b.T.moon=1.5,b.T.spill=.5,U("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await I(1.8),k.onStep=()=>U("step"+(k.foot=1-(k.foot||0)),{at:[k.x,.05,k.z],g:.6}),await Ul(-3.6,1.36,.5),ko(),await I(.6),await ue("For the first time, there was sun outside.",3.4),await et(1,1.8),Ra()}async function Jb(){let n=await Yb(.3,"It was still raining. Nobody had slept.");await I(2.6),await ue("Nobody said he was here.",2.6),Ze(.2,.6),U("handle",{at:[-2.9,1,1.4],g:1}),ge([20,40,60]),await I(.9),Object.assign(oh,{dead:.5,shine:.3}),b.stay=!0,Ne.bow=Ne.bowTo=.5;let e=[[pe.it,-2.55,1.74,"fig_it"],[pe.ravi,-2.62,1.1,"fig_ravi"]];for(let[r,a,s]of e)Object.assign(r,{on:!0,x:a,z:s,yaw:Kl(v.p.x-a,v.p.z-s),y:0,lit:.35,warm:0,rx:0,rz:0,gain:r===pe.it?.15:.27,dead:.3,shine:.25});U("third",{at:[-2.9,1,1.4],g:1.2}),we.thirdTo=1,_e("rainOut",2.2,.8),b.T.moon=.7,v.grab||Te(-2.6,1.25,1.42,1.1),await I(2.6),U("drip",{at:[-2.5,1,1.5],g:1}),await ue("Two boys were standing at the third door. One of them was Ravi.",3.4);let t=[-1.22,1.55,1.92];be.aim.set(-2.6,1.3,1.4),be.book=!1,be.bow=.12,ri([-.3,2.1],[t[0],t[2]]),v.grab||Te(-2.05,1.28,1.6,1.2),await I(1.2),await St("s_shout",t,1.4,{g:1.9}),Ne.bowTo=0,await I(1.2),await In([{t:"\u201CSorry, bro.\u201D",id:"sorry"}]),await mn("y_sorry2",1.6);let i=await Wn("r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await I(i.len+1.8),await et(1,.35),pe.it.on=pe.ravi.on=!1,b.stay=!1,_e("rain",0,1.2),_e("rainOut",0,1.2),b.dawn=1,Ra(),await I(.8),await et(0,.8),U("drip",{at:[-2.5,.1,1.5],g:1}),await ue(Gy(ys[0],ys[1])?"The rain stopped.":"The rain stopped. When I looked again, there was nobody there.",3.4),await et(1,1.6)}function XC(){if(y.canLift&&!b.held){ba();return}if(!(!b.held||Y.now-b.liftedAt<2.4)&&!(!y.live||y.talking||y.scare||!Eu())){if(!(Y.now<b.hangAsk)){b.hangAsk=Y.now+3.2,Ei("Tap once more to put it down",3);return}b.hangAsk=0,yi("down")}}So([{id:"gag",when:()=>!!y.gag,hit:()=>0,grab:n=>{let e=y.gag,t=!1,i=r=>{t&&r===1||y.gag!==e||Y.now-e.start<.5||(r===1&&(t=!0),e.hits+=r,e.slip=Vo(1.6,e.slip+.9*r),U("cloth",{via:"head",g:.8+.3*r,rate:1.2}),ge(r===1?30:12),K.sway&&(v.jolt=.3*r))};return{move(r,a){ky(r-n.x0,a-n.y0)>60&&i(1)},up(r){!t&&!r.moved&&i(K.assist?.5:.34)}}}},{id:"guard",when:()=>!!y.pressure,hit:()=>0,grab:n=>{let e=y.pressure;function t(i,r,a){if(y.pressure!==e||Y.now-e.start<.16)return;let s=Fs(e.tipAt);(a||K.assist||ff(r-s.y)<108&&i<s.x+95)&&yi("push")}return{move(i,r){ky(i-n.x0,r-n.y0)>22&&t(i,r,!0)},up(i){t(i.x,i.y,i.moved)}}}},{id:"matchLive",when:()=>y.live&&b.held&&!y.scare&&!y.late&&!y.caught,hit:gs(1.585,.785,.545,.16,.09,.15),tap:()=>{ge(8),Eu()&&!y.talking?yi("match"):y.want=!0}},{id:"phoneLive",when:()=>y.phase==="call"&&(b.held||y.canLift),hit:gs(1.72,.87,.26,.34,.26,.3),tap:XC},{id:"title",when:()=>y.phase==="title",hit:()=>0,tap:()=>pt.title()}]);U1(["gag","guard","myBunk","him","tin","slip","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","listen","feel","tear","calm","keepHand","openHand","offHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);function YC(){let n=y.gag;if(!n)return;let e=Vo(.1,Y.now-n.t);n.t=Y.now,n.k=Vo(1,n.k+e*7),n.slip*=Math.exp(-e*2.6),Zn(n.k,n.slip,Y.now)}function Kb(){FC(),YC(),R_()}var $b=async(n,e={})=>{Nb(),Mp(),Object.assign(y,e),Tl(!0),document.querySelector("#chapters").hidden=!0,pl([gf(),Uc()[0]]),n0(),at.sheets.forEach(t=>t.bend()),zy(),kb(),Lb(),await Nl(),n==="roll"&&Ly(),n==="look"&&(Yt("lie",{eyes:0,turned:.4}),ta(0,!0),Xt("desk"),Er("desk"),zb()),n==="phone"&&yf(!0),n==="rescue"&&(De.shut.value=1,t0(e.from)),(n==="seven"||n==="both")&&(De.shut.value=1,y.phase="end",(n==="seven"?Zb:Jb)().then(()=>xh(n))),n==="hut"&&Tb(e.part).then(()=>{e.part<4&&Ly()}),n==="call"&&(Er("desk"),Yt("lie",{eyes:1}),ta(1,!0),y.phase="call",y.busy=!0,Xt("desk"),ba(),I(.4).then(Hb)),n==="ask"&&(Er("desk"),ta(1,!0),y.phase="call",y.busy=!0,Xt("desk"),ba(),Yt("sit",{stare:0}),y.live=!0,I(2.6).then(()=>{Oy(),Gb()})),n==="truth"&&(y.phase="call",y.busy=!0,ta(1,!0),Xt("desk"),ba(),y.beside=!0,Yt("stand",{x:dr[0],z:dr[1],gain:.72,stare:1}),I(.4).then(pf)),["wrong","nobody","present"].includes(n)&&Ho(n)};var jb=n=>document.querySelector(n);function vf(n){j2(n),Kb(n),Mm(n),B1(n),b.expo=K.bright,qg(n),i1(n),L_(n),d_(n),__(n,ie),Qw(n,pe,re,k,Ne),H_(n),j_(n),Cw(n),z_(n),A2(n),mo(n),sw(n)}var s0=0,Wy=!1;function Qb(n){if(Wy)return;if(requestAnimationFrame(Qb),window.HOLD){s0=n;return}let e=(n-s0)/1e3;if(Et.half&&e<.0265||(s0=n,Sl.on))return;let t=Math.min(.4,e)*(Bs.on?7:1);do{let i=Math.min(.05,t);vf(i),t-=i}while(t>.002);qn.render(Xe,ie),f2(e)}function ZC(){Is.addEventListener("pointerdown",n=>{cu("input"),n.preventDefault();try{Is.setPointerCapture(n.pointerId)}catch{}Wp(),z1(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),Is.addEventListener("pointermove",n=>F1(n.pointerId,n.clientX,n.clientY)),Is.addEventListener("pointerup",n=>O1(n.pointerId)),Is.addEventListener("pointercancel",n=>Mo(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>ln.ctx&&Wp(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||d2());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])Is.addEventListener(n,e=>e.preventDefault(),{passive:!1})}function JC(n){if(n.preventDefault(),Wy)return;Wy=!0,Mo(),Wc(!0);let e=x2()&&!Ka,t={roll:"roll",night:"roll",call:"bunk",rescue:"road"}[y.phase];au(e?"The picture stopped.<br>Your place is saved.<br>Tap to go back.":"The picture stopped.<br>Tap to start this chapter again.",()=>{if(!e&&t)try{let i=new URL(location.href);for(let r of["range","roll","bunk","road","ride","sunday"])i.searchParams.delete(r);i.searchParams.set(t,""),location.replace(i);return}catch{}location.reload()})}async function KC(){let n=jb("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!qn.getContext())throw Error("webgl");nw(),await Promise.all([h2(r=>t(r*.95)),T2(),I2(),C2()]),n1(),Rw(),v_();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,Mo()),Cc(),D1(),Sl.on&&(qg(0),qn.render(Xe,ie))}),Cc(),Qn.release=()=>Mo(),ln.lost=_w,Ub(async()=>{await Wp(),qp(K.sound)}),Sh(),vf(1/60),qn.compile(Xe,ie);for(let r in re)re[r].userData.v=re[r].visible,re[r].visible=!0;qn.render(Xe,ie);for(let r in re)re[r].visible=re[r].userData.v;vf(1/60),qn.render(Xe,ie),t(1),ZC(),Is.addEventListener("webglcontextlost",JC),jb("#load").classList.add("gone"),cu("cover"),requestAnimationFrame(r=>{s0=r,Qb(r)}),Nl()}catch(i){console.error(i),au("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={medic:Qt,setLitter:fh,sgt:be,bring:ir,dismiss:wi,walkTo:ri,LOG:Ic,folk:At,loadFolk:Eo,standing:Xr,sitting:nh,cast:Bt,GAIN:ih,drawRaw:()=>qn.render(Xe,ie),R:B,boy:Ne,poseBoy:Rm,armParts:D_,H:M,E:Ke,fist:de,him:k,put:Yt,headAt:ii,seen:Zt,loadHim:Nl,finish:xh,P:we,headOf:as,jump:$b,go:ut,turnTo:Te,match:{lay:Er,slide:jp,carry:Pw},hut:{show:Co,pose:Nn,chest:Ll,evening:Xm,recruit:xm},glare:Oe,reach:xn,drop:Cn,G:y,W:b,U:De,rig:v,reset:Xt,ST:st,world:a1,obj:re,hand:lt,cam:ie,perf:Et,clock:Y,touch:V1,saved:K,save:Yn,play:U,A:ln,fig:pe,lightning:mf,frame:vf,title:Sh,gl:qn,scene:Xe,async run(n,e=1/30){for(let t=0;t<n;t+=e)vf(e*(Bs.on?7:1)),await 0,await 0,await 0,await 0},draw:()=>qn.render(Xe,ie)});KC();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
