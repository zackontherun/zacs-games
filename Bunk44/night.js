(()=>{var Db=Object.defineProperty;var z1=(n,e)=>{for(var t in e)Db(n,t,{get:e[t],enumerable:!0})};var fx=0,Am=1,dx=2;var nh=1,px=2,Vl=3,Na=0,Li=1,wi=2,Mo=0,Hl=1,_s=2,Em=3,Rm=4,mx=5;var To=100,gx=101,xx=102,yx=103,vx=104,_x=200,bx=201,wx=202,Sx=203,Cm=204,Im=205,Mx=206,Tx=207,Ax=208,Ex=209,Rx=210,Cx=211,Ix=212,Px=213,Lx=214,Ju=0,Pl=1,Ku=2,Ll=3,$u=4,ju=5,Qu=6,ef=7,Pm=0,kx=1,Dx=2,bs=0,Lm=1,km=2,Dm=3,Nm=4,Um=5,Fm=6,Om=7;var zm=300,Qs=301,Ua=302,ih=303,rh=304,vo=1e3,fs=1001,tf=1002,yn=1003,Mf=1004;var Bm=1005;var ci=1006,Nx=1007;var ws=1008;var tr=1009,Vm=1010,Hm=1011,Gl=1012,Tf=1013,Jr=1014,Hi=1015,Kr=1016,Af=1017,Ef=1018,Ao=1020,Gm=35902,Wm=35899,qm=1021,Xm=1022,nr=1023,ps=1026,Ss=1027,Ym=1028,Rf=1029,Fa=1030,Cf=1031;var If=1033,sh=33776,ah=33777,oh=33778,lh=33779,Pf=35840,Lf=35841,kf=35842,Df=35843,Nf=36196,Uf=37492,Ff=37496,Of=37488,zf=37489,ch=37490,Bf=37491,Vf=37808,Hf=37809,Gf=37810,Wf=37811,qf=37812,Xf=37813,Yf=37814,Zf=37815,Jf=37816,Kf=37817,$f=37818,jf=37819,Qf=37820,ed=37821,td=36492,nd=36494,id=36495,rd=36283,sd=36284,hh=36285,ad=36286;var Bc=2300,nf=2301,Yu=2302,vm=2303,_m=2400,bm=2401,wm=2402;var Ux=3200;var Zm=0,Fx=1,Mr="",ji="srgb",_o="srgb-linear",Vc="linear",jt="srgb";var Zu=7680;var Ox=519,zx=512,Bx=513,Vx=514,Jm=515,Hx=516,Gx=517,Km=518,$m=519,Wx=35044;var ea="300 es",wr=2e3,Hc=2001;function Nb(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Ub={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ub.Float16Array=Float16Array);function Fb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Gc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qx(){let n=Gc("canvas");return n.style.display="block",n}var B1={},kl=null;function jm(...n){let e="THREE."+n.shift();kl?kl("log",e,...n):console.log(e,...n)}function Xx(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ft(...n){n=Xx(n);let e="THREE."+n.shift();if(kl)kl("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Xx(n);let e="THREE."+n.shift();if(kl)kl("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ds(...n){let e=n.join(" ");e in B1||(B1[e]=!0,ft(...n))}function Yx(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Zx={[Ju]:Ju,[Ku]:Qu,[$u]:$u,[Ll]:ju,[Pl]:Pl,[Qu]:Ku,[ef]:ef,[ju]:Ll},ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kp=Math.PI/180,rf=180/Math.PI;function uh(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vi[n&255]+vi[n>>8&255]+vi[n>>16&255]+vi[n>>24&255]+"-"+vi[e&255]+vi[e>>8&255]+"-"+vi[e>>16&15|64]+vi[e>>24&255]+"-"+vi[t&63|128]+vi[t>>8&255]+"-"+vi[t>>16&255]+vi[t>>24&255]+vi[i&255]+vi[i>>8&255]+vi[i>>16&255]+vi[i>>24&255]).toLowerCase()}function Bt(n,e,t){return Math.max(e,Math.min(t,n))}function Ob(n,e){return(n%e+e)%e}function $p(n,e,t){return(1-t)*n+t*e}function od(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Qm(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Bb(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Qm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var r0=class r0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};r0.prototype.isVector2=!0;var Et=r0,Ut=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],u=s[a+0],p=s[a+1],d=s[a+2],y=s[a+3];if(f!==y||l!==u||c!==p||h!==d){let m=l*u+c*p+h*d+f*y;m<0&&(u=-u,p=-p,d=-d,y=-y,m=-m);let g=1-o;if(m<.9995){let w=Math.acos(m),I=Math.sin(w);g=Math.sin(g*w)/I,o=Math.sin(o*w)/I,l=l*g+u*o,c=c*g+p*o,h=h*g+d*o,f=f*g+y*o}else{l=l*g+u*o,c=c*g+p*o,h=h*g+d*o,f=f*g+y*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){let o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[a],u=s[a+1],p=s[a+2],d=s[a+3];return e[t]=o*d+h*f+l*p-c*u,e[t+1]=l*d+h*u+c*f-o*p,e[t+2]=c*d+h*p+o*u-l*f,e[t+3]=h*d-o*f-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),f=o(s/2),u=l(i/2),p=l(r/2),d=l(s/2);switch(a){case"XYZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"YXZ":this._x=u*h*f+c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"ZXY":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f-u*p*d;break;case"ZYX":this._x=u*h*f-c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f+u*p*d;break;case"YZX":this._x=u*h*f+c*p*d,this._y=c*p*f+u*h*d,this._z=c*h*d-u*p*f,this._w=c*h*f-u*p*d;break;case"XZY":this._x=u*h*f-c*p*d,this._y=c*p*f-u*h*d,this._z=c*h*d+u*p*f,this._w=c*h*f+u*p*d;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(a-r)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(s-c)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},s0=class s0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(V1.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(V1.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),f=2*(s*i-a*t);return this.x=t+l*c+a*f-o*h,this.y=i+l*h+o*c-s*f,this.z=r+l*f+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return jp.copy(this).projectOnVector(e),this.sub(jp)}reflect(e){return this.sub(jp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};s0.prototype.isVector3=!0;var V=s0,jp=new V,V1=new Ut,a0=class a0{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],d=i[8],y=r[0],m=r[3],g=r[6],w=r[1],I=r[4],_=r[7],C=r[2],R=r[5],x=r[8];return s[0]=a*y+o*w+l*C,s[3]=a*m+o*I+l*R,s[6]=a*g+o*_+l*x,s[1]=c*y+h*w+f*C,s[4]=c*m+h*I+f*R,s[7]=c*g+h*_+f*x,s[2]=u*y+p*w+d*C,s[5]=u*m+p*I+d*R,s[8]=u*g+p*_+d*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*s,p=c*s-a*l,d=t*f+i*u+r*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return e[0]=f*y,e[1]=(r*c-h*i)*y,e[2]=(o*i-r*a)*y,e[3]=u*y,e[4]=(h*t-r*l)*y,e[5]=(r*s-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ds("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Qp.makeScale(e,t)),this}rotate(e){return ds("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Qp.makeRotation(-e)),this}translate(e,t){return ds("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Qp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};a0.prototype.isMatrix3=!0;var dt=a0,Qp=new dt,H1=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G1=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vb(){let n={enabled:!0,workingColorSpace:_o,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===jt&&(r.r=$s(r.r),r.g=$s(r.g),r.b=$s(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(r.r=Il(r.r),r.g=Il(r.g),r.b=Il(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mr?Vc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_o]:{primaries:e,whitePoint:i,transfer:Vc,toXYZ:H1,fromXYZ:G1,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ji},outputColorSpaceConfig:{drawingBufferColorSpace:ji}},[ji]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:H1,fromXYZ:G1,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ji}}}),n}var Nt=Vb();function $s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Il(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xl,sf=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xl===void 0&&(xl=Gc("canvas")),xl.width=e.width,xl.height=e.height;let r=xl.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xl}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Gc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=$s(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($s(t[i]/255)*255):t[i]=$s(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Hb=0,Dl=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=uh(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(em(r[a].image)):s.push(em(r[a]))}else s=em(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function em(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var Gb=0,tm=new V,hi=class n extends ms{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=fs,r=fs,s=ci,a=ws,o=nr,l=tr,c=n.DEFAULT_ANISOTROPY,h=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=uh(),this.name="",this.source=new Dl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tm).x}get height(){return this.source.getSize(tm).y}get depth(){return this.source.getSize(tm).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vo:e.x=e.x-Math.floor(e.x);break;case fs:e.x=e.x<0?0:1;break;case tf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vo:e.y=e.y-Math.floor(e.y);break;case fs:e.y=e.y<0?0:1;break;case tf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hi.DEFAULT_IMAGE=null;hi.DEFAULT_MAPPING=zm;hi.DEFAULT_ANISOTROPY=1;var o0=class o0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Bt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],d=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,_=(p+1)/2,C=(g+1)/2,R=(h+u)/4,x=(f+y)/4,A=(d+m)/4;return I>_&&I>C?I<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(I),r=R/i,s=x/i):_>C?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=R/r,s=A/r):C<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(C),i=x/s,r=A/s),this.set(i,r,s,t),this}let w=Math.sqrt((m-d)*(m-d)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-d)/w,this.y=(f-y)/w,this.z=(u-h)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Bt(this.x,e.x,t.x),this.y=Bt(this.y,e.y,t.y),this.z=Bt(this.z,e.z,t.z),this.w=Bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Bt(this.x,e,t),this.y=Bt(this.y,e,t),this.z=Bt(this.z,e,t),this.w=Bt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Bt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};o0.prototype.isVector4=!0;var an=o0,af=class extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ci,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new hi({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ci,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++){let o=this.textures[s],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Dl(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qi=class extends af{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wc=class extends hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var of=class extends hi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=yn,this.minFilter=yn,this.wrapR=fs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Sf=class Sf{constructor(e,t,i,r,s,a,o,l,c,h,f,u,p,d,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,f,u,p,d,y,m)}set(e,t,i,r,s,a,o,l,c,h,f,u,p,d,y,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=p,g[7]=d,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sf().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/yl.setFromMatrixColumn(e,0).length(),s=1/yl.setFromMatrixColumn(e,1).length(),a=1/yl.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let u=a*h,p=a*f,d=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+d*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*f,d=c*h,y=c*f;t[0]=u+y*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*f,d=c*h,y=c*f;t[0]=u-y*o,t[4]=-a*f,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*f,d=o*h,y=o*f;t[0]=l*h,t[4]=d*c-p,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,d=o*l,y=o*c;t[0]=l*h,t[4]=y-u*f,t[8]=d*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+d,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*l,p=a*c,d=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=a*h,t[9]=p*f-d,t[2]=d*f-p,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wb,e,qb)}lookAt(e,t,i){let r=this.elements;return Ki.subVectors(e,t),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),Ta.crossVectors(i,Ki),Ta.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),Ta.crossVectors(i,Ki)),Ta.normalize(),wu.crossVectors(Ki,Ta),r[0]=Ta.x,r[4]=wu.x,r[8]=Ki.x,r[1]=Ta.y,r[5]=wu.y,r[9]=Ki.y,r[2]=Ta.z,r[6]=wu.z,r[10]=Ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],d=i[2],y=i[6],m=i[10],g=i[14],w=i[3],I=i[7],_=i[11],C=i[15],R=r[0],x=r[4],A=r[8],F=r[12],k=r[1],O=r[5],Y=r[9],P=r[13],z=r[2],G=r[6],$=r[10],Z=r[14],re=r[3],X=r[7],oe=r[11],be=r[15];return s[0]=a*R+o*k+l*z+c*re,s[4]=a*x+o*O+l*G+c*X,s[8]=a*A+o*Y+l*$+c*oe,s[12]=a*F+o*P+l*Z+c*be,s[1]=h*R+f*k+u*z+p*re,s[5]=h*x+f*O+u*G+p*X,s[9]=h*A+f*Y+u*$+p*oe,s[13]=h*F+f*P+u*Z+p*be,s[2]=d*R+y*k+m*z+g*re,s[6]=d*x+y*O+m*G+g*X,s[10]=d*A+y*Y+m*$+g*oe,s[14]=d*F+y*P+m*Z+g*be,s[3]=w*R+I*k+_*z+C*re,s[7]=w*x+I*O+_*G+C*X,s[11]=w*A+I*Y+_*$+C*oe,s[15]=w*F+I*P+_*Z+C*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],p=e[14],d=e[3],y=e[7],m=e[11],g=e[15],w=l*p-c*u,I=o*p-c*f,_=o*u-l*f,C=a*p-c*h,R=a*u-l*h,x=a*f-o*h;return t*(y*w-m*I+g*_)-i*(d*w-m*C+g*R)+r*(d*I-y*C+g*x)-s*(d*_-y*R+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],p=e[11],d=e[12],y=e[13],m=e[14],g=e[15],w=t*o-i*a,I=t*l-r*a,_=t*c-s*a,C=i*l-r*o,R=i*c-s*o,x=r*c-s*l,A=h*y-f*d,F=h*m-u*d,k=h*g-p*d,O=f*m-u*y,Y=f*g-p*y,P=u*g-p*m,z=w*P-I*Y+_*O+C*k-R*F+x*A;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return e[0]=(o*P-l*Y+c*O)*G,e[1]=(r*Y-i*P-s*O)*G,e[2]=(y*x-m*R+g*C)*G,e[3]=(u*R-f*x-p*C)*G,e[4]=(l*k-a*P-c*F)*G,e[5]=(t*P-r*k+s*F)*G,e[6]=(m*_-d*x-g*I)*G,e[7]=(h*x-u*_+p*I)*G,e[8]=(a*Y-o*k+c*A)*G,e[9]=(i*k-t*Y-s*A)*G,e[10]=(d*R-y*_+g*w)*G,e[11]=(f*_-h*R-p*w)*G,e[12]=(o*F-a*O-l*A)*G,e[13]=(t*O-i*F+r*A)*G,e[14]=(y*I-d*C-m*w)*G,e[15]=(h*C-f*I+u*w)*G,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,f=o+o,u=s*c,p=s*h,d=s*f,y=a*h,m=a*f,g=o*f,w=l*c,I=l*h,_=l*f,C=i.x,R=i.y,x=i.z;return r[0]=(1-(y+g))*C,r[1]=(p+_)*C,r[2]=(d-I)*C,r[3]=0,r[4]=(p-_)*R,r[5]=(1-(u+g))*R,r[6]=(m+w)*R,r[7]=0,r[8]=(d+I)*x,r[9]=(m-w)*x,r[10]=(1-(u+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=yl.set(r[0],r[1],r[2]).length(),o=yl.set(r[4],r[5],r[6]).length(),l=yl.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Wr.copy(this);let c=1/a,h=1/o,f=1/l;return Wr.elements[0]*=c,Wr.elements[1]*=c,Wr.elements[2]*=c,Wr.elements[4]*=h,Wr.elements[5]*=h,Wr.elements[6]*=h,Wr.elements[8]*=f,Wr.elements[9]*=f,Wr.elements[10]*=f,t.setFromRotationMatrix(Wr),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=wr,l=!1){let c=this.elements,h=2*s/(t-e),f=2*s/(i-r),u=(t+e)/(t-e),p=(i+r)/(i-r),d,y;if(l)d=s/(a-s),y=a*s/(a-s);else if(o===wr)d=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Hc)d=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=wr,l=!1){let c=this.elements,h=2/(t-e),f=2/(i-r),u=-(t+e)/(t-e),p=-(i+r)/(i-r),d,y;if(l)d=1/(a-s),y=a/(a-s);else if(o===wr)d=-2/(a-s),y=-(a+s)/(a-s);else if(o===Hc)d=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Sf.prototype.isMatrix4=!0;var Rt=Sf,yl=new V,Wr=new Rt,Wb=new V(0,0,0),qb=new V(1,1,1),Ta=new V,wu=new V,Ki=new V,W1=new Rt,q1=new Ut,Sr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],f=r[2],u=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Bt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return W1.makeRotationFromQuaternion(e),this.setFromRotationMatrix(W1,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return q1.setFromEuler(this),this.setFromQuaternion(q1,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sr.DEFAULT_ORDER="XYZ";var gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xb=0,X1=new V,vl=new Ut,Xs=new Rt,Su=new V,Uc=new V,Yb=new V,Zb=new Ut,Y1=new V(1,0,0),Z1=new V(0,1,0),J1=new V(0,0,1),K1={type:"added"},Jb={type:"removed"},_l={type:"childadded",child:null},nm={type:"childremoved",child:null},im=!0,rm=!0,xs=class n extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=uh(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Sr,i=new Ut,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new dt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=im,this.matrixWorldAutoUpdate=rm,this.matrixWorldNeedsUpdate=!1,this.layers=new gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vl.setFromAxisAngle(e,t),this.quaternion.multiply(vl),this}rotateOnWorldAxis(e,t){return vl.setFromAxisAngle(e,t),this.quaternion.premultiply(vl),this}rotateX(e){return this.rotateOnAxis(Y1,e)}rotateY(e){return this.rotateOnAxis(Z1,e)}rotateZ(e){return this.rotateOnAxis(J1,e)}translateOnAxis(e,t){return X1.copy(e).applyQuaternion(this.quaternion),this.position.add(X1.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Y1,e)}translateY(e){return this.translateOnAxis(Z1,e)}translateZ(e){return this.translateOnAxis(J1,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Su.copy(e):Su.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Uc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xs.lookAt(Uc,Su,this.up):Xs.lookAt(Su,Uc,this.up),this.quaternion.setFromRotationMatrix(Xs),r&&(Xs.extractRotation(r.matrixWorld),vl.setFromRotationMatrix(Xs),this.quaternion.premultiply(vl.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(K1),_l.child=e,this.dispatchEvent(_l),_l.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jb),nm.child=e,this.dispatchEvent(nm),nm.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(K1),_l.child=e,this.dispatchEvent(_l),_l.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,e,Yb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uc,Zb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=r,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),im}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ds('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),im=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ds('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rm=e}};xs.DEFAULT_UP=new V(0,1,0);var hn=class extends xs{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kb={type:"move"},Nl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,d=.005;c.inputState.pinching&&u>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kb)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qr={h:0,s:0,l:0},po={h:0,s:0,l:0};function sm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Xt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ji){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Nt.workingColorSpace){if(e=Ob(e,1),t=Bt(t,0,1),i=Bt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=sm(a,s,e+1/3),this.g=sm(a,s,e),this.b=sm(a,s,e-1/3)}return Nt.colorSpaceToWorking(this,r),this}setStyle(e,t=ji){function i(s){s!==void 0&&parseFloat(s)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ji){let i=Jx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}copyLinearToSRGB(e){return this.r=Il(e.r),this.g=Il(e.g),this.b=Il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ji){return Nt.workingToColorSpace(_i.copy(this),e),Math.round(Bt(_i.r*255,0,255))*65536+Math.round(Bt(_i.g*255,0,255))*256+Math.round(Bt(_i.b*255,0,255))}getHexString(e=ji){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(_i.copy(this),t);let i=_i.r,r=_i.g,s=_i.b,a=Math.max(i,r,s),o=Math.min(i,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ji){Nt.workingToColorSpace(_i.copy(this),e);let t=_i.r,i=_i.g,r=_i.b;return e!==ji?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(qr),this.setHSL(qr.h+e,qr.s+t,qr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(qr),e.getHSL(po),qr.s===0&&(qr.h=po.h),po.s===0&&(po.h=qr.h);let i=$p(qr.h,po.h,t),r=$p(qr.s,po.s,t),s=$p(qr.l,po.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new Xt;Xt.NAMES=Jx;var qc=class extends xs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sr,this.environmentIntensity=1,this.environmentRotation=new Sr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Xr=new V,Ys=new V,am=new V,Zs=new V,bl=new V,wl=new V,$1=new V,om=new V,lm=new V,cm=new V,hm=new an,um=new an,fm=new an,Xc=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Xr.subVectors(e,t),r.cross(Xr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Xr.subVectors(r,t),Ys.subVectors(i,t),am.subVectors(e,t);let a=Xr.dot(Xr),o=Xr.dot(Ys),l=Xr.dot(am),c=Ys.dot(Ys),h=Ys.dot(am),f=a*c-o*o;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,d=(a*h-o*l)*u;return s.set(1-p-d,d,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zs.x),l.addScaledVector(a,Zs.y),l.addScaledVector(o,Zs.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return hm.setScalar(0),um.setScalar(0),fm.setScalar(0),hm.fromBufferAttribute(e,t),um.fromBufferAttribute(e,i),fm.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(hm,s.x),a.addScaledVector(um,s.y),a.addScaledVector(fm,s.z),a}static isFrontFacing(e,t,i,r){return Xr.subVectors(i,t),Ys.subVectors(e,t),Xr.cross(Ys).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xr.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),Xr.cross(Ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,a,o;bl.subVectors(r,i),wl.subVectors(s,i),om.subVectors(e,i);let l=bl.dot(om),c=wl.dot(om);if(l<=0&&c<=0)return t.copy(i);lm.subVectors(e,r);let h=bl.dot(lm),f=wl.dot(lm);if(h>=0&&f<=h)return t.copy(r);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(bl,a);cm.subVectors(e,s);let p=bl.dot(cm),d=wl.dot(cm);if(d>=0&&p<=d)return t.copy(s);let y=p*c-l*d;if(y<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(i).addScaledVector(wl,o);let m=h*d-p*f;if(m<=0&&f-h>=0&&p-d>=0)return $1.subVectors(s,r),o=(f-h)/(f-h+(p-d)),t.copy(r).addScaledVector($1,o);let g=1/(m+y+u);return a=y*g,o=u*g,t.copy(i).addScaledVector(bl,a).addScaledVector(wl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ca=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Yr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Yr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Yr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Yr):Yr.fromBufferAttribute(s,a),Yr.applyMatrix4(e.matrixWorld),this.expandByPoint(Yr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mu.copy(i.boundingBox)),Mu.applyMatrix4(e.matrixWorld),this.union(Mu)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Yr),Yr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Fc),Tu.subVectors(this.max,Fc),Sl.subVectors(e.a,Fc),Ml.subVectors(e.b,Fc),Tl.subVectors(e.c,Fc),!dm($b,Sl,Ml,Tl,Tu)))return!1;Aa.subVectors(Ml,Sl),Ea.subVectors(Tl,Ml),mo.subVectors(Sl,Tl);let t=[0,-Aa.z,Aa.y,0,-Ea.z,Ea.y,0,-mo.z,mo.y,Aa.z,0,-Aa.x,Ea.z,0,-Ea.x,mo.z,0,-mo.x,-Aa.y,Aa.x,0,-Ea.y,Ea.x,0,-mo.y,mo.x,0];return dm(t,Sl,Ml,Tl,Tu)?(Au.crossVectors(Aa,Ea),t=[Au.x,Au.y,Au.z],dm(t,Sl,Ml,Tl,Tu)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Js),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Js=[new V,new V,new V,new V,new V,new V,new V,new V],Yr=new V,Mu=new Ca,Sl=new V,Ml=new V,Tl=new V,Aa=new V,Ea=new V,mo=new V,Fc=new V,Tu=new V,Au=new V,go=new V,$b=[1,0,0,0,1,0,0,0,1];function dm(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){go.fromArray(n,s);let o=r.x*Math.abs(go.x)+r.y*Math.abs(go.y)+r.z*Math.abs(go.z),l=e.dot(go),c=t.dot(go),h=i.dot(go);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var On=new V,Eu=new Et,jb=0,Vt=class extends ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wx,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=e!==void 0?Qm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Eu.fromBufferAttribute(this,t),Eu.applyMatrix3(e),this.setXY(t,Eu.x,Eu.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zb(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bb(e,this.array)}};var Ul=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Fl=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var bi=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Qb=new Ca,Oc=new V,pm=new V,Ol=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Qb.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oc.subVectors(e,this.center);let t=Oc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Oc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oc.copy(e.center).add(pm)),this.expandByPoint(Oc.copy(e.center).sub(pm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ew=0,br=new Rt,mm=new xs,Al=new V,$i=new Ca,zc=new Ca,hs=new V,Ru=new V,Cu=new V,Qn=class n extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=uh(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nb(e)?Fl:Ul)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new dt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return br.makeRotationFromQuaternion(e),this.applyMatrix4(br),this}rotateX(e){return br.makeRotationX(e),this.applyMatrix4(br),this}rotateY(e){return br.makeRotationY(e),this.applyMatrix4(br),this}rotateZ(e){return br.makeRotationZ(e),this.applyMatrix4(br),this}translate(e,t,i){return br.makeTranslation(e,t,i),this.applyMatrix4(br),this}scale(e,t,i){return br.makeScale(e,t,i),this.applyMatrix4(br),this}lookAt(e){return mm.lookAt(e),mm.updateMatrix(),this.applyMatrix4(mm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Al).negate(),this.translate(Al.x,Al.y,Al.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ca);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];$i.setFromBufferAttribute(s),this.morphTargetsRelative?(Ru.addVectors(this.boundingBox.min,$i.min),Cu.addVectors(this.boundingBox.max,$i.max),this.boundingBox.expandByPoint(Ru),this.boundingBox.expandByPoint(Cu)):(this.boundingBox.expandByPoint($i.min),this.boundingBox.expandByPoint($i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ol);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if($i.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];zc.setFromBufferAttribute(o),this.morphTargetsRelative?(Ru.addVectors($i.min,zc.min),Cu.addVectors($i.max,zc.max),$i.expandByPoint(Ru),$i.expandByPoint(Cu)):($i.expandByPoint(zc.min),$i.expandByPoint(zc.max))}$i.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)hs.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(hs));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hs.fromBufferAttribute(o,c),l&&(Al.fromBufferAttribute(e,c),hs.add(Al)),r=Math.max(r,i.distanceToSquared(hs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new V,l[F]=new V;let h=new V,f=new V,u=new V,p=new Et,d=new Et,y=new Et,m=new V,g=new V;function w(F,k,O){c[F]=c[k]=c[O]=1,h.fromBufferAttribute(i,F),f.fromBufferAttribute(i,k),u.fromBufferAttribute(i,O),p.fromBufferAttribute(s,F),d.fromBufferAttribute(s,k),y.fromBufferAttribute(s,O),f.sub(h),u.sub(h),d.sub(p),y.sub(p);let Y=1/(d.x*y.y-y.x*d.y);isFinite(Y)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(u,-d.y).multiplyScalar(Y),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-y.x).multiplyScalar(Y),o[F].add(m),o[k].add(m),o[O].add(m),l[F].add(g),l[k].add(g),l[O].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let F=0,k=I.length;F<k;++F){let O=I[F],Y=O.start,P=O.count;for(let z=Y,G=Math.min(e.count,Y+P);z<G;z+=3)w(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new V,C=new V,R=new V,x=new V;function A(F){R.fromBufferAttribute(r,F),x.copy(R);let k=o[F];_.copy(k),_.sub(R.multiplyScalar(R.dot(k))).normalize(),_.lengthSq()===0&&(Math.abs(x.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(x,_).normalize()),C.crossVectors(x,k);let Y=C.dot(l[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,Y)}for(let F=0,k=i.count;F<k;++F)c[F]&&A(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,h=new V,f=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let d=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),o.fromBufferAttribute(i,d),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(d,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)r.fromBufferAttribute(t,u+0),s.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,s),f.subVectors(r,s),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hs.fromBufferAttribute(e,t),hs.normalize(),e.setXYZ(t,hs.x,hs.y,hs.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,d=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*h;for(let g=0;g<h;g++)u[d++]=c[p++]}return new Vt(u,h,f)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gm=new V,tw=new V,nw=new dt,Zr=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=gm.subVectors(i,t).cross(tw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(gm),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||nw.getNormalMatrix(e),r=this.coplanarPoint(gm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},iw=0,bo=class extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=uh(),this.name="",this.type="Material",this.blending=Hl,this.side=Na,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cm,this.blendDst=Im,this.blendEquation=To,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Ll,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ox,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zu,this.stencilZFail=Zu,this.stencilZPass=Zu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ks=new V,xm=new V,Iu=new V,Pu=new V,Yc=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ks)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ks.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ks.copy(this.origin).addScaledVector(this.direction,t),Ks.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xm.copy(e).add(t).multiplyScalar(.5),Iu.copy(t).sub(e).normalize(),Pu.copy(this.origin).sub(xm);let s=e.distanceTo(t)*.5,a=-this.direction.dot(Iu),o=Pu.dot(this.direction),l=-Pu.dot(Iu),c=Pu.lengthSq(),h=Math.abs(1-a*a),f,u,p,d;if(h>0)if(f=a*l-o,u=a*o-l,d=s*h,f>=0)if(u>=-d)if(u<=d){let y=1/h;f*=y,u*=y,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-d?(f=Math.max(0,-(-a*s+o)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=d?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(a*s+o)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=a>0?-s:s,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(xm).addScaledVector(Iu,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ks.subVectors(e.center,this.origin);let i=Ks.dot(this.direction),r=Ks.dot(Ks)-i*i,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ks)!==null}intersectTriangle(e,t,i,r,s){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,d=t.x-a.x,y=t.y-a.y,m=t.z-a.z,g=i.x-a.x,w=i.y-a.y,I=i.z-a.z,_=Math.abs(l),C=Math.abs(c),R=Math.abs(h),x,A,F,k,O,Y,P,z,G,$,Z,re;if(_>=C&&_>=R?(F=l,Y=f,G=d,re=g,l>=0?(x=c,A=h,k=u,O=p,P=y,z=m,$=w,Z=I):(x=h,A=c,k=p,O=u,P=m,z=y,$=I,Z=w)):C>=R?(F=c,Y=u,G=y,re=w,c>=0?(x=h,A=l,k=p,O=f,P=m,z=d,$=I,Z=g):(x=l,A=h,k=f,O=p,P=d,z=m,$=g,Z=I)):(F=h,Y=p,G=m,re=I,h>=0?(x=l,A=c,k=f,O=u,P=d,z=y,$=g,Z=w):(x=c,A=l,k=u,O=f,P=y,z=d,$=w,Z=g)),F===0)return null;let X=x/F,oe=A/F,be=1/F,Ie=k-X*Y,ht=O-oe*Y,ne=P-X*G,we=z-oe*G,Be=$-X*re,ke=Z-oe*re,ve=Be*we-ke*ne,rt=Ie*ke-ht*Be,bn=ne*ht-we*Ie;if(r){if(ve<0||rt<0||bn<0)return null}else if((ve<0||rt<0||bn<0)&&(ve>0||rt>0||bn>0))return null;let it=ve+rt+bn;if(it===0)return null;let Yt=be*(ve*Y+rt*G+bn*re);return(it>0?Yt<0:Yt>0)?null:this.at(Yt/it,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wo=class extends bo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sr,this.combine=Pm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},j1=new Rt,xo=new Yc,Lu=new Ol,Q1=new V,ku=new V,Du=new V,Nu=new V,ex=new V,tx=new V,nx=new V,Uu=new Et,Fu=new Et,Ou=new Et,ym=new an,zu=new an,ix=new V,Bu=new V,He=class extends xs{constructor(e=new Qn,t=new wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(a&&l){zu.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(ym.fromBufferAttribute(a[c],t),o?zu.addScaledVector(ym,f):zu.addScaledVector(ym.sub(i),f))}i.add(zu)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Lu.copy(i.boundingSphere),Lu.applyMatrix4(s),xo.copy(e.ray).recast(e.near),!(Lu.containsPoint(xo.origin)===!1&&(xo.intersectSphere(Lu,Q1)===null||xo.origin.distanceToSquared(Q1)>(e.far-e.near)**2))&&(j1.copy(s).invert(),xo.copy(e.ray).applyMatrix4(j1),!(i.boundingBox!==null&&xo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xo)))}_computeIntersections(e,t,i){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,y=u.length;d<y;d++){let m=u[d],g=a[m.materialIndex],w=Math.max(m.start,p.start),I=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,C=I;_<C;_+=3){let R=o.getX(_),x=o.getX(_+1),A=o.getX(_+2);r=Vu(this,g,e,i,c,h,f,R,x,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let d=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let w=o.getX(m),I=o.getX(m+1),_=o.getX(m+2);r=Vu(this,a,e,i,c,h,f,w,I,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let d=0,y=u.length;d<y;d++){let m=u[d],g=a[m.materialIndex],w=Math.max(m.start,p.start),I=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=w,C=I;_<C;_+=3){let R=_,x=_+1,A=_+2;r=Vu(this,g,e,i,c,h,f,R,x,A),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let d=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let w=m,I=m+1,_=m+2;r=Vu(this,a,e,i,c,h,f,w,I,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function rw(n,e,t,i,r,s,a,o){let l;if(e.side===Li?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Na,o),l===null)return null;Bu.copy(o),Bu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bu);return c<t.near||c>t.far?null:{distance:c,point:Bu.clone(),object:n}}function Vu(n,e,t,i,r,s,a,o,l,c){n.getVertexAttribute("position",o,ku),n.getVertexAttribute("position",l,Du),n.getVertexAttribute("position",c,Nu);let h=rw(n,e,t,i,ku,Du,Nu,ix);if(h){let f=new V;Xc.getBarycoord(ix,ku,Du,Nu,f),r&&(n.getVertexAttribute("uv",o,Uu),n.getVertexAttribute("uv",l,Fu),n.getVertexAttribute("uv",c,Ou),h.uv=new Et().addScaledVector(Uu,f.x).addScaledVector(Fu,f.y).addScaledVector(Ou,f.z)),s&&(n.getVertexAttribute("uv1",o,Uu),n.getVertexAttribute("uv1",l,Fu),n.getVertexAttribute("uv1",c,Ou),h.uv1=new Et().addScaledVector(Uu,f.x).addScaledVector(Fu,f.y).addScaledVector(Ou,f.z)),a&&(n.getVertexAttribute("normal",o,ex),n.getVertexAttribute("normal",l,tx),n.getVertexAttribute("normal",c,nx),h.normal=new V().addScaledVector(ex,f.x).addScaledVector(tx,f.y).addScaledVector(nx,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Xc.getNormal(ku,Du,Nu,u.normal),h.face=u,h.barycoord=f}return h}var zl=class extends hi{constructor(e=null,t=1,i=1,r,s,a,o,l,c=yn,h=yn,f,u){super(null,a,o,l,c,h,r,s,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yo=new Ol,sw=new Et(.5,.5),Hu=new V,So=class{constructor(e=new Zr,t=new Zr,i=new Zr,r=new Zr,s=new Zr,a=new Zr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=wr,i=!1){let r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],d=s[8],y=s[9],m=s[10],g=s[11],w=s[12],I=s[13],_=s[14],C=s[15];if(r[0].setComponents(c-a,p-h,g-d,C-w).normalize(),r[1].setComponents(c+a,p+h,g+d,C+w).normalize(),r[2].setComponents(c+o,p+f,g+y,C+I).normalize(),r[3].setComponents(c-o,p-f,g-y,C-I).normalize(),i)r[4].setComponents(l,u,m,_).normalize(),r[5].setComponents(c-l,p-u,g-m,C-_).normalize();else if(r[4].setComponents(c-l,p-u,g-m,C-_).normalize(),t===wr)r[5].setComponents(c+l,p+u,g+m,C+_).normalize();else if(t===Hc)r[5].setComponents(l,u,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yo)}intersectsSprite(e){yo.center.set(0,0,0);let t=sw.distanceTo(e.center);return yo.radius=.7071067811865476+t,yo.applyMatrix4(e.matrixWorld),this.intersectsSphere(yo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Hu.x=r.normal.x>0?e.max.x:e.min.x,Hu.y=r.normal.y>0?e.max.y:e.min.y,Hu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rx=new Rt,lf=class n{constructor(){this.coordinateSystem=wr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];rx.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new So),i[r].setFromProjectionMatrix(rx,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new So),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Zc=class extends hi{constructor(e=[],t=Qs,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ia=class extends hi{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var js=class extends hi{constructor(e,t,i=Jr,r,s,a,o=yn,l=yn,c,h=ps,f=1){if(h!==ps&&h!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jc=class extends js{constructor(e,t=Jr,i=Qs,r,s,a=yn,o=yn,l,c=ps){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Kc=class extends hi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pa=class n extends Qn{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;d("z","y","x",-1,-1,i,t,e,a,s,0),d("z","y","x",1,-1,i,t,-e,a,s,1),d("x","z","y",1,1,e,i,t,r,a,2),d("x","z","y",1,-1,e,i,-t,r,a,3),d("x","y","z",1,-1,e,t,i,r,s,4),d("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new bi(c,3)),this.setAttribute("normal",new bi(h,3)),this.setAttribute("uv",new bi(f,2));function d(y,m,g,w,I,_,C,R,x,A,F){let k=_/x,O=C/A,Y=_/2,P=C/2,z=R/2,G=x+1,$=A+1,Z=0,re=0,X=new V;for(let oe=0;oe<$;oe++){let be=oe*O-P;for(let Ie=0;Ie<G;Ie++){let ht=Ie*k-Y;X[y]=ht*w,X[m]=be*I,X[g]=z,c.push(X.x,X.y,X.z),X[y]=0,X[m]=0,X[g]=R>0?1:-1,h.push(X.x,X.y,X.z),f.push(Ie/x),f.push(1-oe/A),Z+=1}}for(let oe=0;oe<A;oe++)for(let be=0;be<x;be++){let Ie=u+be+G*oe,ht=u+be+G*(oe+1),ne=u+(be+1)+G*(oe+1),we=u+(be+1)+G*oe;l.push(Ie,ht,we),l.push(ht,ne,we),re+=6}o.addGroup(p,re,F),p+=re,u+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $c=class n extends Qn{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],u=[],p=[],d=0,y=[],m=i/2,g=0;w(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new bi(f,3)),this.setAttribute("normal",new bi(u,3)),this.setAttribute("uv",new bi(p,2));function w(){let _=new V,C=new V,R=0,x=(t-e)/i;for(let A=0;A<=s;A++){let F=[],k=A/s,O=k*(t-e)+e;for(let Y=0;Y<=r;Y++){let P=Y/r,z=P*l+o,G=Math.sin(z),$=Math.cos(z);C.x=O*G,C.y=-k*i+m,C.z=O*$,f.push(C.x,C.y,C.z),_.set(G,x,$).normalize(),u.push(_.x,_.y,_.z),p.push(P,1-k),F.push(d++)}y.push(F)}for(let A=0;A<r;A++)for(let F=0;F<s;F++){let k=y[F][A],O=y[F+1][A],Y=y[F+1][A+1],P=y[F][A+1];(e>0||F!==0)&&(h.push(k,O,P),R+=3),(t>0||F!==s-1)&&(h.push(O,Y,P),R+=3)}c.addGroup(g,R,0),g+=R}function I(_){let C=d,R=new Et,x=new V,A=0,F=_===!0?e:t,k=_===!0?1:-1;for(let Y=1;Y<=r;Y++)f.push(0,m*k,0),u.push(0,k,0),p.push(.5,.5),d++;let O=d;for(let Y=0;Y<=r;Y++){let z=Y/r*l+o,G=Math.cos(z),$=Math.sin(z);x.x=F*$,x.y=m*k,x.z=F*G,f.push(x.x,x.y,x.z),u.push(0,k,0),R.x=G*.5+.5,R.y=$*.5*k+.5,p.push(R.x,R.y),d++}for(let Y=0;Y<r;Y++){let P=C+Y,z=O+Y;_===!0?h.push(z,z+1,P):h.push(z+1,z,P),A+=3}c.addGroup(g,A,_===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jc=class n extends Qn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,f=e/o,u=t/l,p=[],d=[],y=[],m=[];for(let g=0;g<h;g++){let w=g*u-a;for(let I=0;I<c;I++){let _=I*f-s;d.push(_,-w,0),y.push(0,0,1),m.push(I/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let I=w+c*g,_=w+c*(g+1),C=w+1+c*(g+1),R=w+1+c*g;p.push(I,_,R),p.push(_,C,R)}this.setIndex(p),this.setAttribute("position",new bi(d,3)),this.setAttribute("normal",new bi(y,3)),this.setAttribute("uv",new bi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Eo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(sx(r))r.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(sx(r[0])){let s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Si(n){let e={};for(let t=0;t<n.length;t++){let i=Eo(n[t]);for(let r in i)e[r]=i[r]}return e}function sx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function aw(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function e0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Kx={clone:Eo,merge:Si},ow=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ys=class extends bo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ow,this.fragmentShader=lw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=aw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Xt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new an().fromArray(r.value);break;case"m3":this.uniforms[i].value=new dt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vs=class extends ys{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var cf=class extends bo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ux,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hf=class extends bo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function El(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Gu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var La=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(i=2,s=o);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=i[s+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uf=class extends La{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_m,endingEnd:_m}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case bm:s=e,o=2*t-i;break;case wm:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case bm:a=e,l=2*i-t;break;case wm:a=1,l=i+r[1]-r[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,d=(i-t)/(r-t),y=d*d,m=y*d,g=-u*m+2*u*y-u*d,w=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*d+1,I=(-1-p)*m+(1.5+p)*y+.5*d,_=p*m-p*y;for(let C=0;C!==o;++C)s[C]=g*a[h+C]+w*a[c+C]+I*a[l+C]+_*a[f+C];return s}},ff=class extends La{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(r-t),f=1-h;for(let u=0;u!==o;++u)s[u]=a[c+u]*f+a[l+u]*h;return s}},df=class extends La{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pf=class extends La{interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-t)/(r-t),y=1-d;for(let m=0;m!==o;++m)s[m]=a[c+m]*y+a[l+m]*d;return s}let u=o*2,p=e-1;for(let d=0;d!==o;++d){let y=a[c+d],m=a[l+d],g=p*u+d*2,w=f[g],I=f[g+1],_=e*u+d*2,C=h[_],R=h[_+1],x=hw(i,t,w,C,r);s[d]=$x(x,y,I,R,m)}return s}};function $x(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function cw(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function hw(n,e,t,i,r){let s=(n-e)/(r-e);for(let a=0;a<8;a++){let o=$x(s,e,t,i,r)-n;if(Math.abs(o)<1e-10)break;let l=cw(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-o/l))}return s}var er=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=El(t,this.TimeBufferType),this.values=El(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:El(e.times,Array),values:El(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Gu(e.settings)&&(i.settings={inTangents:El(e.settings.inTangents,Array),outTangents:El(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new df(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ff(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Bc:t=this.InterpolantFactoryMethodDiscrete;break;case nf:t=this.InterpolantFactoryMethodLinear;break;case Yu:t=this.InterpolantFactoryMethodSmooth;break;case vm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Bc;case this.InterpolantFactoryMethodLinear:return nf;case this.InterpolantFactoryMethodSmooth:return Yu;case this.InterpolantFactoryMethodBezier:return vm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Gu(this.settings)&&(ax(this.settings.inTangents,e),ax(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Gu(this.settings)&&(ox(this.settings.inTangents,e),ox(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<e;)++s;for(;a!==-1&&i[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){st("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&Fb(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yu,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let d=0;d!==i;++d){let y=t[f+d];if(y!==t[u+d]||y!==t[p+d]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++a}}if(s>0){e[a]=e[s];for(let o=s*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Gu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function ax(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ox(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}er.prototype.ValueTypeName="";er.prototype.TimeBufferType=Float32Array;er.prototype.ValueBufferType=Float32Array;er.prototype.DefaultInterpolation=nf;var ka=class extends er{constructor(e,t,i){super(e,t,i)}};ka.prototype.ValueTypeName="bool";ka.prototype.ValueBufferType=Array;ka.prototype.DefaultInterpolation=Bc;ka.prototype.InterpolantFactoryMethodLinear=void 0;ka.prototype.InterpolantFactoryMethodSmooth=void 0;var mf=class extends er{constructor(e,t,i,r){super(e,t,i,r)}};mf.prototype.ValueTypeName="color";var gf=class extends er{constructor(e,t,i,r){super(e,t,i,r)}};gf.prototype.ValueTypeName="number";var xf=class extends La{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)Ut.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qc=class extends er{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new xf(this.times,this.values,this.getValueSize(),e)}};Qc.prototype.ValueTypeName="quaternion";Qc.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends er{constructor(e,t,i){super(e,t,i)}};Da.prototype.ValueTypeName="string";Da.prototype.ValueBufferType=Array;Da.prototype.DefaultInterpolation=Bc;Da.prototype.InterpolantFactoryMethodLinear=void 0;Da.prototype.InterpolantFactoryMethodSmooth=void 0;var yf=class extends er{constructor(e,t,i,r){super(e,t,i,r)}};yf.prototype.ValueTypeName="vector";var vf=class{constructor(e,t,i){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],d=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jx=new vf,_f=class{constructor(e){this.manager=e!==void 0?e:jx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_f.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wu=new V,qu=new Ut,us=new V,eh=class extends xs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=wr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wu,qu,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wu,qu,us.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Wu,qu,us),us.x===1&&us.y===1&&us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wu,qu,us.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ra=new V,lx=new Et,cx=new Et,Pi=class extends eh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=rf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rf*2*Math.atan(Math.tan(Kp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ra.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ra.x,Ra.y).multiplyScalar(-e/Ra.z),Ra.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ra.x,Ra.y).multiplyScalar(-e/Ra.z)}getViewSize(e,t){return this.getViewBounds(e,lx,cx),t.subVectors(cx,lx)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kp*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var bf=class extends eh{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Rl=-90,Cl=1,Bl=class extends xs{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Pi(Rl,Cl,e,t);r.layers=this.layers,this.add(r);let s=new Pi(Rl,Cl,e,t);s.layers=this.layers,this.add(s);let a=new Pi(Rl,Cl,e,t);a.layers=this.layers,this.add(a);let o=new Pi(Rl,Cl,e,t);o.layers=this.layers,this.add(o);let l=new Pi(Rl,Cl,e,t);l.layers=this.layers,this.add(l);let c=new Pi(Rl,Cl,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===wr)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,p),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},wf=class extends Pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var t0="\\[\\]\\.:\\/",uw=new RegExp("["+t0+"]","g"),n0="[^"+t0+"]",fw="[^"+t0.replace("\\.","")+"]",dw=/((?:WC+[\/:])*)/.source.replace("WC",n0),pw=/(WCOD+)?/.source.replace("WCOD",fw),mw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",n0),gw=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",n0),xw=new RegExp("^"+dw+pw+mw+gw+"$"),yw=["material","materials","bones","map"],Xu=["__proto__","constructor","prototype"],Sm=class{constructor(e,t,i){let r=i||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},cn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uw,"")}static parseTrackName(e){let t=xw.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);yw.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xu.includes(i)||Xu.includes(t.objectIndex)||Xu.includes(r)||Xu.includes(s)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(a[s]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Sm;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $4=new Float32Array(1);var hx=new Rt,th=class{constructor(e,t,i=0,r=1/0){this.ray=new Yc(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):st("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hx),this}intersectObject(e,t=!0,i=[]){return Mm(e,this,i,t),i.sort(ux),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Mm(e[r],this,i,t);return i.sort(ux),i}};function ux(n,e){return n.distance-e.distance}function Mm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let a=0,o=s.length;a<o;a++)Mm(s[a],e,t,!0)}}var l0=class l0{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};l0.prototype.isMatrix2=!0;var Tm=l0;function i0(n,e,t,i){let r=vw(i);switch(t){case qm:return n*e;case Ym:return n*e/r.components*r.byteLength;case Rf:return n*e/r.components*r.byteLength;case Fa:return n*e*2/r.components*r.byteLength;case Cf:return n*e*2/r.components*r.byteLength;case Xm:return n*e*3/r.components*r.byteLength;case nr:return n*e*4/r.components*r.byteLength;case If:return n*e*4/r.components*r.byteLength;case sh:case ah:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case oh:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lf:case Df:return Math.max(n,16)*Math.max(e,8)/4;case Pf:case kf:return Math.max(n,8)*Math.max(e,8)/2;case Nf:case Uf:case Of:case zf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ff:case ch:case Bf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hf:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gf:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wf:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qf:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xf:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zf:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jf:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kf:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $f:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jf:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qf:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ed:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case td:case nd:case id:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rd:case sd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case hh:case ad:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vw(n){switch(n){case tr:case Vm:return{byteLength:1,components:1};case Gl:case Hm:case Kr:return{byteLength:2,components:1};case Af:case Ef:return{byteLength:2,components:4};case Jr:case Tf:case Hi:return{byteLength:4,components:1};case Gm:case Wm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _y(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Rw(n){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,f);else{u.sort(r);let p=0;for(let d=1;d<u.length;d++){let y=u[p],m=u[d];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,u[p]=m)}u.length=p+1;for(let d=0,y=u.length;d<y;d++){let m=u[d];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:s,remove:a,update:o}}var Cw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Iw=`#ifdef USE_ALPHAHASH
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
#endif`,Pw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nw=`#ifdef USE_AOMAP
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
#endif`,Uw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fw=`#ifdef USE_BATCHING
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
#endif`,Ow=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hw=`#ifdef USE_IRIDESCENCE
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
#endif`,Gw=`#ifdef USE_BUMPMAP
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
#endif`,Ww=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$w=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,jw=`#define PI 3.141592653589793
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
} // validated`,Qw=`vec3 transformedNormal = objectNormal;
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
#endif`,e3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,r3="gl_FragColor = linearToOutputTexel( gl_FragColor );",s3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,a3=`#ifdef USE_ENVMAP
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
#endif`,o3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,l3=`#ifdef USE_ENVMAP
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
#endif`,c3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h3=`#ifdef USE_ENVMAP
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
#endif`,u3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m3=`#ifdef USE_GRADIENTMAP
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
}`,g3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,_3=`#ifdef USE_ANISOTROPY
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
#endif`,b3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T3=`PhysicalMaterial material;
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
#endif`,A3=`uniform sampler2D dfgLUT;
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
}`,E3=`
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
#endif`,R3=`#if defined( RE_IndirectDiffuse )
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
#endif`,C3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I3=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,P3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,L3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O3=`#if defined( USE_POINTS_UV )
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
#endif`,z3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,V3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,H3=`#if defined( USE_MORPHCOLORS )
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
#endif`,G3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W3=`#ifdef USE_MORPHTARGETS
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
#endif`,q3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Z3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$3=`#ifdef USE_NORMALMAP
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
#endif`,j3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,aS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dS=`float getShadowMask() {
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
}`,pS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xS=`#ifdef USE_SKINNING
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
#endif`,yS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_S=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#ifdef USE_TRANSMISSION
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
#endif`,MS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,RS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CS=`uniform sampler2D t2D;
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
}`,IS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,PS=`uniform float backgroundBlurriness;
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
}`,LS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`#include <common>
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
}`,NS=`#if DEPTH_PACKING == 3200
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
}`,US=`#define DISTANCE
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
}`,FS=`#define DISTANCE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,BS=`uniform float scale;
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
}`,VS=`uniform vec3 diffuse;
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
}`,HS=`#include <common>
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
}`,GS=`uniform vec3 diffuse;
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
}`,WS=`#define LAMBERT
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
}`,qS=`#define LAMBERT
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
}`,XS=`#define MATCAP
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
}`,YS=`#define MATCAP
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
}`,ZS=`#define NORMAL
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
}`,JS=`#define NORMAL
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
}`,KS=`#define PHONG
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
}`,$S=`#define PHONG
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
}`,jS=`#define STANDARD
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
}`,QS=`#define STANDARD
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
}`,eM=`#define TOON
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
}`,tM=`#define TOON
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
}`,nM=`uniform float size;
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
}`,iM=`uniform vec3 diffuse;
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
}`,rM=`#include <common>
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
}`,sM=`uniform vec3 color;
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
}`,aM=`uniform float rotation;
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
}`,oM=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Cw,alphahash_pars_fragment:Iw,alphamap_fragment:Pw,alphamap_pars_fragment:Lw,alphatest_fragment:kw,alphatest_pars_fragment:Dw,aomap_fragment:Nw,aomap_pars_fragment:Uw,batching_pars_vertex:Fw,batching_vertex:Ow,begin_vertex:zw,beginnormal_vertex:Bw,bsdfs:Vw,iridescence_fragment:Hw,bumpmap_pars_fragment:Gw,clipping_planes_fragment:Ww,clipping_planes_pars_fragment:qw,clipping_planes_pars_vertex:Xw,clipping_planes_vertex:Yw,color_fragment:Zw,color_pars_fragment:Jw,color_pars_vertex:Kw,color_vertex:$w,common:jw,defaultnormal_vertex:Qw,displacementmap_pars_vertex:e3,displacementmap_vertex:t3,emissivemap_fragment:n3,emissivemap_pars_fragment:i3,colorspace_fragment:r3,colorspace_pars_fragment:s3,envmap_fragment:a3,envmap_common_pars_fragment:o3,envmap_pars_fragment:l3,envmap_pars_vertex:c3,envmap_physical_pars_fragment:_3,envmap_vertex:h3,fog_vertex:u3,fog_pars_vertex:f3,fog_fragment:d3,fog_pars_fragment:p3,gradientmap_pars_fragment:m3,lightmap_pars_fragment:g3,lights_lambert_fragment:x3,lights_lambert_pars_fragment:y3,lights_pars_begin:v3,lights_toon_fragment:b3,lights_toon_pars_fragment:w3,lights_phong_fragment:S3,lights_phong_pars_fragment:M3,lights_physical_fragment:T3,lights_physical_pars_fragment:A3,lights_fragment_begin:E3,lights_fragment_maps:R3,lights_fragment_end:C3,lightprobes_pars_fragment:I3,logdepthbuf_fragment:P3,logdepthbuf_pars_fragment:L3,logdepthbuf_pars_vertex:k3,logdepthbuf_vertex:D3,map_fragment:N3,map_pars_fragment:U3,map_particle_fragment:F3,map_particle_pars_fragment:O3,metalnessmap_fragment:z3,metalnessmap_pars_fragment:B3,morphinstance_vertex:V3,morphcolor_vertex:H3,morphnormal_vertex:G3,morphtarget_pars_vertex:W3,morphtarget_vertex:q3,normal_fragment_begin:X3,normal_fragment_maps:Y3,normal_pars_fragment:Z3,normal_pars_vertex:J3,normal_vertex:K3,normalmap_pars_fragment:$3,clearcoat_normal_fragment_begin:j3,clearcoat_normal_fragment_maps:Q3,clearcoat_pars_fragment:eS,iridescence_pars_fragment:tS,opaque_fragment:nS,packing:iS,premultiplied_alpha_fragment:rS,project_vertex:sS,dithering_fragment:aS,dithering_pars_fragment:oS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:cS,shadowmap_pars_fragment:hS,shadowmap_pars_vertex:uS,shadowmap_vertex:fS,shadowmask_pars_fragment:dS,skinbase_vertex:pS,skinning_pars_vertex:mS,skinning_vertex:gS,skinnormal_vertex:xS,specularmap_fragment:yS,specularmap_pars_fragment:vS,tonemapping_fragment:_S,tonemapping_pars_fragment:bS,transmission_fragment:wS,transmission_pars_fragment:SS,uv_pars_fragment:MS,uv_pars_vertex:TS,uv_vertex:AS,worldpos_vertex:ES,background_vert:RS,background_frag:CS,backgroundCube_vert:IS,backgroundCube_frag:PS,cube_vert:LS,cube_frag:kS,depth_vert:DS,depth_frag:NS,distance_vert:US,distance_frag:FS,equirect_vert:OS,equirect_frag:zS,linedashed_vert:BS,linedashed_frag:VS,meshbasic_vert:HS,meshbasic_frag:GS,meshlambert_vert:WS,meshlambert_frag:qS,meshmatcap_vert:XS,meshmatcap_frag:YS,meshnormal_vert:ZS,meshnormal_frag:JS,meshphong_vert:KS,meshphong_frag:$S,meshphysical_vert:jS,meshphysical_frag:QS,meshtoon_vert:eM,meshtoon_frag:tM,points_vert:nM,points_frag:iM,shadow_vert:rM,shadow_frag:sM,sprite_vert:aM,sprite_frag:oM},ph=class extends Qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Zc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Pa(5,5,5),s=new ys({name:"CubemapFromEquirect",uniforms:Eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Li,blending:Mo});s.uniforms.tEquirect.value=t;let a=new He(r,s),o=t.minFilter;return t.minFilter===ws&&(t.minFilter=ci),new Bl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}},hd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Bl(1,10,null),this._boxMesh=new He(new Pa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Qs||e.mapping===Ua?(this._cubemapMaterial===null&&(this._cubemapMaterial=ey(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ey(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ud(n,e,t){return new ph(n,{minFilter:ws,generateMipmaps:e,type:Kr,colorSpace:_o,depthBuffer:t})}function ql(n,e,t){return new ys({name:n,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:Li,blending:Mo,depthTest:!1,depthWrite:!1})}function Qx(n){return ql(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ey(n){return ql(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lM=256,ty=256,cM=512,u0=class{constructor(e){this._cubeMapGenerator=new hd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,a=Math.min(Math.max(od(6/s),16),lM),o=Math.min(2*a,ty),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ud(a,!1,!1),i.texture.minFilter=ci);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=hM());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Qs||e.mapping===Ua?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(od(r),ty),cM);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ud(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function hM(){return ql("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ts={basic:{uniforms:Si([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Si([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Si([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Si([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Si([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new Xt(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Si([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Si([Fe.points,Fe.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Si([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Si([Fe.common,Fe.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Si([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Si([Fe.sprite,Fe.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Si([Fe.common,Fe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Si([Fe.lights,Fe.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Ts.physical={uniforms:Si([Ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var ld={r:0,b:0,g:0},uM=new Rt,by=new dt;by.set(-1,0,0,0,1,0,0,0,1);function fM(n,e,t,i,r,s){let a=new Xt(0),o=r===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,d=null;function y(C){let R=C.isScene===!0?C.background:null;if(R&&R.isTexture){let x=R.mapping;(x===Qs||x===Ua||x===ih||x===rh)&&C.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=m(C):R=e.get(R)}return R}function m(C){let R=C.background,x=p.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(C,x));let A=C.backgroundBlurriness;if(x.texture!==R||x.version!==R.pmremVersion||x.blurriness!==A){let F=R.image;if(!(F&&(R.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;d===null&&(d=new u0(n)),x.renderTarget=d.fromTexture(R,A,x.renderTarget),x.texture!==R&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),R.addEventListener("dispose",x.onTextureDispose),x.texture=R),x.version=R.pmremVersion,x.blurriness=A}return x.renderTarget.texture}function g(C){let R=!1,x=y(C);x===null?I(a,o):x&&x.isColor&&(I(x,1),R=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(C,R){let x=y(R);x&&x.isCubeTexture?(c===void 0&&(c=new He(new Pa(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:Eo(Ts.backgroundCube.uniforms),vertexShader:Ts.backgroundCube.vertexShader,fragmentShader:Ts.backgroundCube.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,F,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(uM.makeRotationFromEuler(R.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(by),c.material.toneMapped=Nt.getTransfer(x.colorSpace)!==jt,(h!==x||f!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new He(new jc(2,2),new ys({name:"BackgroundMaterial",uniforms:Eo(Ts.background.uniforms),vertexShader:Ts.background.vertexShader,fragmentShader:Ts.background.fragmentShader,side:Na,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=Nt.getTransfer(x.colorSpace)!==jt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function I(C,R){C.getRGB(ld,e0(n)),t.buffers.color.setClear(ld.r,ld.g,ld.b,R,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return a},setClearColor:function(C,R=1){a.set(C),o=R,I(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,I(a,o)},render:g,addToRenderList:w,dispose:_}}function dM(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=u(null),s=r,a=!1;function o(O,Y,P,z,G){let $=!1,Z=f(O,z,P,Y);s!==Z&&(s=Z,c(s.object)),$=p(O,z,P,G),$&&d(O,z,P,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,_(O,Y,P,z),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function f(O,Y,P,z){let G=z.wireframe===!0,$=i[Y.id];$===void 0&&($={},i[Y.id]=$);let Z=O.isInstancedMesh===!0?O.id:0,re=$[Z];re===void 0&&(re={},$[Z]=re);let X=re[P.id];X===void 0&&(X={},re[P.id]=X);let oe=X[G];return oe===void 0&&(oe=u(l()),X[G]=oe),oe}function u(O){let Y=[],P=[],z=[];for(let G=0;G<t;G++)Y[G]=0,P[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:P,attributeDivisors:z,object:O,attributes:{},index:null}}function p(O,Y,P,z){let G=s.attributes,$=Y.attributes,Z=0,re=P.getAttributes();for(let X in re)if(re[X].location>=0){let be=G[X],Ie=$[X];if(Ie===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(Ie=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(Ie=O.instanceColor)),be===void 0||be.attribute!==Ie||Ie&&be.data!==Ie.data)return!0;Z++}return s.attributesNum!==Z||s.index!==z}function d(O,Y,P,z){let G={},$=Y.attributes,Z=0,re=P.getAttributes();for(let X in re)if(re[X].location>=0){let be=$[X];be===void 0&&(X==="instanceMatrix"&&O.instanceMatrix&&(be=O.instanceMatrix),X==="instanceColor"&&O.instanceColor&&(be=O.instanceColor));let Ie={};Ie.attribute=be,be&&be.data&&(Ie.data=be.data),G[X]=Ie,Z++}s.attributes=G,s.attributesNum=Z,s.index=z}function y(){let O=s.newAttributes;for(let Y=0,P=O.length;Y<P;Y++)O[Y]=0}function m(O){g(O,0)}function g(O,Y){let P=s.newAttributes,z=s.enabledAttributes,G=s.attributeDivisors;P[O]=1,z[O]===0&&(n.enableVertexAttribArray(O),z[O]=1),G[O]!==Y&&(n.vertexAttribDivisor(O,Y),G[O]=Y)}function w(){let O=s.newAttributes,Y=s.enabledAttributes;for(let P=0,z=Y.length;P<z;P++)Y[P]!==O[P]&&(n.disableVertexAttribArray(P),Y[P]=0)}function I(O,Y,P,z,G,$,Z){Z===!0?n.vertexAttribIPointer(O,Y,P,G,$):n.vertexAttribPointer(O,Y,P,z,G,$)}function _(O,Y,P,z){y();let G=z.attributes,$=P.getAttributes(),Z=Y.defaultAttributeValues;for(let re in $){let X=$[re];if(X.location>=0){let oe=G[re];if(oe===void 0&&(re==="instanceMatrix"&&O.instanceMatrix&&(oe=O.instanceMatrix),re==="instanceColor"&&O.instanceColor&&(oe=O.instanceColor)),oe!==void 0){let be=oe.normalized,Ie=oe.itemSize,ht=e.get(oe);if(ht===void 0)continue;let ne=ht.buffer,we=ht.type,Be=ht.bytesPerElement,ke=we===n.INT||we===n.UNSIGNED_INT||oe.gpuType===Tf;if(oe.isInterleavedBufferAttribute){let ve=oe.data,rt=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,bn=oe.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let it=0;it<X.locationSize;it++)g(X.location+it,ve.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let it=0;it<X.locationSize;it++)m(X.location+it);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let it=0;it<X.locationSize;it++)I(X.location+it,Ie/X.locationSize,we,be,rt*Be,(bn+Ie/X.locationSize*it)*Be,ke)}else{if(oe.isInstancedBufferAttribute){for(let ve=0;ve<X.locationSize;ve++)g(X.location+ve,oe.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let ve=0;ve<X.locationSize;ve++)m(X.location+ve);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let ve=0;ve<X.locationSize;ve++)I(X.location+ve,Ie/X.locationSize,we,be,Ie*Be,Ie/X.locationSize*ve*Be,ke)}}else if(Z!==void 0){let be=Z[re];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(X.location,be);break;case 3:n.vertexAttrib3fv(X.location,be);break;case 4:n.vertexAttrib4fv(X.location,be);break;default:n.vertexAttrib1fv(X.location,be)}}}}w()}function C(){F();for(let O in i){let Y=i[O];for(let P in Y){let z=Y[P];for(let G in z){let $=z[G];for(let Z in $)h($[Z].object),delete $[Z];delete z[G]}}delete i[O]}}function R(O){if(i[O.id]===void 0)return;let Y=i[O.id];for(let P in Y){let z=Y[P];for(let G in z){let $=z[G];for(let Z in $)h($[Z].object),delete $[Z];delete z[G]}}delete i[O.id]}function x(O){for(let Y in i){let P=i[Y];for(let z in P){let G=P[z];if(G[O.id]===void 0)continue;let $=G[O.id];for(let Z in $)h($[Z].object),delete $[Z];delete G[O.id]}}}function A(O){for(let Y in i){let P=i[Y],z=O.isInstancedMesh===!0?O.id:0,G=P[z];if(G!==void 0){for(let $ in G){let Z=G[$];for(let re in Z)h(Z[re].object),delete Z[re];delete G[$]}delete P[z],Object.keys(P).length===0&&delete i[Y]}}}function F(){k(),a=!0,s!==r&&(s=r,c(s.object))}function k(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:F,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:R,releaseStatesOfObject:A,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:w}}function pM(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];t.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function mM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==nr&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let A=x===Kr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==tr&&x!==Hi&&!A&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),R=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:I,maxFragmentUniforms:_,maxSamples:C,samples:R}}function gM(n){let e=this,t=null,i=0,r=!1,s=!1,a=new Zr,o=new dt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||r;return r=u,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,p){let d=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||d===null||d.length===0||s&&!m)s?h(null):c();else{let w=s?0:i,I=w*4,_=g.clippingState||null;l.value=_,_=h(d,u,I,p);for(let C=0;C!==I;++C)_[C]=t[C];g.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,u,p,d){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,d!==!0||m===null){let g=p+y*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let I=0,_=p;I!==y;++I,_+=4)a.copy(f[I]).applyMatrix4(w,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}var ny=256,xM=3,yM=20,wy=256,Sy=16,vM=3,_M=new V,bM=new Xt,fd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:a=256,position:o=_M}=s,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(bM));let m=new Bl(i,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=d,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ny,od(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===Ua?this._setSize(e.image.length===0?ny:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ud(e,!1,!1),i=Math.log2(e)-xM;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ud(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=wM(),this._integrationMaterial=SM());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Sy);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-vM)s.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=MM());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function wM(){return ql("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wy}u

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
	`)}function SM(){return ql("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sy}},`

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
	`)}function MM(){return ql("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yM}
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
	`)}function TM(n){let e=new WeakMap,t=new WeakMap,i=null;function r(u,p=!1){return u==null?null:p?a(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===ih||p===rh)if(e.has(u)){let d=e.get(u).texture;return o(d,u.mapping)}else{let d=u.image;if(d&&d.height>0){let y=new ph(d.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,d=p===ih||p===rh,y=p===Qs||p===Ua;if(d||y){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new fd(n)),m=d?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let w=u.image;return d&&w&&w.height>0||y&&w&&l(w)?(i===null&&(i=new fd(n)),m=d?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,p){return p===ih?u.mapping=Qs:p===rh&&(u.mapping=Ua),u}function l(u){let p=0,d=6;for(let y=0;y<d;y++)u[y]!==void 0&&p++;return p===d}function c(u){let p=u.target;p.removeEventListener("dispose",c);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function AM(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ds("WebGLRenderer: "+i+" extension not supported."),r}}}function EM(n,e,t,i){let r={},s=new WeakMap,a=new FinalizationRegistry(d=>delete r[d]);function o(d){l(d.target)}function l(d){d.index!==null&&e.remove(d.index);for(let m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete r[d.id],a.unregister(d);let y=s.get(d);y&&(e.remove(y),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function c(d,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(d){let y=d.attributes;for(let m in y)e.update(y[m],n.ARRAY_BUFFER)}function f(d){let y=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let w=y!==null?y.count:m.count-1,I=m.count>=65535?Fl:Ul,_=new I(Math.ceil(w/3)*6,1),C=_.array;if(y!==null){let x=y.array;g=y.version;for(let A=0,F=0;A<w;A+=3){let k=x[A+0],O=x[A+1],Y=x[A+2];C[F++]=k,C[F++]=O,C[F++]=O,C[F++]=Y,C[F++]=Y,C[F++]=k}}else{g=m.version;for(let x=0,A=0;x<w;x+=3){let F=x+0,k=x+1,O=x+2;C[A++]=F,C[A++]=k,C[A++]=k,C[A++]=O,C[A++]=O,C[A++]=F}}_.version=g;let R=s.get(d);R&&e.remove(R),s.set(d,_)}function u(d){let y=s.get(d);if(y){let m=d.index;m!==null&&y.version<m.version&&f(d)}else f(d);return s.get(d)}function p(){for(let d in r){let y=r[d].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function RM(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,s,f*a),t.update(u,i,1)}function c(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,s,f*a,p),t.update(u,i,p))}function h(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,f,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];t.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function CM(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function IM(n,e,t){let i=new WeakMap,r=new an;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let F=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,d=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],I=0;p===!0&&(I=1),d===!0&&(I=2),y===!0&&(I=3);let _=o.attributes.position.count*I,C=1;_>e.maxTextureSize&&(C=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let R=new Float32Array(_*C*4*f),x=new Wc(R,_,C,f);x.type=Hi,x.needsUpdate=!0;let A=I*4;for(let k=0;k<f;k++){let O=m[k],Y=g[k],P=w[k],z=_*C*4*k;for(let G=0;G<O.count;G++){let $=G*A;p===!0&&(r.fromBufferAttribute(O,G),R[z+$+0]=r.x,R[z+$+1]=r.y,R[z+$+2]=r.z,R[z+$+3]=0),d===!0&&(r.fromBufferAttribute(Y,G),R[z+$+4]=r.x,R[z+$+5]=r.y,R[z+$+6]=r.z,R[z+$+7]=0),y===!0&&(r.fromBufferAttribute(P,G),R[z+$+8]=r.x,R[z+$+9]=r.y,R[z+$+10]=r.z,R[z+$+11]=P.itemSize===4?r.w:1)}}u={count:f,texture:x,size:new Et(_,C)},i.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let d=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:s}}function PM(n,e,t,i,r){let s=new WeakMap;function a(c){let h=r.render.frame,f=c.geometry,u=e.get(c,f);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var LM={[Lm]:"LINEAR_TONE_MAPPING",[km]:"REINHARD_TONE_MAPPING",[Dm]:"CINEON_TONE_MAPPING",[Nm]:"ACES_FILMIC_TONE_MAPPING",[Fm]:"AGX_TONE_MAPPING",[Om]:"NEUTRAL_TONE_MAPPING",[Um]:"CUSTOM_TONE_MAPPING"};function kM(n,e,t,i,r,s){let a=new Qi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Qn;h.setAttribute("position",new bi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bi([0,2,0,0,2,0],2));let f=new vs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,f),p=new bf(-1,1,1,-1,0,1),d=null,y=null,m=!1,g,w=null,I=[],_=!1,C=performance.now();this.setSize=function(R,x){a.setSize(R,x),o!==null&&o.setSize(R,x),l!==null&&l.setSize(R,x);for(let A=0;A<I.length;A++){let F=I[A];F.setSize&&F.setSize(R,x)}},this.setEffects=function(R){I=R,_=I.length>0&&I[0].isRenderPass===!0;let x=a.width,A=a.height;I.length>0&&o===null&&(o=new Qi(x,A,{type:Kr,depthBuffer:!1,stencilBuffer:!1}),l=new Qi(x,A,{type:Kr,depthBuffer:!1,stencilBuffer:!1}));let F=r===!0&&I.some(k=>k.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new js(x,A),s===!0&&(c.format=Ss,c.type=Ao)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let k=0;k<I.length;k++){let O=I[k];O.setSize&&O.setSize(x,A),F&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(R,x){if(m||R.toneMapping===bs&&I.length===0)return!1;if(w=x,x!==null){let A=x.width,F=x.height;(a.width!==A||a.height!==F)&&this.setSize(A,F)}return _===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=bs,!0},this.hasRenderPass=function(){return _},this.end=function(R){R.toneMapping=g,m=!0;let x=performance.now(),A=(x-C)/1e3;C=x;let F=a,k=o;for(let O=0;O<I.length;O++){let Y=I[O];Y.enabled!==!1&&(Y.render(R,k,F,A),Y.needsSwap!==!1&&(F=k,k=k===o?l:o))}if(d!==R.outputColorSpace||y!==R.toneMapping){d=R.outputColorSpace,y=R.toneMapping,f.defines={},Nt.getTransfer(d)===jt&&(f.defines.SRGB_TRANSFER="");let O=LM[y];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=F.texture,R.setRenderTarget(w),R.render(u,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var My=new hi,Ty=new js(1,1),Ay=new Jc(1),Ey=new Wc,Ry=new of,Cy=new Zc,iy=[],ry=[],sy=new Float32Array(16),ay=new Float32Array(9),oy=new Float32Array(4);function Xl(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=iy[r];if(s===void 0&&(s=new Float32Array(r),iy[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Wn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function pd(n,e){let t=ry[e];t===void 0&&(t=new Int32Array(e),ry[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function DM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function NM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;n.uniform2fv(this.addr,e),qn(t,e)}}function UM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wn(t,e))return;n.uniform3fv(this.addr,e),qn(t,e)}}function FM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;n.uniform4fv(this.addr,e),qn(t,e)}}function OM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,i))return;oy.set(i),n.uniformMatrix2fv(this.addr,!1,oy),qn(t,i)}}function zM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,i))return;ay.set(i),n.uniformMatrix3fv(this.addr,!1,ay),qn(t,i)}}function BM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Wn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qn(t,e)}else{if(Wn(t,i))return;sy.set(i),n.uniformMatrix4fv(this.addr,!1,sy),qn(t,i)}}function VM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function HM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;n.uniform2iv(this.addr,e),qn(t,e)}}function GM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;n.uniform3iv(this.addr,e),qn(t,e)}}function WM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;n.uniform4iv(this.addr,e),qn(t,e)}}function qM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function XM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wn(t,e))return;n.uniform2uiv(this.addr,e),qn(t,e)}}function YM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wn(t,e))return;n.uniform3uiv(this.addr,e),qn(t,e)}}function ZM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wn(t,e))return;n.uniform4uiv(this.addr,e),qn(t,e)}}function md(n){return n.version===0&&(n.compareFunction=$m,n.needsUpdate=!0),n}function JM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=md(Ty):s=My,t.setTexture2D(e||s,r)}function KM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ry,r)}function $M(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=md(Ay):s=Cy,t.setTextureCube(e||s,r)}function jM(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ey,r)}function QM(n){switch(n){case 5126:return DM;case 35664:return NM;case 35665:return UM;case 35666:return FM;case 35674:return OM;case 35675:return zM;case 35676:return BM;case 5124:case 35670:return VM;case 35667:case 35671:return HM;case 35668:case 35672:return GM;case 35669:case 35673:return WM;case 5125:return qM;case 36294:return XM;case 36295:return YM;case 36296:return ZM;case 35678:case 36198:case 36298:case 36306:case 35682:return JM;case 35679:case 36299:case 36307:return KM;case 35680:case 36300:case 36308:case 36293:return $M;case 36289:case 36303:case 36311:case 36292:return jM}}function eT(n,e){n.uniform1fv(this.addr,e)}function tT(n,e){let t=Xl(e,this.size,2);n.uniform2fv(this.addr,t)}function nT(n,e){let t=Xl(e,this.size,3);n.uniform3fv(this.addr,t)}function iT(n,e){let t=Xl(e,this.size,4);n.uniform4fv(this.addr,t)}function rT(n,e){let t=Xl(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sT(n,e){let t=Xl(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function aT(n,e){let t=Xl(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oT(n,e){n.uniform1iv(this.addr,e)}function lT(n,e){n.uniform2iv(this.addr,e)}function cT(n,e){n.uniform3iv(this.addr,e)}function hT(n,e){n.uniform4iv(this.addr,e)}function uT(n,e){n.uniform1uiv(this.addr,e)}function fT(n,e){n.uniform2uiv(this.addr,e)}function dT(n,e){n.uniform3uiv(this.addr,e)}function pT(n,e){n.uniform4uiv(this.addr,e)}function mT(n,e,t){let i=this.cache,r=e.length,s=pd(t,r);Wn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=md(Ty):a=My;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function gT(n,e,t){let i=this.cache,r=e.length,s=pd(t,r);Wn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ry,s[a])}function xT(n,e,t){let i=this.cache,r=e.length,s=pd(t,r);Wn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=md(Ay):a=Cy;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function yT(n,e,t){let i=this.cache,r=e.length,s=pd(t,r);Wn(i,s)||(n.uniform1iv(this.addr,s),qn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ey,s[a])}function vT(n){switch(n){case 5126:return eT;case 35664:return tT;case 35665:return nT;case 35666:return iT;case 35674:return rT;case 35675:return sT;case 35676:return aT;case 5124:case 35670:return oT;case 35667:case 35671:return lT;case 35668:case 35672:return cT;case 35669:case 35673:return hT;case 5125:return uT;case 36294:return fT;case 36295:return dT;case 36296:return pT;case 35678:case 36198:case 36298:case 36306:case 35682:return mT;case 35679:case 36299:case 36307:return gT;case 35680:case 36300:case 36308:case 36293:return xT;case 36289:case 36303:case 36311:case 36292:return yT}}var f0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=QM(t.type)}},d0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vT(t.type)}},p0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],i)}}},c0=/(\w+)(\])?(\[|\.)?/g;function ly(n,e){n.seq.push(e),n.map[e.id]=e}function _T(n,e,t){let i=n.name,r=i.length;for(c0.lastIndex=0;;){let s=c0.exec(i),a=c0.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ly(t,c===void 0?new f0(o,n,e):new d0(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new p0(o),ly(t,f)),t=f}}}var Wl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);_T(o,l,this)}let r=[],s=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function cy(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bT=37297,wT=0;function ST(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var hy=new dt;function MT(n){Nt._getMatrix(hy,Nt.workingColorSpace,n);let e=`mat3( ${hy.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case Vc:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function uy(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ST(n.getShaderSource(e),o)}else return s}function TT(n,e){let t=MT(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var AT={[Lm]:"Linear",[km]:"Reinhard",[Dm]:"Cineon",[Nm]:"ACESFilmic",[Fm]:"AgX",[Om]:"Neutral",[Um]:"Custom"};function ET(n,e){let t=AT[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var cd=new V;function RT(){Nt.getLuminanceCoefficients(cd);let n=cd.x.toFixed(4),e=cd.y.toFixed(4),t=cd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dh).join(`
`)}function IT(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PT(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),a=s.name,o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function dh(n){return n!==""}function fy(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dy(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LT=/^[ \t]*#include +<([\w\d./]+)>/gm;function m0(n){return n.replace(LT,kT)}function kT(n,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return m0(t)}var DT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function py(n){return n.replace(DT,NT)}function NT(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function my(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var UT={[nh]:"SHADOWMAP_TYPE_PCF",[Vl]:"SHADOWMAP_TYPE_VSM"};function FT(n){return UT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var OT={[Ua]:"ENVMAP_MODE_REFRACTION"};function zT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":OT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var BT={[Pm]:"ENVMAP_BLENDING_MULTIPLY",[kx]:"ENVMAP_BLENDING_MIX",[Dx]:"ENVMAP_BLENDING_ADD"};function VT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":BT[n.combine]||"ENVMAP_BLENDING_NONE"}function HT(n,e,t,i){let r=n.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=FT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=zT(t),f=VT(t),u=CT(t),p=IT(s),d=r.createProgram(),y,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(dh).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(dh).join(`
`),m.length>0&&(m+=`
`)):(y=[my(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dh).join(`
`),m=[my(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?Ct.tonemapping_pars_fragment:"",t.toneMapping!==bs?ET("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,TT("linearToOutputTexel",t.outputColorSpace),RT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dh).join(`
`)),a=m0(a),a=fy(a,t),a=dy(a,t),o=m0(o),o=fy(o,t),o=dy(o,t),a=py(a),o=py(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",t.glslVersion===ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+y+a,I=g+m+o,_=cy(r,r.VERTEX_SHADER,w),C=cy(r,r.FRAGMENT_SHADER,I);r.attachShader(d,_),r.attachShader(d,C),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function R(k){if(n.debug.checkShaderErrors){let O=r.getProgramInfoLog(d)||"",Y=r.getShaderInfoLog(_)||"",P=r.getShaderInfoLog(C)||"",z=O.trim(),G=Y.trim(),$=P.trim(),Z=!0,re=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,_,C);else{let X=uy(r,_,"vertex"),oe=uy(r,C,"fragment");st("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+z+`
`+X+`
`+oe)}else z!==""?ft("WebGLProgram: Program Info Log:",z):(G===""||$==="")&&(re=!1);re&&(k.diagnostics={runnable:Z,programLog:z,vertexShader:{log:G,prefix:y},fragmentShader:{log:$,prefix:m}})}r.deleteShader(_),r.deleteShader(C),x=new Wl(r,d),A=PT(r,d)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(d,bT)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=wT++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=_,this.fragmentShader=C,this}var GT=0,g0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new x0(e),t.set(e,i)),i}},x0=class{constructor(e){this.id=GT++,this.code=e,this.usedTimes=0}};function WT(n){return n===Fa||n===ch||n===hh}function qT(n,e,t,i,r,s){let a=new gs,o=new g0,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,A,F,k,O,Y){let P=k.fog,z=O.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=e.get(x.envMap||G,$),re=u[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&ft("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let oe=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,be=oe!==void 0?oe.length:0,Ie=0;z.morphAttributes.position!==void 0&&(Ie=1),z.morphAttributes.normal!==void 0&&(Ie=2),z.morphAttributes.color!==void 0&&(Ie=3);let ht,ne,we,Be;if(re){let Ne=Ts[re];ht=Ne.vertexShader,ne=Ne.fragmentShader}else{ht=x.vertexShader,ne=x.fragmentShader;let Ne=o.getVertexShaderStage(x),At=o.getFragmentShaderStage(x);o.update(x,Ne,At),we=Ne.id,Be=At.id}let ke=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),rt=O.isInstancedMesh===!0,bn=O.isBatchedMesh===!0,it=!!x.map,Yt=!!x.matcap,tn=!!Z,Ot=tn&&Z.isPMREMTexture===!0,oi=!!x.aoMap,wn=!!x.lightMap,xr=!!x.bumpMap&&x.wireframe===!1,dn=!!x.normalMap,Vr=!!x.displacementMap,li=!!x.emissiveMap,Ji=!!x.metalnessMap,yr=!!x.roughnessMap,vr=x.anisotropy>0,H=x.clearcoat>0,_r=x.diffuseRoughness>0,pn=x.dispersion>0,mn=x.retroreflectivity>0,Ae=x.iridescence>0,Hn=x.sheen>0,ot=x.transmission>0,xt=vr&&!!x.anisotropyMap,L=H&&!!x.clearcoatMap,M=H&&!!x.clearcoatNormalMap,J=H&&!!x.clearcoatRoughnessMap,fe=_r&&!!x.diffuseRoughnessMap,ce=Ae&&!!x.iridescenceMap,Me=Ae&&!!x.iridescenceThicknessMap,Ee=Hn&&!!x.sheenColorMap,se=Hn&&!!x.sheenRoughnessMap,ae=!!x.specularMap,Te=!!x.specularColorMap,Xe=!!x.specularIntensityMap,U=ot&&!!x.transmissionMap,ie=ot&&!!x.thicknessMap,de=!!x.gradientMap,_e=!!x.alphaMap,Pe=x.alphaTest>0,De=!!x.alphaHash,lt=!!x.extensions,pe=bs;x.toneMapped&&(ke===null||ke.isXRRenderTarget===!0)&&(pe=n.toneMapping);let Tt=Ot?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,je={shaderID:re,shaderType:x.type,shaderName:x.name,vertexShader:ht,fragmentShader:ne,defines:x.defines,customVertexShaderID:we,customFragmentShaderID:Be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:bn,batchingColor:bn&&O._colorsTexture!==null,instancing:rt,instancingColor:rt&&O.instanceColor!==null,instancingMorph:rt&&O.morphTexture!==null,outputColorSpace:ke===null?n.outputColorSpace:ke.isXRRenderTarget===!0?ke.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:it,matcap:Yt,envMap:tn,envMapMode:tn&&Z.mapping,envMapPMREM:Ot,envMapMaxLod:Ot?Tt.length-1:null,envMapSize:Ot?Tt[0].width:null,aoMap:oi,lightMap:wn,bumpMap:xr,normalMap:dn,displacementMap:Vr,emissiveMap:li,normalMapObjectSpace:dn&&x.normalMapType===Fx,normalMapTangentSpace:dn&&x.normalMapType===Zm,packedNormalMap:dn&&x.normalMapType===Zm&&WT(x.normalMap.format),metalnessMap:Ji,roughnessMap:yr,anisotropy:vr,anisotropyMap:xt,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:J,diffuseRoughness:_r,diffuseRoughnessMap:fe,dispersion:pn,retroreflection:mn,iridescence:Ae,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:Hn,sheenColorMap:Ee,sheenRoughnessMap:se,specularMap:ae,specularColorMap:Te,specularIntensityMap:Xe,transmission:ot,transmissionMap:U,thicknessMap:ie,gradientMap:de,opaque:x.transparent===!1&&x.blending===Hl&&x.alphaToCoverage===!1,alphaMap:_e,alphaTest:Pe,alphaHash:De,combine:x.combine,mapUv:it&&p(x.map.channel),aoMapUv:oi&&p(x.aoMap.channel),lightMapUv:wn&&p(x.lightMap.channel),bumpMapUv:xr&&p(x.bumpMap.channel),normalMapUv:dn&&p(x.normalMap.channel),displacementMapUv:Vr&&p(x.displacementMap.channel),emissiveMapUv:li&&p(x.emissiveMap.channel),metalnessMapUv:Ji&&p(x.metalnessMap.channel),roughnessMapUv:yr&&p(x.roughnessMap.channel),anisotropyMapUv:xt&&p(x.anisotropyMap.channel),clearcoatMapUv:L&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:se&&p(x.sheenRoughnessMap.channel),specularMapUv:ae&&p(x.specularMap.channel),specularColorMapUv:Te&&p(x.specularColorMap.channel),specularIntensityMapUv:Xe&&p(x.specularIntensityMap.channel),transmissionMapUv:U&&p(x.transmissionMap.channel),thicknessMapUv:ie&&p(x.thicknessMap.channel),alphaMapUv:_e&&p(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(dn||vr),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(it||_e),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&dn===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ie,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:pe,decodeVideoTexture:it&&x.map.isVideoTexture===!0&&Nt.getTransfer(x.map.colorSpace)===jt,decodeVideoTextureEmissive:li&&x.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(x.emissiveMap.colorSpace)===jt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wi,flipSided:x.side===Li,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:lt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(lt&&x.extensions.multiDraw===!0||bn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function y(x){let A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(let F in x.defines)A.push(F),A.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(m(A,x),g(A,x)),A.push(x.customProgramCacheKey),A.join()}function m(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapPMREM),x.push(A.envMapMaxLod),x.push(A.envMapSize),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.diffuseRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbeGrids),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function g(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.diffuseRoughness&&a.enable(25),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function w(x){let A=u[x.type],F;if(A){let k=Ts[A];F=Kx.clone(k.uniforms)}else F=x.uniforms;return F}function I(x,A){let F=h.get(A);return F!==void 0?++F.usedTimes:(F=new HT(n,A,x,r),c.push(F),h.set(A,F)),F}function _(x){if(--x.usedTimes===0){let A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function R(){o.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:w,acquireProgram:I,releaseProgram:_,releaseShaderCache:C,programs:c,dispose:R}}function XT(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function YT(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function gy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function xy(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,d,y,m,g){let w=n[e];return w===void 0?(w={id:u.id,object:u,geometry:p,material:d,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:g},n[e]=w):(w.id=u.id,w.object=u,w.geometry=p,w.material=d,w.materialVariant=a(u),w.groupOrder=y,w.renderOrder=u.renderOrder,w.z=m,w.group=g),e++,w}function l(u,p,d,y,m,g,w){w.reversedDepth===!0&&(m=-m);let I=o(u,p,d,y,m,g);d.transmission>0?i.push(I):d.transparent===!0?r.push(I):t.push(I)}function c(u,p,d,y,m,g){let w=o(u,p,d,y,m,g);d.transmission>0?i.unshift(w):d.transparent===!0?r.unshift(w):t.unshift(w)}function h(u,p){t.length>1&&t.sort(u||YT),i.length>1&&i.sort(p||gy),r.length>1&&r.sort(p||gy)}function f(){for(let u=e,p=n.length;u<p;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:h}}function ZT(){let n=new WeakMap;function e(i,r){let s=n.get(i),a;return s===void 0?(a=new xy,n.set(i,[a])):r>=s.length?(a=new xy,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function JT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Xt};break;case"SpotLight":t={position:new V,direction:new V,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":t={color:new Xt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function KT(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var $T=0;function jT(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function QT(n){let e=new JT,t=KT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new V,s=new Rt,a=new Rt;function o(c){let h=0,f=0,u=0,p=0,d=0,y=0,m=0,g=0,w=0,I=0,_=0,C=0,R=0,x=0,A=0,F=0;c.sort(jT);for(let O=0,Y=c.length;O<Y;O++){let P=c[O],z=P.color,G=P.intensity,$=P.distance,Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Fa?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=z.r*G,f+=z.g*G,u+=z.b*G;else if(P.isSunLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[d]=oe,i.sunShadowMap[d]=Z;let be=X.getViewportCount();for(let Ie=0;Ie<be;Ie++)i.sunShadowMatrix[y+Ie]=X.getMatrix(Ie),i.sunShadowCascade[y+Ie]=X._cascadeData[Ie];y+=be,d++}i.sun[p]=re,p++}else if(P.isDirectionalLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=P.shadow.matrix,C++}i.directional[m]=re,m++}else if(P.isSpotLight){let re=e.get(P);re.position.setFromMatrixPosition(P.matrixWorld),re.color.copy(z).multiplyScalar(G),re.distance=$,re.coneCos=Math.cos(P.angle),re.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),re.decay=P.decay,i.spot[w]=re;let X=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,X.updateMatrices(P),P.castShadow&&F++),i.spotLightMatrix[w]=X.matrix,P.castShadow){let oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.spotShadow[w]=oe,i.spotShadowMap[w]=Z,x++}w++}else if(P.isRectAreaLight){let re=e.get(P);re.color.copy(z).multiplyScalar(G),re.halfWidth.set(P.width*.5,0,0),re.halfHeight.set(0,P.height*.5,0),i.rectArea[I]=re,I++}else if(P.isPointLight){let re=e.get(P);if(re.color.copy(P.color).multiplyScalar(P.intensity),re.distance=P.distance,re.decay=P.decay,P.castShadow){let X=P.shadow,oe=t.get(P);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,oe.shadowCameraNear=X.camera.near,oe.shadowCameraFar=X.camera.far,i.pointShadow[g]=oe,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=P.shadow.matrix,R++}i.point[g]=re,g++}else if(P.isHemisphereLight){let re=e.get(P);re.skyColor.copy(P.color).multiplyScalar(G),re.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[_]=re,_++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let k=i.hash;(k.sunLength!==p||k.directionalLength!==m||k.pointLength!==g||k.spotLength!==w||k.rectAreaLength!==I||k.hemiLength!==_||k.numSunShadows!==d||k.numDirectionalShadows!==C||k.numPointShadows!==R||k.numSpotShadows!==x||k.numSpotMaps!==A)&&(i.sun.length=p,i.directional.length=m,i.spot.length=w,i.rectArea.length=I,i.point.length=g,i.hemi.length=_,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=R,i.pointShadowMap.length=R,i.pointShadowMatrix.length=R,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+A-F,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=F,k.sunLength=p,k.directionalLength=m,k.pointLength=g,k.spotLength=w,k.rectAreaLength=I,k.hemiLength=_,k.numSunShadows=d,k.numDirectionalShadows=C,k.numPointShadows=R,k.numSpotShadows=x,k.numSpotMaps=A,i.version=$T++)}function l(c,h){let f=0,u=0,p=0,d=0,y=0,m=0,g=h.matrixWorldInverse;for(let w=0,I=c.length;w<I;w++){let _=c[w];if(_.isSunLight){let C=i.sun[f];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),u++}else if(_.isSpotLight){let C=i.spot[d];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),C.halfWidth.set(_.width*.5,0,0),C.halfHeight.set(0,_.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let C=i.point[p];C.position.setFromMatrixPosition(_.matrixWorld),C.position.applyMatrix4(g),p++}else if(_.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(_.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function yy(n){let e=new QT(n),t=[],i=[],r=[];function s(f){h.camera=f,t.length=0,i.length=0,r.length=0}function a(f){f.isLightProbeGrid?r.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),r.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function eA(n){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new yy(n),e.set(r,[o])):s>=a.length?(o=new yy(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var tA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nA=`uniform sampler2D shadow_pass;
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
}`,iA=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],rA=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],vy=new Rt,fh=new V,h0=new V;function sA(n,e,t){let i=new So,r=new Et,s=new Et,a=new an,o=new cf,l=new hf,c={},h=t.maxTextureSize,f={[Na]:Li,[Li]:Na,[wi]:wi},u=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:tA,fragmentShader:nA}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let d=new Qn;d.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(d,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nh;let g=this.type;this.render=function(R,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;this.type===px&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nh);let F=n.getRenderTarget(),k=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Mo),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let P=g!==this.type;P&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=R.length;z<G;z++){let $=R[z],Z=$.shadow;if(Z===void 0){ft("WebGLShadowMap:",$,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let re=Z.getFrameExtents();r.multiply(re),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,Z.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=X,Z.map===null||P===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Vl){if($.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new Qi(r.x,r.y,{format:Fa,type:Kr,minFilter:ci,magFilter:ci,generateMipmaps:!1}),Z.map.texture.name=$.name+".shadowMap",Z.map.depthTexture=new js(r.x,r.y,Hi),Z.map.depthTexture.name=$.name+".shadowMapDepth",Z.map.depthTexture.format=ps,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=yn,Z.map.depthTexture.magFilter=yn}else $.isPointLight?(Z.map=new ph(r.x),Z.map.depthTexture=new Jc(r.x,Jr)):(Z.map=new Qi(r.x,r.y),Z.map.depthTexture=new js(r.x,r.y,Jr)),Z.map.depthTexture.name=$.name+".shadowMap",Z.map.depthTexture.format=ps,this.type===nh?(Z.map.depthTexture.compareFunction=X?Km:Jm,Z.map.depthTexture.minFilter=ci,Z.map.depthTexture.magFilter=ci):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=yn,Z.map.depthTexture.magFilter=yn);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==r.x||Z.map.height!==r.y)&&Z.map.setSize(r.x,r.y);let oe=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();$.isPointLight!==!0&&Z.updateMatrices($,A);let be=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:A.layers;for(let Ie=0;Ie<oe;Ie++){let ht=Z.getCamera(Ie);if($.isPointLight){let ne=Z.camera,we=Z.matrix,Be=$.distance||ne.far;Be!==ne.far&&(ne.far=Be,ne.updateProjectionMatrix()),fh.setFromMatrixPosition($.matrixWorld),ne.position.copy(fh),h0.copy(ne.position),h0.add(iA[Ie]),ne.up.copy(rA[Ie]),ne.lookAt(h0),ne.updateMatrixWorld(),we.makeTranslation(-fh.x,-fh.y,-fh.z),vy.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(vy,ne.coordinateSystem,ne.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,Ie),n.clear();else{Ie===0&&(n.setRenderTarget(Z.map),n.clear());let ne=Z.getViewport(Ie);a.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),Y.viewport(a)}i=Z.getFrustum(Ie),_(x,A,ht,$,be,this.type)}Z.isPointLightShadow!==!0&&this.type===Vl&&w(Z,A),Z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(F,k,O)};function w(R,x){let A=e.update(y);u.defines.VSM_SAMPLES!==R.blurSamples&&(u.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null?R.mapPass=new Qi(r.x,r.y,{format:Fa,type:Kr}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),u.uniforms.shadow_pass.value=R.map.depthTexture,u.uniforms.resolution.value.set(R.map.width,R.map.height),u.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(x,null,A,u,y,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value.set(R.map.width,R.map.height),p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(x,null,A,p,y,null)}function I(R,x,A,F){let k=null,O=A.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(O!==void 0)k=O;else if(k=A.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Y=k.uuid,P=x.uuid,z=c[Y];z===void 0&&(z={},c[Y]=z);let G=z[P];G===void 0&&(G=k.clone(),z[P]=G,x.addEventListener("dispose",C)),k=G}if(k.visible=x.visible,k.wireframe=x.wireframe,F===Vl?k.side=x.shadowSide!==null?x.shadowSide:x.side:k.side=x.shadowSide!==null?x.shadowSide:f[x.side],k.alphaMap=x.alphaMap,k.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,k.map=x.map,k.clipShadows=x.clipShadows,k.clippingPlanes=x.clippingPlanes,k.clipIntersection=x.clipIntersection,k.displacementMap=x.displacementMap,k.displacementScale=x.displacementScale,k.displacementBias=x.displacementBias,k.wireframeLinewidth=x.wireframeLinewidth,k.linewidth=x.linewidth,A.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let Y=n.properties.get(k);Y.light=A}return k}function _(R,x,A,F,k,O){if(R.visible===!1)return;if(R.layers.test(k)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&O===Vl)&&(!R.frustumCulled||R.intersectsFrustum(i))){R.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,R.matrixWorld);let z=e.update(R),G=R.material;if(Array.isArray(G)){let $=z.groups;for(let Z=0,re=$.length;Z<re;Z++){let X=$[Z],oe=G[X.materialIndex];if(oe&&oe.visible){let be=I(R,oe,F,O);R.onBeforeShadow(n,R,x,A,z,be,X),n.renderBufferDirect(A,null,z,be,R,X),R.onAfterShadow(n,R,x,A,z,be,X)}}}else if(G.visible){let $=I(R,G,F,O);R.onBeforeShadow(n,R,x,A,z,$,null),n.renderBufferDirect(A,null,z,$,R,null),R.onAfterShadow(n,R,x,A,z,$,null)}}let P=R.children;for(let z=0,G=P.length;z<G;z++)_(P[z],x,A,F,k,O)}function C(R){R.target.removeEventListener("dispose",C);for(let A in c){let F=c[A],k=R.target.uuid;k in F&&(F[k].dispose(),delete F[k])}}}function aA(n,e){function t(){let U=!1,ie=new an,de=null,_e=new an(0,0,0,0);return{setMask:function(Pe){de!==Pe&&!U&&(n.colorMask(Pe,Pe,Pe,Pe),de=Pe)},setLocked:function(Pe){U=Pe},setClear:function(Pe,De,lt,pe,Tt){Tt===!0&&(Pe*=pe,De*=pe,lt*=pe),ie.set(Pe,De,lt,pe),_e.equals(ie)===!1&&(n.clearColor(Pe,De,lt,pe),_e.copy(ie))},reset:function(){U=!1,de=null,_e.set(-1,0,0,0)}}}function i(){let U=!1,ie=!1,de=null,_e=null,Pe=null;return{setReversed:function(De){if(ie!==De){let lt=e.get("EXT_clip_control");De?lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.ZERO_TO_ONE_EXT):lt.clipControlEXT(lt.LOWER_LEFT_EXT,lt.NEGATIVE_ONE_TO_ONE_EXT),ie=De;let pe=Pe;Pe=null,this.setClear(pe)}},getReversed:function(){return ie},setTest:function(De){De?ve(n.DEPTH_TEST):rt(n.DEPTH_TEST)},setMask:function(De){de!==De&&!U&&(n.depthMask(De),de=De)},setFunc:function(De){if(ie&&(De=Zx[De]),_e!==De){switch(De){case Ju:n.depthFunc(n.NEVER);break;case Pl:n.depthFunc(n.ALWAYS);break;case Ku:n.depthFunc(n.LESS);break;case Ll:n.depthFunc(n.LEQUAL);break;case $u:n.depthFunc(n.EQUAL);break;case ju:n.depthFunc(n.GEQUAL);break;case Qu:n.depthFunc(n.GREATER);break;case ef:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}_e=De}},setLocked:function(De){U=De},setClear:function(De){Pe!==De&&(Pe=De,ie&&(De=1-De),n.clearDepth(De))},reset:function(){U=!1,de=null,_e=null,Pe=null,ie=!1}}}function r(){let U=!1,ie=null,de=null,_e=null,Pe=null,De=null,lt=null,pe=null,Tt=null;return{setTest:function(je){U||(je?ve(n.STENCIL_TEST):rt(n.STENCIL_TEST))},setMask:function(je){ie!==je&&!U&&(n.stencilMask(je),ie=je)},setFunc:function(je,Ne,At){(de!==je||_e!==Ne||Pe!==At)&&(n.stencilFunc(je,Ne,At),de=je,_e=Ne,Pe=At)},setOp:function(je,Ne,At){(De!==je||lt!==Ne||pe!==At)&&(n.stencilOp(je,Ne,At),De=je,lt=Ne,pe=At)},setLocked:function(je){U=je},setClear:function(je){Tt!==je&&(n.clearStencil(je),Tt=je)},reset:function(){U=!1,ie=null,de=null,_e=null,Pe=null,De=null,lt=null,pe=null,Tt=null}}}let s=new t,a=new i,o=new r,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,d=[],y=null,m=!1,g=null,w=null,I=null,_=null,C=null,R=null,x=null,A=new Xt(0,0,0),F=0,k=!1,O=null,Y=null,P=null,z=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,re=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(X)[1]),Z=re>=1):X.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Z=re>=2);let oe=null,be={},Ie=n.getParameter(n.SCISSOR_BOX),ht=n.getParameter(n.VIEWPORT),ne=new an().fromArray(Ie),we=new an().fromArray(ht);function Be(U,ie,de,_e){let Pe=new Uint8Array(4),De=n.createTexture();n.bindTexture(U,De),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let lt=0;lt<de;lt++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,_e,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(ie+lt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return De}let ke={};ke[n.TEXTURE_2D]=Be(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Be(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(n.DEPTH_TEST),a.setFunc(Ll),dn(!1),Vr(Am),ve(n.CULL_FACE),wn(Mo);function ve(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function rt(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function bn(U,ie){return U===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ie&&u[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),u[n.DRAW_FRAMEBUFFER]=ie,u[n.READ_FRAMEBUFFER]=ie,!0):u[U]===ie?!1:(n.bindFramebuffer(U,ie),u[U]=ie,!0)}function it(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),u[U]||null}function Yt(U,ie){let de=d,_e=!1;if(U){de=p.get(ie),de===void 0&&(de=[],p.set(ie,de));let Pe=U.textures;if(de.length!==Pe.length||de[0]!==n.COLOR_ATTACHMENT0){for(let De=0,lt=Pe.length;De<lt;De++)de[De]=n.COLOR_ATTACHMENT0+De;de.length=Pe.length,_e=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,_e=!0);_e&&n.drawBuffers(de)}function tn(U){return y!==U?(n.useProgram(U),y=U,!0):!1}let Ot={[To]:n.FUNC_ADD,[gx]:n.FUNC_SUBTRACT,[xx]:n.FUNC_REVERSE_SUBTRACT};Ot[yx]=n.MIN,Ot[vx]=n.MAX;let oi={[_x]:n.ZERO,[bx]:n.ONE,[wx]:n.SRC_COLOR,[Cm]:n.SRC_ALPHA,[Rx]:n.SRC_ALPHA_SATURATE,[Ax]:n.DST_COLOR,[Mx]:n.DST_ALPHA,[Sx]:n.ONE_MINUS_SRC_COLOR,[Im]:n.ONE_MINUS_SRC_ALPHA,[Ex]:n.ONE_MINUS_DST_COLOR,[Tx]:n.ONE_MINUS_DST_ALPHA,[Cx]:n.CONSTANT_COLOR,[Ix]:n.ONE_MINUS_CONSTANT_COLOR,[Px]:n.CONSTANT_ALPHA,[Lx]:n.ONE_MINUS_CONSTANT_ALPHA};function wn(U,ie,de,_e,Pe,De,lt,pe,Tt,je){if(U===Mo){m===!0&&(rt(n.BLEND),m=!1);return}if(m===!1&&(ve(n.BLEND),m=!0),U!==mx){if(U!==g||je!==k){if((w!==To||C!==To)&&(n.blendEquation(n.FUNC_ADD),w=To,C=To),je)switch(U){case Hl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _s:n.blendFunc(n.ONE,n.ONE);break;case Em:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",U);break}else switch(U){case Hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _s:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Em:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rm:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",U);break}I=null,_=null,R=null,x=null,A.set(0,0,0),F=0,g=U,k=je}return}Pe=Pe||ie,De=De||de,lt=lt||_e,(ie!==w||Pe!==C)&&(n.blendEquationSeparate(Ot[ie],Ot[Pe]),w=ie,C=Pe),(de!==I||_e!==_||De!==R||lt!==x)&&(n.blendFuncSeparate(oi[de],oi[_e],oi[De],oi[lt]),I=de,_=_e,R=De,x=lt),(pe.equals(A)===!1||Tt!==F)&&(n.blendColor(pe.r,pe.g,pe.b,Tt),A.copy(pe),F=Tt),g=U,k=!1}function xr(U,ie){U.side===wi?rt(n.CULL_FACE):ve(n.CULL_FACE);let de=U.side===Li;ie&&(de=!de),dn(de),U.blending===Hl&&U.transparent===!1?wn(Mo):wn(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);let _e=U.stencilWrite;o.setTest(_e),_e&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ji(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dn(U){O!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),O=U)}function Vr(U){U!==fx?(ve(n.CULL_FACE),U!==Y&&(U===Am?n.cullFace(n.BACK):U===dx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):rt(n.CULL_FACE),Y=U}function li(U){U!==P&&(Z&&n.lineWidth(U),P=U)}function Ji(U,ie,de){U?(ve(n.POLYGON_OFFSET_FILL),(z!==ie||G!==de)&&(z=ie,G=de,a.getReversed()&&(ie=-ie,de=-de),n.polygonOffset(ie,de))):rt(n.POLYGON_OFFSET_FILL)}function yr(U){U?ve(n.SCISSOR_TEST):rt(n.SCISSOR_TEST)}function vr(U){U===void 0&&(U=n.TEXTURE0+$-1),oe!==U&&(n.activeTexture(U),oe=U)}function H(U,ie,de){de===void 0&&(oe===null?de=n.TEXTURE0+$-1:de=oe);let _e=be[de];_e===void 0&&(_e={type:void 0,texture:void 0},be[de]=_e),(_e.type!==U||_e.texture!==ie)&&(oe!==de&&(n.activeTexture(de),oe=de),n.bindTexture(U,ie||ke[U]),_e.type=U,_e.texture=ie)}function _r(){let U=be[oe];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pn(){try{n.compressedTexImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function mn(){try{n.compressedTexImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function Hn(){try{n.texSubImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function ot(){try{n.compressedTexSubImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function xt(){try{n.compressedTexSubImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){st("WebGLState:",U)}}function M(){try{n.texStorage3D(...arguments)}catch(U){st("WebGLState:",U)}}function J(){try{n.texImage2D(...arguments)}catch(U){st("WebGLState:",U)}}function fe(){try{n.texImage3D(...arguments)}catch(U){st("WebGLState:",U)}}function ce(U){return f[U]!==void 0?f[U]:n.getParameter(U)}function Me(U,ie){f[U]!==ie&&(n.pixelStorei(U,ie),f[U]=ie)}function Ee(U){ne.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function se(U){we.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),we.copy(U))}function ae(U,ie){let de=c.get(ie);de===void 0&&(de=new WeakMap,c.set(ie,de));let _e=de.get(U);_e===void 0&&(_e=n.getUniformBlockIndex(ie,U.name),n.uniformBlockBinding(ie,_e,_e),de.set(U,_e))}function Te(U,ie,de){let Pe=c.get(ie).get(U);l[Pe]!==de&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,de),l[Pe]=de)}function Xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},oe=null,be={},u={},l={},p=new WeakMap,d=[],y=null,m=!1,g=null,w=null,I=null,_=null,C=null,R=null,x=null,A=new Xt(0,0,0),F=0,k=!1,O=null,Y=null,P=null,z=null,G=null,ne.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:rt,bindFramebuffer:bn,getBoundFramebuffer:it,drawBuffers:Yt,useProgram:tn,setBlending:wn,setMaterial:xr,setFlipSided:dn,setCullFace:Vr,setLineWidth:li,setPolygonOffset:Ji,setScissorTest:yr,activeTexture:vr,bindTexture:H,unbindTexture:_r,compressedTexImage2D:pn,compressedTexImage3D:mn,texImage2D:J,texImage3D:fe,pixelStorei:Me,getParameter:ce,updateUBOMapping:ae,uniformBlockBinding:Te,texStorage2D:L,texStorage3D:M,texSubImage2D:Ae,texSubImage3D:Hn,compressedTexSubImage2D:ot,compressedTexSubImage3D:xt,scissor:Ee,viewport:se,reset:Xe}}function oA(n,e,t,i,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,f=new Set,u,p=new WeakMap,d=new Set,y=new FinalizationRegistry(L=>d.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,M){return m?new OffscreenCanvas(L,M):Gc("canvas")}function w(L,M,J){let fe=1,ce=xt(L);if((ce.width>J||ce.height>J)&&(fe=J/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Me=Math.floor(fe*ce.width),Ee=Math.floor(fe*ce.height);u===void 0&&(u=g(Me,Ee));let se=M?g(Me,Ee):u;return se.width=Me,se.height=Ee,se.getContext("2d").drawImage(L,0,0,Me,Ee),ft("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Ee+")."),se}else return"data"in L&&ft("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function I(L){return L.type===Hi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){n.generateMipmap(L)}function C(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function R(L,M,J,fe,ce,Me=!1){if(L!==null){if(n[L]!==void 0)return n[L];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ee;fe&&(Ee=e.get("EXT_texture_norm16"),Ee||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=M;if(M===n.RED&&(J===n.FLOAT&&(se=n.R32F),J===n.HALF_FLOAT&&(se=n.R16F),J===n.UNSIGNED_BYTE&&(se=n.R8),J===n.UNSIGNED_SHORT&&Ee&&(se=Ee.R16_EXT),J===n.SHORT&&Ee&&(se=Ee.R16_SNORM_EXT)),M===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.R8UI),J===n.UNSIGNED_SHORT&&(se=n.R16UI),J===n.UNSIGNED_INT&&(se=n.R32UI),J===n.BYTE&&(se=n.R8I),J===n.SHORT&&(se=n.R16I),J===n.INT&&(se=n.R32I)),M===n.RG&&(J===n.FLOAT&&(se=n.RG32F),J===n.HALF_FLOAT&&(se=n.RG16F),J===n.UNSIGNED_BYTE&&(se=n.RG8),J===n.UNSIGNED_SHORT&&Ee&&(se=Ee.RG16_EXT),J===n.SHORT&&Ee&&(se=Ee.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RG8UI),J===n.UNSIGNED_SHORT&&(se=n.RG16UI),J===n.UNSIGNED_INT&&(se=n.RG32UI),J===n.BYTE&&(se=n.RG8I),J===n.SHORT&&(se=n.RG16I),J===n.INT&&(se=n.RG32I)),M===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGB8UI),J===n.UNSIGNED_SHORT&&(se=n.RGB16UI),J===n.UNSIGNED_INT&&(se=n.RGB32UI),J===n.BYTE&&(se=n.RGB8I),J===n.SHORT&&(se=n.RGB16I),J===n.INT&&(se=n.RGB32I)),M===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),J===n.UNSIGNED_INT&&(se=n.RGBA32UI),J===n.BYTE&&(se=n.RGBA8I),J===n.SHORT&&(se=n.RGBA16I),J===n.INT&&(se=n.RGBA32I)),M===n.RGB&&(J===n.UNSIGNED_SHORT&&Ee&&(se=Ee.RGB16_EXT),J===n.SHORT&&Ee&&(se=Ee.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),M===n.RGBA){let ae=Me?Vc:Nt.getTransfer(ce);J===n.FLOAT&&(se=n.RGBA32F),J===n.HALF_FLOAT&&(se=n.RGBA16F),J===n.UNSIGNED_BYTE&&(se=ae===jt?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Ee&&(se=Ee.RGBA16_EXT),J===n.SHORT&&Ee&&(se=Ee.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function x(L,M){let J;return L?M===null||M===Jr||M===Ao?J=n.DEPTH24_STENCIL8:M===Hi?J=n.DEPTH32F_STENCIL8:M===Gl&&(J=n.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Jr||M===Ao?J=n.DEPTH_COMPONENT24:M===Hi?J=n.DEPTH_COMPONENT32F:M===Gl&&(J=n.DEPTH_COMPONENT16),J}function A(L,M){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==yn&&L.minFilter!==ci?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function F(L){let M=new WeakRef(L);i.get(L).__ref=M,d.add(M),y.register(L,M,M)}function k(L){let M=i.get(L).__ref;M!==void 0&&(d.delete(M),y.unregister(M))}function O(L){P(L.target)}function Y(L){z(L.target)}function P(L){L.removeEventListener("dispose",O),k(L),$(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function z(L){L.removeEventListener("dispose",Y),k(L),re(L)}function G(){for(let L of d){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?z(M):P(M))}d.clear(),f.clear()}function $(L){let M=i.get(L);if(M.__webglInit===void 0)return;let J=L.source,fe=p.get(J);if(fe){let ce=fe[M.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&Z(L),Object.keys(fe).length===0&&p.delete(J)}i.remove(L)}function Z(L){let M=i.get(L);n.deleteTexture(M.__webglTexture);let J=L.source,fe=p.get(J);delete fe[M.__cacheKey],a.memory.textures--}function re(L){let M=i.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&P(J),L.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(M.__webglFramebuffer[ce]))for(let Me=0;Me<M.__webglFramebuffer[ce].length;Me++)n.deleteFramebuffer(M.__webglFramebuffer[ce][Me]);else n.deleteFramebuffer(M.__webglFramebuffer[ce]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ce])}else{if(Array.isArray(M.__webglFramebuffer))for(let ce=0;ce<M.__webglFramebuffer.length;ce++)n.deleteFramebuffer(M.__webglFramebuffer[ce]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ce=0;ce<M.__webglColorRenderbuffer.length;ce++)M.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ce]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let fe=L.textures;for(let ce=0,Me=fe.length;ce<Me;ce++){let Ee=i.get(fe[ce]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(fe[ce])}i.remove(L)}let X=0;function oe(){X=0}function be(){return X}function Ie(L){X=L}function ht(){let L=X;return L>=r.maxTextures&&ft("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,L}function ne(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function we(L,M){let J=i.get(L);if(L.isVideoTexture&&Hn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let fe=L.image;if(fe===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{wn(J,L,M);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+M)}function Be(L,M){let J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){wn(J,L,M);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+M)}function ke(L,M){let J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){wn(J,L,M);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+M)}function ve(L,M){let J=i.get(L);if(L.version>0&&J.__version!==L.version){xr(J,L,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+M)}let rt={[vo]:n.REPEAT,[fs]:n.CLAMP_TO_EDGE,[tf]:n.MIRRORED_REPEAT},bn={[yn]:n.NEAREST,[Mf]:n.NEAREST_MIPMAP_NEAREST,[Bm]:n.NEAREST_MIPMAP_LINEAR,[ci]:n.LINEAR,[Nx]:n.LINEAR_MIPMAP_NEAREST,[ws]:n.LINEAR_MIPMAP_LINEAR},it={[zx]:n.NEVER,[$m]:n.ALWAYS,[Bx]:n.LESS,[Jm]:n.LEQUAL,[Vx]:n.EQUAL,[Km]:n.GEQUAL,[Hx]:n.GREATER,[Gx]:n.NOTEQUAL};function Yt(L,M){let J=M.magFilter,fe=M.minFilter;if(M.type===Hi&&M.format!==ps&&M.format!==Ss&&e.has("OES_texture_float_linear")===!1&&((J!==yn||fe!==yn&&fe!==Mf)&&ds("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=yn,fe=fe!==yn&&fe!==ci&&M.mipmaps.length>0?Mf:yn),n.texParameteri(L,n.TEXTURE_WRAP_S,rt[M.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,rt[M.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,rt[M.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,bn[J]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,bn[fe]),M.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,it[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yn||M.minFilter!==Bm&&M.minFilter!==ws||M.type===Hi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function tn(L,M){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",O),F(M));let fe=M.source,ce=p.get(fe);ce===void 0&&(ce={},p.set(fe,ce));let Me=ne(M);if(Me!==L.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ce[Me].usedTimes++;let Ee=ce[L.__cacheKey];Ee!==void 0&&(ce[L.__cacheKey].usedTimes--,Ee.usedTimes===0&&Z(M)),L.__cacheKey=Me,L.__webglTexture=ce[Me].texture}return J}function Ot(L,M,J){return Math.floor(Math.floor(L/J)/M)}function oi(L,M,J,fe){let Me=L.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,J,fe,M.data);else{Me.sort((Xe,U)=>Xe.start-U.start);let Ee=0;for(let Xe=1;Xe<Me.length;Xe++){let U=Me[Ee],ie=Me[Xe],de=U.start+U.count,_e=Ot(ie.start,M.width,4),Pe=Ot(U.start,M.width,4);ie.start<=de+1&&_e===Pe&&Ot(ie.start+ie.count-1,M.width,4)===_e?U.count=Math.max(U.count,ie.start+ie.count-U.start):(++Ee,Me[Ee]=ie)}Me.length=Ee+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Te=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Xe=0,U=Me.length;Xe<U;Xe++){let ie=Me[Xe],de=Math.floor(ie.start/4),_e=Math.ceil(ie.count/4),Pe=de%M.width,De=Math.floor(de/M.width),lt=_e,pe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,De),t.texSubImage2D(n.TEXTURE_2D,0,Pe,De,lt,pe,J,fe,M.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Te)}}function wn(L,M,J){let fe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(fe=n.TEXTURE_3D);let ce=tn(L,M),Me=M.source;t.bindTexture(fe,L.__webglTexture,n.TEXTURE0+J);let Ee=i.get(Me);if(Me.version!==Ee.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let pe=Nt.getPrimaries(Nt.workingColorSpace),Tt=M.colorSpace===Mr?null:Nt.getPrimaries(M.colorSpace),je=M.colorSpace===Mr||pe===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ae=w(M.image,!1,r.maxTextureSize);ae=ot(M,ae);let Te=s.convert(M.format,M.colorSpace),Xe=s.convert(M.type),U=R(M.internalFormat,Te,Xe,M.normalized,M.colorSpace,M.isVideoTexture);Yt(fe,M);let ie,de=M.mipmaps,_e=M.isVideoTexture!==!0,Pe=Ee.__version===void 0||ce===!0,De=Me.dataReady,lt=A(M,ae);if(M.isDepthTexture)U=x(M.format===Ss,M.type),Pe&&(_e?t.texStorage2D(n.TEXTURE_2D,1,U,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,U,ae.width,ae.height,0,Te,Xe,null));else if(M.isDataTexture)if(de.length>0){_e&&Pe&&t.texStorage2D(n.TEXTURE_2D,lt,U,de[0].width,de[0].height);for(let pe=0,Tt=de.length;pe<Tt;pe++)ie=de[pe],_e?De&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,Te,Xe,ie.data):t.texImage2D(n.TEXTURE_2D,pe,U,ie.width,ie.height,0,Te,Xe,ie.data);M.generateMipmaps=!1}else _e?(Pe&&t.texStorage2D(n.TEXTURE_2D,lt,U,ae.width,ae.height),De&&oi(M,ae,Te,Xe)):t.texImage2D(n.TEXTURE_2D,0,U,ae.width,ae.height,0,Te,Xe,ae.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){_e&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,U,de[0].width,de[0].height,ae.depth);for(let pe=0,Tt=de.length;pe<Tt;pe++)if(ie=de[pe],M.format!==nr)if(Te!==null)if(_e){if(De)if(M.layerUpdates.size>0){let je=i0(ie.width,ie.height,M.format,M.type);for(let Ne of M.layerUpdates){let At=ie.data.subarray(Ne*je/ie.data.BYTES_PER_ELEMENT,(Ne+1)*je/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,Ne,ie.width,ie.height,1,Te,At)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,ae.depth,Te,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,pe,U,ie.width,ie.height,ae.depth,0,ie.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?De&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,pe,0,0,0,ie.width,ie.height,ae.depth,Te,Xe,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,pe,U,ie.width,ie.height,ae.depth,0,Te,Xe,ie.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{_e&&Pe&&t.texStorage2D(n.TEXTURE_2D,lt,U,de[0].width,de[0].height);for(let pe=0,Tt=de.length;pe<Tt;pe++)ie=de[pe],M.format!==nr?Te!==null?_e?De&&t.compressedTexSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,Te,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,pe,U,ie.width,ie.height,0,ie.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?De&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,ie.width,ie.height,Te,Xe,ie.data):t.texImage2D(n.TEXTURE_2D,pe,U,ie.width,ie.height,0,Te,Xe,ie.data)}else if(M.isDataArrayTexture)if(_e){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,lt,U,ae.width,ae.height,ae.depth),De)if(M.layerUpdates.size>0){let pe=i0(ae.width,ae.height,M.format,M.type);for(let Tt of M.layerUpdates){let je=ae.data.subarray(Tt*pe/ae.data.BYTES_PER_ELEMENT,(Tt+1)*pe/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Tt,ae.width,ae.height,1,Te,Xe,je)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Te,Xe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,ae.width,ae.height,ae.depth,0,Te,Xe,ae.data);else if(M.isData3DTexture)_e?(Pe&&t.texStorage3D(n.TEXTURE_3D,lt,U,ae.width,ae.height,ae.depth),De&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Te,Xe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,U,ae.width,ae.height,ae.depth,0,Te,Xe,ae.data);else if(M.isFramebufferTexture){if(Pe)if(_e)t.texStorage2D(n.TEXTURE_2D,lt,U,ae.width,ae.height);else{let pe=ae.width,Tt=ae.height;for(let je=0;je<lt;je++)t.texImage2D(n.TEXTURE_2D,je,U,pe,Tt,0,Te,Xe,null),pe>>=1,Tt>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let pe=n.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==pe){pe.appendChild(ae),f.add(M),pe.onpaint=At=>{let Fn=At.changedElements;for(let Hr of f)Fn.includes(Hr.image)&&(Hr.needsUpdate=!0)},pe.requestPaint();return}let Tt;try{Tt=pe.getElementImageDefaultSize(ae)}catch(At){if(At.name!=="InvalidStateError")throw At;pe.requestPaint();return}let je=Math.ceil(Tt.width),Ne=Math.ceil(Tt.height);if(je===0||Ne===0)return;(Pe||L.__width!==je||L.__height!==Ne)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,je,Ne,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=je,L.__height=Ne),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ae,{width:je,height:Ne}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(de.length>0){if(_e&&Pe){let pe=xt(de[0]);t.texStorage2D(n.TEXTURE_2D,lt,U,pe.width,pe.height)}for(let pe=0,Tt=de.length;pe<Tt;pe++)ie=de[pe],_e?De&&t.texSubImage2D(n.TEXTURE_2D,pe,0,0,Te,Xe,ie):t.texImage2D(n.TEXTURE_2D,pe,U,Te,Xe,ie);M.generateMipmaps=!1}else if(_e){if(Pe){let pe=xt(ae);t.texStorage2D(n.TEXTURE_2D,lt,U,pe.width,pe.height)}De&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,Xe,ae)}else t.texImage2D(n.TEXTURE_2D,0,U,Te,Xe,ae);I(M)&&M.mipmapsAutoUpdate===!0&&_(fe),Ee.__version=Me.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function xr(L,M,J){if(M.image.length!==6)return;let fe=tn(L,M),ce=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+J);let Me=i.get(ce);if(ce.version!==Me.__version||fe===!0){t.activeTexture(n.TEXTURE0+J);let Ee=Nt.getPrimaries(Nt.workingColorSpace),se=M.colorSpace===Mr?null:Nt.getPrimaries(M.colorSpace),ae=M.colorSpace===Mr||Ee===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Te=M.isCompressedTexture||M.image[0].isCompressedTexture,Xe=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Ne=0;Ne<6;Ne++)!Te&&!Xe?U[Ne]=w(M.image[Ne],!0,r.maxCubemapSize):U[Ne]=Xe?M.image[Ne].image:M.image[Ne],U[Ne]=ot(M,U[Ne]);let ie=U[0],de=s.convert(M.format,M.colorSpace),_e=s.convert(M.type),Pe=R(M.internalFormat,de,_e,M.normalized,M.colorSpace),De=M.isVideoTexture!==!0,lt=Me.__version===void 0||fe===!0,pe=ce.dataReady,Tt=A(M,ie);Yt(n.TEXTURE_CUBE_MAP,M);let je;if(M.isDepthTexture){if(Pe=x(M.format===Ss,M.type),lt)if(De)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Pe,ie.width,ie.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,ie.width,ie.height,0,de,_e,null)}else if(Te){De&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Pe,ie.width,ie.height);for(let Ne=0;Ne<6;Ne++){je=U[Ne].mipmaps;for(let At=0;At<je.length;At++){let Fn=je[At];M.format!==nr?de!==null?De?pe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At,0,0,Fn.width,Fn.height,de,Fn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At,Pe,Fn.width,Fn.height,0,Fn.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At,0,0,Fn.width,Fn.height,de,_e,Fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At,Pe,Fn.width,Fn.height,0,de,_e,Fn.data)}}}else{if(je=M.mipmaps,De&&lt){je.length>0&&Tt++;let Ne=xt(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Pe,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(Xe){De?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,U[Ne].width,U[Ne].height,de,_e,U[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,U[Ne].width,U[Ne].height,0,de,_e,U[Ne].data);for(let At=0;At<je.length;At++){let Hr=je[At].image[Ne].image;De?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At+1,0,0,Hr.width,Hr.height,de,_e,Hr.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At+1,Pe,Hr.width,Hr.height,0,de,_e,Hr.data)}}else{De?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,de,_e,U[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,Pe,de,_e,U[Ne]);for(let At=0;At<je.length;At++){let Fn=je[At];De?pe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At+1,0,0,de,_e,Fn.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,At+1,Pe,de,_e,Fn.image[Ne])}}}I(M)&&M.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Me.__version=ce.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function dn(L,M,J,fe,ce,Me){let Ee=s.convert(J.format,J.colorSpace),se=s.convert(J.type),ae=R(J.internalFormat,Ee,se,J.normalized,J.colorSpace),Te=i.get(M),Xe=i.get(J);if(Xe.__renderTarget=M,!Te.__hasExternalTextures){let U=Math.max(1,M.width>>Me),ie=Math.max(1,M.height>>Me);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,ae,U,ie,M.depth,0,Ee,se,null):t.texImage2D(ce,Me,ae,U,ie,0,Ee,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),Ae(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ce,Xe.__webglTexture,0,mn(M)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ce,Xe.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Vr(L,M,J){if(n.bindRenderbuffer(n.RENDERBUFFER,L),M.depthBuffer){let fe=M.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,Me=x(M.stencilBuffer,ce),Ee=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mn(M),Me,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,mn(M),Me,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Me,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,L)}else{let fe=M.textures;for(let ce=0;ce<fe.length;ce++){let Me=fe[ce],Ee=s.convert(Me.format,Me.colorSpace),se=s.convert(Me.type),ae=R(Me.internalFormat,Ee,se,Me.normalized,Me.colorSpace);Ae(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mn(M),ae,M.width,M.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,mn(M),ae,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ae,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function li(L,M,J){let fe=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(M.depthTexture);ce.__renderTarget=M;let Me=fe?M.depthTexture.image[0]:M.depthTexture.image;(!ce.__webglTexture||Me.width!==M.width||Me.height!==M.height)&&(Me.width=M.width,Me.height=M.height,M.depthTexture.needsUpdate=!0),fe?ve(M.depthTexture,0):we(M.depthTexture,0);let Ee=ce.__webglTexture,se=mn(M),ae=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,Te=M.depthTexture.format===Ss?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ps)Ae(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ae,Ee,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Te,ae,Ee,0);else if(M.depthTexture.format===Ss)Ae(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Te,ae,Ee,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,Te,ae,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ji(L){let M=i.get(L),J=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let fe=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),fe){let ce=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),M.__depthDisposeCallback=ce}M.__boundDepthTexture=fe}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(J)for(let fe=0;fe<6;fe++)li(M.__webglFramebuffer[fe],L,fe);else L.texture.mipmaps.length>0?li(M.__webglFramebuffer[0],L,0):li(M.__webglFramebuffer,L,0);else if(J){M.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[fe]),M.__webglDepthbuffer[fe]===void 0)M.__webglDepthbuffer[fe]=n.createRenderbuffer(),Vr(M.__webglDepthbuffer[fe],L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=M.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Vr(M.__webglDepthbuffer,L,!1);else{let ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function yr(L,M,J){let fe=i.get(L);M!==void 0&&dn(fe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ji(L)}function vr(L){let M=L.texture,J=i.get(L),fe=i.get(M);L.addEventListener("dispose",Y),F(L);let ce=L.textures,Me=L.isWebGLCubeRenderTarget===!0,Ee=ce.length>1;if(Ee||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=M.version,a.memory.textures++),Me){J.__webglFramebuffer=[];for(let se=0;se<6;se++)if(M.mipmaps.length>0){J.__webglFramebuffer[se]=[];for(let ae=0;ae<M.mipmaps.length;ae++)J.__webglFramebuffer[se][ae]=n.createFramebuffer()}else J.__webglFramebuffer[se]=n.createFramebuffer()}else{if(M.mipmaps.length>0){J.__webglFramebuffer=[];for(let se=0;se<M.mipmaps.length;se++)J.__webglFramebuffer[se]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let se=0,ae=ce.length;se<ae;se++){let Te=i.get(ce[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Ae(L)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){let ae=ce[se];J.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[se]);let Te=s.convert(ae.format,ae.colorSpace),Xe=s.convert(ae.type),U=R(ae.internalFormat,Te,Xe,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),ie=mn(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,J.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Vr(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Yt(n.TEXTURE_CUBE_MAP,M);for(let se=0;se<6;se++)if(M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)dn(J.__webglFramebuffer[se][ae],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ae);else dn(J.__webglFramebuffer[se],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);I(M)?_(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let se=0,ae=ce.length;se<ae;se++){let Te=ce[se],Xe=i.get(Te),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Xe.__webglTexture),Yt(U,Te),dn(J.__webglFramebuffer,L,Te,n.COLOR_ATTACHMENT0+se,U,0),I(Te)&&_(U)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(se=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,fe.__webglTexture),Yt(se,M),M.mipmaps.length>0)for(let ae=0;ae<M.mipmaps.length;ae++)dn(J.__webglFramebuffer[ae],L,M,n.COLOR_ATTACHMENT0,se,ae);else dn(J.__webglFramebuffer,L,M,n.COLOR_ATTACHMENT0,se,0);I(M)?_(se):M.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ji(L)}function H(L){let M=L.textures;for(let J=0,fe=M.length;J<fe;J++){let ce=M[J];if(I(ce)&&ce.mipmapsAutoUpdate===!0){let Me=C(L),Ee=i.get(ce).__webglTexture;t.bindTexture(Me,Ee),_(Me),t.unbindTexture()}}}let _r=[];function pn(L){if(L.samples>0){if(Ae(L)===!1){let M=L.textures,J=L.width,fe=L.height,ce=n.COLOR_BUFFER_BIT,Me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(L),se=M.length>1;if(se)for(let Te=0;Te<M.length;Te++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<M.length;Te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let Xe=i.get(M[Te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Xe,0)}n.blitFramebuffer(0,0,J,fe,0,0,J,fe,ce,n.NEAREST),l===!0&&(_r.length=0,_r.push(n.COLOR_ATTACHMENT0+Te),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&_r.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_r))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<M.length;Te++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let Xe=i.get(M[Te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Te,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function mn(L){return Math.min(r.maxSamples,L.samples)}function Ae(L){let M=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Hn(L){let M=a.render.frame;h.get(L)!==M&&(h.set(L,M),L.update())}function ot(L,M){let J=L.colorSpace,fe=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==_o&&J!==Mr&&(Nt.getTransfer(J)===jt?(fe!==nr||ce!==tr)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",J)),M}function xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ht,this.resetTextureUnits=oe,this.getTextureUnits=be,this.setTextureUnits=Ie,this.setTexture2D=we,this.setTexture2DArray=Be,this.setTexture3D=ke,this.setTextureCube=ve,this.rebindTextures=yr,this.setupRenderTarget=vr,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=pn,this.setupDepthRenderbuffer=Ji,this.setupFrameBufferTexture=dn,this.useMultisampledRTT=Ae,this.dispose=G}function lA(n,e){function t(i,r=Mr){let s,a=Nt.getTransfer(r);if(i===tr)return n.UNSIGNED_BYTE;if(i===Af)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ef)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vm)return n.BYTE;if(i===Hm)return n.SHORT;if(i===Gl)return n.UNSIGNED_SHORT;if(i===Tf)return n.INT;if(i===Jr)return n.UNSIGNED_INT;if(i===Hi)return n.FLOAT;if(i===Kr)return n.HALF_FLOAT;if(i===qm)return n.ALPHA;if(i===Xm)return n.RGB;if(i===nr)return n.RGBA;if(i===ps)return n.DEPTH_COMPONENT;if(i===Ss)return n.DEPTH_STENCIL;if(i===Ym)return n.RED;if(i===Rf)return n.RED_INTEGER;if(i===Fa)return n.RG;if(i===Cf)return n.RG_INTEGER;if(i===If)return n.RGBA_INTEGER;if(i===sh||i===ah||i===oh||i===lh)if(a===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sh)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ah)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sh)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ah)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oh)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pf||i===Lf||i===kf||i===Df)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Pf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Df)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nf||i===Uf||i===Ff||i===Of||i===zf||i===ch||i===Bf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nf||i===Uf)return a===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ff)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Of)return s.COMPRESSED_R11_EAC;if(i===zf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ch)return s.COMPRESSED_RG11_EAC;if(i===Bf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vf||i===Hf||i===Gf||i===Wf||i===qf||i===Xf||i===Yf||i===Zf||i===Jf||i===Kf||i===$f||i===jf||i===Qf||i===ed)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Vf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$f)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qf)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ed)return a===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===td||i===nd||i===id)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===td)return a===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===id)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rd||i===sd||i===hh||i===ad)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===hh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ad)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var cA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hA=`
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

}`,y0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Kc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ys({vertexShader:cA,fragmentShader:hA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new jc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},v0=class extends ms{constructor(e,t){super();let i=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,d=null,y=typeof XRWebGLBinding<"u",m=new y0,g={},w=t.getContextAttributes(),I=null,_=null,C=[],R=[],x=new Et,A=null,F=null,k=new Pi;k.viewport=new an;let O=new Pi;O.viewport=new an;let Y=[k,O],P=new wf,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let we=C[ne];return we===void 0&&(we=new Nl,C[ne]=we),we.getTargetRaySpace()},this.getControllerGrip=function(ne){let we=C[ne];return we===void 0&&(we=new Nl,C[ne]=we),we.getGripSpace()},this.getHand=function(ne){let we=C[ne];return we===void 0&&(we=new Nl,C[ne]=we),we.getHandSpace()};function $(ne){let we=R.indexOf(ne.inputSource);if(we===-1)return;let Be=C[we];Be!==void 0&&(Be.update(ne.inputSource,ne.frame,c||a),Be.dispatchEvent({type:ne.type,data:ne.inputSource}))}function Z(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",re);for(let ne=0;ne<C.length;ne++){let we=R[ne];we!==null&&(R[ne]=null,C[ne].disconnect(we))}z=null,G=null,m.reset();for(let ne in g)delete g[ne];if(e.setRenderTarget(I),p=null,u=null,f=null,r=null,_=null,ht.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(x.width,x.height,!1),F!==null){let ne=F.camera;ne.fov=F.fov,ne.zoom=F.zoom,ne.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",re),w.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,ke=null,ve=null;w.depth&&(ve=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=w.stencil?Ss:ps,ke=w.stencil?Ao:Jr);let rt={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(rt),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Qi(u.textureWidth,u.textureHeight,{format:nr,type:tr,depthTexture:new js(u.textureWidth,u.textureHeight,ke,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Be={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Be),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Qi(p.framebufferWidth,p.framebufferHeight,{format:nr,type:tr,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ht.setContext(r),ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ne){for(let we=0;we<ne.removed.length;we++){let Be=ne.removed[we],ke=R.indexOf(Be);ke>=0&&(R[ke]=null,C[ke].disconnect(Be))}for(let we=0;we<ne.added.length;we++){let Be=ne.added[we],ke=R.indexOf(Be);if(ke===-1){for(let rt=0;rt<C.length;rt++)if(rt>=R.length){R.push(Be),ke=rt;break}else if(R[rt]===null){R[rt]=Be,ke=rt;break}if(ke===-1)break}let ve=C[ke];ve&&ve.connect(Be)}}function X(ne,we){we===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(we.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let we=ne.near,Be=ne.far;m.texture!==null&&(m.depthNear>0&&(we=m.depthNear),m.depthFar>0&&(Be=m.depthFar)),P.near=O.near=k.near=we,P.far=O.far=k.far=Be,(z!==P.near||G!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),z=P.near,G=P.far),P.layers.mask=ne.layers.mask|6,k.layers.mask=P.layers.mask&-5,O.layers.mask=P.layers.mask&-3;let ke=ne.parent,ve=P.cameras;X(P,ke);for(let rt=0;rt<ve.length;rt++)X(ve[rt],ke);P.projectionMatrix.copy(k.projectionMatrix),P.projectionMatrixInverse.copy(k.projectionMatrixInverse),F===null&&ne.isPerspectiveCamera&&(F={camera:ne,fov:ne.fov,zoom:ne.zoom}),oe(ne,P,ke)};function oe(ne,we,Be){Be===null?ne.matrix.copy(we.matrixWorld):(ne.matrix.copy(Be.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(we.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(we.projectionMatrix),ne.projectionMatrixInverse.copy(we.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=rf*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ne){l=ne,u!==null&&(u.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ne){return g[ne]};let be=null;function Ie(ne,we){if(h=we.getViewerPose(c||a),d=we,h!==null){let Be=h.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let ke=!1;Be.length!==P.cameras.length&&(P.cameras.length=0,ke=!0);for(let it=0;it<Be.length;it++){let Yt=Be[it],tn=null;if(p!==null)tn=p.getViewport(Yt);else{let oi=f.getViewSubImage(u,Yt);tn=oi.viewport,it===0&&(e.setRenderTargetTextures(_,oi.colorTexture,oi.depthStencilTexture),e.setRenderTarget(_))}let Ot=Y[it];Ot===void 0&&(Ot=new Pi,Ot.layers.enable(it),Ot.viewport=new an,Y[it]=Ot),Ot.matrix.fromArray(Yt.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Yt.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(tn.x,tn.y,tn.width,tn.height),it===0&&(P.matrix.copy(Ot.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ke===!0&&P.cameras.push(Ot)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let it=f.getDepthInformation(Be[0]);it&&it.isValid&&it.texture&&m.init(it,r.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=i.getBinding();for(let it=0;it<Be.length;it++){let Yt=Be[it].camera;if(Yt){let tn=g[Yt];tn||(tn=new Kc,g[Yt]=tn);let Ot=f.getCameraImage(Yt);tn.sourceTexture=Ot}}}}for(let Be=0;Be<C.length;Be++){let ke=R[Be],ve=C[Be];ke!==null&&ve!==void 0&&ve.update(ke,we,c||a)}be&&be(ne,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),d=null}let ht=new _y;ht.setAnimationLoop(Ie),this.setAnimationLoop=function(ne){be=ne},this.dispose=function(){}}},uA=new Rt,Iy=new dt;Iy.set(-1,0,0,0,1,0,0,0,1);function fA(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,e0(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,w,I,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),u(m,g),g.isMeshPhysicalMaterial&&p(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),d(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),y(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,I):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Li&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Li&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=e.get(g),I=w.envMap,_=w.envMapRotation;I&&(m.envMap.value=I,m.envMapRotation.value.setFromMatrix4(uA.makeRotationFromEuler(_)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Iy),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,I){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=I*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Li&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function dA(n,e,t,i){let r={},s={};function a(w,I){let _=I.program;i.uniformBlockBinding(w,_,r[w.id])}function o(w,I){let _=r[w.id];_===void 0&&(d(w),_=l(w),r[w.id]=_,w.addEventListener("dispose",m));let C=I.program;i.updateUBOMapping(w,C);let R=e.render.frame;s[w.id]!==R&&(c(w),s[w.id]=R)}function l(w){let I=n.createBuffer(),_=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,_,C),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(w){let I=r[w.id],_=w.uniforms,C=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let R=0,x=_.length;R<x;R++){let A=_[R];if(Array.isArray(A))for(let F=0,k=A.length;F<k;F++)h(A[F],R,F,C);else h(A,R,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,I,_,C){if(u(w,I,_,C)===!0){let R=w.__offset,x=w.value;if(Array.isArray(x)){let A=0;for(let F=0;F<x.length;F++){let k=x[F],O=y(k,!0);f(k,w.__data,A),A+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,R,w.__data)}}function f(w,I,_){typeof w=="number"||typeof w=="boolean"?I[_]=w:w.isMatrix3?(I[_]=w.elements[0],I[_+1]=w.elements[1],I[_+2]=w.elements[2],I[_+3]=0,I[_+4]=w.elements[3],I[_+5]=w.elements[4],I[_+6]=w.elements[5],I[_+7]=0,I[_+8]=w.elements[6],I[_+9]=w.elements[7],I[_+10]=w.elements[8],I[_+11]=0):ArrayBuffer.isView(w)?I.set(w.subarray(0,I.length-_),_):w.toArray(I,_)}function u(w,I,_,C){let R=w.value,x=I+"_"+_;if(Array.isArray(R)){C[x]===void 0&&(C[x]=[]);let A=C[x],F=!1;for(let k=0;k<R.length;k++)p(R[k],A,k)===!0&&(F=!0);return F}return p(R,C,x)}function p(w,I,_){if(I[_]===void 0)return typeof w=="number"||typeof w=="boolean"?I[_]=w:ArrayBuffer.isView(w)?I[_]=w.slice():I[_]=w.clone(),!0;{let C=I[_];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return I[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(C.equals(w)===!1)return C.copy(w),!0}}return!1}function d(w){let I=w.uniforms,_=0,C=16;for(let x=0,A=I.length;x<A;x++){let F=Array.isArray(I[x])?I[x]:[I[x]];for(let k=0,O=F.length;k<O;k++){let Y=F[k],P=Array.isArray(Y.value)?Y.value:[Y.value],z=Array.isArray(I[x])||Array.isArray(Y.value),G=_;for(let Z=0,re=P.length;Z<re;Z++){let X=P[Z],oe=y(X,z),be=_%C,Ie=be%oe.boundary,ht=be+Ie;_+=Ie,ht!==0&&C-ht<oe.storage&&(_+=C-ht),Z===0&&(G=_),_+=oe.storage}let $=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new $((_-G)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=G}}let R=_%C;return R>0&&(_+=C-R),w.__size=_,w.__cache={},this}function y(w,I){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",w),I===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(w){let I=w.target;I.removeEventListener("dispose",m),n.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function g(){for(let w in r)n.deleteBuffer(r[w]);r={},s={}}return{bind:a,update:o,dispose:g}}var pA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ms=null;function mA(){return Ms===null&&(Ms=new zl(pA,16,16,Fa,Kr),Ms.name="DFG_LUT",Ms.minFilter=ci,Ms.magFilter=ci,Ms.wrapS=fs,Ms.wrapT=fs,Ms.generateMipmaps=!1,Ms.needsUpdate=!0),Ms}var dd=class{constructor(e={}){let{canvas:t=qx(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=tr}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let y=p,m=new Set([If,Cf,Rf]),g=new Set([tr,Jr,Gl,Ao,Af,Ef]),w=new Uint32Array(4),I=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,R=null,x=[],A=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,O=!1,Y=null,P=null,z=null,G=null;this._outputColorSpace=ji;let $=0,Z=0,re=null,X=-1,oe=null,be=new an,Ie=new an,ht=null,ne=new Xt(0),we=0,Be=t.width,ke=t.height,ve=1,rt=null,bn=null,it=new an(0,0,Be,ke),Yt=new an(0,0,Be,ke),tn=!1,Ot=new So,oi=new lf,wn=!1,xr=!1,dn=new Rt,Vr=new V,li=new an,Ji={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yr=!1;function vr(){return re===null?ve:1}let H=i;function _r(E,B){return t.getContext(E,B)}let pn,mn,Ae,Hn,ot,xt,L,M,J,fe,ce,Me,Ee,se,ae,Te,Xe,U,ie,de,_e,Pe,De;try{let E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),H===null){let B="webgl2";if(H=_r(B,E),H===null)throw _r(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lt()}catch(E){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),st("WebGLRenderer: "+E.message),E}function lt(){pn=new AM(H),pn.init(),_e=new lA(H,pn),mn=new mM(H,pn,e,_e),Ae=new aA(H,pn),mn.reversedDepthBuffer&&u&&Ae.buffers.depth.setReversed(!0),P=H.createFramebuffer(),z=H.createFramebuffer(),G=H.createFramebuffer(),Hn=new CM(H),ot=new XT,xt=new oA(H,pn,Ae,ot,mn,_e,Hn),L=new TM(k),M=new Rw(H),Pe=new dM(H,M),J=new EM(H,M,Hn,Pe),fe=new PM(H,J,M,Pe,Hn),U=new IM(H,mn,xt),ae=new gM(ot),ce=new qT(k,L,pn,mn,Pe,ae),Me=new fA(k,ot),Ee=new ZT,se=new eA(pn),Xe=new fM(k,L,Ae,fe,d,l),Te=new sA(k,fe,mn),De=new dA(H,Hn,mn,Ae),ie=new pM(H,pn,Hn),de=new RM(H,pn,Hn),Hn.programs=ce.programs,k.capabilities=mn,k.extensions=pn,k.properties=ot,k.renderLists=Ee,k.shadowMap=Te,k.state=Ae,k.info=Hn}y!==tr&&(F=new kM(y,t.width,t.height,o,r,s));let pe=new v0(k,H);this.xr=pe,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=pn.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pn.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(E){E===void 0||E===ve||(ve=E,this.setSize(Be,ke,!1))},this.getSize=function(E){return E.set(Be,ke)},this.setSize=function(E,B,Q=!0){if(pe.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=E,ke=B,t.width=Math.floor(E*ve),t.height=Math.floor(B*ve),Q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(Be*ve,ke*ve).floor()},this.setDrawingBufferSize=function(E,B,Q){Be=E,ke=B,ve=Q,t.width=Math.floor(E*Q),t.height=Math.floor(B*Q),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(y===tr){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(be)},this.getViewport=function(E){return E.copy(it)},this.setViewport=function(E,B,Q,K){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,B,Q,K),Ae.viewport(be.copy(it).multiplyScalar(vr()).round())},this.getScissor=function(E){return E.copy(Yt)},this.setScissor=function(E,B,Q,K){E.isVector4?Yt.set(E.x,E.y,E.z,E.w):Yt.set(E,B,Q,K),Ae.scissor(Ie.copy(Yt).multiplyScalar(vr()).round())},this.getScissorTest=function(){return tn},this.setScissorTest=function(E){Ae.setScissorTest(tn=E)},this.setOpaqueSort=function(E){rt=E},this.setTransparentSort=function(E){bn=E},this.getClearColor=function(E){return E.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Q=!0){let K=0;if(E){let j=!1;if(re!==null){let Re=re.texture.format;j=m.has(Re)}if(j){let Re=re.texture.type,Je=g.has(Re),Ce=Xe.getClearColor(),ze=Xe.getClearAlpha(),nt=Ce.r,ut=Ce.g,zt=Ce.b;Je?(w[0]=nt,w[1]=ut,w[2]=zt,w[3]=ze,H.clearBufferuiv(H.COLOR,0,w)):(I[0]=nt,I[1]=ut,I[2]=zt,I[3]=ze,H.clearBufferiv(H.COLOR,0,I))}else K|=H.COLOR_BUFFER_BIT}B&&(K|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),Y=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),F!==null&&F.dispose(),Xe.dispose(),Ee.dispose(),se.dispose(),xt.dispose(),ot.dispose(),L.dispose(),fe.dispose(),J.dispose(),Pe.dispose(),De.dispose(),ce.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",C1),pe.removeEventListener("sessionend",I1),ho.stop()};function Tt(E){E.preventDefault(),jm("WebGLRenderer: Context Lost."),O=!0}function je(){jm("WebGLRenderer: Context Restored."),O=!1;let E=Hn.autoReset,B=Te.enabled,Q=Te.autoUpdate,K=Te.needsUpdate,j=Te.type;lt(),Hn.autoReset=E,Te.enabled=B,Te.autoUpdate=Q,Te.needsUpdate=K,Te.type=j}function Ne(E){st("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function At(E){let B=E.target;B.removeEventListener("dispose",At),Fn(B)}function Fn(E){Hr(E),ot.remove(E)}function Hr(E){let B=ot.get(E).programs;B!==void 0&&(B.forEach(function(Q){ce.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Q,K,j,Re){B===null&&(B=Ji);let Je=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ce=Pb(E,B,Q,K,j);Ae.setMaterial(K,Je);let ze=Q.index,nt=1;if(K.wireframe===!0){if(ze=J.getWireframeAttribute(Q),ze===void 0)return;nt=2}let ut=Q.drawRange,zt=Q.attributes.position,$e=ut.start*nt,Dt=(ut.start+ut.count)*nt;Re!==null&&($e=Math.max($e,Re.start*nt),Dt=Math.min(Dt,(Re.start+Re.count)*nt)),ze!==null?($e=Math.max($e,0),Dt=Math.min(Dt,ze.count)):zt!=null&&($e=Math.max($e,0),Dt=Math.min(Dt,zt.count));let Sn=Dt-$e;if(Sn<0||Sn===1/0)return;Pe.setup(j,K,Ce,Q,ze);let sn,nn=ie;if(ze!==null&&(sn=M.get(ze),nn=de,nn.setIndex(sn)),j.isMesh)K.wireframe===!0?(Ae.setLineWidth(K.wireframeLinewidth*vr()),nn.setMode(H.LINES)):nn.setMode(H.TRIANGLES);else if(j.isLine){let xi=K.linewidth;xi===void 0&&(xi=1),Ae.setLineWidth(xi*vr()),j.isLineSegments?nn.setMode(H.LINES):j.isLineLoop?nn.setMode(H.LINE_LOOP):nn.setMode(H.LINE_STRIP)}else j.isPoints?nn.setMode(H.POINTS):j.isSprite&&nn.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(pn.get("WEBGL_multi_draw"))nn.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let xi=j._multiDrawStarts,Ke=j._multiDrawCounts,Ii=j._multiDrawCount,Zt=ze?M.get(ze).bytesPerElement:1,uo=ot.get(K).currentProgram.getUniforms();for(let yi=0;yi<Ii;yi++)uo.setValue(H,"_gl_DrawID",yi),nn.render(xi[yi]/Zt,Ke[yi])}else if(j.isInstancedMesh)nn.renderInstances($e,Sn,j.count);else if(Q.isInstancedBufferGeometry){let xi=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ke=Math.min(Q.instanceCount,xi);nn.renderInstances($e,Sn,Ke)}else nn.render($e,Sn)};function R1(E,B,Q,K){Y!==null&&E.isNodeMaterial&&Y.setObject(K,E),wn===!0&&ae.setState(E,Q,!1),E.transparent===!0&&E.side===wi&&E.forceSinglePass===!1?(E.side=Li,E.needsUpdate=!0,Nc(E,B,K),E.side=Na,E.needsUpdate=!0,Nc(E,B,K),E.side=wi):Nc(E,B,K)}this.compile=function(E,B,Q=null){Q===null&&(Q=E),Y!==null&&Y.renderStart(E,B,Q),R=se.get(Q),R.init(B),A.push(R),Q.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),E!==Q&&E.traverseVisible(function(j){j.isLight&&j.layers.test(B.layers)&&(R.pushLight(j),j.castShadow&&R.pushShadow(j))}),R.setupLights(),Y!==null&&Y.updateLights(R.state.lightsArray),xr=this.localClippingEnabled,wn=ae.init(this.clippingPlanes,xr),wn===!0&&ae.setGlobalState(this.clippingPlanes,B),Y!==null&&Te.render(R.state.shadowsArray,Q,B);let K=new Set;return E.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Re=j.material;if(Re)if(Array.isArray(Re))for(let Je=0;Je<Re.length;Je++){let Ce=Re[Je];R1(Ce,Q,B,j),K.add(Ce)}else R1(Re,Q,B,j),K.add(Re)}),R=A.pop(),Y!==null&&Y.renderEnd(),K},this.compileAsync=function(E,B,Q=null){let K=this.compile(E,B,Q);return new Promise(j=>{function Re(){if(K.forEach(function(Je){let ze=ot.get(Je).currentProgram;(ze===void 0||ze.isReady())&&K.delete(Je)}),K.size===0){j(E);return}setTimeout(Re,10)}pn.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let Zp=null;function Cb(E){Zp&&Zp(E)}function C1(){ho.stop()}function I1(){ho.start()}let ho=new _y;ho.setAnimationLoop(Cb),typeof self<"u"&&ho.setContext(self),this.setAnimationLoop=function(E){Zp=E,pe.setAnimationLoop(E),E===null?ho.stop():ho.start()},pe.addEventListener("sessionstart",C1),pe.addEventListener("sessionend",I1),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;Y!==null&&Y.renderStart(E,B);let Q=pe.enabled===!0&&pe.isPresenting===!0,K=F!==null&&(re===null||Q)&&F.begin(k,re);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(B),B=pe.getCamera()),E.isScene===!0&&E.onBeforeRender(k,E,B,re),R=se.get(E,A.length),R.init(B),R.state.textureUnits=xt.getTextureUnits(),A.push(R),dn.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?oi.setFromArrayCamera(B):Ot.setFromProjectionMatrix(dn,wr,B.reversedDepth),xr=this.localClippingEnabled,wn=ae.init(this.clippingPlanes,xr),C=Ee.get(E,x.length),C.init(),x.push(C),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Je=k.xr.getDepthSensingMesh();Je!==null&&Jp(Je,B,-1/0,k.sortObjects)}Jp(E,B,0,k.sortObjects),C.finish(),Y!==null&&Y.updateLights(R.state.lightsArray),k.sortObjects===!0&&C.sort(rt,bn),yr=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,yr&&Xe.addToRenderList(C,E),this.info.autoReset===!0&&this.info.reset(),wn===!0&&ae.beginShadows();let j=R.state.shadowsArray;if(Te.render(j,E,B),wn===!0&&ae.endShadows(),(K&&F.hasRenderPass())===!1){let Je=C.opaque,Ce=C.transmissive;if(R.setupLights(),B.isArrayCamera){let ze=B.cameras;if(Ce.length>0)for(let nt=0,ut=ze.length;nt<ut;nt++){let zt=ze[nt];L1(Je,Ce,E,zt)}yr&&Xe.render(E);for(let nt=0,ut=ze.length;nt<ut;nt++){let zt=ze[nt];P1(C,E,zt,zt.viewport)}}else Ce.length>0&&L1(Je,Ce,E,B),yr&&Xe.render(E),P1(C,E,B)}re!==null&&Z===0&&(xt.updateMultisampleRenderTarget(re),xt.updateRenderTargetMipmap(re)),K&&F.end(k),E.isScene===!0&&E.onAfterRender(k,E,B),Pe.resetDefaultState(),X=-1,oe=null,A.pop(),A.length>0?(R=A[A.length-1],xt.setTextureUnits(R.state.textureUnits),wn===!0&&ae.setGlobalState(k.clippingPlanes,R.state.camera)):R=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,Y!==null&&Y.renderEnd()};function Jp(E,B,Q,K){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)R.pushLight(E),E.castShadow&&R.pushShadow(E);else if(E.isSprite){let Je=B.isArrayCamera?oi:Ot;if(!E.frustumCulled||E.intersectsFrustum(Je)){K&&li.setFromMatrixPosition(E.matrixWorld).applyMatrix4(dn);let Ce=fe.update(E),ze=E.material;ze.visible&&C.push(E,Ce,ze,Q,li.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Je=B.isArrayCamera?oi:Ot;if(!E.frustumCulled||E.intersectsFrustum(Je)){let Ce=fe.update(E),ze=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),li.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),li.copy(Ce.boundingSphere.center)),li.applyMatrix4(E.matrixWorld).applyMatrix4(dn)),Array.isArray(ze)){let nt=Ce.groups;for(let ut=0,zt=nt.length;ut<zt;ut++){let $e=nt[ut],Dt=ze[$e.materialIndex];Dt&&Dt.visible&&C.push(E,Ce,Dt,Q,li.z,$e,B)}}else ze.visible&&C.push(E,Ce,ze,Q,li.z,null,B)}}}let Re=E.children;for(let Je=0,Ce=Re.length;Je<Ce;Je++)Jp(Re[Je],B,Q,K)}function P1(E,B,Q,K){let{opaque:j,transmissive:Re,transparent:Je}=E;R.setupLightsView(Q),wn===!0&&ae.setGlobalState(k.clippingPlanes,Q),K&&Ae.viewport(be.copy(K)),j.length>0&&_u(j,B,Q),Re.length>0&&_u(Re,B,Q),Je.length>0&&_u(Je,B,Q),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function L1(E,B,Q,K){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[K.id]===void 0){let $e=pn.has("EXT_color_buffer_half_float")||pn.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[K.id]=new Qi(1,1,{generateMipmaps:!0,type:$e?Kr:tr,minFilter:ws,samples:Math.max(4,mn.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let Re=R.state.transmissionRenderTarget[K.id],Je=K.viewport||be;Re.setSize(Je.z*k.transmissionResolutionScale,Je.w*k.transmissionResolutionScale);let Ce=k.getRenderTarget(),ze=k.getActiveCubeFace(),nt=k.getActiveMipmapLevel();k.setRenderTarget(Re),k.getClearColor(ne),we=k.getClearAlpha(),we<1&&k.setClearColor(16777215,.5),k.clear(),yr&&Xe.render(Q);let ut=k.toneMapping;k.toneMapping=bs;let zt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),R.setupLightsView(K),wn===!0&&ae.setGlobalState(k.clippingPlanes,K),_u(E,Q,K),xt.updateMultisampleRenderTarget(Re),xt.updateRenderTargetMipmap(Re),pn.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Dt=0,Sn=B.length;Dt<Sn;Dt++){let sn=B[Dt],{object:nn,geometry:xi,material:Ke,group:Ii}=sn;if(Ke.side===wi&&nn.layers.test(K.layers)){let Zt=Ke.side;Ke.side=Li,Ke.needsUpdate=!0,k1(nn,Q,K,xi,Ke,Ii),Ke.side=Zt,Ke.needsUpdate=!0,$e=!0}}$e===!0&&(xt.updateMultisampleRenderTarget(Re),xt.updateRenderTargetMipmap(Re))}k.setRenderTarget(Ce,ze,nt),k.setClearColor(ne,we),zt!==void 0&&(K.viewport=zt),k.toneMapping=ut}function _u(E,B,Q){let K=B.isScene===!0?B.overrideMaterial:null;for(let j=0,Re=E.length;j<Re;j++){let Je=E[j],{object:Ce,geometry:ze,group:nt}=Je,ut=Je.material;ut.allowOverride===!0&&K!==null&&(ut=K),Ce.layers.test(Q.layers)&&k1(Ce,B,Q,ze,ut,nt)}}function k1(E,B,Q,K,j,Re){Y!==null&&j.isNodeMaterial&&Y.setObject(E,j),E.onBeforeRender(k,B,Q,K,j,Re),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),j.onBeforeRender(k,B,Q,K,E,Re),j.transparent===!0&&j.side===wi&&j.forceSinglePass===!1?(j.side=Li,j.needsUpdate=!0,k.renderBufferDirect(Q,B,K,j,E,Re),j.side=Na,j.needsUpdate=!0,k.renderBufferDirect(Q,B,K,j,E,Re),j.side=wi):k.renderBufferDirect(Q,B,K,j,E,Re),E.onAfterRender(k,B,Q,K,j,Re)}function D1(E){let B=0;for(let Q of E)Q.texture!==null&&B++;return B}function Nc(E,B,Q){B.isScene!==!0&&(B=Ji);let K=ot.get(E),j=R.state.lights,Re=R.state.shadowsArray,Je=j.state.version,Ce=ce.getParameters(E,j.state,Re,B,Q,R.state.lightProbeGridArray),ze=ce.getProgramCacheKey(Ce),nt=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,K.fog=B.fog;let ut=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=L.get(E.envMap||K.environment,ut),K.envMapRotation=K.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,nt===void 0&&(E.addEventListener("dispose",At),nt=new Map,K.programs=nt,K.programVariants=new Map);let zt=nt.get(ze);if(zt!==void 0){if(K.currentProgram===zt&&K.lightsStateVersion===Je)return U1(E,Ce),zt}else Ce.uniforms=ce.getUniforms(E),Y!==null&&E.isNodeMaterial&&Y.build(E,Q,Ce),E.onBeforeCompile(Ce,k),zt=ce.acquireProgram(Ce,ze),nt.set(ze,zt),K.uniforms=Ce.uniforms;let $e=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($e.clippingPlanes=ae.uniform),U1(E,Ce),K.needsLights=kb(E),K.lightsStateVersion=Je,K.needsLights&&($e.ambientLightColor.value=j.state.ambient,$e.sunLights.value=j.state.sun,$e.sunLightShadows.value=j.state.sunShadow,$e.directionalLights.value=j.state.directional,$e.directionalLightShadows.value=j.state.directionalShadow,$e.spotLights.value=j.state.spot,$e.spotLightShadows.value=j.state.spotShadow,$e.rectAreaLights.value=j.state.rectArea,$e.ltc_1.value=j.state.rectAreaLTC1,$e.ltc_2.value=j.state.rectAreaLTC2,$e.pointLights.value=j.state.point,$e.pointLightShadows.value=j.state.pointShadow,$e.hemisphereLights.value=j.state.hemi,$e.sunShadowMatrix.value=j.state.sunShadowMatrix,$e.sunShadowCascade.value=j.state.sunShadowCascade,$e.directionalShadowMatrix.value=j.state.directionalShadowMatrix,$e.spotLightMatrix.value=j.state.spotLightMatrix,$e.spotLightMap.value=j.state.spotLightMap,$e.pointShadowMatrix.value=j.state.pointShadowMatrix),K.numLightProbeGrids=D1(R.state.lightProbeGridArray),K.currentProgram=zt,K.uniformsList=null,zt}function Ib(E,B,Q,K,j){let Re=ot.get(E),Je=Re.currentProgram.id+","+K+","+j,Ce=Re.programVariants.get(Je);return Ce===void 0?(Ce=Nc(E,B,Q),Re.programVariants.set(Je,Ce)):(Re.currentProgram=Ce,Re.uniformsList=null,Re.outputColorSpace=K,Re.toneMapping=j),Ce}function N1(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Wl.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function U1(E,B){let Q=ot.get(E);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function Pb(E,B,Q,K,j){B.isScene!==!0&&(B=Ji),xt.resetTextureUnits();let Re=B.fog,Je=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?B.environment:null,Ce=re===null?k.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Nt.workingColorSpace,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,nt=L.get(K.envMap||Je,ze),ut=K.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,zt=!!Q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),$e=!!Q.morphAttributes.position,Dt=!!Q.morphAttributes.normal,Sn=!!Q.morphAttributes.color,sn=bs;K.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(sn=k.toneMapping);let nn=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xi=nn!==void 0?nn.length:0,Ke=ot.get(K),Ii=R.state.lights;if(wn===!0&&(xr===!0||E!==oe)){let ln=E===oe&&K.id===X;ae.setState(K,E,ln)}let Zt=!1,uo=!1;K.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==Ii.state.version||j.isBatchedMesh&&Ke.batching===!1||!j.isBatchedMesh&&Ke.batching===!0||j.isBatchedMesh&&Ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ke.instancing===!1||!j.isInstancedMesh&&Ke.instancing===!0||j.isSkinnedMesh&&Ke.skinning===!1||!j.isSkinnedMesh&&Ke.skinning===!0||j.isInstancedMesh&&Ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ke.instancingMorph===!1&&j.morphTexture!==null||Ke.envMap!==nt||K.fog===!0&&Ke.fog!==Re||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==ae.numPlanes||Ke.numIntersection!==ae.numIntersection)||Ke.vertexAlphas!==ut||Ke.vertexTangents!==zt||Ke.morphTargets!==$e||Ke.morphNormals!==Dt||Ke.morphColors!==Sn||Ke.morphTargetsCount!==xi||Ke.numLightProbeGrids!==D1(R.state.lightProbeGridArray)?Zt=!0:(Ke.outputColorSpace!==Ce||Ke.toneMapping!==sn)&&(uo=!0):(Zt=!0,Ke.__version=K.version);let yi=Ke.currentProgram;(Zt===!0||uo===!0)&&(yi=uo===!0?Ib(K,B,j,Ce,sn):Nc(K,B,j),Y&&K.isNodeMaterial&&Y.onUpdateProgram(K,yi,Ke));let bu=!1,Ma=!1,fo=!1,qt=yi.getUniforms(),jn=Ke.uniforms;if(Ae.useProgram(yi.program)&&(bu=!0,Ma=!0,fo=!0),K.id!==X&&(X=K.id,Ma=!0),bu||oe!==E){Ae.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),qt.setValue(H,"projectionMatrix",E.projectionMatrix),qt.setValue(H,"viewMatrix",E.matrixWorldInverse);let Gn=qt.map.cameraPosition;Gn!==void 0&&Gn.setValue(H,Vr.setFromMatrixPosition(E.matrixWorld)),mn.logarithmicDepthBuffer&&qt.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&qt.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),oe!==E&&(oe=E,Ma=!0,fo=!0)}if(Ke.needsLights&&(Ii.state.sunShadowMap.length>0&&qt.setValue(H,"sunShadowMap",Ii.state.sunShadowMap,xt),Ii.state.directionalShadowMap.length>0&&qt.setValue(H,"directionalShadowMap",Ii.state.directionalShadowMap,xt),Ii.state.spotShadowMap.length>0&&qt.setValue(H,"spotShadowMap",Ii.state.spotShadowMap,xt),Ii.state.pointShadowMap.length>0&&qt.setValue(H,"pointShadowMap",Ii.state.pointShadowMap,xt)),j.isSkinnedMesh){qt.setOptional(H,j,"bindMatrix"),qt.setOptional(H,j,"bindMatrixInverse");let ln=j.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),qt.setValue(H,"boneTexture",ln.boneTexture,xt))}j.isBatchedMesh&&(qt.setOptional(H,j,"batchingTexture"),qt.setValue(H,"batchingTexture",j._matricesTexture,xt),qt.setOptional(H,j,"batchingIdTexture"),qt.setValue(H,"batchingIdTexture",j._indirectTexture,xt),qt.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&qt.setValue(H,"batchingColorTexture",j._colorsTexture,xt));let Gr=Q.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&U.update(j,Q,yi),(Ma||Ke.receiveShadow!==j.receiveShadow)&&(Ke.receiveShadow=j.receiveShadow,qt.setValue(H,"receiveShadow",j.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&B.environment!==null&&(jn.envMapIntensity.value=B.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=mA()),Ma){if(qt.setValue(H,"toneMappingExposure",k.toneMappingExposure),Ke.needsLights&&Lb(jn,fo),Re&&K.fog===!0&&Me.refreshFogUniforms(jn,Re),Me.refreshMaterialUniforms(jn,K,ve,ke,R.state.transmissionRenderTarget[E.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let ln=_,Gn=0;for(let cs of R.state.lightProbeGridArray)cs.texture!==null&&(ln.textures[Gn]=cs.texture,ln.min[Gn]=cs.boundingBox.min,ln.max[Gn]=cs.boundingBox.max,ln.resolution[Gn]=cs.resolution,ln.intensity[Gn]=cs.intensity,Gn++);for(let cs in ln)ln[cs].length=Gn;jn.probesSH.value=ln.textures,jn.probesMin.value=ln.min,jn.probesMax.value=ln.max,jn.probesResolution.value=ln.resolution,jn.probesIntensity.value=ln.intensity}Wl.upload(H,N1(Ke),jn,xt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Wl.upload(H,N1(Ke),jn,xt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&qt.setValue(H,"center",j.center),qt.setValue(H,"modelViewMatrix",j.modelViewMatrix),qt.setValue(H,"normalMatrix",j.normalMatrix),qt.setValue(H,"modelMatrix",j.matrixWorld),K.uniformsGroups!==void 0){let ln=K.uniformsGroups;for(let Gn=0,cs=ln.length;Gn<cs;Gn++){let O1=ln[Gn];De.update(O1,yi),De.bind(O1,yi)}}return yi}function Lb(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function kb(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(E,B,Q){let K=ot.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ot.get(E.texture).__webglTexture=B,ot.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:Q,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let Q=ot.get(E);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Q=0){re=E,$=B,Z=Q;let K=null,j=!1,Re=!1;if(E){let Ce=ot.get(E);if(Ce.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),be.copy(E.viewport),Ie.copy(E.scissor),ht=E.scissorTest,Ae.viewport(be),Ae.scissor(Ie),Ae.setScissorTest(ht),X=-1;return}else if(Ce.__webglFramebuffer===void 0)xt.setupRenderTarget(E);else if(Ce.__hasExternalTextures)xt.rebindTextures(E,ot.get(E.texture).__webglTexture,ot.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ut=E.depthTexture;if(Ce.__boundDepthTexture!==ut){if(ut!==null&&ot.has(ut)&&(E.width!==ut.image.width||E.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");xt.setupDepthRenderbuffer(E)}}let ze=E.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Re=!0);let nt=ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(nt[B])?K=nt[B][Q]:K=nt[B],j=!0):E.samples>0&&xt.useMultisampledRTT(E)===!1?K=ot.get(E).__webglMultisampledFramebuffer:Array.isArray(nt)?K=nt[Q]:K=nt,be.copy(E.viewport),Ie.copy(E.scissor),ht=E.scissorTest}else be.copy(it).multiplyScalar(ve).round(),Ie.copy(Yt).multiplyScalar(ve).round(),ht=tn;if(Q!==0&&(K=P),Ae.bindFramebuffer(H.FRAMEBUFFER,K)&&Ae.drawBuffers(E,K),Ae.viewport(be),Ae.scissor(Ie),Ae.setScissorTest(ht),j){let Ce=ot.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,Q)}else if(Re){let Ce=B;for(let ze=0;ze<E.textures.length;ze++){let nt=ot.get(E.textures[ze]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ze,nt.__webglTexture,Q,Ce)}}else if(E!==null&&Q!==0){let Ce=ot.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,Q)}X=-1};function F1(E){let B=ot.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=mn.textureFormatReadable(E.format),B.__typeReadable=mn.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Q,K,j,Re,Je,Ce=0){if(!(E&&E.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Je!==void 0&&(ze=ze[Je]),Array.isArray(ze)&&(ze=ze[0]),ze){let nt=Ae.getBoundFramebuffer(H.READ_FRAMEBUFFER);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,ze);try{let ut=E.textures[Ce],zt=ut.format,$e=ut.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Dt=F1(ut);if(Dt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-K&&Q>=0&&Q<=E.height-j&&H.readPixels(B,Q,K,j,_e.convert(zt),_e.convert($e),Re)}finally{Ae.bindFramebuffer(H.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(E,B,Q,K,j,Re,Je,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Je!==void 0&&(ze=ze[Je]),Array.isArray(ze)&&(ze=ze[0]),ze)if(B>=0&&B<=E.width-K&&Q>=0&&Q<=E.height-j){let nt=Ae.getBoundFramebuffer(H.READ_FRAMEBUFFER);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,ze);let ut=E.textures[Ce],zt=ut.format,$e=ut.type;E.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let Dt=F1(ut);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Sn=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Sn),H.bufferData(H.PIXEL_PACK_BUFFER,Re.byteLength,H.STREAM_READ),H.readPixels(B,Q,K,j,_e.convert(zt),_e.convert($e),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(H.READ_FRAMEBUFFER,nt);let sn=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Yx(H,sn,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Sn),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Re),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Sn),H.deleteSync(sn),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Q=0){let K=Math.pow(2,-Q),j=Math.floor(E.image.width*K),Re=Math.floor(E.image.height*K),Je=B!==null?B.x:0,Ce=B!==null?B.y:0;xt.setTexture2D(E,0),Ae.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Je,Ce,j,Re),Ae.unbindTexture()},this.copyTextureToTexture=function(E,B,Q=null,K=null,j=0,Re=0){let Je,Ce,ze,nt,ut,zt,$e,Dt,Sn,sn=E.isCompressedTexture?E.mipmaps[Re]:E.image;if(Q!==null)Je=Q.max.x-Q.min.x,Ce=Q.max.y-Q.min.y,ze=Q.isBox3?Q.max.z-Q.min.z:1,nt=Q.min.x,ut=Q.min.y,zt=Q.isBox3?Q.min.z:0;else{let qt=Math.pow(2,-j);Je=Math.floor(E.width*qt),Ce=Math.floor(E.height*qt),E.isDataArrayTexture?ze=sn.depth:E.isData3DTexture?ze=Math.floor(sn.depth*qt):ze=1,nt=0,ut=0,zt=0}K!==null?($e=K.x,Dt=K.y,Sn=K.z):($e=0,Dt=0,Sn=0);let nn=_e.convert(B.format),xi=_e.convert(B.type),Ke;B.isData3DTexture?(xt.setTexture3D(B,0),Ke=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(xt.setTexture2DArray(B,0),Ke=H.TEXTURE_2D_ARRAY):(xt.setTexture2D(B,0),Ke=H.TEXTURE_2D),Ae.activeTexture(H.TEXTURE0),Ae.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),Ae.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Ae.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Ii=Ae.getParameter(H.UNPACK_ROW_LENGTH),Zt=Ae.getParameter(H.UNPACK_IMAGE_HEIGHT),uo=Ae.getParameter(H.UNPACK_SKIP_PIXELS),yi=Ae.getParameter(H.UNPACK_SKIP_ROWS),bu=Ae.getParameter(H.UNPACK_SKIP_IMAGES);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,sn.width),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,sn.height),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,nt),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,ut),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,zt);let Ma=E.isDataArrayTexture||E.isData3DTexture,fo=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let qt=ot.get(E),jn=ot.get(B),Gr=ot.get(qt.__renderTarget),ln=ot.get(jn.__renderTarget);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,Gr.__webglFramebuffer),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Gn=0;Gn<ze;Gn++)Ma&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(E).__webglTexture,j,zt+Gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ot.get(B).__webglTexture,Re,Sn+Gn)),H.blitFramebuffer(nt,ut,nt+Je,ut+Ce,$e,Dt,$e+Je,Dt+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(j!==0||E.isRenderTargetTexture||ot.has(E)){let qt=ot.get(E),jn=ot.get(B);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,z),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,G);for(let Gr=0;Gr<ze;Gr++)Ma?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,qt.__webglTexture,j,zt+Gr):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,qt.__webglTexture,j),fo?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,jn.__webglTexture,Re,Sn+Gr):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,jn.__webglTexture,Re),j!==0?H.blitFramebuffer(nt,ut,nt+Je,ut+Ce,$e,Dt,$e+Je,Dt+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):fo?H.copyTexSubImage3D(Ke,Re,$e,Dt,Sn+Gr,nt,ut,Je,Ce):H.copyTexSubImage2D(Ke,Re,$e,Dt,nt,ut,Je,Ce);Ae.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else fo?E.isDataTexture||E.isData3DTexture?H.texSubImage3D(Ke,Re,$e,Dt,Sn,Je,Ce,ze,nn,xi,sn.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ke,Re,$e,Dt,Sn,sn.width,sn.height,ze,nn,sn.data):H.texSubImage3D(Ke,Re,$e,Dt,Sn,Je,Ce,ze,nn,xi,sn):E.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Re,$e,Dt,Je,Ce,nn,xi,sn.data):E.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Re,$e,Dt,sn.width,sn.height,nn,sn.data):H.texSubImage2D(H.TEXTURE_2D,Re,$e,Dt,Je,Ce,nn,xi,sn);Ae.pixelStorei(H.UNPACK_ROW_LENGTH,Ii),Ae.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Zt),Ae.pixelStorei(H.UNPACK_SKIP_PIXELS,uo),Ae.pixelStorei(H.UNPACK_SKIP_ROWS,yi),Ae.pixelStorei(H.UNPACK_SKIP_IMAGES,bu),Re===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ke),Ae.unbindTexture()},this.initRenderTarget=function(E){ot.get(E).__webglFramebuffer===void 0&&xt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?xt.setTextureCube(E,0):E.isData3DTexture?xt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?xt.setTexture2DArray(E,0):xt.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){$=0,Z=0,re=null,Ae.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var ir=Uint8Array,Yl=Uint16Array,gA=Int32Array,Py=new ir([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ly=new ir([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xA=new ir([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ky=function(n,e){for(var t=new Yl(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new gA(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Dy=ky(Py,2),Ny=Dy.b,yA=Dy.r;Ny[28]=258,yA[258]=28;var Uy=ky(Ly,0),vA=Uy.b,LP=Uy.r,w0=new Yl(32768);for(Jt=0;Jt<32768;++Jt)ta=(Jt&43690)>>1|(Jt&21845)<<1,ta=(ta&52428)>>2|(ta&13107)<<2,ta=(ta&61680)>>4|(ta&3855)<<4,w0[Jt]=((ta&65280)>>8|(ta&255)<<8)>>1;var ta,Jt,mh=(function(n,e,t){for(var i=n.length,r=0,s=new Yl(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Yl(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Yl(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],h=e-n[r],f=a[n[r]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[w0[f]>>l]=c}else for(o=new Yl(i),r=0;r<i;++r)n[r]&&(o[r]=w0[a[n[r]-1]++]>>15-n[r]);return o}),gh=new ir(288);for(Jt=0;Jt<144;++Jt)gh[Jt]=8;var Jt;for(Jt=144;Jt<256;++Jt)gh[Jt]=9;var Jt;for(Jt=256;Jt<280;++Jt)gh[Jt]=7;var Jt;for(Jt=280;Jt<288;++Jt)gh[Jt]=8;var Jt,Fy=new ir(32);for(Jt=0;Jt<32;++Jt)Fy[Jt]=5;var Jt;var _A=mh(gh,9,1);var bA=mh(Fy,5,1),_0=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},$r=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},b0=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},wA=function(n){return(n+7)/8|0},SA=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new ir(n.subarray(e,t))};var MA=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],jr=function(n,e,t){var i=new Error(e||MA[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,jr),!t)throw i;return i},TA=function(n,e,t,i){var r=n.length,s=i?i.length:0;if(!r||e.f&&!e.l)return t||new ir(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new ir(r*3));var c=function(it){var Yt=t.length;if(it>Yt){var tn=new ir(Math.max(Yt*2,it));tn.set(t),t=tn}},h=e.f||0,f=e.p||0,u=e.b||0,p=e.l,d=e.d,y=e.m,m=e.n,g=r*8;do{if(!p){h=$r(n,f,1);var w=$r(n,f+1,3);if(f+=3,w)if(w==1)p=_A,d=bA,y=9,m=5;else if(w==2){var R=$r(n,f,31)+257,x=$r(n,f+10,15)+4,A=R+$r(n,f+5,31)+1;f+=14;for(var F=new ir(A),k=new ir(19),O=0;O<x;++O)k[xA[O]]=$r(n,f+O*3,7);f+=x*3;for(var Y=_0(k),P=(1<<Y)-1,z=mh(k,Y,1),O=0;O<A;){var G=z[$r(n,f,P)];f+=G&15;var I=G>>4;if(I<16)F[O++]=I;else{var $=0,Z=0;for(I==16?(Z=3+$r(n,f,3),f+=2,$=F[O-1]):I==17?(Z=3+$r(n,f,7),f+=3):I==18&&(Z=11+$r(n,f,127),f+=7);Z--;)F[O++]=$}}var re=F.subarray(0,R),X=F.subarray(R);y=_0(re),m=_0(X),p=mh(re,y,1),d=mh(X,m,1)}else jr(1);else{var I=wA(f)+4,_=n[I-4]|n[I-3]<<8,C=I+_;if(C>r){l&&jr(0);break}o&&c(u+_),t.set(n.subarray(I,C),u),e.b=u+=_,e.p=f=C*8,e.f=h;continue}if(f>g){l&&jr(0);break}}o&&c(u+131072);for(var oe=(1<<y)-1,be=(1<<m)-1,Ie=f;;Ie=f){var $=p[b0(n,f)&oe],ht=$>>4;if(f+=$&15,f>g){l&&jr(0);break}if($||jr(2),ht<256)t[u++]=ht;else if(ht==256){Ie=f,p=null;break}else{var ne=ht-254;if(ht>264){var O=ht-257,we=Py[O];ne=$r(n,f,(1<<we)-1)+Ny[O],f+=we}var Be=d[b0(n,f)&be],ke=Be>>4;Be||jr(3),f+=Be&15;var X=vA[ke];if(ke>3){var we=Ly[ke];X+=b0(n,f)&(1<<we)-1,f+=we}if(f>g){l&&jr(0);break}o&&c(u+131072);var ve=u+ne;if(u<X){var rt=s-X,bn=Math.min(X,ve);for(rt+u<0&&jr(3);u<bn;++u)t[u]=i[rt+u]}for(;u<ve;++u)t[u]=t[u-X]}}e.l=p,e.p=Ie,e.b=u,e.f=h,p&&(h=1,e.m=y,e.d=d,e.n=m)}while(!h);return u!=t.length&&a?SA(t,0,u):t.subarray(0,u)};var AA=new ir(0);var EA=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&jr(6,"invalid gzip data");var e=n[3],t=10;e&4&&(t+=(n[10]|n[11]<<8)+2);for(var i=(e>>3&1)+(e>>4&1);i>0;i-=!n[t++]);return t+(e&2)},RA=function(n){var e=n.length;return(n[e-4]|n[e-3]<<8|n[e-2]<<16|n[e-1]<<24)>>>0};function gd(n,e){var t=EA(n);return t+8>n.length&&jr(6,"invalid gzip data"),TA(n.subarray(t,-8),{i:2},e&&e.out||new ir(RA(n)),e&&e.dictionary)}var CA=typeof TextDecoder<"u"&&new TextDecoder,IA=0;try{CA.decode(AA,{stream:!0}),IA=1}catch{}var PA="?v=2eff214dc7";async function Tr(n,e=4){for(let t=1;;t++){let i=new AbortController,r,s=()=>{clearTimeout(r),r=setTimeout(()=>i.abort(),2e4)};try{s();let a=await fetch(n+PA,{signal:i.signal});if(!a.ok)throw Error(n+" "+a.status);if(!a.body?.getReader){let c=await a.blob();return clearTimeout(r),c}let o=[],l=a.body.getReader();for(;;){let{done:c,value:h}=await l.read();if(c)break;s(),o.push(h)}return clearTimeout(r),new Blob(o,{type:a.headers.get("content-type")||""})}catch(a){if(clearTimeout(r),t>=e)throw a;await new Promise(o=>setTimeout(o,500*t))}}}function xh(n,e=()=>location.reload()){let t=document.querySelector("#load");t.classList.remove("gone"),t.innerHTML=`<p>${n}</p>`,t.style.pointerEvents="auto",t.onclick=e}Nt.enabled=!1;var na=document.querySelector("canvas"),Rn=(()=>{try{return new dd({canvas:na,antialias:!0,powerPreference:"high-performance",stencil:!1})}catch(n){throw xh("Bunk 44 needs 3D graphics, and this browser has them switched off. Try Safari or Chrome."),n}})();Rn.outputColorSpace=_o;var Ye=new qc,ee=new Pi(66,.5,.012,60);ee.rotation.order="YXZ";Ye.add(ee);var gn=(n=0,e=0,t=0)=>new V(n,e,t),Ue={lamp:{value:gn()},corr:{value:gn()},moon:{value:gn()},tube:{value:gn()},spill:{value:gn()},amb:{value:gn()},lampAt:{value:gn(1.162,1.07,.292)},torchAt:{value:gn()},torchTo:{value:gn(0,0,-1)},torch:{value:0},medicAt:{value:gn()},medicTo:{value:gn(0,0,-1)},medic:{value:0},time:{value:0},eye:{value:gn()},feet:{value:new V(-3,-3,0)},gap:{value:0},sil:{value:new V(9,0,.1)},glow:{value:gn(1,.98,.8)},flash:{value:0},hut:{value:1},hutman:{value:0},wet:{value:0},own:{value:0},dawn:{value:0},away:{value:gn(1,1,0)},res:{value:new V(1,1,1)},expo:{value:1},shut:{value:0},sat:{value:1},bare:{value:0},tDet:{value:null}},xd=`precision highp float;precision highp int;precision highp sampler2D;
uniform vec3 lamp,corr,moon,tube,spill,amb,lampAt,torchAt,torchTo,eye,feet,sil,glow,res,away;uniform vec3 medicAt,medicTo;uniform float medic;uniform float torch,time,gap,flash,hut,hutman,wet,expo,shut,sat,dawn,bare,own;
`,yd=`
vec3 grade(vec3 c){
  c*=expo;vec2 q=gl_FragCoord.xy/res.xy-.5;c*=1.-.62*smoothstep(.27,.93,length(q*vec2(.92,1.)));
  c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,sat);
  c+=(fract(sin(dot(gl_FragCoord.xy+fract(time)*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*(.016-.009*l);
  float lid=smoothstep(shut*.56-.02,shut*.56+.10,.5-abs(q.y+.03*sin(q.x*3.1)));return c*mix(1.,lid,step(.001,shut));}
`,vd=`precision highp float;in vec3 position,normal;in vec2 uv;in vec4 prop;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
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
vec4 w=modelMatrix*vec4(p,1.);P=w.xyz;O=p;N=mat3(modelMatrix)*n;T=uv;S=prop;gl_Position=projectionMatrix*viewMatrix*w;}`,LA=`precision highp float;in vec3 position,normal;in vec2 uv,ao;in vec4 skinIndex,skinWeight,eyes;uniform mat4 modelMatrix,viewMatrix,projectionMatrix;uniform mat4 bones[37];uniform vec3 look;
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
N=mat3(modelMatrix)*(mat3(b)*n);T=uv;S=vec4(.8,.1,0.,1.);AO=ao;EY=eyes;gl_Position=projectionMatrix*viewMatrix*q;}`,zy=`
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
}`,By=xd+"uniform sampler2D tCol,tL1,tL2,tDet;uniform vec3 probe;uniform float live,gain,pic;in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+yd+zy+`
#ifdef REAL
uniform sampler2D tNor,tGrain;
float hash1(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.85);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash1(i),hash1(i+vec2(1.,0.)),f.x),mix(hash1(i+vec2(0.,1.)),hash1(i+1.),f.x),f.y);}
// one drop at a time in every hand's breadth of water: a ring that opens and is gone
vec2 ripple(vec2 p,float k){vec2 i=floor(p*k),f=fract(p*k)-.5;float s=hash1(i),t=fract(time*(.9+s*.5)+s*7.);vec2 c=vec2(hash1(i+3.1+floor(time*(.9+s*.5)+s*7.)),hash1(i+9.7+floor(time*(.9+s*.5)+s*7.)))*.4-.2;vec2 d=f-c;float l=length(d),w=(l-t*.30)*42.;return d/max(l,.01)*sin(w)*exp(-w*w*.10)*(1.-t);}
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
uniform sampler2D tNor;uniform vec3 tone;uniform vec2 aim;uniform float soaked,bump,lidded;uniform vec3 shorn,tan_;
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
  {float hs=scalp(R),hm=smoothstep(-.004,.006,hs)*(1.-gum)*(1.-ball)*step(1.55,R.y);
#ifdef SHELL
   vec3 hc=R*vec3(620.,620.,620.)+vec3(nz(R.xy*90.),nz(R.yz*90.),nz(R.zx*90.))*2.4;vec3 hi=floor(hc);float len=(.35+.65*hash2(hi.xy+hi.z*17.3))*smoothstep(-.003,.022,hs);if(ball+gum>.5||len<shell||hs<-.003)discard;alb=shorn*(.30+1.05*shell)*(.7+.6*hash2(hi.zy+hi.x*3.7));rough=.62;det=0.;skin=0.;n=normalize(normalize(N)+(fract(vec3(hash2(hi.xy),hash2(hi.yz),hash2(hi.zx)))-.5)*.9);
#else
   vec3 bare=max(alb,tone*tone*tan_*.80);alb=mix(mix(alb,bare,max(step(.001,R.y-1.62)*crop,smoothstep(.040,.052,abs(R.x))*smoothstep(1.655,1.675,R.y)*smoothstep(.070,.084,R.z)*smoothstep(.135,.115,R.z))),shorn*.55,hm*.94);rough=mix(rough,.85,hm);skin*=1.-hm*.9;
   // pores, and the grease on a forehead and a nose in the wet
   float po=nz(R.xy*900.+R.z*700.),pq=nz(R.zy*520.+R.x*430.);alb*=1.+(po-.5)*.16*skin;rough=mix(rough,mix(.46,.34,soaked)+.22*pq,skin*.8);n=normalize(n+(vec3(po,pq,nz(R.xz*760.))-.5)*.085*skin);
   alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,mix(1.,.86,skin));
#endif
  }
  if(ball>.5){alb=eyeball(EY.xy*1.5,spark);rough=.25;det=0.;}
#else
  skin=smoothstep(.2,.4,tn.b)*smoothstep(.8,.6,tn.b);float hem=R.y-BOOT-.006*sin(atan(R.z-.01,abs(R.x)-.10)*5.)*step(R.y,.45),boot=max(smoothstep(.75,.95,tn.b)*step(R.y,BOOT+.03),smoothstep(.0015,-.0015,hem));alb=mix(tc*tc,tc*tc*4.*tone*tone*tan_,skin);kind=1.-skin-boot;kind=kind>.5?1.:0.;det=mix(1.,.10,max(skin,boot));rough=mix(mix(.92,.80,soaked),mix(.58,.44,soaked),max(skin,boot));
  {float low=smoothstep(.0015,-.0015,hem);alb=mix(alb,vec3(.0125,.012,.0115)*(.75+.6*nz(R.xy*70.)),low*step(.5,1.-skin));alb*=1.-.62*exp(-max(0.,hem)*70.)*(1.-low);if(R.y>.6)alb*=1.;}   // trousers bloused over the boots, with their own shadow
  alb*=mix(1.,.62,soaked*(1.-skin));alb*=mix(1.,.82,kind);
  if(skin>.3){float po=nz(R.xy*620.+R.z*500.),pq=nz(R.zy*150.+R.x*130.);alb=mix(vec3(dot(alb,vec3(.3,.55,.15))),alb,.84)*(.90+.20*pq)*(.94+.12*po);rough=mix(.52,.40,soaked)+.24*pq;n=normalize(n+(vec3(po,pq,nz(R.xz*540.))-.5)*.10);}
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
  float tint=texture(tDet,grain*1.6).r-.5;
  alb*=vec3(1.05,1.,.95)+vec3(.24,.39,.43)*tint+.18*(pores.r-.5);
  rough=.59+.18*pores.b;det=.065;h=pores.r;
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
    irr+=vec3(.74,.88,1.)*medic*(smoothstep(.955,.988,mc)+.07*smoothstep(.75,.96,mc))*lam(dot(bn,M),skin)/(m2*.30+.35);}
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
  o=vec4(grade(col*gain),1.);}`,kA=xd+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+yd+`
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  // frosted glass with the corridor light behind it; sil = x, strength, softness of whoever walks past
  float lampx=min(abs(P.x-.62),abs(P.x+2.)),v=.34+.72*exp(-lampx*lampx*.55)*exp(-(P.y-2.75)*(P.y-2.75)*.42);
  v*=.86+.2*ns(P.xy*vec2(7.,60.))+.06*ns(P.xy*400.);v*=1.-.45*smoothstep(.035,.055,abs(fract((P.y-1.307)/.105)-.5)*.105);
  vec2 q=vec2((P.x-sil.x)/1.12,P.y-.06);float s=sil.z;
  float head=length((q-vec2(0.,1.60))*vec2(1.25,1.))-.115,neck=max(abs(q.x)-.062,abs(q.y-1.44)-.1),body=length(max(abs(q-vec2(0.,1.0))-vec2(.17,.36),0.))-.07;
  float d=min(min(head,neck),body);v*=1.-sil.y*smoothstep(s,-s*.4,d);
  o=vec4(grade(mix(vec3(.45,.61,.76),glow,dawn)*corr*v*mix(.34,1.1,dawn)+vec3(.5,.62,1.)*flash*.25),1.);}`,DA=xd+"in vec3 P,N,O;in vec2 T;in vec4 S;uniform float side;out vec4 o;"+yd+zy+`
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
  else if(side < -1.5){
    // Distant canopy, then broken crowns with gaps below the branches.
    float angle=atan(d.x,d.z);
    vec2 q=vec2(angle*9.,el);
    float leaf=ns(q*15.)*.32+ns(q*38.)*.15;
    float farEdge=.62+.85*n1(q.x*1.3)+leaf;
    vec3 fog=vec3(.006,.010,.016)+flash*vec3(.14,.17,.22);
    c=mix(c*.63,fog,1.-smoothstep(farEdge-.06,farEdge+.06,el));
    float tree=q.x*.81+.14*sin(q.x*1.71);
    float cell=floor(tree),seed=h(cell);
    float trunk=abs(fract(tree)-.28-.44*seed-.047*el*sin(cell));
    float height=.58+seed*1.48;
    float crown=length(vec2(trunk,(el-height)*.71))-.16-.19*h(cell+14.)-leaf;
    float mask=max(1.-smoothstep(-.02,.02,crown),(1.-smoothstep(.023,.045,trunk))*step(el,height));
    c=mix(c,fog*(.21+.28*leaf),max(mask,1.-smoothstep(.0,.38,el-leaf)));
    // Past the end of the baked ground, continue the road to the mist.
    if(eye.x>6. && d.y<-.015 && d.x>0.){
      c=roadSurface(d,c);
    }
  }
  else c=mix(c*.5,vec3(.006,.009,.010),smoothstep(t1+.5,t1+.3,el))+corr*.004;
  float a=0.;for(int i=0;i<3;i++){float k=1.+float(i)*.7;vec2 r=vec2(az*k*7.+el*.35*k,el*.9*k+time*(9.+3.*float(i)));vec2 id=floor(vec2(r.x*2.4,r.y*.55+h(floor(r.x*2.4))*9.));float x=abs(fract(r.x*2.4)-.5);a+=step(.86,h(id.x*3.+id.y*17.+float(i)))*smoothstep(.10,.0,x)*(.5+.5*fract(r.y*.55));}
  a*=step(-1.5,side);   // out at the hut the rain is hung nearer than the sky
  c+=a*(vec3(.02,.026,.034)*(moon.b*.4+.1)+corr*(side>0.?0.:.018)+vec3(.12,.15,.2)*flash);
  o=vec4(grade(c),1.);}`,vh=n=>{let e={};for(let t in Ue)e[t]=Ue[t];return Object.assign(e,n)};function vn({atlas:n,tex:e,live:t=0,floor:i,fig:r,vcol:s,pic:a,morph:o,out:l=n==="C",hut:c="DEGQ".includes(n||"-"),gain:h=1,probe:f=[.1,.1,.3]}){let u={};["A","B","C"].includes(n)&&(u.ROOM=1),i&&(u.FLOOR=1),r&&(u.FIG=1),s&&(u.VCOL=1),a&&(u.PIC=1),o&&(u.MORPH=1),l&&(u.OUT=1),c&&(u.HUT=1),n==="Q"&&(u.HFIG=1),(n==="D"||n==="E")&&(u.REAL=1),n==="G"&&(u.BLADE=1);let p=yh[n]||{};return new vs({glslVersion:ea,vertexShader:vd,fragmentShader:By,defines:u,side:wi,uniforms:vh({tCol:{value:e||p.col||null},tNor:{value:p.nor||null},tGrain:{value:p.grain||null},tL1:{value:p.l1||null},tL2:{value:p.l2||null},live:{value:t},gain:{value:h},pic:{value:0},blend:{value:0},probe:{value:gn(...f)}})})}function Vy({tex:n,nor:e,head:t,hut:i,bones:r,tone:s,look:a,grin:o=0}){let l={FOLK:1};return t&&(l.HEAD_=1),i&&(l.HUT=l.HFIG=1),new vs({glslVersion:ea,vertexShader:LA,fragmentShader:By,defines:l,side:wi,uniforms:vh({tCol:{value:n},tNor:{value:e},tL1:{value:null},tL2:{value:null},live:{value:1},gain:{value:1},pic:{value:0},probe:{value:gn(.1,.1,.42)},bones:{value:r},tone:{value:s},look:{value:a},aim:{value:new Et},grin:{value:o},soaked:{value:0},bump:{value:1},lidded:{value:1},shorn:{value:s.x>.55?gn(.105,.074,.055):gn(.026,.02,.016)},tan_:{value:s.x>.55?gn(1,1,1):gn(.74,.7,.68)}})})}function Hy(n,e){let t=n.clone();return t.uniforms={...n.uniforms,shell:{value:e}},t.defines={...n.defines,SHELL:1},t}var Gy=n=>S0(n),NA=()=>new vs({glslVersion:ea,vertexShader:vd,fragmentShader:kA,side:wi,uniforms:vh({})}),_h=n=>new vs({glslVersion:ea,vertexShader:vd,fragmentShader:DA,side:wi,uniforms:vh({side:{value:n}})}),Cn=(n,e={},t={})=>new vs({glslVersion:ea,vertexShader:vd,fragmentShader:xd+"in vec3 P,N,O;in vec2 T;in vec4 S;out vec4 o;"+yd+n,side:wi,uniforms:vh(e),...t}),yh={};function Ro(n,e){return Tr(n).then(t=>createImageBitmap(t,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"}).catch(()=>new Promise((i,r)=>{let s=new Image;s.onload=()=>i(s),s.onerror=r,s.src=URL.createObjectURL(t)}))).then(t=>{e();let i=new hi(t);return i.flipY=!1,i.colorSpace=Mr,i.anisotropy=4,i.needsUpdate=!0,i})}function Wy(n){let e=new Ia(n);return e.colorSpace=Mr,e.anisotropy=8,e.minFilter=ws,e}function UA(){let e=new Uint8Array(1048576),t=(()=>{let h=7;return()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296})(),i=h=>{let f=Float32Array.from({length:h*h},t);return(u,p,d=h)=>{u*=h,p*=d;let y=Math.floor(u),m=Math.floor(p),g=u-y,w=p-m;g=g*g*(3-2*g),w=w*w*(3-2*w);let I=(_,C)=>f[(_%h+h)%h+(C%d+d)%d*h];return(I(y,m)*(1-g)+I(y+1,m)*g)*(1-w)+(I(y,m+1)*(1-g)+I(y+1,m+1)*g)*w}},r=i(8),s=i(31),a=i(97),o=i(211),l=i(256);for(let h=0,f=0;h<512;h++)for(let u=0;u<512;u++,f+=4){let p=u/512,d=h/512,y=s(p,d)*.16+a(p,d)*.4+o(p,d)*.44;e[f]=255*Math.min(1,Math.max(0,.5+(y-.5)*1.5+(r(p,d)-.5)*.1));let m=Math.sin(u*Math.PI/2+(h>>1)%2*1.57)*.22+Math.sin(h*Math.PI/2)*.22;e[f+1]=255*Math.min(1,Math.max(0,.5+m+(a(p,d)-.5)*.5+(s(p,d)-.5)*.3)),e[f+2]=255*Math.min(1,Math.max(0,.5+(o(p,d)-.5)*.5+(l(p,d,16)-.5)*.4+(a(p,d)>.84?.3:0))),e[f+3]=255*Math.min(1,Math.max(0,.5+(l(p,d,8)-.5)*.9+(o(p,d,13)-.5)*.5))}let c=new zl(e,512,512,nr);return c.wrapS=c.wrapT=vo,c.minFilter=ws,c.magFilter=ci,c.generateMipmaps=!0,c.needsUpdate=!0,c}var te={},ia={};function ei(n,e,t,i,r){let s=new Qn;return s.setAttribute("position",new Vt(n,3)),s.setAttribute("normal",e instanceof Int8Array?new Vt(e,4,!0):new Vt(e,3)),s.setAttribute("uv",t instanceof Uint16Array?new Vt(t,2,!0):new Vt(t,2)),i&&s.setAttribute("prop",new Vt(i,4,!0)),s.setIndex(new Vt(r,1)),s}var S0=n=>n[0]===31&&n[1]===139?gd(n):n;function FA(n){let{position:e,normal:t,uv:i,prop:r}=n.attributes,s=[],a=[],o=[],l=[],c=[],h=new Map,f=(u,p)=>{let d=Math.min(u,p)*e.count+Math.max(u,p);if(h.has(d))return h.get(d);let y=gn().fromBufferAttribute(e,u),m=gn().fromBufferAttribute(e,p),g=gn().fromBufferAttribute(t,u),w=gn().fromBufferAttribute(t,p),I=y.clone().lerp(m,.5);if(y.distanceTo(m)<.055&&g.dot(w)>.35){let C=y.sub(m);I.addScaledVector(g,.25*g.dot(C)).addScaledVector(w,-.25*w.dot(C))}let _=s.length/3;s.push(...I.toArray()),a.push(...g.add(w).normalize().toArray());for(let C=0;C<2;C++)o.push((i.array[2*u+C]+i.array[2*p+C])*.5);return l.push(...r.array.subarray(u*4,u*4+4)),h.set(d,_),_};for(let u=0;u<n.index.count;u+=3){let[p,d,y]=n.index.array.subarray(u,u+3),m=f(p,p),g=f(d,d),w=f(y,y),I=f(p,d),_=f(d,y),C=f(y,p);c.push(m,I,C,I,g,_,_,w,C,I,_,C)}return ei(new Float32Array(s),new Float32Array(a),new Uint16Array(o),new Uint8Array(l),new Uint16Array(c))}function qy(n,e){let t=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),i=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,i))),s=4+i;for(let a of r.meshes){let o=new Uint16Array(t,s+a.pos,a.nv*4),l=new Float32Array(a.nv*3);for(let f=0;f<a.nv;f++)for(let u=0;u<3;u++)l[f*3+u]=a.min[u]+o[f*4+u]/65535*a.ext[u];let c=ei(l,new Int8Array(t,s+a.nor,a.nv*4),new Uint16Array(t,s+a.uv,a.nv*2),new Uint8Array(t,s+a.prop,a.nv*4),a.big?new Uint32Array(t,s+a.idx,a.ni):new Uint16Array(t,s+a.idx,a.ni));if(a.name==="receiver"&&(c=FA(c)),["staticA","staticB","ravicover","ravishape","ravioff"].includes(a.name)){let f=c.attributes.prop;for(let u=0;u<a.nv;u++){if(f.getX(u)!==1||f.getY(u)!==1||Math.abs(f.getZ(u)-1/3)>.01)continue;let p=l[u*3],d=l[u*3+2];if(a.name.startsWith("static")&&(Math.abs(p)<1||d<1.7))continue;let y=Math.sin(14*p+1.6*Math.sin(d*7))+.48*Math.sin(22*d+3*p);l[u*3+1]+=.014*y}}let h=new He(c,e(a));h.name=a.name,h.position.set(...a.pivot),h.matrixAutoUpdate=!0,Ye.add(h),te[a.name]=h}return r}async function Xy(){let n="assets/",e=()=>{},[t,...i]=await Promise.all([Tr(n+"hut.bin.gz").then(r=>r.arrayBuffer()),...["colD.webp","lightD1.jpg","lightD2.jpg","colQ.webp","norD.webp","colE.webp","lightE1.jpg","lightE2.jpg","norE.webp","grain.jpg"].map(r=>Ro(n+r,e))]);return i[9].wrapS=i[9].wrapT=vo,i[0].anisotropy=i[5].anisotropy=8,yh.D={col:i[0],l1:i[1],l2:i[2],nor:i[4],grain:i[9]},yh.E={col:i[5],l1:i[6],l2:i[7],nor:i[8],grain:i[9]},yh.Q={col:i[3]},qy(S0(new Uint8Array(t)),r=>vn({atlas:r.atlas,live:r.atlas==="Q"?1:0})).meshes.map(r=>r.name)}var Oy={tubeN:"corr",tubeM:"vec3(.80,1.,.76)*away.x",tubeF:"vec3(.80,1.,.76)*away.y"};async function Yy(n){let e=0,t=11,i=()=>n(++e/t),r="assets/";Ue.tDet.value=UA();let s=Tr(r+"bunk.bin.gz").then(l=>l.arrayBuffer()).then(l=>(i(),S0(new Uint8Array(l)))),a=[["A","col","colA.webp"],["A","l1","lightA1.jpg"],["A","l2","lightA2.jpg"],["B","col","colB.webp"],["B","l1","lightB1.jpg"],["B","l2","lightB2.jpg"],["P","col","colP.webp"],["C","col","colC.webp"],["C","l1","lightC1.jpg"],["C","l2","lightC2.jpg"]];await Promise.all(a.map(async([l,c,h])=>{let f=await Ro(r+h,i);(yh[l]||={})[c]=f}));let o=qy(await s,l=>l.name in Oy?Cn(`void main(){o=vec4(grade(${Oy[l.name]}*2.6+vec3(.01)),1.);}`):l.atlas==="N"?l.name==="bulb"?Cn("void main(){float f=pow(max(0.,dot(normalize(N),normalize(eye-P))),.6);o=vec4(grade(lamp*vec3(1.,.9,.72)*(1.2+5.*f)+vec3(.012)),1.);}"):NA():vn({atlas:l.atlas,live:l.atlas==="P"?1:0,fig:l.atlas==="P",floor:l.name==="staticA"}));for(let l in o.pics)ia[l]=o.pics[l]}function Gt(n,e,t=1,i=1){let r=(t+1)*(i+1),s=new Float32Array(r*3),a=new Float32Array(r*3),o=new Float32Array(r*2),l=new Uint8Array(r*4).fill(255),c=[];for(let h=0,f=0;h<=i;h++)for(let u=0;u<=t;u++,f++)s.set([(u/t-.5)*n,(.5-h/i)*e,0],f*3),a.set([0,0,1],f*3),o.set([u/t,1-h/i],f*2),h<i&&u<t&&c.push(f,f+t+1,f+1,f+1,f+t+1,f+t+2);return ei(s,a,o,l,new Uint16Array(c))}function Zy(n,e){let t=e.rot,i=new Rt().set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1);return n.quaternion.setFromRotationMatrix(i),n.position.set(...e.at),n}var _t={scale:Math.min(devicePixelRatio||1,2),max:Math.min(devicePixelRatio||1,2),ms:16,fps:60,half:!1,bad:0,good:0,lock:!1,step:null};function Zl(){let n=innerWidth,e=innerHeight;Rn.setPixelRatio(_t.scale),Rn.setSize(n,e,!1),ee.aspect=n/e,ee.userData.wide=n>e,Ue.res.value.set(Rn.domElement.width,Rn.domElement.height,1),ee.updateProjectionMatrix()}function Jy(n){if(n>.2||_t.lock)return;_t.ms+=(n*1e3-_t.ms)*.06,_t.fps=1e3/_t.ms;let e=_t.half?36:21.5,t=Math.abs(_t.ms-33.3)<1.6;if(_t.ms>e){if(_t.good=0,++_t.bad<46)return;if(_t.bad=0,t&&_t.step?.at30){_t.scale=_t.step.scale,_t.half=!0,_t.step=null,Zl();return}_t.scale>.95?(_t.step={scale:_t.scale,at30:t},_t.scale=Math.max(.9,_t.scale*.84),Zl()):_t.half||(_t.half=!0,_t.ms=33)}else _t.bad=0,!_t.half&&_t.ms<17.4&&_t.scale<_t.max&&++_t.good>600&&(_t.good=0,_t.scale=Math.min(_t.max,_t.scale*1.1),Zl())}function Ky(){Object.assign(_t,{half:!1,bad:0,good:0,ms:16,step:null})}var Jl=/[?&]test/.test(location.search)?[]:null,$y=new Set;function Oa(n,e={}){Jl&&Jl.length<4e3&&Jl.push({s:Math.round(performance.now())/1e3,what:n,...e})}function bh(n){Jl&&!$y.has(n)&&($y.add(n),Oa("first "+n))}var Co=["present","wrong","nobody","both","seven"],bd=new URLSearchParams(location.search).has("story")?"bunk44-story-1":"bunk44",T0=3,Kl={slip:"Ravi\u2019s slip to go home. He hid his shoulder for it.",name:"Somebody scratched a name on the third door.",face:"An hour later, his face was still wet.",shoulder:"It was the right shoulder. He rubbed the left.",tart:"He let me have the last tart.",match:"Both matches were long."},OA=["tin","third","ask","match","down","wire","let","late","first"],M0=(n,e)=>Array.isArray(n)?[...new Set(n.filter(t=>e.includes(t)))]:[],_d=(n,e,t,i)=>Number.isFinite(n)?Math.min(t,Math.max(e,n)):i;function zA(n){if(!n||typeof n!="object"||Array.isArray(n))return{};let e=n.resume,t={...wh(),edition:n.edition,nights:Math.floor(_d(n.nights,0,9999,0)),found:M0(n.found,Co),clues:M0(n.clues,Object.keys(Kl)),ways:M0(n.ways,OA),met:!!n.met};for(let i of["roll","call"])n.seen?.[i]===!0&&(t.seen[i]=!0);return e&&["bunk","phone","range"].includes(e.at)&&(t.resume={at:e.at,tin:!!e.tin,asked:!!e.asked,forcedDown:!!e.forcedDown,knows:!!e.knows,how:["match","asked","none"].includes(e.how)?e.how:"none",late:e.at==="phone"?["down","let"].includes(e.late)?e.late:!1:!!e.late,...["down","let"].includes(e.first)?{first:e.first}:{}}),"captions"in n&&(t.captions=Math.round(_d(n.captions,0,2,2))),"bright"in n&&(t.bright=_d(n.bright,.75,1.5,1)),"sound"in n&&(t.sound=_d(n.sound,0,1,1)),"sway"in n&&(t.sway=n.sway?1:0),"assist"in n&&(t.assist=n.assist?1:0),Array.isArray(n.rhythm)&&n.rhythm.length===2&&n.rhythm.every(Number.isFinite)&&(t.rhythm=n.rhythm),t}var Qy=()=>{try{return zA(JSON.parse(localStorage.getItem(bd)))}catch{return{}}},ev=()=>{try{return localStorage.setItem(bd+"-try","1"),localStorage.removeItem(bd+"-try"),!0}catch{return!1}},wh=()=>({nights:0,found:[],resume:null,met:!1,clues:[],ways:[],seen:{}}),rr=new URLSearchParams(location.search),A0=rr.has("range")||rr.has("bunk")||rr.has("roll")||rr.has("road")||rr.has("ride")||rr.has("sunday"),ra=A0,E0=Qy();ra&&Object.assign(E0,wh(),{rhythm:null});var BA=()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}},he=Object.assign({captions:2,bright:1,sound:1,sway:BA()?0:1,assist:0},wh(),E0,E0.edition===T0?null:wh(),{edition:T0});rr.has("bunk")?he.resume={at:"phone",tin:!0}:rr.has("road")?he.resume={at:"range",tin:!0}:rr.has("ride")?he.resume={at:"ride"}:rr.has("sunday")?he.resume={at:"sunday"}:rr.has("roll")&&(he.atRoll=!0);var jy=JSON.stringify(he);function tv(n){if(n)ra=!0,Object.assign(he,wh(),{atRoll:n==="roll",rhythm:null,resume:n==="bunk"?{at:"phone",tin:!0}:n==="road"?{at:"range",tin:!0}:n==="ride"?{at:"ride"}:null});else{ra=A0;let e=A0?JSON.parse(jy):Qy();for(let t of Object.keys(he))delete he[t];Object.assign(he,JSON.parse(jy),e.edition===T0?e:{})}}var Xn=()=>{try{ra||localStorage.setItem(bd,JSON.stringify(he))}catch{}};var v={},sa=n=>{v.noticed?.add(n),he.clues.includes(n)||(he.clues.push(n),Xn())},As=n=>{he.ways.includes(n)||(he.ways.push(n),Xn())},wd=()=>he.nights>0;function Sd(){for(let n in v)delete v[n];Object.assign(v,{phase:"title",busy:!1,ringing:!1,lifted:null,found:new Set,noticed:new Set,breaths:[],rub:0,seed:rr.has("seed")?+rr.get("seed")||0:Math.floor(Math.random()*900)+100,loud:0,listen:0,stage:0})}function Io(n,e){let t=Math.imul(v.seed+1,2654435761)>>>0;for(let i of n)t=Math.imul(t^i.charCodeAt(0),16777619)>>>0;return t^=t>>>15,t=Math.imul(t,2246822519)>>>0,t^=t>>>13,e[(t>>>0)%e.length]}Sd();var{sin:Es,cos:qP,PI:Qr,abs:R0,min:C0,max:$l,exp:aa,hypot:I0,atan2:nv,asin:iv,sqrt:XP}=Math,Pt=(n,e=0,t=1)=>$l(e,C0(t,n)),yt=n=>(n=Pt(n),n*n*(3-2*n)),Ar=(n,e,t)=>n+(e-n)*t,gt={cover:{p:[1.41,1.22,.84],at:[1.4,.77,.51],look:[.16,.3,.12],up:"desk"},book:{p:[1.408,1.2,.565],at:[1.406,.765,.468],look:[.12,.5,.12],up:"desk"},reading:{p:[1.4,1.1,.5],at:[1.4,.78,.48],look:[.05,.05,.05],up:"book",v:.5},drawer:{p:[1.67,.8,1.2],at:[1.72,.66,.66],look:[.6,.55,.5],up:"desk"},desk:{p:[1.4,1.285,1.1],at:[1.58,1.075,.16],look:[9,1,1]},cradle:{p:[1.55,1.185,.91],at:[1.709,.958,.225],look:[.14,.24,.18],up:"desk"},behind:{p:[1.4,1.285,1.1],at:[1.95,.76,2.55],look:[.54,.42,.4]},dial:{p:[1.68,1.1,.6],at:[1.71,.835,.29],look:[.35,.9,.3],up:"desk"},door:{p:[-.1,1.52,.98],at:[-.225,1.18,0],look:[9,1.1,1.2],stand:1},press:{p:[-.05,1.44,.4],at:[-.3,1.24,0],look:[.5,.5,.5],up:"door",stand:1},gap:{p:[0,.027,.47],at:[.01,.036,-.8],look:[.3,.1,.05],up:"door",fov:41},lockRavi:{p:[-.98,1.42,1.46],at:[-.84,1.18,.4],look:[9,1,1.3],stand:1},lockLee:{p:[-1.58,1.42,1.46],at:[-1.48,1.02,.4],look:[9,1,1.3],stand:1},low:{p:[-1.5,.78,.98],at:[-1.47,.2,.32],look:[.6,.8,.3],up:"lockLee"},orders:{p:[.64,1.52,.56],at:[.725,1.53,0],look:[.4,.4,.4],up:"door"},away:{p:[.06,1.5,2.35],at:[0,1.3,-.6],look:[.4,.3,.3],up:"door"},open:{p:[-.25,1.53,1.75],at:[.08,1.12,0],look:[9,1.1,1.2],stand:1},hall:{p:[.3,1.54,-1.25],at:[-6.4,1.2,-1.02],look:[9,1,1.2],out:1},d44:{p:[-1.35,1.54,-1.72],at:[-.68,1.1,-.15],look:[9,1,1.2],out:1},d43:{p:[-7.75,1.54,-1.72],at:[-7.08,1.1,-.15],look:[9,1,1.2],out:1},d42:{p:[-13.85,1.54,-1.72],at:[-13.18,1.1,-.15],look:[9,1,1.2],out:1},shut:{p:[.02,1.52,-1.3],at:[-.07,1.43,-.15],look:[.6,.5,.5],out:1},bed:{p:[.62,1.3,2.62],at:[2.05,.55,2.56],look:[9,1.1,1],stand:1},aisle:{p:[.42,1.54,3.35],at:[-1.35,1.02,5.75],look:[9,1.1,1.1],stand:1},choice:{p:[.32,1.56,3.5],at:[.75,1.04,.2],look:[9,1,1],stand:1},turn:{p:[.42,1.5,.92],at:[-.1,1.2,5.2],look:[9,1,1],up:"desk"},window:{p:[1.3,1.53,6.62],at:[1.36,1.62,9.4],look:[9,1,1.1],stand:1},hut:{p:[1.18,1.16,.74],at:[-.02,.86,-.33],look:[9,.8,1],hut:1},field:{p:[1.28,1.21,-.16],at:[-4.55,1,-9.3],look:[9,.8,1],hut:1},talk:{p:[.97,1.12,.65],at:[.19,.99,.2],look:[9,.8,1],hut:1},draw:{p:[1,1.17,.5],at:[.4,.985,.14],look:[.16,.17,.15],hut:1},hutout:{p:[1.45,1.55,-1.95],at:[6,1.1,-2.5],look:[.6,.5,.5],hut:1,mid:[1.35,1.5,-.9]},signal:{p:[4.93,.68,-2.26],at:[4.4,.07,-2.21],look:[.32,.38,.3],hut:1},bank:{p:[6.35,1.55,-2.3],at:[1.2,.72,-2.85],look:[.4,.4,.3],hut:1},search:{p:[5.55,1.24,-2.06],at:[1.2,-.2,-2.72],look:[.12,.1,.1],hut:1},leaving:{p:[6.45,1.5,-1.95],at:[4.25,.16,-2.24],look:[.3,.3,.3],hut:1},leavingOn:{p:[7.35,1.52,-1.8],at:[4.25,.2,-2.24],look:[.3,.3,.3],hut:1},plank:{p:[4.15,1.58,-2.25],at:[9,.9,-2.7],look:[.5,.5,.5],hut:1},across:{p:[6.3,1.55,-2.45],at:[12,1.2,-4.5],look:[9,.7,.9],hut:1},edge:{p:[4.8,.46,-1.78],at:[4.03,-.58,-1.76],look:[.45,.5,.35],hut:1,mid:[6,1.35,-1.9]},back:{p:[1.1,1.52,-2.3],at:[.35,.9,1.4],look:[9,.8,1],hut:1},found:{p:[.68,.55,.24],at:[.43,.36,.97],look:[.6,.8,.5],hut:1,mid:[1.35,1.35,-.9]},upper:{p:[.42,1.71,.94],at:[2.08,1.5,2.55],look:[.6,.5,.5]},bedside:{p:[1.02,1.27,2.58],at:[1.36,.91,2.59],look:[.7,.6,.8]},otherhand:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},hutphone:{p:[.98,1.47,.66],at:[.42,1.46,1.43],look:[.9,.5,1.1],hut:1},parade:{p:[.3,1.55,1.02],at:[1.25,1.05,3.3],look:[9,.9,.9],stand:1},him:{p:[1.02,1.36,1.02],at:[1.47,1.1,1.82],look:[9,1,1],stand:1},asleep:{p:[1.42,1.3,1.42],at:[2.42,.8,2.5],look:[9,1,1],stand:1},top:{p:[1.95,2.12,2.5],at:[1.24,.95,.25],look:[9,1,1.2]},third:{p:[-1.72,1.36,1.36],at:[-2.98,1,1.36],look:[9,1,1.1],stand:1},boots:{p:[1.02,.98,1.18],at:[1.26,.08,1.84],look:[.7,.9,.4],up:"asleep",stand:1},tin:{p:[-.93,1.87,.8],at:[-.94,1.63,.41],look:[9,.7,.7],up:"lockRavi",stand:1},flee:{p:[8.4,1.5,-5.4],at:[16,1.1,-8.6],look:[.4,.4,.5],hut:1},track:{p:[8.6,1.55,-7.5],at:[13,1.45,-8.4],look:[9,.8,.9],hut:1},sill:{p:[.1,.98,.62],at:[-.2,.4,-.42],look:[.6,.7,.5]}},P0=n=>nv(-(n.at[0]-n.p[0]),-(n.at[2]-n.p[2])),L0=n=>{let e=[0,1,2].map(t=>n.at[t]-n.p[t]);return iv(e[1]/I0(...e))},b={at:"cover",p:new V(...gt.cover.p),yaw:P0(gt.cover),pitch:L0(gt.cover),fov:0,ox:0,oy:0,vx:0,vy:0,from:null,t:1,dur:1,roll:0,rollTo:0,shake:0,jolt:0,breath:1,bob:0,phase:0,steps:null,onStep:null,onArrive:null,grab:!1,extra:new V,lock:0,stepped:0,looked:-9,trip:0,quick:1},rv=(n,e)=>{let t=(n-e)%(2*Qr);return e+(t>Qr?t-2*Qr:t<-Qr?t+2*Qr:t)};function mt(n,e){if(b.at===n&&b.t>=1)return b.ox*=.999,Promise.resolve(!0);b.glance=null;let t=gt[n],i=b.p.clone(),r=new V(...t.p),s=I0(i.x-r.x,i.z-r.z),a=b.yaw+b.ox,o=rv(P0(t),a);if(b.from={a:i,b:r,yaw:a,pitch:b.pitch+b.oy,y1:o,p1:L0(t),mid:null,d:s,fov:b.fov,f1:t.fov||0},t.hut)t.mid&&(b.from.mid=new V(...t.mid));else if(i.z<-.3!=r.z<-.3)b.from.mid=new V(.15,1.52,-.2);else if(s>1.15&&i.z>-.3){let l=i.clone().lerp(r,.5);l.x=Ar(l.x,.1,$l(i.z,r.z)>1.9?.9:.25),l.y=$l(i.y,r.y,1.5),b.from.mid=l}return b.trip++,b.dur=e||Pt(.55+s*.62,.6,t.out?3.6:3),he.sway||(b.dur=$l(b.dur,1.1)),b.t=0,b.at=n,b.ox=b.oy=b.vx=b.vy=0,b.stepped=0,b.onArrive?.(!1),new Promise(l=>b.onArrive=l)}function k0(n,e){let t=1.62/Math.max(480,innerHeight);b.ox+=n*t*b.quick,b.oy+=e*t*.8,b.vx=Pt(n*t,-.039,.039),b.looked=b.phase,b.glance?.on&&(b.glance=null)}function tt(n,e,t,i=1,r=!1){let[s,a,o]=gt[b.at].look,l=s<5,c=rv(nv(-(n-b.p.x),-(t-b.p.z)),b.yaw+b.ox)-b.yaw,h=iv(Pt((e-b.p.y)/I0(n-b.p.x,e-b.p.y,t-b.p.z),-1,1))-b.pitch;l&&(c=Pt(c,-s*.8,s*.8),h=Pt(h,-o*.8,a*.8)),b.glance={yaw:c,pitch:h,k:he.sway?i:C0(i,.7),t:l?1.2:3,on:!1,patience:2.6,quiet:r?0:i>=1.4?.4:1.6}}var D0=()=>Md()*(ee.aspect>1?.8:1),Md=()=>ee.aspect>1?60:Pt(66+(.46-ee.aspect)*60,60,74);function N0(n){let e=gt[b.at];if(b.phase+=n,b.t<1){let _=b.from;b.t=C0(1,b.t+n/b.dur);let C=yt(b.t);if(_.mid){let x=1-C;b.p.set(0,0,0).addScaledVector(_.a,x*x).addScaledVector(_.mid,2*x*C).addScaledVector(_.b,C*C)}else b.p.lerpVectors(_.a,_.b,C);let R=yt(b.t*(_.mid?1.05:1.25));if(b.yaw=Ar(_.yaw,_.y1,R),b.pitch=Ar(_.pitch,_.p1,yt(b.t*1.1-.1))-(_.d>1?.1*Es(Qr*b.t):0),b.fov=C===1?_.f1:_.fov||_.f1?Ar(_.fov||Md(),_.f1||Md(),C):0,_.d>.8){let x=$l(1,Math.round(_.d/.68)),A=b.t*x;b.bob=Es(Qr*(A%1))*.026*Es(Qr*Pt(b.t*1.15)),Math.floor(A)>b.stepped&&(b.stepped=Math.floor(A),b.onStep?.())}if(b.t===1){let x=b.onArrive;b.onArrive=null,b.bob=0,x?.(!0)}}if(b.glance&&!b.glance.on&&(!b.grab&&b.phase-b.looked>=b.glance.quiet?b.glance.on=!0:(b.glance.patience-=n)<0&&(b.glance=null)),b.glance?.on&&(b.glance.t-=n)<0&&(b.glance=null),b.glance?.on&&!b.grab){let _=b.glance,C=1-aa(-n*2.6*_.k);b.ox+=(_.yaw-b.ox)*C,b.oy+=(_.pitch-b.oy)*C,R0(_.yaw-b.ox)<.03&&(b.glance=null)}b.vx*=aa(-n*12);let[t,i,r]=e.look,s=1-aa(-n*9),a=b.t<1?b.from.p1:b.pitch,o=t<5?-r:-r-a,l=t<5?i:i-a;if(t<5&&R0(b.ox)>t&&(b.ox=Ar(b.ox,Math.sign(b.ox)*t,s)),b.oy>l&&(b.oy=Ar(b.oy,l,s)),b.oy<o&&(b.oy=Ar(b.oy,o,s)),t<5){let _=aa(-n*(b.grab?0:.9));b.ox*=_,b.oy*=_}let c=he.sway?1:0,h=b.at==="upper"?0:b.breath*c,f=b.phase,u=Es(f*1.45)*h,p=(Es(f*.61+1)*.6+Es(f*.37)*.4)*c;b.shake*=aa(-n*4.2),b.jolt*=aa(-n*7),b.roll+=(b.rollTo-b.roll)*(1-aa(-n*3));let d=b.shake*c,y=b.yaw+b.ox+.0065*p+d*.02*Es(f*47),m=b.pitch+b.oy+.0042*u+d*.024*Es(f*53)-b.jolt*.03*c;ee.position.copy(b.p).add(b.extra),ee.position.y+=.0042*u-b.bob*c+d*.006*Es(f*61),ee.position.x+=.004*p+Es(Qr*b.stepped)*b.bob*c,ee.rotation.set(m,y,b.roll*c+.004*p-b.vx*.22*c,"YXZ");let g=(b.fov||Md())*(ee.aspect>1?.8:1),w=b.at==="draw"&&!b.drawn?yt((b.t-.23)/.69):0;b.drawZoom=Ar(b.drawZoom||0,w,1-aa(-n*8)),g=Ar(g,Pt(360/Qr*Math.atan(innerHeight*335e-6),15,46),b.drawZoom),b.scanZoom=(b.scanZoom||0)+((b.at==="field"||b.at==="choice"?1:0)-(b.scanZoom||0))*(1-aa(-n*5));let I=360/Qr*Math.atan(.405/ee.aspect);g+=$l(0,I-g)*b.scanZoom,R0(ee.fov-g)>.01&&(ee.fov=g,ee.updateProjectionMatrix()),ee.updateMatrixWorld(),Ue.eye.value.copy(ee.position)}function Qt(n){let e=gt[n];b.trip++,b.looked=-9,b.at=n,b.t=1,b.p.set(...e.p),b.yaw=P0(e),b.pitch=L0(e),b.ox=b.oy=b.vx=b.vy=b.bob=0,b.drawn=!1,b.drawZoom=b.scanZoom=0,b.grab=!1,b.fov=e.fov||0,b.roll=b.rollTo=0,b.glance=null,b.onArrive=null,b.extra.set(0,0,0)}var St={mesh:null,on:!1,k:0,pose:"relax",from:"relax",blend:1,target:null,pos:new V(0,.4,1),q:new Ut,tips:{},tap:0},ar,Is,za;async function av(){let n=new Uint8Array(await(await Tr("assets/hand.bin.gz")).arrayBuffer());n[0]===31&&(n=gd(n));let e=n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength),t=new DataView(e).getUint32(0,!0);za=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t)));let i=za.n,r,s=4+t;r=new Uint16Array(e,s+Math.ceil(za.poses.length*i*6/4)*4+i*4,za.tri*3),ar={},Is={},za.poses.forEach((l,c)=>{let h=new Int16Array(e,s+c*i*6,i*3),f=new Float32Array(i*3),u=new Float32Array(i*3);for(let p=0;p<i*3;p++)f[p]=h[p]/32767*za.scale;for(let p=0;p<r.length;p+=3){let d=r[p]*3,y=r[p+1]*3,m=r[p+2]*3,g=f[y]-f[d],w=f[y+1]-f[d+1],I=f[y+2]-f[d+2],_=f[m]-f[d],C=f[m+1]-f[d+1],R=f[m+2]-f[d+2],x=w*R-I*C,A=I*_-g*R,F=g*C-w*_;for(let k of[d,y,m])u[k]+=x,u[k+1]+=A,u[k+2]+=F}for(let p=0;p<i*3;p+=3){let d=Math.hypot(u[p],u[p+1],u[p+2])||1;u[p]/=d,u[p+1]/=d,u[p+2]/=d}ar[l]=f,Is[l]=u});let a=new Uint8Array(e,s+Math.ceil(za.poses.length*i*6/4)*4,i*4);[a,r]=VA(a,r),i=a.length/4;let o=ei(ar.relax.slice(),Is.relax.slice(),new Float32Array(i*2),a,r);St.mesh=new He(o,vn({vcol:!0,live:1,probe:[.12,.08,.3]})),St.mesh.material.defines.HAND=1,St.mesh.frustumCulled=!1,St.mesh.visible=!1,St.tips=za.tips,Ye.add(St.mesh)}function VA(n,e){let t=n.length/4,i=ar.relax,r=new Map,s=new Int32Array(t),a=new Map,o=[];for(let g=0;g<t;g++){let w=[0,1,2].map(I=>Math.round(i[g*3+I]*2e4)).join();r.has(w)||r.set(w,g),s[g]=r.get(w)}for(let g=0;g<e.length;g+=3)for(let w=0;w<3;w++){let I=e[g+w],_=e[g+(w+1)%3],C=s[I]<s[_]?s[I]+"_"+s[_]:s[_]+"_"+s[I];a.has(C)?a.set(C,null):a.set(C,[I,_])}let l=[...a.values()].filter(Boolean),c=Math.max(...l.map(([g])=>i[g*3+2]));l=l.filter(([g,w])=>i[g*3+2]>c-.065&&i[w*3+2]>c-.065);let h=[...new Set(l.flat())],f=new Map(h.map((g,w)=>[g,w])),u=St.ring=h.length,p=[[.1,1.12],[.62,1.7]],d=t+u*p.length,y=[...e];l.forEach(([g,w])=>{let I=[g,w],_=C=>C;p.forEach((C,R)=>{let x=k=>t+R*u+f.get(k),A=R?t+(R-1)*u+f.get(g):g,F=R?t+(R-1)*u+f.get(w):w;y.push(F,A,x(g),F,x(g),x(w))})});for(let g in ar){let w=new Float32Array(d*3),I=new Float32Array(d*3),_=[0,0,0];w.set(ar[g]),I.set(Is[g]);for(let C of h)for(let R=0;R<3;R++)_[R]+=ar[g][C*3+R]/u;p.forEach(([C,R],x)=>h.forEach((A,F)=>{let k=(t+x*u+F)*3;for(let O=0;O<3;O++)w[k+O]=_[O]+(ar[g][A*3+O]-_[O])*(O<2?R:0)+(O===2?C:0),I[k+O]=Is[g][A*3+O]})),ar[g]=w,Is[g]=I}let m=new Uint8Array(d*4);return m.set(n),p.forEach((g,w)=>h.forEach((I,_)=>m.set(n.subarray(I*4,I*4+4),(t+w*u+_)*4))),[m,new Uint16Array(y)]}var Ed=new V,Cs=new V,sr=new V,U0=new Rt,Po=new V,F0=new V,Td=new Ut,sv=new V;function xn(n,e,t="i"){St.mesh&&(St.pose!==e&&(HA(),St.pose=e,St.blend=0),St.target=n,St.tip=t,!St.on&&St.k<.02&&(St.k=0,St.fresh=!0),St.on=!0)}St.gripPose=()=>({p:ar.grip,n:Is.grip});St.poses=()=>({P:ar,N:Is});var Yn=()=>{St.on=!1},Ad,O0;function HA(){let n=St.mesh.geometry;Ad=n.attributes.position.array.slice(),O0=n.attributes.normal.array.slice()}function ov(n){let e=St;if(!e.mesh)return;if(e.k+=((e.on?1:0)-e.k)*(1-Math.exp(-n*(e.on?11:8))),e.tap*=Math.exp(-n*14),e.blend<1&&Ad){e.blend=Math.min(1,e.blend+n*6.5);let a=e.mesh.geometry,o=a.attributes.position.array,l=a.attributes.normal.array,c=ar[e.pose],h=Is[e.pose],f=e.blend*e.blend*(3-2*e.blend);for(let u=0;u<o.length;u++)o[u]=Ad[u]+(c[u]-Ad[u])*f,l[u]=O0[u]+(h[u]-O0[u])*f;a.attributes.position.needsUpdate=a.attributes.normal.needsUpdate=!0}if(e.mesh.visible=e.k>.015,!e.mesh.visible||!e.target)return;let t=e.target();Po.copy(t.at),sv.set(t.sx??.17,t.sy??-.4,t.sz??.1).applyMatrix4(ee.matrixWorld),t.arm?sr.copy(t.arm):sr.copy(sv).sub(Po),sr.normalize(),Cs.copy(t.up||ee.up),Cs.addScaledVector(sr,-Cs.dot(sr)).normalize(),Ed.crossVectors(Cs,sr),U0.makeBasis(Ed,Cs,sr),Td.setFromRotationMatrix(U0);let i=e.tips[e.pose][e.tip];F0.set(i[0],i[1],i[2]).applyQuaternion(Td),Po.sub(F0);let r=1-e.k;Po.addScaledVector(sr,r*.34+e.tap*.035),Po.y-=r*.16,e.fresh&&(e.pos.copy(Po),e.q.copy(Td),e.fresh=!1);let s=1-Math.exp(-n*26);e.pos.lerp(Po,s),e.q.slerp(Td,s),e.mesh.position.copy(e.pos),e.mesh.quaternion.copy(e.q)}var Rs;function Lo(n){if(!n){Rs&&(Rs.visible=!1);return}if(!Rs){let e=St.mesh.geometry.clone();e.attributes.position.array.set(ar.point),e.attributes.normal.array.set(Is.point),Rs=new He(e,St.mesh.material),Rs.frustumCulled=!1,Ye.add(Rs)}Rs.visible=!0,sr.set(-1,.27,.43).normalize(),Cs.set(0,1,.22),Cs.addScaledVector(sr,-Cs.dot(sr)).normalize(),Ed.crossVectors(Cs,sr),Rs.quaternion.setFromRotationMatrix(U0.makeBasis(Ed,Cs,sr)),Rs.position.copy(n).sub(F0.fromArray(St.tips.point.i).applyQuaternion(Rs.quaternion))}var GA={form:"form.woff2",lee:"lee.woff2",ravi:"ravi.woff2",yeo:"yeo.woff2",faizal:"faizal.woff2",stencil:"stencil.woff2"},cv=[],hv=()=>Promise.all(["photo","photo_third"].map(async(n,e)=>{cv[e]=await createImageBitmap(await Tr(`assets/${n}.jpg`))})),uv=()=>Promise.all(Object.entries(GA).map(([n,e])=>new FontFace("b"+n,`url(assets/fonts/${e})`).load().then(t=>document.fonts.add(t)).catch(()=>0))),lv=11,Mt=()=>(lv=Math.imul(lv,1664525)+1013904223>>>0)/4294967296,B0="#1b2450",WA="#3a3836",Rd="#8c2420";function ts(n,e,t="#cfc6ab",i=1){let r=document.createElement("canvas");r.width=n,r.height=e;let s=r.getContext("2d");s.fillStyle=t,s.fillRect(0,0,n,e);for(let o=0;o<46*i;o++){let l=Mt()*n,c=Mt()*e,h=(.05+Mt()*.3)*n,f=s.createRadialGradient(l,c,0,l,c,h);f.addColorStop(0,`rgba(${Mt()<.5?"96,70,36":"225,215,185"},${.05*i})`),f.addColorStop(1,"rgba(120,90,50,0)"),s.fillStyle=f,s.fillRect(0,0,n,e)}for(let o=0;o<90*i;o++)s.fillStyle=`rgba(80,55,30,${Mt()*.22})`,s.beginPath(),s.arc(Mt()*n,Mt()*e,Mt()*n*.0022,0,7),s.fill();let a=s.createLinearGradient(0,0,0,e);return a.addColorStop(0,"rgba(60,40,20,.28)"),a.addColorStop(.05,"rgba(60,40,20,0)"),a.addColorStop(.95,"rgba(60,40,20,0)"),a.addColorStop(1,"rgba(60,40,20,.2)"),s.fillStyle=a,s.fillRect(0,0,n,e),[r,s]}function ct(n,e,t,i,r,s="lee",a=B0,o=0){if(n.save(),n.translate(t,i),n.rotate(o+(s==="form"?0:(Mt()-.5)*.012)),n.fillStyle=a,n.font=`${r}px b${s},"Courier New",monospace`,s==="form")n.fillText(e,0,0);else{let l=0;for(let c of e.split(" "))n.globalAlpha=.82+Mt()*.18,n.fillText(c,l,(Mt()-.5)*r*.07),l+=n.measureText(c+" ").width}n.restore()}var Er=(n,e,t,i,r,s=2,a="rgba(40,50,60,.55)")=>{n.strokeStyle=a,n.lineWidth=s,n.beginPath(),n.moveTo(e,t),n.lineTo(i,r),n.stroke()};function fv(n,e,t,i,r=B0,s=4){n.strokeStyle=r,n.lineWidth=3,n.beginPath();for(let a=0;a<=i;a+=9)n[a?"lineTo":"moveTo"](e+a,t+Math.sin(a*.7)*9*(Mt()+.3)+(a/9%s-s/2)*2);n.stroke()}function jl(n,e,t,i=1,r=B0,s=1,a=0){n.save(),n.translate(e,t),n.rotate(a),n.scale(s,s),n.strokeStyle=r,n.lineCap="round",n.lineJoin="round",n.lineWidth=7,n.beginPath(),n.moveTo(-20,-2);let o=Math.min(1,i*2.6),l=Math.max(0,(i-.38)/.62);n.lineTo(-20+15*o,-2+20*o),l&&n.lineTo(-5+33*l,18-46*l),n.stroke(),n.restore()}function dv(n,e,t,i=1){n.save(),n.translate(e,t),n.rotate(-.35),n.globalAlpha=i;let r=n.createRadialGradient(0,0,8,0,0,50);r.addColorStop(0,"rgba(74,58,40,.50)"),r.addColorStop(.72,"rgba(74,58,40,.38)"),r.addColorStop(1,"rgba(74,58,40,0)"),n.fillStyle=r,n.beginPath(),n.ellipse(0,0,37,50,0,0,7),n.fill(),n.strokeStyle="rgba(226,214,184,.34)",n.lineWidth=2.4;for(let s=1;s<6;s++)n.beginPath(),n.ellipse(0,7,s*6.2,s*8.6,0,Math.PI*.92,Math.PI*2.08),n.stroke();n.fillStyle="rgba(27,36,80,.20)",n.beginPath(),n.ellipse(-6,26,15,26,.3,0,7),n.fill(),n.restore()}var Gi=768,Sh=1040,V0=[Gi,Sh],qA=["KUMAR S/O R.","GOH B. H.","HAFIZ B. RAHMAN","LIM T. K.","ONG J. W.","RAVI S/O CHANDRAN","TAN W. M.","WEE C. H."],oa=n=>330+n*62;function pv(n,e,t=!0){let[i,r]=ts(Gi,Sh);if(t)for(let s of[Gi*.3,Gi*.7])r.fillStyle="#191410",r.beginPath(),r.arc(s,34,15,0,7),r.fill();return ct(r,n,56,122,40,"form","#22262c"),ct(r,e,56,164,25,"form","#3b3f45"),Er(r,50,182,Gi-50,182,4),[i,r]}function mv(n=[],e=!1){let[t,i]=pv("ROLL CALL","BUNK 44    A COY    PULAU TEKONG");return ct(i,"DATE",56,232,24,"form","#3b3f45"),ct(i,e?"31 Aug 96":"30 Aug 96",134,232,36),ct(i,e?"MORNING":"NIGHT",454,232,24,"form","#3b3f45"),e||ct(i,"Sun 1 Sep: home!",316,280,32,"lee",WA),ct(i,e?"0600 h":"2230 h",582,232,36),ct(i,"S/N   RECRUIT",56,282,23,"form","#3b3f45"),ct(i,"PRESENT",596,282,23,"form","#3b3f45"),qA.forEach((r,s)=>{Er(i,50,oa(s)+18,Gi-50,oa(s)+18,1.5,"rgba(40,50,60,.35)"),ct(i,s+1+"",66,oa(s),29,"form","#22262c"),ct(i,"REC "+r,126,oa(s),29,"form","#22262c"),i.strokeStyle="rgba(40,50,60,.7)",i.lineWidth=2.5,i.strokeRect(630,oa(s)-32,40,40)}),Er(i,50,840,Gi-50,840,4),ct(i,"TOTAL",56,898,28,"form","#22262c"),ct(i,"PRESENT",300,898,28,"form","#22262c"),ct(i,"ABSENT",540,898,28,"form","#22262c"),ct(i,"8",176,902,50),ct(i,"DUTY RECRUIT",56,978,24,"form","#3b3f45"),Er(i,250,984,Gi-60,984,1.5),ct(i,"Tan W. M.",270,974,42),n.forEach((r,s)=>r&&jl(i,650,oa(s)-12)),t}function Ql(n="NIGHT LOG",e="29 AUG 96    BUNK 44"){let[t,i]=pv(n,e);for(let r=0;r<12;r++)Er(i,50,250+r*62,Gi-50,250+r*62,1.2,"rgba(60,80,110,.3)");return[t,i]}function gv(){let[n,e]=ts(Gi,Sh,"#2c3a2c",1.6);e.fillStyle="rgba(0,0,0,.22)";for(let t=0;t<2600;t++)e.fillRect(Mt()*Gi,Mt()*Sh,1+Mt()*5,1);e.fillStyle="#c9bf9f",e.fillRect(114,560,540,330),e.strokeStyle="#3a2f22",e.lineWidth=3,e.strokeRect(126,572,516,306),ct(e,"ROLL CALL BOOK",196,630,44,"form","#22262c"),ct(e,"A COY",160,700,27,"form","#3b3f45"),ct(e,"P. TEKONG",430,700,27,"form","#3b3f45"),ct(e,"From  Jul 96",160,768,40),ct(e,"To",160,836,40),e.textAlign="center",e.fillStyle="#c8bd98",e.font="700 250px bstencil,Impact,sans-serif",e.globalAlpha=.9,e.fillText("44",Gi/2,455),e.font="700 112px bstencil,Impact,sans-serif",e.fillText("BUNK",Gi/2,222),e.globalAlpha=1,e.textAlign="left",e.globalCompositeOperation="multiply";for(let t=0;t<260;t++)e.fillStyle=`rgba(30,36,26,${Mt()*.7})`,e.beginPath(),e.ellipse(Mt()*Gi,Mt()*Sh*.5,Mt()*9,Mt()*3,Mt()*3,0,7),e.fill();return e.globalCompositeOperation="source-over",n}var es=(n,e,t,i,r=1)=>{let[s,a]=ts(n,e,t,r);return i(a,n,e),s},ki={p_orders:n=>es(512,708,"#d2ccb8",(e,t)=>{ct(e,"STANDING ORDERS",60,70,43,"form","#20242a"),ct(e,"BUNK 44",176,112,34,"form","#20242a"),Er(e,34,134,t-34,134,4);let i=190;for(let r of["1. Lights out 2230 h.","2. Two recruits watch the","   phone every night.","3. Third door stays","   locked.","4. NEVER LEAVE","   YOUR BUDDY."])ct(e,r,36,i,31,"form","#262a30"),i+=60;Er(e,86,i-46,400,i-46,4,Rd)}),p_card:()=>es(512,711,"#d8d2bd",(n,e)=>{n.textAlign="center",n.font="58px bform",n.fillStyle=Rd,n.fillText("RANGE HUT",e/2,120),n.textAlign="left",Er(n,30,160,e-30,160,4),["ONE WIRE.","RINGS HERE ONLY.","","IF IT RINGS,","SOMEBODY IS HURT."].forEach((t,i)=>ct(n,t,40,250+i*66,42,"form","#22262c")),ct(n,"Tonight: Tan + Ravi",38,640,46,"lee","#1b2450",-.02)}),p_calendar:n=>es(400,600,"#ddd6c2",(e,t)=>{e.fillStyle="#7d1f1b",e.fillRect(0,0,t,96),e.fillStyle="#e8dcbc",e.font="44px bform",e.textAlign="center",e.fillText(n?"DECEMBER 1998":"AUGUST 1996",t/2,66),e.fillStyle="#1d1d1d",e.font="250px bform",e.fillText(n?"11":"30",t/2,350),e.font="44px bform",e.fillText("FRIDAY",t/2,430),e.fillStyle=Rd,e.font="38px serif",n||e.fillText("\u4E03\u6708\u5341\u4E03",t/2,510),e.textAlign="left"}),p_nameRavi:()=>Id("REC RAVI"),p_nameLee:()=>Id("REC TAN W M"),p_bunk1:()=>Id("TAN"),p_bunk2:()=>Id("RAVI"),p_torch:()=>es(384,82,"#b9ae8c",n=>ct(n,"RAVI C.  4 PLT",40,56,44,"ravi","#15151a")),p_bag:()=>es(380,96,"#b7b19a",n=>{n.font="700 58px bstencil",n.fillStyle="#1c1e1a",n.textAlign="center",n.fillText("RAVI  4 PLT",190,68)},.6),p_44:()=>Cd(44),p_out42:()=>Cd(42),p_out43:()=>Cd(43),p_out44:()=>Cd(44),p_str42:()=>z0(42,"7","1"),p_str43:()=>z0(43,"8","-"),p_str44:()=>z0(44,"8","-"),p_note:()=>es(512,512,"#cfc7ac",(n,e)=>{ct(n,"BOOK-OUT",40,66,46,"form","#22262c"),ct(n,"A COY  BUNK 44",40,104,25,"form","#3b3f45"),Er(n,30,122,e-30,122,4);for(let[t,i,r]of[["REC","Ravi S/O C.",176],["OUT","Sat 31 Aug",246],["BACK","Sun 1 Sep",316],["FIT?","Yes",386]])ct(n,t,40,r,29,"form","#3b3f45"),ct(n,i,158,r,44,"ravi","#1c2a5c"),Er(n,150,r+12,e-40,r+12,1.5);ct(n,"NOT FIT = NO BOOK-OUT",40,456,30,"form",Rd);for(let[t,i,r,s]of[[0,214,e,208],[262,0,256,512]])Er(n,t,i,r,s,5,"rgba(70,55,35,.30)"),Er(n,t,i+3,r,s+3,2,"rgba(255,250,230,.35)")},.8),p_birthday:n=>es(360,504,"#d7b9a8",(e,t)=>{e.fillStyle="#8d2f42";for(let i=0;i<9;i++)e.beginPath(),e.ellipse(180+Math.cos(i*.7)*74,170+Math.sin(i*.7)*74,36,22,i*.7,0,7),e.fill();e.fillStyle="#d6a044",e.beginPath(),e.arc(180,170,40,0,7),e.fill(),ct(e,"Happy Birthday",58,330,52,"ravi","#5b1f2c"),ct(e,"Amma",128,396,64,"ravi","#5b1f2c"),ct(e,"Home on Sunday. I promise.",40,440,34,"ravi","#1c2a5c"),n?ct(e,"Tan",236,488,46,"lee","#1b2450"):ct(e,"Ravi",226,488,44,"ravi","#1c2a5c")},.5),p_cig:()=>es(200,326,"#d9d6cc",(n,e,t)=>{n.fillStyle="#9b1f1f",n.fillRect(0,0,e,118),n.fillStyle="#eee7d3",n.font="700 46px bstencil",n.textAlign="center",n.fillText("SINGA",e/2,76),n.fillStyle="#22262c",n.font="26px bform",n.fillText("20 filter",e/2,180),n.fillText("2 left",e/2,290)},.5)},Cd=n=>es(256,128,"#1c231e",(e,t,i)=>{e.fillStyle="#b9ad86",e.font="700 92px bstencil",e.textAlign="center",e.fillText(n,t/2,97)},.5),z0=(n,e,t)=>es(360,460,"#171c19",(i,r)=>{i.fillStyle="#c9c2a4",i.font="700 50px bstencil",i.textAlign="center",i.fillText("BUNK "+n,r/2,70),i.textAlign="left",i.font="30px bform",[["TOTAL","8"],["PRESENT",e],["ABSENT",t]].forEach(([s,a],o)=>{let l=168+o*104;i.fillStyle="#b8b296",i.fillText(s,34,l),i.fillRect(34,l+26,r-68,2),ct(i,a,262,l+8,78,"lee","#e9e6da")}),t==="1"&&ct(i,"M.C.",40,424,30,"lee","#d8d5c8"),i.fillStyle="rgba(225,225,215,.05)";for(let s=0;s<26;s++)i.save(),i.translate(Mt()*r,100+Mt()*340),i.rotate(-.4+Mt()*.3),i.fillRect(-60,-8,120,16),i.restore()},.3),Id=n=>es(512,116,"#a9a78a",e=>{e.font="66px bform",e.fillStyle="#17191a",e.textAlign="center",e.fillText(n,256,82)},.5);function xv(){let[n,e]=ts(384,384,"#cfcbb8",.7),t=192;e.translate(t,t),e.fillStyle="#1a1a1a",e.font="46px bform",e.textAlign="center",e.textBaseline="middle";for(let i=0;i<60;i++)e.save(),e.rotate(i*Math.PI/30),e.fillRect(-1.5,-178,i%5?3:7,i%5?9:20),e.restore();for(let i=1;i<13;i++)e.fillText(i,Math.sin(i*Math.PI/6)*132,-Math.cos(i*Math.PI/6)*132+3);return n}var ko=n=>(62+n*29.5)*Math.PI/180;function yv(){let n=document.createElement("canvas");n.width=n.height=512;let e=n.getContext("2d");e.translate(256,256);let t=e.createRadialGradient(-60,-90,20,0,0,240);t.addColorStop(0,"#4b4844"),t.addColorStop(.5,"#211f1d"),t.addColorStop(1,"#100f0e"),e.fillStyle=t,e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.globalCompositeOperation="destination-out";for(let i=0;i<10;i++){let r=ko(i);e.beginPath(),e.arc(Math.cos(r)*172,-Math.sin(r)*172,39,0,7),e.fill()}e.globalCompositeOperation="source-over";for(let i=0;i<10;i++){let r=ko(i),s=Math.cos(r)*172,a=-Math.sin(r)*172;e.strokeStyle="rgba(190,180,165,.5)",e.lineWidth=4,e.beginPath(),e.arc(s,a,40,.4,2.6),e.stroke(),e.strokeStyle="rgba(0,0,0,.8)",e.beginPath(),e.arc(s,a,40,3.5,5.8),e.stroke()}return e.fillStyle="#cfc6a8",e.beginPath(),e.arc(0,0,84,0,7),e.fill(),e.fillStyle="#231f1a",e.font="34px bform",e.textAlign="center",e.fillText("BUNK",0,-10),e.font="56px bform",e.fillText("44",0,42),n}var Ps=n=>Wy(n);function H0(n){let[e,t]=ts(430,1015,n?"#33463a":"#3a4d40",1.7);t.strokeStyle="rgba(10,14,10,.55)",t.lineWidth=5;for(let[s,a]of[[70,380],[520,420]])t.strokeRect(58,s,314,a),t.strokeStyle="rgba(200,210,190,.10)",t.strokeRect(64,s+6,302,a-12),t.strokeStyle="rgba(10,14,10,.55)";for(let s=0;s<240;s++)t.fillStyle=Mt()<.5?`rgba(12,16,12,${Mt()*.35})`:`rgba(170,150,110,${Mt()*.22})`,t.fillRect(Mt()*430,Mt()*1015,1+Mt()*3,2+Mt()*26);let i=t.createLinearGradient(0,860,0,1015);i.addColorStop(0,"rgba(70,36,16,0)"),i.addColorStop(1,"rgba(70,36,16,.6)"),t.fillStyle=i,t.fillRect(0,860,430,155),t.fillStyle="rgba(8,10,8,.5)",t.fillRect(356,490,38,84),t.fillStyle="#2b2820",t.fillRect(353,486,38,84);let r=t.createRadialGradient(367,512,1,372,519,17);if(r.addColorStop(0,"#8d8366"),r.addColorStop(.5,"#544c38"),r.addColorStop(1,"#17140e"),t.fillStyle=r,t.beginPath(),t.arc(372,519,15,0,7),t.fill(),t.fillStyle="#0a0907",t.fillRect(369,546,6,13),n){t.lineCap="round";for(let l=0;l<11;l++){let c=296+l*11.5,h=598+26*Math.sin(l/10*Math.PI),f=l%2?.75:-.1;for(let[u,p,d]of[[7,"rgba(6,7,5,.65)",3],[5,"#29261f",0],[1.6,"#6d6654",-1]])t.strokeStyle=p,t.lineWidth=u,t.beginPath(),t.ellipse(c+d,h+d,9,l%2?3:5.5,f,0,7),t.stroke()}t.fillStyle="rgba(6,7,5,.6)",t.fillRect(343,640,50,46),t.strokeStyle="#1d1a14",t.lineWidth=9,t.beginPath(),t.arc(362,634,16,Math.PI,0),t.stroke(),t.strokeStyle="#6f6852",t.lineWidth=3,t.beginPath(),t.arc(361,633,16,Math.PI,0),t.stroke();let s=t.createLinearGradient(338,0,388,0);s.addColorStop(0,"#5c4d28"),s.addColorStop(.3,"#7a6737"),s.addColorStop(1,"#2f2714"),t.fillStyle=s,t.fillRect(337,634,50,44),t.fillStyle="#0b0a07",t.beginPath(),t.arc(362,653,4.5,0,7),t.fill(),t.fillRect(360,654,4,12);let a=[[[0,60],[0,0],[26,8],[22,28],[0,32],[30,62]],[[0,62],[16,0],[32,60],[26,38],[6,40]],[[0,0],[2,62],[0,30],[28,28],[28,0],[30,62]],[[4,0],[6,62]],[[0,62],[4,0],[18,34],[34,0],[36,62]]],o=92;for(let[l,c]of a.entries()){for(let[h,f]of[[7,"rgba(8,10,8,.7)"],[3,"#9a957c"]])t.strokeStyle=f,t.lineWidth=h,t.lineJoin="bevel",t.beginPath(),c.forEach(([u,p],d)=>t[d?"lineTo":"moveTo"](o+u+(h>5?2:0),610+p+l*3)),t.stroke();o+=[46,48,46,24,40][l]}}return e}function G0(){let[n,e]=ts(256,512,"#3b2418",1.2);return e.fillStyle="rgba(0,0,0,.45)",e.fillRect(20,20,216,492),n}function vv(){let[n,e]=ts(1024,360,"#1f3a26",.8);e.fillStyle="#d9c38a",e.fillRect(0,26,1024,12),e.fillRect(0,318,1024,12),e.fillStyle="#d8d0b4",e.save(),e.translate(18,104),e.rotate(-.02),e.fillRect(0,0,330,150),ct(e,"RAVI",26,66,66,"ravi","#15151a"),ct(e,"Don\u2019t touch!",26,128,50,"ravi","#8c2420"),e.restore(),e.fillStyle="rgba(80,40,16,.35)";for(let t=0;t<120;t++)e.fillRect(Mt()*1024,Mt()<.5?Mt()*24:336+Mt()*24,3+Mt()*12,2+Mt()*5);return n}function W0(n){let[e,t]=ts(256,n?256:32,"#b9a35c",.8);if(n){t.strokeStyle="rgba(60,40,10,.5)",t.lineWidth=5;for(let i of[116,92])t.beginPath(),t.arc(128,128,i,0,7),t.stroke();t.globalCompositeOperation="destination-in",t.beginPath(),t.arc(128,128,127,0,7),t.fill()}return e}function _v(){let[n,e]=ts(256,256,"#cfc7b0",.8);for(let r=0;r<70;r++)e.fillStyle=`rgba(150,100,40,${.3+Mt()*.5})`,e.beginPath(),e.arc(Mt()*256,Mt()*256,1+Mt()*3,0,7),e.fill();let t=146,i=118;e.fillStyle="rgba(40,24,8,.5)",e.beginPath(),e.arc(t+6,i+8,47,0,7),e.fill(),e.fillStyle="#c98d3c",e.beginPath();for(let r=0;r<=40;r++){let s=r/40*6.283,a=44+3*Math.sin(s*10);e[r?"lineTo":"moveTo"](t+Math.cos(s)*a,i+Math.sin(s)*a)}e.fill(),e.fillStyle="#e3b15c",e.beginPath(),e.arc(t,i,36,0,7),e.fill(),e.fillStyle="#a4541a",e.beginPath(),e.arc(t,i,26,0,7),e.fill(),e.strokeStyle="#d9a24c",e.lineWidth=6;for(let r of[-10,8])e.beginPath(),e.moveTo(t+r-12,i-24),e.lineTo(t+r+12,i+24),e.stroke(),e.beginPath(),e.moveTo(t-24,i+r+10),e.lineTo(t+24,i+r-10),e.stroke();return e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(128,128,126,0,7),e.fill(),n}function bv(){let[n,e]=ts(512,512,"#141312",.3);return e.translate(256,256),e.fillStyle="#c9bf9f",e.beginPath(),e.arc(0,0,226,0,7),e.fill(),e.strokeStyle="#17120e",e.lineWidth=7,e.beginPath(),e.arc(0,0,200,0,7),e.stroke(),e.fillStyle="#17120e",e.textAlign="center",e.font="92px bform",e.fillText("RANGE",0,-14),e.fillText("HUT",0,84),e.globalCompositeOperation="destination-in",e.beginPath(),e.arc(0,0,231,0,7),e.fill(),n}function wv(){let n=document.createElement("canvas");n.width=n.height=8;let e=n.getContext("2d");return e.fillStyle="#b8b2a4",e.fillRect(0,0,8,8),n}function Sv(){let n=document.createElement("canvas");n.width=64,n.height=64;let e=n.getContext("2d");e.fillStyle="#b9ae90",e.fillRect(0,0,64,64);for(let t=0;t<64;t+=3)e.fillStyle=`rgba(60,45,28,${.15+Mt()*.3})`,e.fillRect(0,t,64,1);return n}function Mv(n){let[e,t]=ts(360,522,"#e4dfd0",.4),i=cv[n?1:0];i&&t.drawImage(i,18,18,324,400);let r=t.createLinearGradient(0,18,324,418);return r.addColorStop(.35,"rgba(255,255,255,0)"),r.addColorStop(.5,"rgba(255,255,255,.07)"),r.addColorStop(.62,"rgba(255,255,255,0)"),t.fillStyle=r,t.fillRect(18,18,324,400),t.strokeStyle="rgba(60,50,35,.35)",t.lineWidth=1.5,t.strokeRect(18,18,324,400),ct(t,"First book out!!",60,474,42,"ravi","#1c2a5c"),e}var K0={};z1(K0,{V:()=>q,W:()=>S,across:()=>Lh,book:()=>et,build:()=>Y0,closeBook:()=>JA,dialAt:()=>Dh,dialPoint:()=>J0,fig:()=>Oe,flip:()=>Bo,hitBox:()=>zn,holdPencil:()=>Vo,nearest:()=>kh,onPlane:()=>Ho,pagePoint:()=>Ns,pages:()=>zo,pic:()=>In,rayAt:()=>or,screen:()=>ha,track:()=>tc,update:()=>Z0});var{sin:un,cos:Wi,PI:Ui,abs:Ph,min:la,max:Rr,exp:_n,atan2:XA,hypot:Ud}=Math,q=(n,e,t)=>new V(n,e,t),S={L:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},T:{lamp:0,corr:1,moon:.9,tube:0,spill:0,amb:1},bolt:0,door:0,doorTo:0,handle:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,fanV:1,recv:0,held:!1,dial:0,ring:0,dawn:0,torch:!1,minutes:118,rattle:0,flicker:0,expo:1},In={},Th={lamp:[1,.7,.42],corr:[.8,1,.76],moon:[.42,.6,1],tube:[.88,1,.9],spill:[.86,1,.8]},et={x:1.4,z:.475,w:.236,h:.32,y:.766,sheets:[],top:0};function ui(n,e,t,i=1,r=!1){let s=ia[n],a=new He(Gt(s.w,s.h),vn({tex:Ps(e),pic:!0,live:i,probe:t,out:r}));return Zy(a,s),n==="p_dial"&&a.translateZ(.0032),Ye.add(a),In[n]=a,a}var Fd=class{constructor(e,t,i){let r=i?2:22;this.n=r,this.stiff=i,this.i=t,this.f=0,this.to=0,this.canvas=e,this.tex=Ps(e),this.mesh=new He(Gt(et.w*(i?1.04:1),et.h*(i?1.03:1),1,r),vn({tex:this.tex,pic:!0,live:1,probe:[.1,.02,.5]})),this.mesh.material.uniforms.pic.value=i?2:1,this.mesh.position.set(et.x,et.y+.013-t*.0012,et.z-et.h/2),this.mesh.frustumCulled=!1,Ye.add(this.mesh),this.bend()}bend(){let e=this.mesh.geometry.attributes,t=et.h*(this.stiff?1.03:1),i=0,r=0,s=this.n,a=t/s,o=et.w/2*(this.stiff?1.04:1),l=this.stiff?0:.012*(this.l||0);for(let c=0;c<=s;c++){let h=c/s,f=this.stiff?this.f*Ui*.985:Ui*.985*yt(Pt(this.f*1.7-.7*(1-h)))+l*h*h*3;for(let u=0;u<2;u++)e.position.setXYZ(c*2+u,u?o:-o,i+this.f*(this.i*.0024),r),e.normal.setXYZ(c*2+u,0,Wi(f),-un(f));i+=un(f)*a,r+=Wi(f)*a}e.position.needsUpdate=e.normal.needsUpdate=!0}step(e){let t=this.f<.02&&et.top===this.i?1:0;t!==(this.l||0)&&(this.l=Ph(t-(this.l||0))<.02?t:(this.l||0)+(t-(this.l||0))*(1-_n(-e*9)),this.bend()),!(this.f===this.to&&!this.held)&&(this.f=this.held?this.f+(this.to-this.f)*(1-_n(-e*30)):Ph(this.to-this.f)<.004?this.to:this.f+(this.to-this.f)*(1-_n(-e*7.5)),this.bend())}},Ns=(n,e,t=.002)=>q(et.x+(n-.5)*et.w,et.y+.013+t,et.z-et.h/2+e*et.h),Ih,ca,Rv,Cv,Uo,ks,Ah,X0,Fo;function YA(){let n=document.createElement("canvas");n.width=512,n.height=256;let e=n.getContext("2d"),t=5,i=()=>(t=t*16807%2147483647)/2147483647,r=(s,a,o,l,c=0)=>{e.beginPath(),e.ellipse(s,a,o,l,c,0,7),e.fill()};e.fillStyle="rgba(8,6,4,.80)";for(let s of[0,1]){let a=64+s*128,o=s?-1:1;r(a+3*o,76,31,50,.06*o),e.fillRect(a-21,104,42,44),r(a,192,25,34)}e.globalCompositeOperation="destination-out",e.fillStyle="rgba(0,0,0,.75)";for(let s of[0,1])for(let a=38;a<222;a+=15)(a<126||a>164)&&e.fillRect(s*128+26,a,76,5);e.clearRect(0,146,256,14),e.globalCompositeOperation="source-over",e.fillStyle="rgba(8,6,4,.66)",r(322,96,25,40,.1),r(316,190,20,28),e.fillRect(304,110,18,70),[[298,44,11],[318,36,8],[333,40,7],[345,50,6.5],[354,62,6]].forEach(([s,a,o])=>r(s,a,o,o*1.2));for(let s=0;s<60;s++)e.fillStyle=`rgba(8,6,4,${.05+i()*.14})`,e.fillRect(400+i()*78,i()*60,4+i()*16,120+i()*130);e.globalCompositeOperation="destination-out";for(let s=0;s<500;s++)e.fillStyle=`rgba(0,0,0,${i()*.6})`,r(i()*512,i()*256,1+i()*3,1+i()*3);return n}function tc(n){let e=[],t=[],i=[],r=[];n.forEach(([s,a,o,l,c=.3],h)=>{let f=s===3?.2:.125,u=Wi(l),p=un(l);for(let[d,y]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let m=d*f,g=y*c;e.push(a-m*u+g*p,.003+h*2e-5,o+m*p+g*u),t.push(0,1,0),i.push((s+.5+d*.98)/4,.5+y)}r.push(h*4,h*4+1,h*4+2,h*4,h*4+2,h*4+3)}),Fo.geometry.dispose(),Fo.geometry=ei(new Float32Array(e),new Float32Array(t),new Float32Array(i),null,new Uint16Array(r)),Fo.visible=n.length>0}function ZA(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=(r,s,a,o)=>{let l=e.createRadialGradient(r,s,0,r,s,a);l.addColorStop(0,`rgba(0,0,0,${o})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.fillRect(0,0,128,128)};t(64,78,58,.55),t(50,38,20,.8),t(78,38,20,.8),t(64,56,34,.45);let i=new He(Gt(.78,1.05),new wo({map:new Ia(n),transparent:!0,depthWrite:!1}));return i.rotation.x=-Ui/2,i.visible=!1,Ye.add(i),i}function Y0(){let n=new He(Gt(34,14),_h(1));n.position.set(0,3,13),n.rotation.y=Ui,Ye.add(n);let e=new He(Gt(150,40),_h(-1));e.position.set(0,3,-7),Ye.add(e),ui("p_orders",ki.p_orders(),[.35,.08,.4]),ui("p_card",ki.p_card(),[.25,.05,.4]),ui("p_calendar",ki.p_calendar(),[.3,.1,.4]),ui("p_44",ki.p_44(),[.05,.15,.4]),ui("p_nameRavi",ki.p_nameRavi(),[.12,.2,.4]),ui("p_nameLee",ki.p_nameLee(),[.12,.2,.4]),ui("p_bunk1",ki.p_bunk1(),[.05,.25,.4]),ui("p_bunk2",ki.p_bunk2(),[.05,.25,.4]),ui("p_torch",ki.p_torch(),[.2,.05,.4]),ui("p_cig",ki.p_cig(),[.02,.1,.2]),ui("p_clock",xv(),[.6,.2,.5]),ui("p_note",ki.p_note(),[.1,.1,.2]),ui("p_birthday",ki.p_birthday(),[.02,.08,.15]),ui("p_photo",Mv(),[.1,.1,.2]),ia.p_bag&&(ui("p_bag",ki.p_bag(),[.05,.15,.5]),te.kitbag.attach(In.p_bag),In.p_bag.rotateZ(Ui),S.bagY=te.kitbag.position.y);let t=(u,p,d)=>{let y=Gt(u,p);y.translate(0,p*.42,0);let m=new He(y,Cn("void main(){o=vec4(grade(vec3(.004)),1.);}"));return m.position.set(.2,2.79,.0445+d),Ye.add(m),m};Rv=t(.01,.058,0),Cv=t(.007,.086,6e-4);let i=(u,p,d,y)=>{te[p].attach(u),u.position.set(d,y,-.0112),u.rotation.set(0,Ui,0)};i(In.p_note,"lockRavi",-.155,.47),i(In.p_photo,"lockRavi",-.125,.28),te.lockRavi.attach(In.p_nameRavi),te.lockLee.attach(In.p_nameLee),In.p_nameRavi.position.set(-.138,.63,.0092),In.p_nameLee.position.set(-.138,.63,.0092),te.door.attach(te.bolt),te.door.attach(te.handle),te.door.attach(In.p_44),te.torch.attach(In.p_torch),S.boltX=te.bolt.position.x;let r=ui("p_dial",bv(),[.2,.04,.4]);Ih=new He(Gt(.114,.114),vn({tex:Ps(yv()),pic:!0,live:1,probe:[.2,.04,.4]})),Ih.position.z=.0022,r.add(Ih),Ah=new He(Gt(.03,.006),vn({tex:Ps(wv()),pic:!0,live:1})),Ah.position.set(Wi(-.24)*.048,un(-.24)*.048,.0034),Ah.rotation.z=-.24,r.add(Ah),Ih.visible=Ah.visible=!1,ca=new He(jA(),Cn("void main(){vec3 n=normalize(N),l=normalize(lampAt-P),v=normalize(eye-P);float d=max(0.,dot(n,l)),s=pow(max(0.,dot(n,normalize(l+v))),30.);float r=length(lampAt-P);o=vec4(grade(lamp*(d*.012+s*.12)/(r*r+.05)+corr*.006+tube*.02+vec3(.0015)),1.);}")),ca.frustumCulled=!1,Ye.add(ca);let s=new He(KA(et.w*1.04,.012,et.h*1.03),vn({tex:Ps(Sv()),pic:!0,live:1,probe:[.1,.02,.5]}));s.position.set(et.x,et.y+2e-4,et.z),Ye.add(s),et.board=s,Uo=new hn;let a=new He($A(),vn({vcol:!0,live:1}));Uo.add(a),Uo.visible=!1,Ye.add(Uo);let o=St.mesh.geometry.clone(),l=St.gripPose(),c=o.attributes.position.array,h=o.attributes.normal.array;for(let u=0;u<c.length;u+=3)c[u]=-l.p[u],c[u+1]=l.p[u+1],c[u+2]=l.p[u+2],h[u]=-l.n[u],h[u+1]=l.n[u+1],h[u+2]=l.n[u+2];let f=o.index.array;for(let u=0;u<f.length;u+=3){let p=f[u];f[u]=f[u+1],f[u+1]=p}ks=new He(o,vn({vcol:!0,live:1,probe:[.11,.07,.24]})),ks.material.defines.HAND=1,ks.frustumCulled=!1,ks.visible=!1,Ye.add(ks),S.leftHand=ks;for(let u of[42,43,44])for(let p of["p_out","p_str"]){let d=ui(p+u,ki[p+u](),u===44?[.3,.01,0]:u===43?[.01,.34,.01]:[0,.01,.34],1,!0);p+u==="p_out44"&&te.door.attach(d)}Fo=new He(Gt(.01,.01),new wo({map:new Ia(YA()),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),Fo.frustumCulled=!1,Fo.visible=!1,Ye.add(Fo),te.strayboot.visible=!1,S.home={recv:{p:te.receiver.position.clone(),q:te.receiver.quaternion.clone()},torch:{p:te.torch.position.clone(),q:te.torch.quaternion.clone()}};for(let u of["ravishape","ravioff","fig_it","fig_ravi"])te[u].visible=!1;In.p_birthday.visible=!1,X0=ZA()}function zo(n){for(let e of et.sheets)Ye.remove(e.mesh),e.mesh.geometry.dispose(),e.tex.dispose();et.top=0,et.sheets=[new Fd(gv(),0,!0),...n.map((e,t)=>new Fd(e,t+1))],et.top=0}function Bo(n){let e=et,t=e.sheets.length-1;return n>0&&e.top<t?(e.sheets[e.top].to=1,e.top++,!0):n<0&&e.top>1?(e.top--,e.sheets[e.top].to=0,!0):!1}function JA(){for(let n of et.sheets)n.to=0;et.top=0}function KA(n,e,t){let i=Gt(1,1),r=[],s=[],a=[],o=[];return[[[0,0,t/2],[n,0,0],[0,e,0],[0,0,1]],[[0,e/2,0],[n,0,0],[0,0,-t],[0,1,0]],[[-n/2,0,0],[0,0,t],[0,e,0],[-1,0,0]],[[n/2,0,0],[0,0,-t],[0,e,0],[1,0,0]]].forEach(([c,h,f,u],p)=>{for(let[d,y]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(c[0]+h[0]*d+f[0]*y,c[1]+h[1]*d+f[1]*y,c[2]+h[2]*d+f[2]*y),s.push(...u),a.push(d+.5,y+.5);o.push(p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3)}),ei(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function $A(){let n=[[0,0,[20,18,18]],[8e-4,.003,[20,18,18]],[.0036,.017,[190,140,80]],[.0037,.0171,[170,96,14]],[.0037,.148,[170,96,14]],[.004,.1481,[150,140,120]],[.004,.158,[150,140,120]],[.0036,.1581,[170,70,66]],[.0034,.168,[180,80,74]],[0,.1695,[180,80,74]]],e=[],t=[],i=[],r=[],s=8;return n.forEach(([a,o,l],c)=>{for(let h=0;h<s;h++){let f=h/s*2*Ui;if(e.push(a*Wi(f),o,a*un(f)),t.push(Wi(f),0,un(f)),i.push(...l.map(u=>(u/255)**2*255),255),c){let u=(c-1)*s+h,p=(c-1)*s+(h+1)%s;r.push(u,u+s,p,p,u+s,p+s)}}}),ei(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r))}var No=300,Ni=5;function jA(){let n=[];for(let e=0;e<No-1;e++)for(let t=0;t<Ni;t++){let i=e*Ni+t,r=e*Ni+(t+1)%Ni;n.push(i,i+Ni,r,r,i+Ni,r+Ni)}return ei(new Float32Array(No*Ni*3),new Float32Array(No*Ni*3),new Float32Array(No*Ni*2),new Uint8Array(No*Ni*4),new Uint16Array(n))}var Pd=q(),Ld=q(),Eh=q(),kd=q(),Tv=q(),Rh=q(),Dd=q(),Nd=q(),q0=q(),Do=q();function QA(){Pd.set(1.625+.235*yt(S.recv),.778,.19+.05*S.recv),Ld.set(-.098,-.03,0).applyQuaternion(te.receiver.quaternion).add(te.receiver.position);let n=Pd.distanceTo(Ld);Eh.addVectors(Pd,Ld).multiplyScalar(.5),Eh.y-=Rr(.02,.42-n*.5),Eh.z-=.02,Eh.x-=.16-.26*S.recv;let e=ca.geometry.attributes.position,t=ca.geometry.attributes.normal,i=(a,o)=>o.set(0,0,0).addScaledVector(Pd,(1-a)*(1-a)).addScaledVector(Eh,2*a*(1-a)).addScaledVector(Ld,a*a),r=.0068,s=40;for(let a=0;a<No;a++){let o=a/(No-1);i(o,kd),i(la(1,o+.01),Tv),Dd.subVectors(Tv,i(Rr(0,o-.01),Rh)).normalize(),Nd.set(0,0,1).cross(Dd).normalize(),q0.crossVectors(Dd,Nd);let l=o*s*2*Ui,c=r*yt(o*14)*yt((1-o)*14);kd.y=Rr(kd.y,.7725),Rh.copy(kd).addScaledVector(Nd,Wi(l)*c).addScaledVector(q0,un(l)*c);for(let h=0;h<Ni;h++){let f=h/Ni*2*Ui;Do.set(0,0,0).addScaledVector(Nd,Wi(l)*Wi(f)).addScaledVector(q0,un(l)*Wi(f)).addScaledVector(Dd,un(f)),e.setXYZ(a*Ni+h,Rh.x+Do.x*.0021,Rh.y+Do.y*.0021,Rh.z+Do.z*.0021),t.setXYZ(a*Ni+h,Do.x,Do.y,Do.z)}}e.needsUpdate=t.needsUpdate=!0}var Ch=new Ut,ns=q(),Iv=new Rt,Ds=q(),Oo=q(),ec=q(),e5=(n,e,t,i)=>(Ds.copy(e).normalize(),Oo.copy(t).addScaledVector(Ds,-t.dot(Ds)).normalize(),ec.crossVectors(Ds,Oo),n.setFromRotationMatrix(Iv.makeBasis(Ds,Oo,ec))),Oe={it:{on:!1,x:0,z:-1,yaw:0},ravi:{on:!1,x:0,z:-1,yaw:0}},Di=0,Ls={hold:0,k:0,tube:1};function t5(n){let e=S.flash||0;S.flash=e*_n(-n*7),Ls.hold=Rr(e,Ls.hold*_n(-n*1.9));let t=la(Ls.hold,1.4)*.34;return Ls.k+=(t-Ls.k)*(1-_n(-n*(t>Ls.k?5:2))),Ls.tube+=((S.tubeF??1)-Ls.tube)*(1-_n(-n*3)),Ue.flash.value=he.sway?e:Ls.k}function Z0(n,e){Di+=n,Ue.time.value=Di;for(let x in S.L)S.L[x]+=(S.T[x]-S.L[x])*(1-_n(-n*(x==="spill"?9:5)));let t=S.L,i=1-.05*(un(Di*31)>.93?1:0)-.02*un(Di*7.3),r=S.flicker>0?he.sway?un(Di*43)+un(Di*71)>.1?1:.12:.6:1;S.flicker=Rr(0,S.flicker-n),Ue.lamp.value.set(...Th.lamp).multiplyScalar(t.lamp*(1+.012*un(Di*13))*r),Ue.corr.value.set(...Th.corr).lerp(ns.set(1,.8,.58),S.dawn).multiplyScalar(t.corr*i*(S.corrF??1)*(S.dip>0?.03:1)),S.dip=Rr(0,(S.dip||0)-n);let s=t5(n);Ue.moon.value.set(...Th.moon).lerp(ns.set(1,.93,.82),S.dawn).multiplyScalar(t.moon+s*(S.hut?.25:5)),Ue.tube.value.set(...Th.tube).multiplyScalar(t.tube*(he.sway?S.tubeF??1:Ls.tube)),Ue.spill.value.set(...Th.spill).multiplyScalar(t.spill*i),Ue.amb.value.set(.01,.013,.019).multiplyScalar(t.amb).addScaledVector(Ue.moon.value,.012),Ue.dawn.value=S.dawn,Ue.away.value.set(Rr(0,t.corr)*i*(S.midF??1)*(S.dip>0?.03:1),Rr(0,t.corr)*i*(S.farF??1)*(S.dip>0?.03:1),yt(Ph(S.door)/1.2)),Ue.gap.value=t.corr*.95*i*(1-yt(S.door*3));let a=-un(ee.rotation.y)*Wi(ee.rotation.x),o=-Wi(ee.rotation.y)*Wi(ee.rotation.x),l=1.35-ee.position.x,c=.25-ee.position.z,h=Ud(l,c),f=yt(((a*l+o*c)/h-.35)/.5)*yt((3.2-h)/2)*la(1,t.lamp);f=Rr(f,yt(-ee.rotation.x*1.4-.5)*(h<1?1:0),la(1,t.tube),la(1,t.spill*1.4)*(b.at==="open"?.85:.7),S.torch&&S.torchOn?.55:0),ee.position.z<-.1&&(f=.3+.55*la(1,ee.position.x>-3.6?S.corrF??1:ee.position.x>-9?S.midF??1:S.farF??1));let u=S.hut?S.hut*S.expo:S.expo*Ar(4.1,1,f)*(!S.torch&&["lockRavi","lockLee","low"].includes(b.at)?1.7:1);Ue.expo.value+=(u-Ue.expo.value)*(1-_n(-n*(u<Ue.expo.value?4:1.3))),S.door+=(S.doorTo-S.door)*(1-_n(-n*3.4)),S.rattle*=_n(-n*7),te.door.material?.uniforms&&(te.door.material.uniforms.gain.value=Ar(1,.26,yt(Ph(S.door)/1.2))),te.door.rotation.y=S.door+S.rattle*.012*un(Di*58),te.bolt.position.x=S.boltX+S.bolt*.083+S.rattle*.002*un(Di*77),te.bolt.rotation.x=-S.boltTurn||0,te.handle.rotation.z=-S.handle*.62-S.rattle*.03*un(Di*49);for(let x of["lockRavi","lockLee"])S[x]+=(S[x+"To"]-S[x])*(1-_n(-n*5)),te[x].rotation.y=S[x];S.fanV+=(S.fan-S.fanV)*(1-_n(-n*.7)),S.fanA=(S.fanA||0)+n*4.4*S.fanV,te.fan0.rotation.y=S.fanA,te.fan1.rotation.y=-S.fanA*.93+1;let p=S.home.recv,d=te.receiver;S.recv+=((S.held?1:0)-S.recv)*(1-_n(-n*7));let y=yt(S.recv),m=ee.aspect>1,g=b.at==="dial"?.022:0;if(ns.set((m?.125:.07)+g,-.047-g,-.128).applyMatrix4(ee.matrixWorld),e5(Ch,Ds.set(-.2,-.62,-.74).transformDirection(ee.matrixWorld).clone(),Oo.set(.85,-.42,.1).transformDirection(ee.matrixWorld).clone()),d.position.lerpVectors(p.p,ns,y),d.position.y+=un(y*Ui)*.05,d.quaternion.slerpQuaternions(p.q,Ch,y),S.ring&&!S.held&&(d.position.y+=Ph(un(Di*95))*.0016*S.ring,d.rotation.z+=un(Di*88)*.006*S.ring),d.material.uniforms.live.value=y,d.material.uniforms.probe.value.set(.15,.08,.3),S.held){let x=ns.set(0,0,-1).transformDirection(ee.matrixWorld);ca.visible=(1.72-ee.position.x)*x.x+(.87-ee.position.y)*x.y+(.26-ee.position.z)*x.z>.62*Ud(1.72-ee.position.x,.87-ee.position.y,.26-ee.position.z)}else ca.visible=!0;(y>.002||S.ring||!ca.done)&&(QA(),ca.done=y<=.002&&!S.ring),In.p_dial.material.uniforms.live.value=1,Ih.rotation.z=-S.dial;for(let x of et.sheets)x.step(n);Cv.rotation.z=-S.minutes/60*2*Ui,Rv.rotation.z=-S.minutes/720*2*Ui;let w=te.torch,I=S.home.torch;S.torchK=(S.torchK||0)+((S.torch?1:0)-(S.torchK||0))*(1-_n(-n*6));let _=yt(S.torchK);S.low=(S.low||0)+((["desk","book","dial","gap"].includes(b.at)||S.stow?1:0)-(S.low||0))*(1-_n(-n*5)),ns.set((m?-.21:-.098)-.06*S.low,-.158-.17*S.low+.01*un(Di*1.4),-.335).applyMatrix4(ee.matrixWorld);let C=Oo.set(.02,.1,-1).transformDirection(ee.matrixWorld).clone();if(S.pointK=(S.pointK||0)+((S.point?1:0)-(S.pointK||0))*(1-_n(-n*3)),S.point&&(S.pointAt||=S.point.clone()).lerp(S.point,1-_n(-n*5)),S.pointK>.002&&S.pointAt){let x=S.pointAt.clone().sub(ns).normalize();C.lerp(x,S.pointK*yt((C.dot(x)-.55)/.3)).normalize()}if(S.aim||=C.clone(),S.aim.lerp(C,1-_n(-n*9)).normalize(),ec.copy(S.aim),Ds.set(0,1,0).cross(ec).normalize(),Oo.crossVectors(ec,Ds),Ch.setFromRotationMatrix(Iv.makeBasis(Ds,Oo,ec)),_>.001){let x=S.torchFix||=i5();Ch.multiply(x),w.position.lerpVectors(I.p,ns,_),w.quaternion.slerpQuaternions(I.q,Ch,_)}if(w.material.uniforms.live.value=_,w.material.uniforms.probe.value.set(.04,.03,.12),Ue.torch.value+=((S.torch&&S.torchOn?1.25*(1-.75*S.low):0)*(S.torchF??1)-Ue.torch.value)*(1-_n(-n*22)),S.torchSelf&&!S.torch)Ue.torch.value+=(.9*(S.torchF??1)-Ue.torch.value)*(1-_n(-n*30)),Ue.torchAt.value.set(1.93,.83,.6),Ue.torchTo.value.set(-.02,-.015,1).normalize();else if(S.beam){let x=S.beam;x.now=(x.now||0)+(x.k-(x.now||0))*(1-_n(-n*16)),Ue.torch.value=x.now*(.95+.05*un(Di*23)),(x.cur||=x.to.clone()).lerp(x.to,1-_n(-n*(x.speed||5))),Ue.torchAt.value.copy(x.at),Ue.torchTo.value.copy(x.cur).sub(x.at).normalize()}else{Ue.torchTo.value.copy(S.aim);let x=S.pointK>.002?S.pointK*Math.max(S.near||0,yt((.62-S.pointAt.distanceTo(ee.position))/.16)):0;Ue.torchAt.value.copy(ns.set(-.1-.05*x,-.09+.16*x,-.34+.36*x).applyMatrix4(ee.matrixWorld)),x>.01&&(Ue.torch.value*=1-.5*x,Ue.torchTo.value.copy(S.pointAt).sub(Ue.torchAt.value).normalize())}ks.visible=_>.5,ks.visible&&(ks.position.set((m?-.245:-.128)-.06*S.low,-.222-.17*S.low+.01*un(Di*1.4),-.215).applyMatrix4(ee.matrixWorld),ks.quaternion.copy(ee.quaternion).multiply(n5));let R=Oe.it.on?Oe.it:Oe.ravi.on?Oe.ravi:null;!R&&S.sgt?.on&&(R=S.sgt),X0.visible=!!R&&R.z>-2,R&&X0.position.set(R.x,.006,R.z+(R===S.sgt?0:S.foot??.27));for(let x in Oe){let A=Oe[x],F=te["fig_"+x];F.visible=A.on,A.on&&(F.position.set(A.x,A.y||0,A.z),F.rotation.set(A.rx||0,A.yaw,A.rz||0),F.material.uniforms.probe.value.set(A.lit??1.1,.06,A.warm||0),F.material.uniforms.gain.value=A.gain??(x==="it"?.07:.5))}}var n5=new Ut().setFromAxisAngle(q(1,0,0),.38).multiply(new Ut().setFromAxisAngle(q(0,0,1),.95)).multiply(new Ut().setFromAxisAngle(q(0,1,0),-.22));function i5(){return new Ut().setFromAxisAngle(q(0,1,0),34*Ui/180).multiply(new Ut().setFromAxisAngle(q(1,0,0),Ui/2)).invert()}function Vo(n,e,t=!0){Uo.visible=t,n&&(Uo.position.copy(n),Uo.quaternion.setFromUnitVectors(ns.set(0,1,0),Ds.copy(e).normalize()))}var Av=new th,Ev=new Et,h6=q();function or(n,e){return Ev.set(n/innerWidth*2-1,1-e/innerHeight*2),Av.setFromCamera(Ev,ee),Av.ray}function Ho(n,e,t){let i="xyz"[e],r=(t-n.origin[i])/n.direction[i];return r>0?n.at(r,q()):null}function zn(n,[e,t,i,r,s,a]){let o=0,l=99;for(let[c,h,f,u]of[[n.origin.x,n.direction.x,e,r],[n.origin.y,n.direction.y,t,s],[n.origin.z,n.direction.z,i,a]]){let p=1/(h||1e-9),d=(f-u/2-c)*p,y=(f+u/2-c)*p;if(d>y&&([d,y]=[y,d]),o=Rr(o,d),l=la(l,y),o>l)return null}return o}function ha(n){let e=n.clone().project(ee);return{x:(e.x+1)/2*innerWidth,y:(1-e.y)/2*innerHeight,front:e.z<1}}var Lh=(n,e)=>e*innerHeight/(2*Math.tan(ee.fov*Ui/360)*Rr(.05,n.distanceTo(ee.position)));function kh(n,e,t){let i=t.map(ha),r=1/0;for(let s=0;s<i.length;s++){let a=i[s],o=i[s+1]||a,l=o.x-a.x,c=o.y-a.y,h=l*l+c*c,f=h?Rr(0,la(1,((n-a.x)*l+(e-a.y)*c)/h)):0;a.front&&o.front&&(r=la(r,Ud(n-a.x-l*f,e-a.y-c*f)))}return r}function Dh(n,e,t=or(n,e)){let i=In.p_dial,r=q(0,0,1).applyQuaternion(i.quaternion),s=ns.copy(i.position).sub(t.origin).dot(r)/t.direction.dot(r),a=t.at(s,q()),o=a.clone().sub(i.position).applyQuaternion(i.quaternion.clone().invert());return{a:XA(o.y,o.x),r:Ud(o.x,o.y),p:a}}var J0=(n,e)=>{let t=ko(n)-e;return q(Wi(t)*.0383,un(t)*.0383,.004).applyQuaternion(In.p_dial.quaternion).add(In.p_dial.position)};var nc=[],le={now:0},N=n=>new Promise(e=>nc.push({at:le.now+n,ok:e})),Ze=(n,e=1/0)=>new Promise(t=>nc.push({test:n,at:le.now+e,ok:t}));function Pv(n){le.now+=n;let e=nc;nc=[];for(let t of e)t.test?.()?t.ok(!0):le.now>=t.at?t.ok(!1):nc.push(t)}var Lv=()=>{nc=[]};var $0={h_light:[0,.1,2.118],y_phone:[0,2.378,1.597],h_phone:[0,4.136,5.518],y_gun:[0,9.813,1.888],h_stupid:[0,11.861,1.994],h_thanks:[0,14.015,.997],h_sunday:[0,15.172,3.945],h_door:[0,19.277,2.733],y_dont:[0,22.17,.999],h_last:[0,23.329,7.5],y_then:[0,30.989,.674],h_found:[0,31.824,5.31],y_look:[0,37.294,2.3],h_look:[0,39.754,5.091],h_face:[0,45.005,4.278],y_who:[0,49.443,1.783],h_batch:[0,51.386,1.043],y_third:[0,52.588,1.507],h_third:[0,54.255,2.926],y_shut:[0,57.341,1.547],y_people:[0,59.047,1.695],h_where:[0,60.902,1.944],y_plank:[0,63.006,4.064],h_twenty:[0,67.23,4.612],y_first:[0,72.002,2.625],h_first:[0,74.787,.977],y_you:[0,75.924,.7],h_draw:[0,76.785,3.832],h_lucky:[0,80.776,.876],s_run:[0,81.812,2.742],h_lee1:[0,84.714,.612],h_lee2:[0,85.486,.812],s_count:[0,86.458,1.434],s_here:[0,88.051,2.113],y_here:[0,90.325,1.413],s_eight:[0,91.897,1.673],s_tan:[0,93.731,.619],s_lim:[0,94.51,.624],s_wee:[0,95.294,.503],s_hafiz:[0,95.957,.735],s_kumar:[0,96.852,.752],s_goh:[0,97.764,.622],s_lee:[0,98.546,.62],s_ravi:[0,99.326,.641],s_ravi2:[0,100.127,.733],r_tan:[0,101.02,.869],r_lim:[0,102.049,.96],r_wee:[0,103.169,.777],r_hafiz:[0,104.106,.755],r_kumar:[0,105.021,1.077],r_goh:[0,106.258,1.403],present:[0,107.821,1.291],r_ravi:[0,109.272,1.048],s_correct:[0,110.48,.95],s_watch:[0,111.59,2.827],y_heard:[0,114.577,3.192],i_relax:[0,117.929,1.324],y_scold:[0,119.413,1.618],i_thanks:[0,121.191,1.118],i_looking:[0,122.469,1.154],i_keep:[0,123.783,1.749],y_tart:[0,125.692,1.513],i_tart:[0,127.364,2.439],y_shoulder:[0,129.963,1.587],i_pain:[0,131.71,.638],i_eyes:[0,132.508,.966],i_fell:[0,133.634,1.312],i_touch:[0,135.106,1.155],i_take:[0,136.421,1.604],i_every:[0,138.185,2.53],y_whowas:[0,140.875,.957],i_wrong:[0,141.992,.902],i_wrong2:[0,143.054,2.279],y_bunk:[0,145.493,1.353],p_lee:[0,147.006,4.704],p_leg:[0,151.87,4.443],i_who:[0,156.473,.878],y_hes:[0,157.512,1.445],i_dont:[0,159.116,1.305],y_why:[0,160.582,.668],i_forgot:[0,161.41,7.5],p_who:[0,169.069,.808],p_voice:[0,170.037,1.891],p_notme:[0,172.089,1.319],i_good:[0,173.568,1.827],q_sun:[0,175.555,1.723],p_sun:[0,177.438,2.084],i_sun:[0,179.682,2.71],q_gun:[0,182.552,1.676],p_gun:[0,184.387,.529],i_gun:[0,185.076,2.322],q_plank:[0,187.559,1.591],p_plank:[0,189.309,2.084],i_plank:[0,191.553,4.026],q_sho:[0,195.739,1.078],p_sho:[0,196.977,.783],i_sho:[0,197.92,.697],y_sho:[0,198.777,1.282],i_sho2:[0,200.219,2.897],q_tart:[0,203.276,1.614],p_tart:[0,205.05,2.386],i_tart2:[0,207.596,1.027],y_tart2:[0,208.783,1.594],i_tart3:[0,210.536,2.795],q_match:[0,213.491,1.257],i_match:[0,214.908,2.757],p_match:[0,217.825,1.113],p_long:[0,219.098,.926],y_cannot:[0,220.184,2.58],p_both:[0,222.924,7.22],y_both:[0,230.305,2.076],i_how:[0,232.541,1.328],y_how:[0,234.028,1.504],i_please:[0,235.692,3.747],p_nomore:[0,239.6,2.798],p_listen:[0,242.557,1.783],i_listen:[0,244.5,1.899],p_down:[0,246.559,1.118],i_down:[0,247.837,1.176],p_still:[0,249.173,1.745],i_sleep:[0,251.078,1.052],p_weak:[0,252.29,2.136],p_weak2:[0,254.586,3.972],p_let1:[0,258.719,4.479],p_let2:[0,263.358,5.115],y_wake:[0,268.633,6.328],t_who:[0,275.121,1.816],p_tell:[0,277.097,3.234],y_said:[0,280.491,4.403],p_lee3:[0,285.054,.74],y_what:[0,285.954,.669],p_story:[0,286.783,2.082],p_rahim:[0,289.024,1.852],y_ravi:[0,291.036,1.178],s_medic:[0,292.374,3.872],s_who:[0,296.407,.938],i_nobody:[0,297.505,2.922],s_first:[0,300.586,3.69],y_said2:[0,304.436,2.929],y_nothere:[0,307.525,2.223],a_came:[0,309.908,2.643],a_out:[0,312.712,3.011],a_nobody:[0,315.883,1.725],s_rahim:[0,317.768,.919],s_know:[0,318.847,2.245],s_wait:[0,321.253,1.824],s_stay:[0,323.237,3.819],m_eat:[0,327.215,2.31],y_wash:[0,329.685,1.518],m_wah:[0,331.363,2.371],y_promise:[0,333.894,1.554],m_quiet:[0,335.608,3.467],m_nice:[0,339.235,2.084],i_cooking:[0,341.479,2.623],s_opened:[0,344.262,5.717],s_died:[0,350.139,2.783],s_counted:[0,353.082,2.884],s_call:[0,356.126,2.027],s_go:[0,358.313,3.107],z_talk:[0,361.58,1.729],z_stay:[0,363.47,2.264],z_late:[0,365.894,1.672],s_back:[0,367.726,.961],s_where:[0,368.847,1.19],y_call:[0,370.198,.714],r_slow:[0,371.072,1.453],y_sorry:[0,372.685,4.239],r_later:[0,377.084,1.859],s_there:[0,379.103,1.681],y_sure:[0,380.944,1.503],y_broke:[0,382.607,1.387],r_carry:[0,384.155,5.018],d_hold:[0,389.333,1.972],d_lift:[0,391.465,2.361],r_plates:[0,393.986,2.837],s_eh:[0,396.984,.583],s_together:[0,397.727,1.876],y_hosp:[0,399.763,1.707],s_seven:[0,401.63,3.736],s_rec:[0,405.526,1.342],s_rec2:[0,407.028,1.544],a_here:[0,408.733,1.681],s_nine:[0,410.574,5.846],s_bed:[0,416.579,5.866],s_batch:[0,422.605,3.938],s_sorry:[0,426.703,1.218],a_home:[0,428.081,1.783],s_can:[0,430.024,.634],s_shout:[0,430.818,6.099],y_sorry2:[0,437.077,1.361],r_stupid:[0,438.597,1.075],jeep:[0,439.832,4.2],pick:[1,.1,.88],knockold:[1,1.14,.3],slide:[1,1.6,1.2],ring:[1,2.96,1.63],bed:[1,4.75,1.3],bed2:[1,6.21,1],blanket:[1,7.37,1.1],bolt_clack:[1,8.63,.4],bolt_creep:[1,9.19,1.7],bolt_move:[1,11.05,.55],boot0:[1,11.76,.42],boot1:[1,12.34,.42],boot2:[1,12.92,.42],buzz:[1,13.5,.6],clack:[1,14.26,.35],cloth:[1,14.77,.4],cover:[1,15.33,.8],crackle:[1,16.29,2],door_open:[1,18.45,1.9],drag:[1,20.51,.75],drip:[1,21.42,.12],fall:[1,21.7,2.1],fizz:[1,23.96,.5],flare:[1,24.62,1.5],grip:[1,26.28,.22],heart:[1,26.66,.6],knock0:[1,27.42,.34],knock1:[1,27.92,.34],knock2:[1,28.42,.34],knock_me:[1,28.92,.34],koel:[1,29.42,7.2],latch:[1,36.78,.5],locker_open:[1,37.44,1.3],locker_shut:[1,38.9,1.1],mud0:[1,40.16,.34],mud1:[1,40.66,.34],mud2:[1,41.16,.34],page:[1,41.66,.62],ping:[1,42.44,1.2],puff:[1,43.8,1.3],ratchet:[1,45.26,.05],rattle:[1,45.47,1.1],rub:[1,46.73,.24],sleep0:[1,47.13,4.1],sleep1:[1,51.39,4.9],sleep2:[1,56.45,3.6],step0:[1,60.21,.2],step1:[1,60.57,.2],strike:[1,60.93,.24],tap:[1,61.33,.12],thump:[1,61.61,.8],thunder0:[1,62.57,6],thunder1:[1,68.73,5.2],tick:[1,74.09,.4],torch:[1,74.65,.12],whistle:[1,74.93,2.2],write:[1,77.29,.9],doorold:[1,78.35,1.23],sandal:[1,79.74,.42],gasp:[1,80.32,2.6],wet0:[2,.1,.62],wet1:[2,.88,.62],wet2:[2,1.66,.62],wet3:[2,2.44,.62],my0:[2,3.22,.4],my1:[2,3.78,.4],my2:[2,4.34,.4],my3:[2,4.9,.4],inhale:[2,5.46,1.649],lid_off:[2,7.269,.62],lid_on:[2,8.049,.8],handle:[2,9.009,1.1],third:[2,10.269,3.4],sag:[2,13.829,1.4],water:[2,15.389,10.94],drip0:[2,26.489,.304],drip1:[2,26.953,.304],drip2:[2,27.418,.304],drip3:[2,27.882,.304]};var Le,ua,Uh,zd,Bd,ic,Vd,fa,qo,rc,j0,Fi={},Fh={},Od=new Set,Mn={ready:!1,vol:1,muffle:0,inside:0},Q0={},r5=["voice","fx","lift"],kv=["voice","fx","lift","rain","air","night","fan","dread","zinc","rooms"],s5={rain(){Ba("rain",.19,{at:[0,2,9]}),Ba("rain",.11,{via:Vd,at:[0,1.5,-2.4],rate:.93})},night(){Ba("night",.1,{at:[0,1.5,10]})},zinc(){Ba("zinc",.2,{at:[0,2.6,-.3]},"zinc")},air(){Ba("air",.1,{})},fan(){Ba("fan",.07,{at:[0,2.7,2.6]})},lift(){let[,n,e]=$0.water,t=Fi.lift,i=t.sampleRate,r=e*i|0,s=Le.createBuffer(1,r,i);s.copyToChannel(t.getChannelData(0).subarray(n*i|0,(n*i|0)+r),0),Fi.water=s,Ba("water",.3,{at:[4.2,-.2,-2.4]},"water")},rooms(){ng(eg,!0)},dread(){Ba("dread",0,{},"dread")}},a5={bunk:[.1,1.25],hut:[1.45,.42]},eg="bunk",Dv;function ng(n,e){if(eg===n&&!e||(eg=n,!Le||!Fi.rooms))return;let t=Fi.rooms,i=t.sampleRate,[r,s]=a5[n],a=s*i|0,o=Le.createBuffer(2,a,i);for(let l=0;l<2;l++)o.copyToChannel(t.getChannelData(o5(l,t.numberOfChannels-1)).subarray(r*i|0,(r*i|0)+a),l);ic.buffer=o,Dv.gain.value=n==="hut"?.5:.55}var{min:o5}=Math,Nv=n=>Promise.all(kv.map(e=>Tr(`assets/${e}.mp3`).then(t=>t.arrayBuffer()).then(t=>{Q0[e]=t,n?.(),Uv(e)}).catch(()=>{e!=="rooms"&&(Mn.missing=!0)})));async function Uv(n){let e=Q0[n];!Le||!e||(Q0[n]=null,await new Promise(t=>{Le.decodeAudioData(e,r=>{Fi[n]=r,t()},t)?.catch?.(t)}),Fi[n]?s5[n]?.():n!=="rooms"&&(Mn.missing=!0))}var Fv=()=>!!(Le&&Fi.voice&&Fi.fx&&(Le.state==="running"||Le.asked)),ig=()=>!Le||!!(Fi.voice&&Fi.fx)||Mn.missing;async function Hd(){if(Le){Le.resume();return}if(!(window.AudioContext||window.webkitAudioContext))return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}Le=new(window.AudioContext||window.webkitAudioContext),Mn.ctx=Le,Le.resume();let n=Le.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=5,n.attack.value=.004,n.release.value=.22,ua=Le.createGain(),ua.gain.value=0,ua.gain.linearRampToValueAtTime(1,Le.currentTime+1.2),ua.connect(n);let e=Le.createDynamicsCompressor();e.threshold.value=-4,e.knee.value=2,e.ratio.value=20,e.attack.value=.001,e.release.value=.09,n.connect(e),e.connect(Le.destination),Mn.out=n,Uh=Le.createGain(),Uh.connect(ua),zd=Le.createGain(),zd.connect(Uh),Bd=Le.createGain(),ic=Le.createConvolver(),ic.buffer=l5(1.25,3.1,3600);let t=Le.createGain();t.gain.value=.55,Dv=t,ic.connect(t),t.connect(ua),fa=Le.createBiquadFilter(),fa.type="lowpass",fa.frequency.value=900,fa.Q.value=.3,qo=Le.createGain(),qo.gain.value=.8,Vd=fa,fa.connect(qo),qo.connect(Uh),Bd.connect(fa);let i=Le.createGain();i.gain.value=.5,qo.connect(i),i.connect(ic),rc=Le.createBiquadFilter(),rc.type="highpass",rc.frequency.value=240;let r=Le.createBiquadFilter();r.type="lowpass",r.frequency.value=4e3;let s=Le.createBiquadFilter();s.type="peaking",s.frequency.value=1500,s.gain.value=2;let a=Le.createWaveShaper();a.curve=Float32Array.from({length:1024},(c,h)=>Math.tanh((h/512-1)*1.45)*.94),j0=Le.createGain();let o=Le.createStereoPanner?Le.createStereoPanner():Le.createGain();o.pan&&(o.pan.value=.54),rc.connect(r),r.connect(s),s.connect(a),a.connect(j0),j0.connect(o),o.connect(ua);let l=!1;Le.onstatechange=()=>{Le.state==="running"?l=!0:l&&!Le.asked&&Mn.lost?.()},kv.forEach(Uv),Mn.ready=!0}function l5(n,e,t){let i=Le.sampleRate*n|0,r=Le.createBuffer(2,i,Le.sampleRate);for(let s=0;s<2;s++){let a=r.getChannelData(s),o=0;for(let l=0;l<i;l++){let c=l/i,h=Math.exp(-2*Math.PI*(t*(1-.75*c))/Le.sampleRate);o=o*h+(Math.random()*2-1)*(1-h),a[l]=o*Math.pow(1-c,e)*(l<300?l/300:1)*2.4}for(let l of[.011,.019,.027,.036])a[l*(1+s*.13)*Le.sampleRate|0]+=.22}return r}function Ov(n,e=1.1,t=1.15){let i=Le.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=e,i.rolloffFactor=t,rg(i,n),i}var rg=(n,[e,t,i])=>{n.positionX?(n.positionX.value=e,n.positionY.value=t,n.positionZ.value=i):n.setPosition(e,t,i)};function c5(n,e){let t=Le.currentTime+n;for(let i of[zd.gain,Bd.gain])i.cancelScheduledValues(t),i.setTargetAtTime(.28,t,.07),i.setTargetAtTime(1,t+e,.45)}var h5={step:[["wet0","wet1","wet2","wet3"],.6,"step0"],drip:[["drip0","drip1","drip2","drip3"],.8,"drip"],mine:[["my0","my1","my2","my3"],.5,"sandal",.3],inhale:[["inhale"],.8,"gasp"],lid_off:[["lid_off"],.6,"tap"],lid_on:[["lid_on"],.6,"tap"],handle:[["handle"],.9,"rattle"],third:[["third"],1,"doorold"],sag:[["sag"],1.2,"bed2"]},u5=0;function W(n,e={}){let t=h5[n==="step0"||n==="step1"?"step":n];t&&(Fi.lift?(n=t[0][u5++%t[0].length],e={...e,g:(e.g??1)*t[1]}):(n=t[2],e={...e,g:(e.g??1)*(t[3]||1)}));let i=$0[n],r=i&&Fi[r5[i[0]]],s=i?i[2]/(e.rate||1):0,a={len:s,stop(){},move(){},gain(){}};if(!Le||!r)return a;let o=!i[0]&&n!=="jeep",l=Le.createBufferSource(),c=Le.createGain(),h=c,f,u=Le.currentTime+(e.delay||0)+.003;if(l.buffer=r,l.playbackRate.value=e.rate||1,c.gain.value=e.g??1,l.connect(c),e.lp){let d=Le.createBiquadFilter();d.type="lowpass",d.frequency.value=e.lp,c.connect(d),h=d}else if(o&&e.via!=="phone"){let d=Le.createBiquadFilter();d.type="peaking",d.frequency.value=2400,d.Q.value=.7,d.gain.value=3.5,c.connect(d),h=d}if(e.at&&(f=Ov(e.at,e.ref,e.roll),h.connect(f),h=f),e.via==="phone")h.connect(rc);else if(e.via==="out")h.connect(Vd);else{h.connect(Uh);let d=(e.wet??(e.via==="head"?0:.5))*(o?.6:1);if(d){let y=Le.createGain();y.gain.value=d,(e.at?f:h).connect(y),y.connect(ic)}}i[0]||(o&&bh("voice"),e.faint||c5(e.delay||0,s)),l.start(u,i[1],i[2]+.03);let p={len:s,stop(d=.08){try{c.gain.setTargetAtTime(0,Le.currentTime,d/3),l.stop(Le.currentTime+d)}catch{}},move(d){f&&rg(f,d)},gain(d,y=.1){c.gain.setTargetAtTime(d,Le.currentTime,y)}};if(e.face&&l.buffer.copyFromChannel){let d=new Float32Array(960),y=l.buffer;p.energy=()=>{let m=Le.currentTime-u;if(m<0||m>=s||!Od.has(p))return 0;let g=Math.floor((i[1]+m)*y.sampleRate);if(g+d.length>y.length)return 0;y.copyFromChannel(d,0,g);let w=0;for(let I=0;I<d.length;I+=4)w+=d[I]**2;return Math.min(1,Math.sqrt(w/(d.length/4))*7)}}return Od.add(p),l.onended=()=>{Od.delete(p),l.disconnect(),c.disconnect(),f?.disconnect()},p}function Ba(n,e,t,i){if(!Fi[n])return;let r=Le.createBufferSource(),s=Le.createGain(),a=s;if(r.buffer=Fi[n],r.loop=!0,r.playbackRate.value=t.rate||1,s.gain.value=e,r.connect(s),t.at){let l=Ov(t.at,3,.8);s.connect(l),a=l}a.connect(t.via===Vd?Bd:zd),r.start(0,Math.random()*Fi[n].duration);let o=i||n+(t.via?"Out":"");tg[o]!=null&&(s.gain.value=e*tg[o]),Fh[o]={v:s,g:e,s:r,panner:t.at?a:null}}var tg={zinc:0,water:0},qe=(n,e,t=.8)=>{tg[n]=e;let i=Fh[n];i&&i.v.gain.setTargetAtTime(e*i.g,Le.currentTime,t)},lr=(n,e=1.6)=>{let t=Fh.dread;t&&t.v.gain.setTargetAtTime(n,Le.currentTime,e)};function bt(n=0,e=.25,t=0){if(!Le)return;let i=Le.currentTime;for(let r of["rain","rainOut","night","air","fan"]){let s=Fh[r];s&&(s.v.gain.cancelScheduledValues(i),s.v.gain.setTargetAtTime(s.g*n,i,e),t&&s.v.gain.setTargetAtTime(s.g,i+t,1.2))}}var Nh;function cr(n){if(!Le)return;if(Nh){let c=Nh;Nh=null,c.g.gain.setTargetAtTime(0,Le.currentTime,.01),setTimeout(()=>{c.o.stop(),c.n?.stop()},90)}if(!n)return;let e=Le.createGain(),t=Le.createOscillator();t.frequency.value=425;let i=Le.currentTime,r=Le.createGain();if(r.gain.value=n==="open"?0:.055,t.connect(r),r.connect(e),e.gain.value=1,e.connect(rc),n==="ring"){r.gain.setValueAtTime(0,i);for(let c=0;c<12;c++)for(let[h,f]of[[0,.4],[.6,1]])r.gain.setValueAtTime(.055,i+.5+c*3+h),r.gain.setValueAtTime(0,i+.5+c*3+f)}if(n==="busy")for(let c=0;c<40;c++)r.gain.setValueAtTime(.055,i+c*1.5),r.gain.setValueAtTime(0,i+c*1.5+.75);t.start(),Nh={g:e,o:t};let s=Le.createBufferSource(),a=Le.sampleRate*2,o=Le.createBuffer(1,a,Le.sampleRate),l=o.getChannelData(0);for(let c=0;c<a;c++)l[c]=(Math.random()*2-1)*(.012+.02*(Math.random()>.9993?9:0));s.buffer=o,s.loop=!0,s.connect(e),s.start(),Nh.n=s}var Go=new V,Wo=new V;function zv(n){if(!Le)return;let e=Le.listener,t=ee.position;Go.set(0,0,-1).applyQuaternion(ee.quaternion),Wo.set(0,1,0).applyQuaternion(ee.quaternion),e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=Go.x,e.forwardY.value=Go.y,e.forwardZ.value=Go.z,e.upX.value=Wo.x,e.upY.value=Wo.y,e.upZ.value=Wo.z):(e.setPosition(t.x,t.y,t.z),e.setOrientation(Go.x,Go.y,Go.z,Wo.x,Wo.y,Wo.z));let i=Fh.zinc,r=t.x>55;i?.panner&&i.riding!==r&&(rg(i.panner,r?[60,2.1,-.4]:[0,2.6,-.3]),i.riding=r);let s=850+1700*Mn.muffle+9e3*Mn.inside,a=1-Math.exp(-n*8);fa.frequency.value+=(s-fa.frequency.value)*a,qo.gain.value+=(.8+.55*Mn.muffle+.3*Mn.inside-qo.gain.value)*a}var sc=n=>{Le&&(Le.asked=n,n?Le.suspend():Le.resume())},Bv=()=>{for(let n of Od)n.stop(.05);cr(null)},Gd=n=>{Mn.vol=n,ua&&ua.gain.setTargetAtTime(n,Le.currentTime,.1)};var Pn=n=>document.querySelector(n),hr=Pn("#cap"),Ir=Pn("#hint"),Oh=Pn("#card"),Ha=Pn("#mark"),ac=Pn("#form"),Hv=0,Wd=0,Gv=()=>Fv()&&he.sound?he.captions:2,f5=n=>{let e=n.indexOf(", ");return e>0?[n.slice(0,e),n.slice(e+2)]:/^(On|In|Next|Behind|Below) /.test(n)?["",n]:[n,""]};function Ht(n,e="",t=2.6,i=1){if(Gv()<i)return;if(hr.innerHTML="",e){let[s,a]=f5(e),o=document.createElement("b");for(let[l,c]of[[s,"who"],[a,"where"]])if(l){let h=document.createElement("i");h.className=c,h.textContent=l,o.append(h)}hr.append(o)}let r=document.createElement("span");r.textContent=n,r.className=i===2?"snd":e?"":"vo",hr.append(r),hr.className="on",Hv=le.now+t}async function ye(n,e=4,t=!1){Ht(n,"",e-.25,0),t?await qv(e):await N(e)}var Wv=-9;addEventListener("pointerup",()=>{Wv=le.now},!0);var qv=n=>{let e=le.now;return wd()?Ze(()=>Wv>e+.35,n):N(n)};var Xv=Pn("#white"),og=n=>{Xv.style.opacity=n*(he.sway?.97:.7)},Yv=n=>{b.quick=/^(Turn around|Drag to look b)/.test(n)?2.5:1};function ni(n,e=6){ti=null,Yv(n),Xo.hidden=!0,Ir.textContent=n,Ir.className="on",Wd=le.now+e}var Xo=Pn("#glint"),ti=null;function Ln(n,e,{first:t=.5,words:i=2.4,secs:r=1/0}={}){Ft(),Yv(n),ti={text:n,at:e,glintAt:le.now+t,wordsAt:le.now+i,end:le.now+r}}var Zv=()=>ti?.text||Ir.className&&Ir.textContent||null;function Jv(){ti&&(ti.glintAt=ti.wordsAt=le.now)}var Ft=()=>{Wd=0,b.quick=1,Ir.className="",ti=null,Xo.hidden=!0};function d5(){if(!ti)return;if(le.now>ti.end){Ft();return}if(le.now>=ti.wordsAt&&!Ir.className&&(Ir.textContent=ti.text,Ir.className="on",Wd=1/0,Oa("hint",{text:ti.text})),le.now<ti.glintAt)return;let n=typeof ti.at=="function"?ti.at():ti.at;if(!n){Xo.hidden=!0;return}let e=n.clone().project(ee),t=(e.x+1)/2*innerWidth,i=(1-e.y)/2*innerHeight,r=e.z<1&&t>14&&t<innerWidth-14&&i>14&&i<innerHeight-14;Xo.hidden=!r,r&&(Xo.style.left=t+"px",Xo.style.top=i+"px")}async function fi(n,e,t=4.2){Oh.innerHTML="";for(let[i,r]of[[n,"h"],[e,"s"]]){let s=document.createElement("div");s.className=r,s.textContent=i,Oh.append(s)}Oh.className="on",await qv(t),Oh.className="",await N(1.1)}var qi=null;function Lt(n,e=1.2){return qi={a:Ue.shut.value,b:n,t:0,d:e},N(e)}function Va(n){let e=innerWidth>innerHeight,t=b.at==="cradle"||b.at==="dial"?"phone":b.at==="decide"?e?"margin":"page":["bank","signal","search"].includes(b.at)||["edge","bedside"].includes(b.at)&&e?"top":"";t!==Va.place&&(Va.place=t,Ir.toggleAttribute("data-phone",t==="phone"),Ir.dataset.place=hr.dataset.place=t);let i=innerHeight<510&&e&&(b.at==="book"||b.at==="orders");i!==Va.reading&&(Va.reading=i,hr.style.top=i?"env(safe-area-inset-top, 0px)":"",hr.style.bottom=i?"auto":"",hr.style.left=hr.style.right=i?"max(58px, env(safe-area-inset-right))":""),le.now>Hv&&(hr.className=""),d5();let r=hr.className?hr.offsetHeight:0;if(r!==Va.tall&&(Va.tall=r,document.documentElement.style.setProperty("--cap",r+"px")),le.now>Wd&&(Ir.className="",ti||(b.quick=1)),qi){qi.t=Math.min(1,qi.t+n/qi.d);let s=qi.t*qi.t*(3-2*qi.t);Ue.shut.value=qi.a+(qi.b-qi.a)*s,qi.t===1&&(qi=null)}}var Kv=()=>{zh=null,Pn("#say").hidden=!0,document.documentElement.style.setProperty("--say","0px"),Xo.hidden=!0,ti=null,hr.className=Ir.className=Oh.className="",qi=null,Xv.style.opacity=0},Cr=Pn("#say"),zh=null;function Zn(n){da(null),Cr.innerHTML="",Cr.classList.toggle("long",n.length>4);for(let t of n){let i=document.createElement("button");i.type="button",i.textContent=t.t,i.className=t.act?"act":"",i.dataset.id=t.id,i.onclick=()=>{Cr.dataset.live&&($v?.(10),da(t.id))},Cr.append(i)}Cr.hidden=!1,delete Cr.dataset.live,lg();let e=le.now;return Ze(()=>le.now-e>.35).then(()=>{Cr.dataset.live=1}),new Promise(t=>{zh=t})}function da(n){let e=zh;zh=null,e&&Oa("choice",{id:n,of:[...Cr.children].map(t=>t.dataset.id)}),Cr.hidden=!0,lg(),e?.(n)}var lg=()=>{let n=innerWidth>innerHeight&&innerHeight<=500,e=document.documentElement;e.classList.toggle("sayBeside",!Cr.hidden&&n),e.style.setProperty("--say",Cr.hidden||n?"0px":Cr.offsetHeight+"px")};addEventListener("resize",()=>lg());var qd=()=>!!zh,$v=null,jv=n=>{$v=n},Vv=0,Qv=n=>{clearTimeout(Vv),Ha.classList.remove("rest"),Vv=setTimeout(()=>Ha.classList.add("rest"),n)},Jo=n=>{Ha.hidden=!n,n&&(Pn("#chapters").hidden=!0,Qv(9e3))};addEventListener("pointerdown",n=>{!Ha.hidden&&n.clientY<innerHeight*.16&&Qv(4e3)},!0);var Yo={on:!1},Bn={again(){},release(){},face(){}},p5=[["Captions",()=>Gv()>he.captions?"on while there\u2019s no sound":["off","voices","voices and sounds"][he.captions],()=>{he.captions=(he.captions+1)%3}],["Brightness",()=>["low","normal","high","highest"][Math.round((he.bright-.75)/.25)]||"normal",()=>{he.bright=he.bright>=1.5?.75:he.bright+.25}],["Sound",()=>["off","half","full"][Math.round(he.sound*2)],()=>{he.sound=he.sound>=1?0:he.sound+.5,Gd(he.sound)}],["Movement and flashes",()=>he.sway?"full":"gentle",()=>{he.sway=he.sway?0:1}],["Touch",()=>he.assist?"easier":"normal",()=>{he.assist=he.assist?0:1}]];function e_(){Pn("#task").textContent=Bn.task?.()||"Listen to Ravi.",Pn("#where").hidden=!Bn.where?.();let n=ac.querySelector("ul");n.innerHTML="";for(let[e,t,i]of p5){let r=document.createElement("li"),s=document.createElement("button");s.type="button",s.innerHTML=`<i>${e}</i><em>${t()}</em>`,s.onclick=()=>{i(),Xn(),e_()},r.append(s),n.append(r)}Pn("#leaveChapter").hidden=!ra,Pn("#found").textContent=(ra?"Chapter replay \xB7 ":"Endings found \xB7 ")+he.found.length+" of "+Co.length}function pa(n){Yo.on!==n&&(n&&Bn.release(),Yo.on=n,ac.hidden=!n,sc(n),n&&e_())}var Zo=Pn("#contents"),ag=Pn("#chapters");function Xd(n){Zo.hidden=!n,ag.hidden=n;let e=Pn("#noticed");e.hidden=!he.clues.length,e.querySelector("ul").innerHTML=he.clues.map(t=>`<li>${Kl[t]}</li>`).join(""),n?Zo.querySelector("button").focus():ag.focus()}ag.onclick=()=>Xd(!0);Pn("#closeContents").onclick=()=>Xd(!1);Zo.onclick=n=>{n.target===Zo&&Xd(!1)};for(let n of Zo.querySelectorAll("[data-start]"))n.onclick=()=>{Zo.hidden=!0,Bn.chapter(n.dataset.start)};Pn("#leaveChapter").onclick=()=>{pa(!1),Bn.chapter(null)};Ha.onclick=()=>pa(!0);ac.querySelector("#back").onclick=()=>pa(!1);Pn("#where").onclick=()=>{pa(!1),Bn.face()};ac.querySelector("#again").onclick=()=>{pa(!1),Bn.again()};ac.addEventListener("click",n=>{n.target===ac&&pa(!1)});document.addEventListener("visibilitychange",()=>{document.hidden&&!Ha.hidden?pa(!0):document.hidden?sc(!0):Yo.on||sc(!1)});var t_=()=>{!Ha.hidden&&!document.hidden&&pa(!0)};addEventListener("blur",()=>Bn.release());addEventListener("keydown",n=>{n.key==="Escape"&&(Zo.hidden?Ha.hidden||pa(!Yo.on):Xd(!1))});var sg=/[?&]fps/.test(location.search)?Pn("#fps"):null;sg&&(sg.hidden=!1,setInterval(()=>{sg.textContent=`${Math.round(_t.fps)} fps  ${_t.ms.toFixed(1)} ms  x${_t.scale.toFixed(2)}${_t.half?"  steady 30":""}`},400));var Cg={};z1(Cg,{FOOT:()=>yg,SLEEPERS:()=>dc,TARGETS:()=>Ya,addTargets:()=>Ja,bookPoint:()=>jo,boxAt:()=>ga,buzz:()=>Ge,cancel:()=>Ka,choiceAt:()=>jd,coverAt:()=>Xa,down:()=>Tg,drawRoll:()=>Za,frameRow:()=>bg,hand5:()=>y_,hangUp:()=>xa,holeMax:()=>Zh,inspect:()=>$o,keepTargets:()=>Mg,lean:()=>w5,lift:()=>is,move:()=>Ag,newRoll:()=>Sg,on:()=>at,pen:()=>Qe,penHold:()=>ep,penRest:()=>Jh,pencilAt:()=>__,pick:()=>A_,putBack:()=>Kh,putDown:()=>Qd,quadHit:()=>qa,reframe:()=>wg,resetTouch:()=>np,rollPage:()=>fr,stepTouch:()=>Rg,touch:()=>ri,up:()=>Eg,walk:()=>pi,writeTick:()=>A5});var{PI:s_,cos:Gh,sin:lc,exp:m5}=Math,ma=(n,e,t)=>new V(n,e,t);function Jn([n,e],t,i,r=6){let s=[],a=[],o=[],l=[];for(let[c,h]of[[n[1],0],[e[1],r]])for(let f=0;f<r;f++){let u=f/r*2*s_;if(s.push(Gh(u)*t,c,lc(u)*t),a.push(Gh(u),0,lc(u)),o.push(...i.map(p=>(p/255)**2*255),255),!h){let p=(f+1)%r;l.push(f,f+r,p,p,f+r,p+r)}}return new He(ei(new Float32Array(s),new Float32Array(a),new Float32Array(s.length/3*2),new Uint8Array(o),new Uint16Array(l)),vn({vcol:!0,live:1}))}var Pr=n=>{n.defines.HUT=n.defines.HFIG=1,n.needsUpdate=!0,n.uniforms.probe.value.set(1,.55,.9)};function Yd(){let n=Jn([[0,0,0],[0,.042,0]],.0011,[235,205,150]),e=Jn([[0,.04,0],[0,.0455,0]],.0021,[190,34,20]);return n.add(e),n.head=e,n}var cg=n=>(n.layers.enable(1),n.frustumCulled=!1,n),ue={on:!1,at:ma(0,0,0),arm:ma(0,0,-1),up:ma(0,1,0),k:0,open:0,pull:[0,0],show:[!0,!0],bare:!1,along:null,pinch:!1,head:ma(0,0,0)},ii,dg,Ko,a_,o_,pg,Bh,l_,Vh=[],Wh=[];function g5(){let n=[[.09,.025,.38],[.094,.041,.75],[.098,.046,1.15],[.106,.046,.95],[.108,.044,.65],[.116,.047,1.12],[.14,.05,.95],[.148,.047,.68],[.166,.051,1],[.198,.056,.94],[.215,.055,.7],[.235,.06,1],[.38,.067,.73]],e=[],t=[],i=[],r=[],s=32;n.forEach(([o,l,c],h)=>{for(let f=0;f<s;f++){let u=f*2*s_/s,p=Gh(u),d=lc(u),y=lc(5*u+14*o)*.003+Gh(8*u-6*o)*.001;e.push(.009+.16*(o-.09)+p*(l+y),-.007-.06*(o-.09)+d*(l+y),o+.003*lc(3*u)),t.push(p,d,h<2?-.9:0);let m=c*(.94+y*40);if(i.push(20*m,24*m,14*m,255),h){let g=h*s+f,w=h*s+(f+1)%s;r.push(g-s,w-s,g,w-s,w,g)}}});let a=ei(new Float32Array(e),new Float32Array(t),new Float32Array(e.length/3*2),new Uint8Array(i),new Uint16Array(r));return new He(a,vn({vcol:!0,live:1,gain:.39,probe:[.4,.55,.6]}))}function c_(){let{P:n,N:e}=St.poses(),t=St.mesh.geometry.clone(),i=t.attributes.prop.array=t.attributes.prop.array.slice(),r=t.index.array;for(let o=0;o<i.length;o+=4)i[o]*=hg[0],i[o+1]*=hg[1],i[o+2]*=hg[2];for(let o=0;o<r.length;o+=3){let l=r[o];r[o]=r[o+1],r[o+1]=l}let s=(o,l)=>{o=o.slice();let c=0,h=0,f=0;if(l)for(let u=0;u<o.length;u+=3)Math.abs(o[u+2]-ug+.006)<.006&&(c-=o[u],h+=o[u+1],f++);for(let u=0;u<o.length;u+=3)if(o[u]=-o[u],l&&o[u+2]>ug){let p=o[u]-c/f,d=o[u+1]-h/f,y=Math.min(1,.02/Math.hypot(p,d));o[u+2]=ug,o[u]=c/f+p*y,o[u+1]=h/f+d*y}return o},a=o=>{o=s(o);let l=St.ring*3;return o.copyWithin(o.length-l,o.length-2*l,o.length-l),o};Ko=[s(n.fist,!0),s(e.fist),a(n.fist)],a_=[s(n.relax,!0),s(e.relax),a(n.relax)],o_=[s(n.pinch,!0),s(e.pinch),a(n.pinch)],pg=St.tips.pinch.i.slice(),pg[0]*=-1,t.attributes.position.array.set(Ko[0]),t.attributes.normal.array.set(Ko[1]),l_=vn({vcol:!0,live:1,gain:.62,probe:[.4,.55,.6]}),Bh=vn({vcol:!0,live:1}),Pr(Bh),ii=cg(new He(t,Bh)),ii.visible=!1,Ye.add(ii),dg=g5(),ii.add(dg);for(let o=0;o<2;o++){let l=cg(Yd());cg(l.head),l.visible=!1,Ye.add(l),Vh.push(l)}for(let o=0;o<2;o++){let l=Yd();l.visible=!1,l.frustumCulled=!1,Ye.add(l),Wh.push(l)}}var n_=-1,hg=[.37,.335,.32],ug=.045,i_=ma(),fg=ma(),oc=ma(),r_=new Rt,Ga=ma(),Hh=ma(0,1,0),x5=[[.04,-.026,-.047],[.04,-.012,-.05]],y5=[.018,-.033,-.062];function h_(n){let e=ue.bare||ue.whole;dg.visible=!!ue.bare,ii.visible=ue.on||ue.k>.02,ue.k+=((ue.on?1:0)-ue.k)*(1-m5(-n*5));for(let r of Vh)r.visible=!1;if(!ii.visible)return;ii.material=Ue.bare.value?Bh:l_,Bh.uniforms.gain.value=ue.pinch?.82:1;for(let r of Vh)r.material=r.head.material=ii.material;ue.hold?.();let t=ue.pinch?o_:a_,i=ue.open+(e?2:0)+(ue.pinch?4:0);if(i!==n_){n_=i;let r=e?2:0,s=ii.geometry.attributes.position,a=ii.geometry.attributes.normal,o=ue.open*ue.open*(3-2*ue.open);for(let l=0;l<s.array.length;l++)s.array[l]=Ko[r][l]+(t[r][l]-Ko[r][l])*o,a.array[l]=Ko[1][l]+(t[1][l]-Ko[1][l])*o;s.needsUpdate=a.needsUpdate=!0}oc.copy(ue.arm).normalize(),fg.copy(ue.up).addScaledVector(oc,-ue.up.dot(oc)).normalize(),i_.crossVectors(fg,oc),r_.makeBasis(i_,fg,oc),ii.quaternion.setFromRotationMatrix(r_),ii.position.copy(ue.at).addScaledVector(oc,ue.hold?0:(1-ue.k)*.3),ii.updateMatrixWorld(),Vh.forEach((r,s)=>{if(!ue.show[s])return;if(r.visible=!0,ue.open>.5){if(r.position.copy(Ga.set(...y5)).applyMatrix4(ii.matrixWorld),ue.pinch){r.position.copy(Ga.set(...pg)).applyMatrix4(ii.matrixWorld),r.quaternion.setFromUnitVectors(Hh,ue.along),r.position.addScaledVector(ue.along,-.004),ue.head.copy(r.position).addScaledVector(ue.along,.0455);return}r.quaternion.setFromUnitVectors(Hh,Ga.set(-.9,0,-.42).normalize().transformDirection(ii.matrixWorld));return}let a=Ga.set(1,(ue.hold?.48:.1)*(s?1:-1),-.12).normalize().transformDirection(ii.matrixWorld).clone();r.quaternion.setFromUnitVectors(Hh,a),r.position.copy(Ga.set(...x5[s])).applyMatrix4(ii.matrixWorld).addScaledVector(a,-.03+.016+(ue.hold&&!s?.009:0)+.034*ue.pull[s])})}var Us=n=>Vh[n].head.localToWorld(Ga.set(0,.042,0)).clone(),cc=[1.585,.7735,.545],u_=(n,e,t,i,r)=>{n.visible=!0,n.position.set(e,t,i),n.quaternion.setFromUnitVectors(Hh,Ga.set(lc(r),0,Gh(r)))};function ur(n){for(let e of Wh)e.visible=!1;n==="desk"&&u_(Wh[0],...cc,2.2)}function f_(n,e){let t=Wh[0];t.visible=!0,t.position.copy(n),t.quaternion.setFromUnitVectors(Hh,Ga.copy(e).normalize())}function Zd(n,e,t,i,r=0){for(let s=0;s<2;s++){let a=Wh[s];a.visible=s<n,s<n&&u_(a,-.022+(n>1?s?.02:-.018:0),.0016,e+(t-e)*i,1.35+(s?.3:-.16)*(n>1?1:.3)+r*i)}}var{abs:Kt,min:ss,max:as,exp:uc,hypot:Qo,PI:fc,floor:H6}=Math,at={knock(){},tick(){},lift(){},hang(){},digit(){},unbolt(){},open(){},find(){},rubbed(){},page(){},title(){},murmur(){},switch(){},locked(){},press(){},look(){},pull(){},any(){},lever(){},dab(){},shut(){},other(){},dust(){},take(){},push(){},tapped(){},retryCall(){}},Ge=n=>{try{navigator.vibrate?.(n)}catch{}},vg=q(0,1,0),_g={sx:.2,sy:-.42,sz:-.3},Ti=0;function ri(n,e,t,i=.55,r=vg){xn(()=>({at:n,up:r}),e,t),Ti=le.now+i}var Oi=(n=.12)=>{Ti=le.now+n};async function pi(n){v.hunt&&n==="d42"&&b.at!=="d43"&&(n="d43");let e=gt[b.at].out,t=gt[n].out;if(e&&!t&&(n==="door"&&(n="open"),["d43","d42"].includes(b.at)&&!await pi("d44")||n!=="open"&&!await pi("open"))||t&&!e&&!["door","open"].includes(b.at)&&!await pi("open"))return!1;S.held&&!["desk","dial"].includes(n)&&xa(),v.lifted&&Kh(),b.at!==n&&((gt[n].stand||gt[b.at].stand)&&W("cloth",{g:.25}),Yn(),at.look(n));let i=await mt(n);return i&&e&&n==="open"&&b.at==="open"&&v.phase==="night"&&at.returned(),i&&n==="book"&&b.at==="book"&&v.phase==="night"&&at.page(et.top),i}var v5=n=>!n.at||n.at.includes(b.at)&&b.t>.8;function is(){S.held||(S.held=!0,S.liftedAt=le.now,S.hangAsk=0,S.ring=0,W("pick",{at:[1.72,.9,.25],g:.8}),Ge(12),xn(()=>({at:q(.012,.012,.022).applyQuaternion(te.receiver.quaternion).add(te.receiver.position),up:q(1,.3,.55).transformDirection(ee.matrixWorld)}),"grip","m"),Ti=1/0,at.lift())}function xa(){S.held&&(S.held=!1,cr(null),W("clack",{at:[1.72,.85,.25],g:.7}),Oi(.4),at.hang())}function Qd(){return!S.held||le.now-S.liftedAt<2.4?!1:v.talking&&!(le.now<S.hangAsk)?(S.hangAsk=le.now+3.2,ni("Tap once more to hang up",3),!1):(Ft(),xa(),!0)}var Os=null,Zh=n=>ko(n)+.24;function _5(n,e){return Os={i:n,turn:0,full:!1,back:!1,last:0},Ti=1/0,xn(()=>({at:J0(n,S.dial),up:q(0,1,.3),..._g}),"point","i"),{move(t,i){let{a:r,r:s}=Dh(t,i);if(s<.014){e=null;return}if(e!==null){let a=Math.atan2(Math.sin(e-r),Math.cos(e-r));x_(Pt(Os.turn+a,0,Zh(n)))}e=r},up(t){if(t.cancelled)Os.full=!1;else if(!t.moved){Os.auto=!0;return}Os.back=!0,Oi(.2)}}}function x_(n){let e=Os;e.turn=n,S.dial=n,Kt(n-e.last)>.13&&(e.last=n,W("ratchet",{at:[1.71,.85,.33],g:.35,rate:.8})),!e.full&&n>Zh(e.i)-.07&&(e.full=!0,W("tap",{at:[1.71,.85,.33],g:.9}),Ge(10))}function b5(n){let e=Os;if(e&&(e.auto&&(x_(ss(Zh(e.i),e.turn+n*7)),e.full&&e.turn>=Zh(e.i)-.001&&(e.auto=!1,e.back=!0,Oi(.1))),e.back&&(e.turn=as(0,e.turn-n*5.6),S.dial=e.turn,Kt(e.turn-e.last)>.24&&(e.last=e.turn,W("ratchet",{at:[1.71,.85,.33],g:.5})),e.turn===0))){let t=(e.i+1)%10;Os=null,e.full&&at.digit(t)}}var rs=V0[0],zs=V0[1],ga=n=>({x:650,y:oa(n)-12}),jo=n=>{let e=Ho(n,1,et.y+.015);return e&&{u:(e.x-et.x)/et.w+.5,v:(e.z-et.z)/et.h+.5,p:e}},fr={base:null,page:null,ticks:[],smudge:0,seven:0,thumb:0},y_=()=>he.stroke||{tilt:0,hold:.3},qh=628,Xh=n=>parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--sa"+n))||0;function bg(){let n=innerWidth>innerHeight,e=Math.tan(D0()*fc/360),t=et.w/rs,i,r,s,a;if(n)i=.54,a=0,r=ss(as(innerWidth*.32,150+Xh("l")),innerWidth-748*i-Xh("r")),s=innerHeight-24-Xh("b"),document.documentElement.style.setProperty("--margin",r+"px");else{let p=62+Xh("t"),d=innerHeight-88-Xh("b");i=ss(innerWidth/668,(d-p)/850),a=384,r=innerWidth/2,s=d-.35*as(0,d-p-860*i)}let o=1.351,l=q(0,-Math.sin(o),-Math.cos(o)),c=q(0,Math.cos(o),-Math.sin(o)),h=t*innerHeight/(2*e*i),f=l.clone().addScaledVector(q(1,0,0),(r/innerWidth*2-1)*e*ee.aspect).addScaledVector(c,(1-2*s/innerHeight)*e),u=Ns(a/rs,898/zs).addScaledVector(f,-h);gt.decide={p:u.toArray(),at:u.clone().add(l).toArray(),look:[.05,.06,.05]}}var w5=(n=1.2)=>(bg(),mt("decide",n));function wg(){b.at==="decide"&&(bg(),b.p.set(...gt.decide.p),b.ox=b.oy=0,b.from&&b.from.b.copy(b.p))}function jd(n,e,t=0){let i=jo(or(n,e));if(!i)return"";let r=(c,h)=>ha(Ns(c/rs,h/zs)),s=(c,h,f)=>Qo(c.x-h.x,c.y-h.y)/f,a=s(r(600,qh),r(700,qh),100),o=s(r(650,qh-50),r(650,qh+50),100),l=i.u*rs;return Kt(i.v*zs-qh)*o>ss(24,62*o*.72)+t?"":l>650-as(34,23/a)-t/a&&l<rs+6?"box":l>44&&l<482+t/a?"name":""}var Wa={on:""};function mg(n){if(Wa.on!==n)if(Wa.on=n,Za(),n){let e=n==="box"?[654,624]:[470,634];ep(),Qe.tu=e[0]/rs,Qe.tv=e[1]/zs,Qe.tup=.004}else Jh()}var v_=()=>v.deciding&&!v.verdict||v.paradeChoice&&!v.morningAnswer;function S5(n){let e=jd(n.x0,n.y0),t=!!e;return t&&(mg(e),Ge(8),W("tap",{at:[1.46,.78,.45],g:.22,rate:1.4})),{move(i,r){t&&jd(i,r,9)!==e&&(t=!1,mg(""))},up(i){if(mg(""),!(!t||i?.cancelled||!v_())){if(v.paradeChoice)v.morningAnswer=e==="name"?"ask":"tick";else{v.verdict=e==="name"?"missing":"present";let r=ga(5),s=ha(Ns(r.x/rs,r.y/zs));he.stroke={tilt:+Pt((i.x-s.x)/60,-.3,.3).toFixed(3),hold:+Pt(le.now-n.t0,.12,1.1).toFixed(2)}}Ge(18)}}}}var M5=n=>{let e=document.createElement("canvas");return e.width=n.width,e.height=n.height,e.getContext("2d").drawImage(n,0,0),e};function Sg(n,e=!1){let t=fr;return t.base=mv([],e),t.total=n.every(i=>i),t.page=M5(t.base),t.ticks=n.slice(),t.smudge=t.seven=t.thumb=0,t.drops=[],Za(),t.page}function Za(n=-1,e=1){let t=fr,i=t.page.getContext("2d");if(i.drawImage(t.base,0,0),(v.deciding||v.paradeChoice)&&(i.save(),i.fillStyle=Wa.on==="name"?"rgba(120,34,12,.42)":"rgba(172,65,20,.15)",i.fillRect(102,599,400,56),Wa.on==="name"&&(i.fillStyle="#5d1a0e",i.fillRect(122,650,346,5)),Wa.on==="box"&&(i.fillStyle="rgba(120,34,12,.42)",i.fillRect(617,600,66,55)),i.strokeStyle=Wa.on==="box"?"#5d1a0e":"#872f1b",i.lineWidth=Wa.on==="box"?8:4,i.strokeRect(617,600,66,55),i.restore()),v.secondMark&&jl(i,578,ga(5).y,v.secondMark,"#342b26"),v.phase==="roll"&&v.verdict==="missing"&&ct(i,"MISSING",476,638,25,"form","#84291f"),t.ticks.forEach((s,a)=>{if(s||a===n){let o=ga(a);jl(i,o.x,o.y,a===n?e:1,void 0,1,a===5&&v.phase!=="last"?y_().tilt:0)}}),t.thumb&&dv(i,462,878,t.thumb),t.smudge&&!t.ticks[5]){let s=ga(5);jl(i,s.x,s.y,1,`rgba(27,36,80,${t.smudge<1?.8-.46*t.smudge:.05})`),i.fillStyle=`rgba(196,186,160,${.55*t.smudge})`;for(let a=0;a<16;a++)i.save(),i.translate(s.x+a*37%60-30,s.y+a*23%44-22),i.rotate(-.5),i.fillRect(-18,-3,36,5),i.restore();i.fillStyle=`rgba(70,60,60,${.16*t.smudge})`;for(let a=0;a<9;a++)i.save(),i.translate(s.x+a*29%70-35,s.y+a*31%50-25),i.rotate(-.6),i.fillRect(-22,-2,44,3),i.restore();t.ticks[5]&&jl(i,s.x,s.y)}t.total&&(ct(i,"8",440,904,54,"lee","#1b2450"),t.seven||ct(i,"0",655,904,50,"lee","#1b2450")),t.seven&&(t.total&&fv(i,432,886,44,"#3a3836",5),ct(i,"7",486,904,54,"lee","#3a3836"),ct(i,"1",658,904,50,"lee","#3a3836"));for(let[s,a,o]of t.drops||[]){let l=i.createRadialGradient(s,a,1,s,a,o*1.5);l.addColorStop(0,"rgba(46,50,72,.34)"),l.addColorStop(.7,"rgba(70,60,48,.30)"),l.addColorStop(.86,"rgba(60,48,34,.46)"),l.addColorStop(1,"rgba(70,58,40,0)"),i.fillStyle=l,i.beginPath(),i.ellipse(s,a,o*1.5,o*1.35,.3,0,7),i.fill()}let r=et.sheets.find(s=>s.canvas===t.page);r&&(r.tex.needsUpdate=!0)}var $d=q(.8,.46,.6).normalize();function __(n,e,t=.002,i=!1){let r=Ns(n,e,t);return i?Vo(r.clone().addScaledVector($d,.1695),$d.clone().negate()):Vo(r,$d),r}var Qe={u:.87,v:.42,up:.02,tu:.87,tv:.42,tup:.02,on:!1,rub:!1,lay:!1};function ep(n=!0){Qe.on=n,n?(Qe.lay=!1,xn(()=>({at:Qe.p.clone().addScaledVector($d,Qe.rub?.07:.06),up:q(-.45,1,.25),..._g}),"pinch","i"),Ti=1/0):Oi(0)}function Jh(){Qe.on=!1,Qe.lay=!0,Oi(0)}var Yh=null;function T5(){let n=v.phase==="night"&&!v.busy&&!v.corrected&&b.at==="book"&&b.t>=1&&et.top===1&&et.sheets[1]?.f<.05&&(v.reveal||v.read?.has("faizal"))&&!Mi?.h&&!di;if(n&&!Qe.on){let e=ga(5);Qe.offer=Qe.rub=!0,Qe.tu=e.x/rs+.02,Qe.tv=e.y/zs+.03,Qe.tup=.012,ep()}else!n&&Qe.offer&&(Qe.offer=!1,Mi?.h?v.rubbing||(Qe.on=Qe.rub=!1,Qe.lay=!0):(Qe.rub=!1,Jh()))}function A5(n){Yh={i:n,k:0},W("tick",{at:[1.46,.78,.45],g:.8})}function E5(n){di?.alone&&(b.at==="book"&&et.top===1?w_(n):tp()),T5();let e=1-uc(-n*13);if(Qe.u+=(Qe.tu-Qe.u)*e,Qe.v+=(Qe.tv-Qe.v)*e,Qe.up+=(Qe.tup-Qe.up)*e,Yh){let t=Yh;t.k=ss(1,t.k+n*2.6);let i=ga(t.i),r=ss(1,t.k*2.6),s=as(0,(t.k-.38)/.62),a=i.x-20+15*r+(s?33*s:0),o=i.y-2+20*r-46*s;Qe.u=Qe.tu=a/rs,Qe.v=Qe.tv=o/zs,Qe.up=6e-4,Qe.tup=6e-4,Za(t.i,t.k),t.k===1&&(fr.ticks[t.i]=1,Za(),Yh=null,Qe.tup=.018)}if(Qe.on)Qe.p=__(Qe.u,Qe.v,Qe.up,Qe.rub);else if(Qe.lay){let t=et.sheets[et.top];t&&t.canvas===fr.page&&t.f<.05?Vo(Ns(b.at==="decide"?.915:.93,.86,.005),q(-.04,.012,-1)):Vo(Ns(1.1,.86,-.012),q(.06,.01,-1))}else Vo(null,vg,!1)}var di=null;function R5(n){let e=n.x0,t=n.y0,i=le.now,r=0,s=null,a=ga(5),o={u:a.x/rs,v:a.y/zs};return Qe.offer=!1,di={at:{...o},home:o,begun:!1,sound:0,alone:!1},v.rubbing=Qe.rub=!0,ep(),Qe.tup=.001,Qe.tu=o.u,Qe.tv=o.v,{step(l){!s&&(di?.begun||le.now-i>.4)&&w_(l)},move(l,c){if(s)return s.move(l,c);if(!di)return;let h=jo(or(l,c)),f=Qo(l-e,c-t);if(e=l,t=c,r+=f,!h)return;let u=Kt(h.u-o.u)>.15||Kt(h.v-o.v)>.075;if(u&&!di.begun)return di=null,v.rubbing=Qe.rub=!1,Jh(),s=S_(n),s.move(l,c);di.at.u=Pt(h.u,o.u-.05,o.u+.05),di.at.v=Pt(h.v,o.v-.03,o.v+.03),!u&&(di.begun||r+(v.scrubs||0)>(Kt(l-n.x0)>Kt(c-n.y0)?12:42))&&b_(ss(f,40)/700)},up(l){if(s)return s.up(l);di&&(di.begun||(v.scrubs=(v.scrubs||0)+r,W("tap",{at:[1.46,.78,.47],g:.3}),at.dab()),v.rub>.5&&!v.corrected&&!l?.cancelled?di.alone=!0:tp())}}}function tp(){di=null,v.rubbing=Qe.rub=!1,v.corrected||Jh()}function b_(n){if(v.corrected||v.busy||v.phase!=="night")return;let e=di;e.begun||(e.begun=!0,at.pull("rub")),v.rub=ss(v.rubMax??1,v.rub+n),fr.ticks[5]=0,fr.smudge=as(.1,v.rub),Za(),le.now>e.sound&&(e.sound=le.now+.17,W("rub",{at:[1.46,.78,.47],g:.7,rate:.9+Math.random()*.25})),v.rub>=1&&(v.corrected=!0,tp(),at.rubbed())}function w_(n){let e=di;if(!e)return;if(v.busy||v.phase!=="night"){tp();return}let t=le.now*15;Qe.tu=e.at.u+.03*Math.sin(t),Qe.tv=e.at.v+.012*Math.sin(t+.5),b_(n*(e.alone?.36:.27))}function S_(n){let e=et,t=e.sheets.length-1,i=0,r=null,s=!1,a=n.y0,o=jo(or(n.x0,n.y0));return{step(){s||i||!o||e.top<2||v.phase!=="night"||b.at!=="book"||b.t<1||le.now-n.t0<.3||(s=!0,Ge(8),Ft(),d_(o.v),mt("reading",.45))},move(l,c){if(s){gt.reading.v=Pt(gt.reading.v-(c-a)/innerHeight*.8,.16,.86),a=c,d_(gt.reading.v),b.at==="reading"&&b.t>=1?b.p.set(...gt.reading.p):b.from&&b.from.b.set(...gt.reading.p);return}let h=(n.y0-c)/(innerHeight*.34);if(!i&&Kt(h)>.03){if(i=h>0?e.top<t?1:0:e.top>1?-1:0,!i){i=2;return}r=i>0?e.sheets[e.top]:e.sheets[e.top-1],r.held=!0,W("page",{at:[1.4,.78,.45],g:.55,rate:.95}),xn(()=>({at:Ns(.8,Pt(.97-r.f*1.5,-.3,.97),.012+.1*Math.sin(fc*Pt(r.f))),up:q(-.2,1,.2),..._g}),"pinch","i"),Ti=1/0}r&&(r.to=i>0?Pt(h):Pt(1+h))},up(l){if(s){mt("book",.45);return}if(r){r.held=!1;let c=i>0?r.to:1-r.to;!l.cancelled&&c>.22?(Bo(i),at.page(e.top)):r.to=i>0?0:1,Oi(.1)}else if(!l.cancelled&&!l.moved&&!i){let c=jo(or(l.x,l.y));c&&c.v>.55&&e.top<t?(Bo(1),W("page",{at:[1.4,.78,.45],g:.55}),at.page(e.top)):c&&c.v<.2&&e.top>1&&(Bo(-1),W("page",{at:[1.4,.78,.45],g:.55}),at.page(e.top))}}}}function d_(n){let e=Math.tan(D0()*fc/360),t=et.w*(ee.aspect>1?1.06:.86),i=as(.13,t/(2*e*ee.aspect)),r=Ns(ee.aspect>1?.5:.46,n);gt.reading.v=n,gt.reading.p=[r.x,r.y+i,r.z+.012],gt.reading.at=r.toArray()}var vt=null,xg=new V,p_=new Ut;function $o(n){let e=In[n];if(vt)return;vt={name:n,m:e,parent:e.parent,p0:e.position.clone(),q0:e.quaternion.clone(),pr:e.material.uniforms.probe.value.clone(),k:0,to:1},Ye.attach(e),vt.p1=e.position.clone(),vt.q1=e.quaternion.clone(),v.lifted=n,W("page",{g:.35,rate:1.25});let t=ia[n].w,i=ia[n].h,r=Math.tan(ee.fov*fc/360);vt.d=as(t/(2*r*ee.aspect*.74),i/(2*r*.52)),e.material.uniforms.probe.value.set(.3,.22,.8),xn(()=>({at:q(t*.43,-i*.44,.001).applyQuaternion(e.quaternion).add(e.position),up:q(.5,.45,.7).transformDirection(ee.matrixWorld)}),"pinch","t"),Ti=1/0,at.find(n)}function Kh(){!vt||!vt.to||(vt.to=0,Oi(.05),W("page",{g:.25,rate:1.1}))}function C5(n){if(!vt)return;vt.k+=(vt.to-vt.k)*(1-uc(-n*8));let e=yt(vt.k),t=vt.m;xg.set(0,.012+.002*Math.sin(le.now*1.3),-vt.d).applyMatrix4(ee.matrixWorld),p_.copy(ee.quaternion),vt.to||(vt.parent.updateWorldMatrix(!0,!1),vt.p1.copy(vt.p0).applyMatrix4(vt.parent.matrixWorld),vt.parent.getWorldQuaternion(vt.q1),vt.q1.multiply(vt.q0)),t.position.lerpVectors(vt.p1,xg,e),t.quaternion.slerpQuaternions(vt.q1,p_,e),!vt.to&&vt.k<.02&&(vt.parent.add(t),t.position.copy(vt.p0),t.quaternion.copy(vt.q0),t.material.uniforms.probe.value.copy(vt.pr),vt=null,v.lifted=null)}var I5=(n,e)=>{let t=Ho(or(n,e),2,.006);return t?q(Pt(t.x,-.4,.42),Pt(t.y,.5,1.95),.004):q(0,1.3,.004)};function P5(n){let e=I5(n.x0,n.y0),t=le.now,i=!1,r=!1;return xn(()=>({at:e,up:vg,sx:.22,sy:-.34}),"fist","k"),Ti=1/0,{step(){if(!i&&!r&&le.now-t>.34){i=!0,v.pressing=!0,gt.press.p[0]=Pt(e.x+.14,-.26,.3),gt.press.at[0]=Pt(e.x-.12,-.45,.3);let s=q(Pt(e.x,-.36,.3),Pt(e.y,1.12,1.42),.032);xn(()=>({at:s,up:q(0,.25,1),arm:q(.42,-.75,.55)}),"palm","p"),W("cloth",{g:.3}),mt("press",.7),at.press(!0)}},move(s,a,o,l){if(i)k0(o*.5,l*.5);else if(Qo(s-n.x0,a-n.y0)>22&&le.now-t<.3)return r=!0,Yn(),"look"},up(s){r=!0,i?(v.pressing=!1,at.press(!1),Oi(.05),b.at==="press"&&(v.choiceReady&&!v.opened&&!v.corrected?mt("choice",1.35):mt("door",.6))):b.at==="door"&&!s.cancelled&&(St.tap=1,W("knock_me",{at:[e.x,e.y,.02],g:1,rate:.97+Math.random()*.06}),S.rattle=as(S.rattle,.12),Ge(14),Oi(.5),at.knock(le.now))}}}var L5=()=>q(-.385+S.bolt*.083,1.15,.058),hc={at:[-.38,1.15,.05]};function k5(n){let e=Ho(or(n.x0,n.y0),2,.05)?.x??0,t=S.bolt,i=S.bolt,r=S.bolt,s=0,a=S.bolt,o=le.now;v.bolting=!0,xn(()=>({at:L5(),up:q(.1,1,.25)}),"pinch","i"),Ti=1/0,W("bolt_move",{...hc,g:.35,rate:1.2});let l=h=>{let f=S.bolt;S.bolt=h,Kt(h-r)>.16&&(r=h,W("bolt_move",{...hc,g:.7,rate:.92+Math.random()*.16}),Ge(8)),(h===0&&f>0||h===1&&f<1)&&(W("bolt_clack",{...hc,g:1}),Ge(22))},c=!1;return{step(h){if(c||!v.siege||!S.bolt||i>.97||le.now-o<.15)return;let f=as(0,S.bolt-.42*h);t-=S.bolt-f,l(f),a=f},move(h){Kt(h-n.x0)>6&&(c=!0);let f=Ho(or(h,n.y0),2,.05);if(!f||!c)return;let u=t+(f.x-e)/.083*.82;!v.allowBolt&&u>.3&&(u=.3+(u-.3)*.16),u=Pt(u,0,v.allowBolt?1:as(.46,i)),s*(u-a)>0?a=u:Kt(u-a)>.07&&(s=Math.sign(u-a),a=u),l(u)},up(h){if(v.bolting=!1,Oi(.15),!c&&!h?.cancelled&&v.checkDoor&&!v.doorKnows&&!v.reveal&&le.now-o<.34){W("knock_me",{...hc,g:1}),Ge(14),S.rattle=.12,at.knock(le.now);return}!v.allowBolt&&c&&S.bolt>i&&!h?.cancelled&&(W("rattle",{...hc,g:.6}),at.locked("bolt"));let f=S.bolt,u=!v.allowBolt||h?.cancelled?f>.95&&v.allowBolt?1:0:f>.97?1:f<.1||s<=0?0:f>.4?1:0;u!==f&&(W("bolt_clack",{...hc,g:.9}),Ge(18)),S.bolt=u,u||(S.creep=0),u===1&&i<.97&&at.unbolt()}}}function D5(n){let e=0,t=!1,i=()=>{t||(t=!0,Oi(.25),Ge(10),at.push())},r=()=>{Zd(1,.3,.16,e)};return r(),xn(()=>({at:q(-.022,.012,.335-.14*e),up:q(0,1,.2),sx:.1,sy:.02,sz:.3}),"point","i"),Ti=1/0,W("tap",{at:[0,.02,.3],g:.3,rate:1.7}),{step(){t||r()},move(s,a){t||(e=Pt((n.y0-a)/(innerHeight*.16)),e>=1&&i())},up(s){!t&&!s?.cancelled&&i()}}}function N5(){let n=le.now,e=S.bolt>.9&&v.allowBolt,t=!1,i=0;xn(()=>({at:q(-.33,.995-.03*S.handle,.05),up:q(0,.5,1)}),"grip","m"),Ti=1/0;let r=()=>{t||(t=!0,at.open())};return{step(){t||(S.handle=ss(1,S.handle+.2),e?le.now-n>.3&&r():le.now>i&&(i=le.now+1.1,S.rattle=.7,W("rattle",{at:[-.35,1,.04],g:.7}),Ge([10,40,10]),at.locked()))},move(){},up(s){Oi(.3),e&&!s.cancelled&&r()}}}var Fs=null,yg=.98;function Xa(n,e){let t=n.userData.x??=n.position.x;n.scale.x=1-.74*e,n.position.x=yg+(t-yg)*n.scale.x,n.scale.y=1+.1*Math.sin(e*fc),n===te.ravicover&&U5(n.visible,e)}function U5(n,e){let t=te.kitbag;t.position.y=S.bagY-(n?.1*(1-yt(Pt(e*1.3))):0),n&&(t.visible=e>.08)}function F5(n){Fs=null;let e=te.ravishape.visible?te.ravishape:te.ravicover,t=0,i=!1;xn(()=>({at:q(2.38-1.2*t,.9-.12*t,2.42),up:q(0,1,0)}),"grip","m"),Ti=1/0;let r=0,s=ss(170,innerHeight*.24);function a(){i=!0,Oi(.1),Xa(e,0),at.pull(e===te.ravishape?"shape":"cover")}return{move(o,l){i||(t=Pt(Qo(o-n.x0,l-n.y0)/s),Kt(t-r)>.3&&(r=t,W("blanket",{at:[1.7,.8,2.5],g:.6})),Xa(e,yt(t)*.9),t>=1&&a())},up(o){if(!i){if(!o?.cancelled&&t>=.6)return a();o?.cancelled||(at.tug?.(),t<.3&&(t=.45,W("blanket",{at:[1.7,.8,2.5],g:.55}),Xa(e,yt(t)*.9),Ge(9))),Oi(.1),Fs={o:e,k:yt(t)*.9}}}}}var Tn=(...n)=>e=>zn(e,n),gg=new Ut,Jd=new V,Kd=new V,qa=(n,e=.012)=>t=>{let i=In[n];i.updateWorldMatrix(!0,!1),i.getWorldQuaternion(gg).invert(),Jd.copy(t.origin).sub(xg.setFromMatrixPosition(i.matrixWorld)).applyQuaternion(gg),Kd.copy(t.direction).applyQuaternion(gg);let r=-Jd.z/Kd.z;if(!(r>0))return null;let s=Jd.x+Kd.x*r,a=Jd.y+Kd.y*r;return Kt(s)>=ia[n].w/2+e||Kt(a)>=ia[n].h/2+e?null:n.startsWith("p_str")?r-.05:.01+r*.001},dc=[["L",2.55,0,"kumar"],["L",2.55,1,"goh"],["L",5.55,0,"hafiz"],["L",5.55,1,"lim"],["R",5.55,0,"tan"],["R",5.55,1,"wee"]].map(([n,e,t,i],r)=>({n:i,i:r,at:[(n==="L"?-1:1)*2.35,t?1.62:.75,e],box:[(n==="L"?-1:1)*1.95,t?1.55:.68,e,1.9,.5,.9]})),O5=()=>v.phase==="night",kt=()=>O5()&&!v.busy,M_=()=>kt()&&S.door<.15,m_=()=>M_()||v.morning===1&&S.door<.15,T_=[[-2.45,3.62],[-2.45,4.2],[2.45,3.62],[2.45,4.2],[-.29,6.85],[.29,6.85]];async function z5(n,e,t){let i=n>=4,r="padlock"+n;if(gt[r]||(gt[r]={p:[i?e:e*.6,1.33,i?t-1:t],at:[e,1,t],look:[9,1,1.2],stand:1}),!await pi(r)||!kt())return;ri(q(e,.99,t),"pinch","i",.54),W("rattle",{at:[e,1,t],g:.6,rate:1.1+n*.05}),Ge(14),at.find("padlock"+n);let s=v.triedLocks||=new Set;if(s.add(n),s.size!==2||v.lockEcho||(v.lockEcho=!0,await N(1.3),!kt()||b.at!==r||v.ringing||v.siege))return;let[a,o]=T_[[...s][0]];W("rattle",{at:[a,1,o],g:1.4,ref:3,rate:.87}),Ht("(The first padlock rattles again.)","",2.5,2)}async function B5(){if(!(!await pi("drawer")||!kt())&&(ri(q(1.72,.655,.69),"grip","m",.6),W("rattle",{at:[1.72,.65,.7],g:.8,rate:.67}),Ge([15,65,18]),at.find("drawer"),b.shake=.12,Ht("(The drawer sticks.)","",1.6,2),await N(.82),!(!kt()||b.at!=="drawer"||v.ringing||v.siege)&&!v.drawerEcho)){v.drawerEcho=!0;for(let n=0;n<2;n++)W("knock2",{at:[1.72,.64,.56],g:.85,lp:1450}),await N(.4);Ht("(Two knocks from inside the drawer.)","",2.8,2)}}function V5(n){if(v.watch!=="drop")return null;let e=!1;return{move(){},step(){if(v.watch!=="drop"||n.moved||v.reported)return;let t=le.now-n.t0;t>.32&&!e&&(e=!0,Ge(9),ni("Keep holding to report Ravi missing",1/0)),t>=.85&&(v.reported=!0,Ge(24))},up(){v.watch!=="drop"||v.reported||(n.cancelled||n.moved||le.now-n.t0>.32?at.retryCall():xa())}}}var H5=()=>[.125,.055,-.05].map(n=>ue.at.clone().addScaledVector(ue.arm,-n)),G5=(n,e)=>{let t=H5();return kh(n,e,t)<Pt(Lh(t[1],.062),38,88)};function W5(){Ti=1/0,xn(()=>({at:ue.at.clone().addScaledVector(ue.arm,-.1).addScaledVector(ue.up,.01),up:q(.6,.6,.6),sx:.12,sy:-.3,sz:.06}),"grip","i")}var Ya=[{id:"drawer",when:kt,hit:Tn(1.72,.65,.675,.43,.13,.055),tap:B5},...T_.map(([n,e],t)=>({id:"padlock"+t,when:kt,hit:Tn(n,.97,e,t<4?.09:.56,1.8,t<4?.56:.09),tap:()=>z5(t,n,e)})),{id:"checkHand",exact:!0,when:()=>v.checkHand,hit:(n,e,t)=>he.assist||G5(e,t)?.001:null,grab:()=>(v.openingHand=!0,W5(),Ge(9),{move(){},up(n){he.assist&&!n.cancelled||(v.openingHand=!1,Oi(.2))}})},{id:"offHand",when:()=>v.checkHand,hit:()=>.002,tap(){}},{id:"answerLee",when:()=>v.answerNow,hit:()=>0,tap:()=>{v.triedAnswer=!0,v.answerNow=!1,Ge(12)}},{id:"watchPhone",when:()=>v.watch==="lift"||v.watch==="drop",hit:Tn(1.72,.87,.26,.36,.28,.34),grab:V5,tap:()=>{v.watch==="lift"&&is()}},{id:"tapping",when:()=>v.tapping&&S.held,hit:()=>.001,grab:n=>{let e=!1;return{move(){},step(){!e&&v.tapping&&v.taps.length<3&&S.held&&le.now-n.t0>=.8&&(e=!0,Ge(18),xa())},up(t){e||t.cancelled||t.moved||!v.tapping||!S.held||v.taps.length>=3||(St.tap=.8,W("tap",{via:"phone",g:1.6,rate:.8}),Ge(12),at.tapped(le.now),ni(["","Two more taps","One more tap","Listen"][v.taps.length],1/0))}}}},{id:"match",when:()=>kt()&&v.phase==="night"&&v.match==="desk"&&(v.tested||["desk","book","dial"].includes(b.at)),hit:n=>zn(n,[cc[0],cc[1],cc[2]+.01,.085,.04,.075])&&.01,tap:async()=>{!["desk","book","dial"].includes(b.at)&&!await pi("desk")||v.opened||v.reveal||v.match!=="desk"||(ri(q(...cc),"pinch","i",.5,q(.3,1,.2)),at.take())}},{id:"push",when:()=>kt()&&v.match==="pocket",at:["gap"],hit:()=>.001,grab:D5},{id:"title",when:()=>v.phase==="title",hit:()=>0,tap:()=>at.title()},{id:"putback",when:()=>vt&&vt.to,hit:()=>0,tap:Kh},{id:"decision",exact:!0,when:v_,at:["decide"],hit:(n,e,t)=>jd(e,t)?.001:null,grab:S5},{id:"tick",when:()=>v.phase==="roll"||v.phase==="last"&&b.at==="book",at:["book"],hit:n=>{let e=jo(n);if(!e||e.u<-.02||e.u>1.04)return null;let t=Math.round((e.v*zs+12-oa(0))/62);return t<0||t>7||e.v<.26?null:(Ya.row=t,.01)},tap:()=>at.tick(Ya.row)},{id:"rub",when:()=>v.phase==="night"&&kt()&&!v.corrected&&et.sheets[et.top]?.canvas===fr.page&&et.sheets[et.top].f<.05,at:["book"],hit:n=>{let e=jo(n),t=ga(5);return e&&Kt(e.u-t.x/rs)<.12&&Kt(e.v-t.y/zs)<.052?.01:null},grab:R5},{id:"page",when:()=>kt()&&v.phase!=="last",at:["book"],hit:Tn(1.4,.78,.475,.26,.04,.36),grab:S_},{id:"book",when:()=>kt()&&b.at!=="book",hit:n=>b.at==="choice"?zn(n,[1.39,.78,.48,.62,.36,.52]):zn(n,[1.4,.78,.475,.26,.05,.36]),go:"book"},{id:"dial",when:()=>(kt()||v.watch==="dial")&&!Os&&!(v.ringing&&!S.held),at:["dial"],hit:n=>{let{r:e}=Dh(0,0,n);return e<.062&&e>.018?.01:null},grab:n=>{let e=Dh(n.x0,n.y0),t=-1,i=.3;for(let r=0;r<10;r++){let s=Kt(e.a-ko(r));s=ss(s,Kt(s-2*fc)),s<i&&(i=s,t=r)}return t<0||e.r>.064?null:(S.held||is(),_5(t,e.a))}},{id:"phone",when:kt,hit:Tn(1.72,.87,.26,.3,.2,.24),tap:async()=>{if(S.held){Qd();return}if(Ge(8),b.at==="dial"||v.ringing&&b.at==="desk")is();else{let n=v.ringing;await pi(n?"desk":"dial")&&(n||v.ringing)&&is()}}},{id:"torch",when:()=>kt()&&!S.torch,hit:Tn(1.94,.77,.48,.17,.12,.22),tap:async()=>{b.at!=="desk"&&b.at!=="dial"&&!await pi("desk")||(S.torch=!0,S.torchOn=!0,W("torch",{g:.7}),W("cloth",{g:.3}),Ge(12),at.find("torch"))}},{id:"leaf",when:()=>kt()&&S.doorTo>.5&&S.door>.7,at:["open","door"],hit:Tn(.43,1.03,.45,.12,2.02,.92),tap:()=>{ri(q(.4,1,.8),"palm","p",.5),at.shut()}},{id:"follow",at:["hall"],when:()=>kt()&&v.hunt?.state==="lure",hit:n=>zn(n,[v.hunt.x,1,-1.15,1.4,2.4,1.55]),go:"d43"},{id:"out",when:()=>kt()&&S.door>.7,at:["open","door"],hit:Tn(0,1,-.6,.9,2.1,.9),go:"hall"},{id:"in",when:()=>kt()&&S.door>.7&&gt[b.at].out,hit:Tn(0,1.03,-.12,1,2.1,.16),go:"open"},...[42,43,44].map(n=>({id:"count"+n,when:kt,at:["d"+n],hit:qa("p_str"+n,.02),tap:()=>{let e=In["p_str"+n].position;ri(q(e.x-.09,e.y-.04,e.z-.004),"point","i",.6),W("tap",{at:[e.x,e.y,e.z],g:.4}),at.dust(n)}})),...[42,43].map(n=>({id:"d"+n,when:()=>kt()&&gt[b.at].out,hit:Tn(n===42?-12.5:-6.4,1.1,-.12,1.9,2.3,.14),tap:()=>{if(b.at!=="d"+n){pi("d"+n);return}let e=gt[b.at].at[0]+.5;ri(q(e,1.32,-.11),"fist","k",.5);for(let t=0;t<2;t++)W("knock_me",{at:[e,1.3,-.1],g:.9,delay:.12+t*.34});at.other(n)}})),{id:"bolt",when:m_,at:["door"],hit:n=>{let e=zn(n,[-.385+S.bolt*.083,1.15,.035,.3,.15,.09]);return e&&e-.2},grab:k5},{id:"handle",when:m_,at:["door"],hit:n=>{let e=zn(n,[-.345,.985,.03,.24,.16,.1]);return e&&e-.15},grab:N5},{id:"switch",when:kt,at:["door","lockRavi","orders"],hit:Tn(-.66,1.32,.02,.13,.17,.06),tap:()=>{ri(q(-.65,1.32,.035),"point","i",.5),W("tap",{at:[-.66,1.32,.03],g:.8,rate:.8}),at.switch()}},{id:"gap",when:M_,at:["door"],hit:Tn(0,.1,.12,.96,.34,.5),go:"gap"},{id:"wood",when:kt,at:["door"],hit:n=>S.door<.1?zn(n,[0,1.15,0,.92,1.8,.03]):null,grab:P5},{id:"knockout",when:()=>v.shutOut,hit:n=>zn(n,[0,1.1,-.13,.96,2.1,.1])??3,tap:n=>{let e=q(Pt(or(n.x0,n.y0).direction.x*1.1,-.3,.3),1.34,-.17);ri(e,"fist","k",.5),W("knock_me",{at:[e.x,1.3,-.1],g:1}),S.rattle=.12,Ge(14),at.knock(le.now)}},{id:"door",when:()=>kt()&&b.at!=="door"&&!gt[b.at].out&&S.door<.7,hit:Tn(0,1.03,0,.94,2.06,.06),go:"door"},{id:"doorway",when:()=>kt()&&!["door","open"].includes(b.at)&&!gt[b.at].out&&S.door>.7,hit:Tn(0,1.03,0,.94,2.06,.06),go:"open"},{id:"directory",when:()=>kt()&&!S.held,at:["desk","dial"],hit:qa("p_card",.012),tap:()=>$o("p_card")},{id:"lever",when:kt,at:["desk","dial"],hit:Tn(1.575,1.66,.02,.12,.26,.08),tap:()=>{W("rattle",{at:[1.57,1.66,0],g:.3,rate:1.4}),Ge(8),at.lever()}},{id:"orders",when:kt,hit:Tn(.725,1.53,.01,.27,.36,.05),go:"orders"},...["p_photo"].map(n=>({id:n,when:()=>kt()&&Kt(S.lockRavi)>1,at:["lockRavi"],hit:qa(n,.026),tap:()=>$o(n)})),{id:"p_birthday",when:()=>kt()&&Kt(S.lockRavi)>1,at:["lockRavi"],hit:qa("p_birthday",.03),tap:()=>$o("p_birthday")},{id:"p_cig",when:()=>kt()&&Kt(S.lockLee)>1,at:["lockLee"],hit:qa("p_cig",.03),tap:()=>$o("p_cig")},{id:"boots",when:()=>kt()&&Kt(S.lockLee)>1,at:["lockLee","low"],hit:Tn(-1.6,.2,.3,.5,.3,.5),tap:async()=>{b.at!=="low"&&!await pi("low")||(ri(q(-1.52,.2,.46),"point","i",.9),W("drip",{at:[-1.5,.2,.4],g:.8}),at.find("boots"))}},...[["lockRavi",-1],["lockLee",-1.6]].map(([n,e])=>({id:n,when:kt,hit:Tn(e,.97,.28,.58,1.85,.54),tap:async()=>{if(b.at!==n){let t=!["lockRavi","lockLee","low"].includes(b.at);if(!await pi(n))return;if(Kt(S[n+"To"])>1||t&&v.found.size<1){n==="lockRavi"&&Kt(S.lockRaviTo)>1&&tt(-.76,1.27,.5,.9);return}}Kt(S[n+"To"])<1?q5(n,e):n==="lockRavi"&&(W("page",{g:.25}),tt(-.76,1.27,.5,.9))}})),{id:"blanket",when:()=>kt()&&!v.bare,at:["bed"],hit:Tn(1.95,.68,2.55,1.95,.6,1),grab:F5},{id:"bedRavi",when:kt,hit:Tn(1.95,.62,2.55,1.95,.6,1),go:"bed"},...dc.map(n=>({id:"sleep",when:kt,hit:Tn(...n.box),tap:async()=>{Qo(ee.position.x-n.at[0],ee.position.z-n.at[2])>2.9?await pi(n.at[2]>4?"aisle":"bed")&&tt(...n.at):at.murmur(n)}})),...[-1.3,1.3].map(n=>({id:"window",when:kt,hit:Tn(n,1.65,7.4,1.85,1.35,.1),go:"window"}))],Ja=n=>Ya.unshift(...n),Mg=n=>{let e=new Set(n);for(let t=Ya.length;t--;)e.has(Ya[t].id)||Ya.splice(t,1)};function q5(n,e){let t=Kt(S[n+"To"])<1;S[n+"To"]=t?2.6*(S.lockSign||1):0,ri(q(e+.22,1.15,.56),"pinch","i",.5),W(t?"locker_open":"locker_shut",{at:[e,1.2,.5],g:.7}),at.noise?.([e,1.2,.5]),Ge(12),t&&(at.find(n),n==="lockRavi"&&tt(-.76,1.27,.5,.9))}var X5=["door","lockRavi","third","him","aisle","window","desk"];function Y5(n,e){let t=Ho(or(n,e),1,0);if(t&&gt[b.at].out)return t.z>-.1?null:t.x>-2.6?"d44":t.x>-9.6?"d43":"d42";if(!t||t.z<.1||t.z>7.3||Kt(t.x)>2.9)return null;let i=null,r=9;for(let s of X5){let a=Qo(gt[s].p[0]-t.x,gt[s].p[2]-t.z);a<r&&(r=a,i=s)}return i}var Z5=new Set(["follow","in","count42","count43","count44","d42","d43","knockout","putback"]);function A_(n,e){let t=null,i=1/0;for(let[r,s,a]of[[0,0,0],[0,14,.25],[0,-14,.25],[14,0,.25],[-14,0,.25]]){let o=or(n+r,e+s);for(let l of Ya){if(l.exact&&(r||s)||v.phase==="night"&&gt[b.at].out&&!Z5.has(l.id)||l.when&&!l.when()||l.at&&!v5(l))continue;let c=l.hit(o,n+r,e+s);c==null||c!==c||c+a<i&&(i=c+a,t=l)}if(t&&!r&&!s)break}return t}function g_(n){S.held&&!Qd()||pi(n)}var Mi=null;function Tg(n,e,t,i){if(at.any(),Mi){if(!i)return;Ka(Mi.id)}let r={id:n,x:e,y:t,x0:e,y0:t,t0:le.now,moved:!1,h:null,target:null,trip:b.trip};if(Mi=r,S.torch&&e<innerWidth*.36&&t>innerHeight*.8&&!["gap","press","desk","book","dial"].includes(b.at)){r.target={tap(){S.torchOn=!S.torchOn,W("torch",{g:.6,rate:S.torchOn?1:.92}),Ge(8)}};return}r.target=A_(e,t),Oa("tap",{scene:v.phase,at:[+(e/innerWidth).toFixed(2),+(t/innerHeight).toFixed(2)],hit:r.target?.id||null,meant:Zv()}),r.target?.grab&&(r.h=r.target.grab(r),r.h?.down?.(e,t))}function Ag(n,e,t){let i=Mi;if(!i||i.id!==n)return;let r=e-i.x,s=t-i.y;i.x=e,i.y=t,Qo(e-i.x0,t-i.y0)>9&&(i.moved=!0),i.h?i.h.move(e,t,r,s)==="look"&&(i.h=null,i.target=null):i.moved&&v.phase!=="title"&&(b.grab=!0,k0(r,s))}function Eg(n){let e=Mi;if(!e||e.id!==n)return;if(Mi=null,b.grab=!1,!e.moved&&!e.h&&!v.opened&&["d42","d43"].includes(b.at)&&(v.hunt?.calls||v.hunt?.state==="retreat"||le.now<v.backBy)&&!e.target?.id?.startsWith("count")){pi("open");return}if(e.h){e.h.up(e);return}if(e.trip!==b.trip)return;if(e.moved){let i=gt[b.at].up;i&&b.t>=1&&kt()&&Kt(e.x-e.x0)>innerWidth*.3&&Kt(e.x-e.x0)>Kt(e.y-e.y0)*1.3&&g_(i);return}let t=e.target;if(!(t?.when&&!t.when())){if(t?.tap)t.tap(e);else if(t?.go)t.go!==b.at&&pi(t.go);else if(kt()){let i=Y5(e.x,e.y),r=gt[b.at].up;r?g_(r):S.held?Qd():i&&i!==b.at&&pi(i)}}}var Ka=n=>{if(Mi&&(n==null||n===Mi.id)){let e=Mi;Mi=null,b.grab=!1,e.cancelled=!0,e.h?.up(e)}};function Rg(n){Mi?.h&&Mi.trip!==b.trip&&Ka(),Mi?.h?.step?.(n),b5(n),E5(n),C5(n),S.handle>.01&&(S.handle*=uc(-n*5)),Fs&&(Fs.k*=uc(-n*7),Xa(Fs.o,Fs.k),Fs.k<.01&&(Xa(Fs.o,0),Fs=null)),S.boltTurn=(S.boltTurn||0)+((v.bolting?.5:0)-(S.boltTurn||0))*(1-uc(-n*12)),Mn.muffle+=((v.pressing?1:b.at==="gap"?.7:b.at==="door"?.25:0)-Mn.muffle)*(1-uc(-n*6)),Mn.inside=yt(Kt(S.door)/1.2),le.now>Ti&&(Yn(),Ti=1/0)}function np(){Mi=null,Wa.on="",Os=null,Yh=null,Fs=null,Ti=0,ur(""),Qe.on=Qe.lay=Qe.rub=Qe.offer=!1,di=null,S.dial=0,vt&&(vt.m.material.uniforms.probe.value.copy(vt.pr),vt.parent.add(vt.m),vt.m.position.copy(vt.p0),vt.m.quaternion.copy(vt.q0),vt=null),v.lifted=null,Yn(),S.held=!1}var An=(...n)=>new V(...n),ip={texture:"assets/ravi-face.webp",eyes:[.504,.453,.136],mouth:[.509,.744,.097],jaw:1.11,cheek:1.035,chin:.004,nose:1.09,brow:.002,skin:[.94,.86,.79],hair:[.019,.013,.012],hairline:.063,shirt:[.69,.79,.68],build:1.045,fingerCurl:.92},rp={sit:[[.21935,.70285,.2398],[.145,.57,.164],[.684,.092,-.724],[.727,0,.687]],lean:[[.27765,.56448,.32522],[.192,.505,.203],[.727,-.068,-.683],[.483,-.656,.58]],fallen:[[.03592,.81197,.00767],[.017,.677,.005],[-.027,.102,-.994],[.732,.679,.05]],slump:[[.00197,.49125,-.39445],[0,.5,-.25],[-.988,.069,-.138],[-.052,-.991,-.126]],door:[[.04166,1.39028,.27864],[0,1.26,.18],[.982,-.188,-.03],[-.099,-.637,.764]]};function Lg([n,e,t,i]){let r=An(...t).normalize(),s=An(...i).cross(r).normalize(),a=r.clone().cross(s);return{origin:An(...n),pivot:An(...e),axes:new dt().set(r.x,s.x,a.x,r.y,s.y,a.y,r.z,s.z,a.z)}}var zi=(n,e,t)=>{let i=Math.max(0,Math.min(1,(t-n)/(e-n)));return i*i*(3-2*i)};function J5(n){let e=n.attributes.position,t=n.index.array,i=new Uint32Array(e.count),r=new Map,s=l=>{for(;i[l]!==l;)l=i[l]=i[i[l]];return l};for(let l=0;l<e.count;l++){let c=Math.round(e.getX(l)*1e4)+","+Math.round(e.getY(l)*1e4)+","+Math.round(e.getZ(l)*1e4);r.has(c)||r.set(c,l),i[l]=r.get(c)}for(let l=0;l<t.length;l+=3){let c=s(t[l]);i[s(t[l+1])]=c,i[s(t[l+2])]=c}let a=new Map;for(let l=0;l<e.count;l++){let c=s(l);a.has(c)||a.set(c,{count:0,at:An()});let h=a.get(c);h.count++,h.at.add(An().fromBufferAttribute(e,l))}for(let l of a.values())l.at.divideScalar(l.count);let o=[...a.values()].sort((l,c)=>c.count-l.count);return{at:l=>a.get(s(l)),cloth:o[0],head:o[1]}}var E_={sit:[[.116,.559,.14],45,.104],lean:[[.118,.488,.152],45,.13],fallen:[[.012,.65,0],90,.087],door:[[.019,1.313,.095],0,.095],slump:[[0,.485,-.225],180,.1]},Ig=An(0,1,0);function K5(n,e){let[t,i,r]=E_[e],s=An(...t),a=i*Math.PI/180,o=d=>d.clone().sub(s).applyAxisAngle(Ig,-a);if(e==="slump")return o;let l=[],c=[],h=[],f=[];for(let d of[-1,1]){let y=l.length/3;for(let m=0;m<=6;m++)for(let g=0;g<=6;g++){let w=m/6,I=g/6,_=d*(.01+.049*w+I*(.052-.018*w)),C=.032*w-.062*I*(1-w)-.018*I*w,R=r-.076*w*w+.011*Math.sin(I*Math.PI)-.014*I*w+.002,x=An(_,C,R).applyAxisAngle(Ig,a).add(s);if(l.push(...x.toArray()),c.push(I,w),f.push(_,C,R,4),m&&g){let A=y+m*7+g;h.push(A-8,A-7,A,A-8,A,A-1)}}}let u=new Qn;u.setAttribute("position",new Vt(new Float32Array(l),3)),u.setAttribute("uv",new Vt(new Float32Array(c),2)),u.setAttribute("prop",new Vt(new Float32Array(l.length/3*4),4)),u.setAttribute("anatomy",new Vt(new Float32Array(f),4)),u.setIndex(h),u.computeVertexNormals();let p=new He(u,n.material);return p.name="folded collar",p.layers.mask=n.layers.mask,n.add(p),o}var $5=[[[.2959,.579,.419],[.866,.433,.251],[.061,-.589,.806]],[[.4324,.1789,.3875],[.329,-.6,.729],[.761,-.289,-.581]]].map(([n,e,t])=>({c:An(...n),x:An(...e),y:An(...t),z:An(...e).cross(An(...t)).normalize()}));function j5(n,e,t){let{c:i,x:r,y:s,z:a}=$5[e],o=n.clone().sub(i),l=o.dot(s),c=zi(-.006,.075,o.dot(r)),h=t*c*(e?1:.16+.84*zi(.012,.043,l));n.addScaledVector(a,-.034*h).addScaledVector(r,-.021*h).addScaledVector(s,-.26*l*c);let f=(1-zi(-.061,-.034,l))*(1-zi(-.01,.013,o.dot(r)));n.addScaledVector(s,.023*f*t).addScaledVector(r,.012*f*t)}var Pg=new WeakMap;function kg(n,e,t,i){let{geometry:r,material:s}=n,a=r.attributes.position;if(Pg.has(r))throw Error("Use makeRecruit for a second character");Pg.set(r,{pose:e,positions:a.array.slice()});let{origin:o,axes:l}=Lg(rp[e]),c=l.clone().transpose(),h=K5(n,e),f=J5(r),u=new Float32Array(a.count*4),p=An(),d=An(),y=An();for(let m=0;m<a.count;m++){p.fromBufferAttribute(a,m),d.copy(p).sub(o).applyMatrix3(c);let{x:g,y:w,z:I}=d,_=Math.abs(g),C=f.at(m),R=0;if(C===f.head){R=1;let x=zi(.04,.096,-w),A=zi(-.068,.008,I),F=1-zi(.009,.023,_),k=x*(1-zi(.012,.048,_)),O=(t.jaw-1)*x+(t.cheek-1)*(1-zi(.015,.062,Math.abs(w+.033)));y.set(g*O,-t.chin*k,t.chin*k+(t.nose-1)*Math.max(0,I-.018)*F*(1-zi(.03,.05,Math.abs(w+.032)))+t.brow*(1-zi(.006,.021,Math.abs(w-.02)))),p.addScaledVector(y.applyMatrix3(l),A*zi(-.142,-.112,w))}else if(C===f.cloth){R=2,d.copy(h(p));let x=(1-zi(.12,.22,Math.abs(d.y+.09)))*(1-zi(.16,.25,Math.abs(d.x)))*(1-zi(.13,.21,d.z)),A=.0028*Math.sin(162*d.y+19*d.x+1.5*Math.sin(44*d.x));y.set(d.x*(t.build-1),0,A),p.addScaledVector(y.applyAxisAngle(Ig,E_[e][1]*Math.PI/180),x)}else e==="sit"&&C.count>550&&C.at.z>.32?(R=5,j5(p,C.at.y<.3?1:0,t.fingerCurl)):C.count>500&&C.count<1300&&e!=="slump"?R=5:C.count<100&&Math.abs(w)<.042&&_<.068&&I>-.02&&(R=3,y.copy(C.at).sub(o).applyMatrix3(c).y>.014&&p.addScaledVector(y.set(0,0,-.022).applyMatrix3(l),1));a.setXYZ(m,p.x,p.y,p.z),u.set([d.x,d.y,d.z,R],4*m)}a.needsUpdate=!0,r.computeBoundingSphere(),r.setAttribute("anatomy",new Vt(u,4)),s.defines.RECRUIT=1,Object.assign(s.uniforms,{portrait:{value:i},eyeMap:{value:An(...t.eyes)},mouthMap:{value:An(...t.mouth)},complexion:{value:An(...t.skin)},crop:{value:An(...t.hair)},hairline:{value:t.hairline},fabric:{value:An(...t.shirt)}}),s.needsUpdate=!0}function R_(n,e={},t=n.material.uniforms.portrait?.value){let i=Pg.get(n.geometry);if(!i||!t)throw Error("A fitted recruit and a face texture are required");let r=n.geometry.clone();r.attributes.position.array.set(i.positions),r.setDrawRange(0,r.index.count);let s=n.material,a=new s.constructor({glslVersion:s.glslVersion,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,defines:{...s.defines},side:s.side,uniforms:{...s.uniforms}});for(let l of["gaze","gesture","focus","expression","offer"])a.uniforms[l]&&(a.uniforms[l]={value:new Float32Array(a.uniforms[l].value.length)});a.uniforms.probe={value:s.uniforms.probe.value.clone()},a.uniforms.gain={value:s.uniforms.gain.value};let o=new He(r,a);return o.layers.mask=n.layers.mask,o.position.copy(n.position),o.quaternion.copy(n.quaternion),kg(o,i.pose,{...ip,...e},t),o}var ya=(n=0,e=0,t=0)=>new V(n,e,t),sp=()=>new Ut;function C_(n){let e=n.map(P=>P[0]),t=Object.fromEntries(e.map((P,z)=>[P,z])),i=n.map(P=>P[1]),r=n.map(P=>ya(P[2],P[3],P[4])),s=e.map(sp),a=r.map(P=>P.clone()),o=new Float32Array(e.length*16),l=ya(),c=ya(),h=ya(),f=ya(),u=sp(),p=sp(),d=new Rt,y=new Sr,m=(P,z)=>r[t[P]].distanceTo(r[t[z]]),g={},w={L:!1,R:!1};for(let P of"LR"){let z=r[t["hand"+P]],G=r[t["idxa"+P]],$=r[t["fina"+P]],Z=G.clone().add($).multiplyScalar(.5).sub(z).normalize(),re=G.clone().sub($);re.addScaledVector(Z,-re.dot(Z)).normalize();let X=ya().crossVectors(Z,re),oe=r[t["thub"+P]].clone().sub(z);X.dot(oe)<0&&X.negate();let be=ya().crossVectors(Z,X).normalize();g[P]={curl:be,inv:new Rt().makeBasis(be,Z,X).transpose()}}let I=P=>{let z=t[P],G=i[z];return G<0?a[z]:a[z].copy(r[z]).sub(r[G]).applyQuaternion(s[G]).add(a[G])},_=(P,z)=>(s[t[P]].copy(z),I(P)),C=P=>_(P,s[i[t[P]]]),R=(P,z,G,$)=>{h.copy(G).applyQuaternion(z),p.setFromUnitVectors(h,$),P.multiplyQuaternions(p,z)};function x(P,z,G,$,Z,re){l.copy($).sub(P);let X=l.length(),oe=(z+G)*.998;X>oe&&(X=oe),X<.05&&(X=.05),l.normalize();let be=(z*z-G*G+X*X)/(2*X),Ie=Math.sqrt(Math.max(0,z*z-be*be));return c.copy(Z).addScaledVector(l,-Z.dot(l)).normalize(),re.copy(P).addScaledVector(l,be).addScaledVector(c,Ie),f.copy(P).addScaledVector(l,X)}let A={};for(let P of"LR")for(let[z,G]of[["thigh","shin"],["shin","foot"],["arm","fore"],["fore","hand"]])A[z+P]=r[t[G+P]].clone().sub(r[t[z+P]]).normalize();let F=ya(),k=ya(),O=[m("thighL","shinL"),m("shinL","footL")],Y=[m("armL","foreL"),m("foreL","handL")];return{I:t,W:s,P:a,rest:r,out:o,away:w,place:I,set:_,follow:C,legs:O,arms:Y,turn:(P=0,z=0,G=0,$="YXZ")=>sp().setFromEuler(y.set(P,z,G,$)),leg(P,z,G,$){let Z=I("thigh"+P);k.copy(x(Z,O[0],O[1],z,$,F)),u.copy(s[t.hips]).slerp(G,.5),R(s[t["thigh"+P]],u,A["thigh"+P],l.copy(F).sub(Z).normalize()),I("shin"+P),R(s[t["shin"+P]],u,A["shin"+P],l.copy(k).sub(a[t["shin"+P]]).normalize()),_("foot"+P,G),C("toe"+P)},arm(P,z,G){let $=I("arm"+P);k.copy(x($,Y[0],Y[1],z,G,F)),u.copy(s[t["clav"+P]]),R(s[t["arm"+P]],u,A["arm"+P],l.copy(F).sub($).normalize()),I("fore"+P),R(s[t["fore"+P]],s[t["arm"+P]],A["fore"+P],l.copy(k).sub(a[t["fore"+P]]).normalize()),s[t["twist"+P]].copy(s[t["fore"+P]]),I("twist"+P),s[t["hand"+P]].copy(s[t["fore"+P]]),I("hand"+P)},palm(P,z,G){let $=l.copy(z).normalize(),Z=c.copy(G).addScaledVector($,-G.dot($)).normalize();d.makeBasis(h.crossVectors($,Z),$,Z).multiply(g[P].inv),s[t["hand"+P]].setFromRotationMatrix(d);let re=s[t["fore"+P]],X=h.copy(A["fore"+P]).applyQuaternion(re);u.copy(s[t["hand"+P]]).multiply(p.copy(re).invert());let oe=u.x*X.x+u.y*X.y+u.z*X.z;p.set(X.x*oe,X.y*oe,X.z*oe,u.w).normalize(),s[t["twist"+P]].copy(u.identity().slerp(p,.55)).multiply(re),I("hand"+P)},fingers(P,z,G,$=z,Z=.2){let re=g[P].curl,X=(oe,be,Ie)=>{u.setFromAxisAngle(re,Ie),s[t[oe+P]].multiplyQuaternions(s[t[be+P]],u),I(oe+P)};X("idxa","hand",$),X("idxb","idxa",$===z?G:$*.7),X("fina","hand",z),X("finb","fina",G),X("thua","hand",Z*.5),X("thub","thua",Z)},commit(){for(let P=0;P<e.length;P++){let z=r[P];d.makeRotationFromQuaternion(s[P]);let G=d.elements;l.copy(z).applyQuaternion(s[P]),G[12]=a[P].x-l.x,G[13]=a[P].y-l.y,G[14]=a[P].z-l.z,o.set(G,P*16)}for(let P of"LR")if(w[P]){for(let z of e)if(z.endsWith(P)&&!/^(clav|arm|eye|thigh|shin|foot|toe)/.test(z)){let G=t[z],$=z==="fore"+P||z==="twist"+P,Z=r[t["fore"+P]],re=r[t["hand"+P]],X=l.copy(re).sub(Z).normalize(),oe=$?.25:0,be=d.fromArray(o,($?G:t["hand"+P])*16).elements,Ie=be.slice(),ht=$?Z:re,ne=[0,1,2].map(ke=>{let ve=[0,0,0];ve[ke]=oe;let rt=[X.x,X.y,X.z][ke]*($?1-oe:0);return[ve[0]+X.x*rt,ve[1]+X.y*rt,ve[2]+X.z*rt]});for(let ke=0;ke<3;ke++)for(let ve=0;ve<3;ve++)o[G*16+ke*4+ve]=Ie[ve]*ne[ke][0]+Ie[4+ve]*ne[ke][1]+Ie[8+ve]*ne[ke][2];let we=[ht.x,ht.y,ht.z],Be=[0,1,2].map(ke=>we[ke]-(ne[0][ke]*we[0]+ne[1][ke]*we[1]+ne[2][ke]*we[2]));for(let ke=0;ke<3;ke++)o[G*16+12+ke]=Ie[ke]*Be[0]+Ie[4+ke]*Be[1]+Ie[8+ke]*Be[2]+Ie[12+ke]}}return o}}}var{sin:mi,cos:I_,max:tl,min:Og,abs:Ng,exp:nl,PI:dr,atan2:op,hypot:zg,random:el}=Math,Se=(n=0,e=0,t=0)=>new V(n,e,t),Q5={u2:Uint16Array,i2:Int16Array,u1:Uint8Array,i1:Int8Array},It={get belt(){return ls},ok:!1,ready:null,ravi:null,boy:null,sgt:null,men:[]},$a=()=>It.ready||=(async()=>{let n=()=>{},[e,t,i,r,s,a,o]=await Promise.all([Tr("assets/folk.bin.gz").then(_=>_.arrayBuffer()),...["ravi_h","boy_h","sgt_h","folk_hn","folk_b","folk_bn"].map(_=>Ro(`assets/${_}.webp`,n))]),l=Gy(new Uint8Array(e)),c=l.buffer.slice(l.byteOffset,l.byteOffset+l.byteLength),h=new DataView(c).getUint32(0,!0),f=JSON.parse(new TextDecoder().decode(new Uint8Array(c,4,h))),u={};for(let _ in f.arrays){let C=f.arrays[_];C.length===3&&typeof C[0]=="string"&&(u[_]=new Q5[C[0]](c,4+h+C[1],C[2]))}let p=_=>{let C=u[_],R=f.arrays[_+"_lo"],x=f.arrays[_+"_hi"],A=new Float32Array(C.length);for(let F=0;F<C.length;F++)A[F]=R[F%3]+C[F]/65535*(x[F%3]-R[F%3]);return new Vt(A,3)},d=(_,C,R,x)=>{let A=new Qn;return A.setAttribute("position",p(_)),A.setAttribute("normal",new Vt(u[C],4,!0)),A.setAttribute("uv",new Vt(u[R],2,!0)),A.setAttribute("ao",new Vt(u[x+"_ao"],2,!0)),A.setAttribute("skinIndex",new Vt(u[x+"_si"],4)),A.setAttribute("skinWeight",new Vt(u[x+"_sw"],4)),A.setIndex(new Vt(u[x+"_i"],1)),A},y=_=>{let C=d(_+"_p",_+"_n","h_uv","h");C.setAttribute("eyes",new Vt(u.h_eye,4,!0));for(let R of["blink","open","brows","smile"])C.setAttribute(R,new Vt(u[_+"_"+R],4,!0));return C};It.ravi=ap(f,y("ravi"),d("b_p","b_n","b_uv","b"),{head:t,hn:s,body:a,bn:o},{tone:Se(.47,.325,.235),size:1}),It.boy=ap(f,y("boy"),d("b_p","b_n","b_uv2","b"),{head:i,hn:s,body:a,bn:o},{tone:Se(.655,.52,.425),size:.945});let m=u.b_uv3=u.b_uv.slice();for(let _=0;_<m.length;_+=2)m[_]>.84*65535&&m[_]<.955*65535&&m[_+1]>.545*65535&&m[_+1]<.7*65535&&(m[_]+=.063*65535,m[_+1]+=.158*65535);It.sgt=ap(f,y("sgt"),d("b_p","b_n","b_uv3","b"),{head:r,hn:s,body:a,bn:o},{tone:Se(.545,.4,.29),size:1.035,more:d("c_p","c_n","c_uv","c")});let g=u.b_uv4=u.b_uv.slice();for(let _=0;_<g.length;_+=2)g[_]>.84*65535&&g[_]<.955*65535&&g[_+1]>.545*65535&&g[_+1]<.7*65535&&(g[_]=.874*65535,g[_+1]=.575*65535);let w=d("b_p","b_n","b_uv4","b"),I={ravi:It.ravi.meshes.head.geometry,boy:It.boy.meshes.head.geometry};It.men=[["boy",[.62,.47,.35],1],["ravi",[.4,.27,.19],.97],["boy",[.6,.45,.34],.955],["ravi",[.47,.32,.23],1.02]].map(([_,C,R])=>ap(f,I[_],w,{head:_==="boy"?i:t,hn:s,body:a,bn:o},{tone:Se(...C),size:R,fur:3})),It.boy.root.traverse(_=>{_.renderOrder=3});for(let _ of[t,i,r,s,a,o])Rn.initTexture(_);for(let _ of[!0,!1])It.ravi.place(_),It.boy.place(_),It.sgt.place(_),Rn.compile(Ye,ee);return It.ok=!0})().catch(n=>(console.warn("folk",n),It.ready=null,!1));function ap(n,e,t,i,{tone:r,size:s,more:a,fur:o=a?5:9}){let l=C_(n.bones),c=new hn,h=Se(),f={},u={};for(let[_,C,R,x]of[["head",e,i.head,i.hn],["body",t,i.body,i.bn],...a?[["more",a,i.body,i.bn]]:[]]){f[_]=[!1,!0].map(F=>Vy({tex:R,nor:x,head:_==="head",hut:F,bones:l.out,tone:r,look:h}));let A=u[_]=new He(C,f[_][0]);A.frustumCulled=!1,c.add(A)}let p=e.attributes.position,d=e.index.array,y=[],m=_=>p.getY(_)>1.6&&(p.getY(_)>1.7||p.getZ(_)<.105)&&(!a||p.getY(_)<1.75);for(let _=0;_<d.length;_+=3)(m(d[_])||m(d[_+1])||m(d[_+2]))&&y.push(d[_],d[_+1],d[_+2]);let g=new Qn;for(let _ in e.attributes)g.setAttribute(_,e.attributes[_]);g.setIndex(y);let w=Array.from({length:o},(_,C)=>{let R=(C+1)/10,x=new He(g,null);return x.frustumCulled=!1,x.mats=f.head.map(A=>Hy(A,R)),x.material=x.mats[0],c.add(x),x});c.scale.setScalar(s),c.visible=!1,Ye.add(c);let I={root:c,b:l,look:h,size:s,meshes:u,mats:f,aim:f.head[0].uniforms.aim.value,hut:!1,each(_){for(let C in f)for(let R of f[C])_(R.uniforms)},place(_){I.hut=_;for(let C in f)u[C].material=f[C][+_],u[C].layers.set(_?1:0);for(let C of w)C.material=C.mats[+_],C.layers.set(_?1:0);c.layers.set(_?1:0)},pose(_){_(l),l.commit()}};return f.head[1].uniforms.aim.value=I.aim,I}function ja(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.bow||0,c=n.lean||0,h=n.sway||0;t[r.hips].copy(i[r.hips]).add(Se(h*.02,-.012-.02*l-(n.go||0)*(.022+.016*Ng(mi(n.phase||0))),-.02*l)),a("hips",s(.02,0,h*.02)),a("spine",s(.05+.1*l+c*.4,0,-h*.015)),a("chest",s(.02+.22*l+c,(n.turn||0)*.12,-h*.03)),a("neck",s(.1+.42*l+c+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.02+.85*l+c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[f,u]of[["L",1],["R",-1]]){e.W[r["clav"+f]].copy(e.W[r.chest]),e.place("clav"+f);let p=e.place("arm"+f).clone(),d=n.droop||0,y=n.go||0,m=(n.phase||0)+(u<0?dr:0),g=y*mi(m),w=y*tl(0,I_(m));e.arm(f,p.clone().add(Se(u*(.075-.02*l),-.505+.03*Ng(g),.06+.05*l-.13*g)),Se(u*.35,-.1,-1)),e.palm(f,Se(u*.06,-1,.1+.1*l),Se(-u*.9,0,-.25)),e.fingers(f,.28+d,.42,.2,.22),e.leg(f,Se(u*(.105-.02*y),i[r.footL].y+.085*w,u*.015*(1-y)+.25*g-.03*y),s(.55*w-.28*tl(0,g)+.5*y*tl(0,-mi(m))*(1-tl(0,I_(m))),u*.16*(1-.7*y),0),Se(u*.12,0,1))}}}var Bg=n=>(n%=2*dr,n>dr?n-2*dr:n<-dr?n+2*dr:n),si=(n,e,t)=>tl(e,Og(t,n)),il=n=>(n=si(n,0,1),n*n*(3-2*n)),P_=new Ut,pc=Se(),lp=Se(),U_=Se();function eE(n,e,t,i){if(i<.002)return;let r=e==="L"?1:-1,s=n.P[n.I["arm"+e]],a=n.P[n.I["hand"+e]].clone().sub(s),o=pc.copy(t).normalize(),l=il(i),c=(n.arms[0]+n.arms[1])*(.86+.11*l),h=a.clone().normalize().lerp(o,l).normalize().multiplyScalar(a.length()*(1-l)+c*l).add(s);n.arm(e,h,Se(r*.5,-1,-.25));let f=h.clone().sub(n.P[n.I["fore"+e]]).normalize();n.palm(e,lp.copy(f).addScaledVector(o,l*.8).normalize().clone(),Se(-r*(1-l)-r*.25*l,-.96*l,0).normalize()),n.fingers(e,.28+1.05*l,.42+.75*l,.2-.12*l,.22+.5*l)}function cp(n,e,t,i,r,s){if(t<.01)return;let{P:a,I:o,W:l}=n,c=e==="L"?1:-1,h=e==="L"?"R":"L",f=il(t),u=l[o.chest],p=mi(i*5.2)*.014,d=Se(c*.055,.075+p,.085+.5*p).applyQuaternion(u).add(a[o["arm"+h]]);d.lerp(a[o["hand"+e]],1-f),d.addScaledVector(Se(0,0,1).applyQuaternion(u),.16*f*(1-f)),n.arm(e,d,Se(c*.6,-1,.35*f-.3)),n.palm(e,r.clone().normalize().lerp(Se(-c*.86,.12,-.42).applyQuaternion(u),f),s.clone().normalize().lerp(Se(-c*.3,-.62,-.72).applyQuaternion(u),f)),n.fingers(e,.28+.32*f+p*6,.42+.1*f,.2+.35*f,.2)}function mc(n={}){return e=>{let{P:t,rest:i,I:r,turn:s,set:a,follow:o}=e,l=n.h??.1,c=n.slump||0,h=n.foot??.52;t[r.hips].set(0,l,0),a("hips",s(-.2-.1*c,0,0));let f=n.fold||0;a("spine",s(.12+.25*c+.3*f,0,0)),a("chest",s(.36+.25*c+.62*f,(n.turn||0)*.15,.02)),a("neck",s(.3+.2*c+.55*f+(n.nod||0)*.4,(n.turn||0)*.5,(n.tilt||0)*.4)),a("head",s(.1+.5*c+(n.nod||0),n.turn||0,n.tilt||0)),o("eyeL"),o("eyeR");for(let[u,p]of[["L",1],["R",-1]]){let d=(n.spread||[.2,.24])[p<0?1:0],y=h+(p<0?.06:0),m=i[r.footL].y+(n.floor||0);n.hurt&&p<0?e.leg(u,Se(-.23,m-.01,.8),s(-.45,-.5,0),Se(-.3,1,.1)):e.leg(u,Se(p*d,m,y),s(0,p*.3,0),Se(p*.42,1,.5));let g=t[r["shin"+u]].clone();e.W[r["clav"+u]].copy(e.W[r.chest]),e.place("clav"+u),e.place("arm"+u);let w={at:g.clone().add(Se(-p*.06,.06,.16)),f:Se(-p*.35,-.45,.8),n:Se(-p*.2,-.8,-.4),curl:.5},I=n["arm"+u],_=(typeof I=="function"?I(w,e):I)||w;e.arm(u,_.at,_.pole||Se(p*.9,-.35,-.3)),e.palm(u,_.f,_.n),e.fingers(u,_.curl??.4,(_.curl??.4)+.15,_.idx??(_.curl??.4)*.8,_.thumb??.25)}}}function Vg(n,e,t,i={},r=1){let s=U_.copy(e),a=s.x-n.root.position.x,o=s.z-n.root.position.z,l=Bg(op(a,o)-n.root.rotation.y),c=op(n.root.position.y+t-s.y,zg(a,o));return i.turn=(i.turn||0)+(si(l,-1.05,1.05)-(i.turn||0))*r,i.nod=(i.nod||0)+(si(c,-.45,.5)-(i.nod||0))*r,i.ex=si(l-i.turn,-.5,.5),i.ey=si(c-i.nod,-.3,.3),i}function L_(n,e){return t=>{let i=n>0;return t.at.add(Se(.015*n,i?.065:.098,i?-.245:-.255)),t.pole=Se(n*.43,-.56,-.85),t.f=Se(i?-.37:.55,-.13,1),t.n=Se(-n*.27,-1,-.13),t.curl=(i?.6:.69)+.085*e,t.idx=i?.49:.54,t.thumb=i?.31:.23,t}}var tE=[["idxa","idxb"],["fina","finb"],["thua","thub"]];function nE({I:n,P:e,out:t}){for(let i of"LR")for(let r of tE){let s=e[n[r[0]+i]],a=r[0]==="thua"?.93:.84;for(let o of r){let l=16*n[o+i];for(let c=0;c<15;c++)t[l+c]*=a;t[l+12]+=(1-a)*s.x,t[l+13]+=(1-a)*s.y,t[l+14]+=(1-a)*s.z}}}var Wt={loom:.34,on:!0,t:0,ravi:{},it:{},blinkAt:0};function F_(n,e,t,i,r){if(!It.ok||!Wt.on){It.ok&&(It.ravi.root.visible=It.boy.root.visible=!1);return}Wt.t+=n;let s=Wt.t;S.foot=0,Wt.ravi.rub=(Wt.ravi.rub||0)+((i.rub?1:0)-(Wt.ravi.rub||0))*(1-nl(-n*4));for(let[a,o]of[["ravi",It.ravi],["it",It.boy]]){if(a==="ravi"){if(O_(!1),ls&&(ls.visible=!1),T.on&&T.pose){t.fig_ravi.visible=!1,aE(n,t);continue}o.b.away.L=!1}let l=e[a],c=t["fig_"+a],h=Wt[a];if(c.visible=!1,a==="ravi"&&!ee.layers.test(Ug)){if(o.meshes.body.visible=!Wt.nobody,i.state==="sit"){rE(n,i,!0);continue}if(i.state==="lie"){uE(i);continue}}else o.meshes.body.visible=!0;if(o.root.visible=!!l.on,!l.on){h.turn=h.nod=h.go=0,h.x=h.z=void 0;continue}let f=ee.layers.test(Ug);(o.hut!==f||!o.set)&&(o.place(f),o.set=!0);let u=n?zg(l.x-(h.x??l.x),l.z-(h.z??l.z)):0,p=u<.25&&n?Og(1,u/n/.45):0;h.x=l.x,h.z=l.z,h.go=(h.go||0)+(p-(h.go||0))*(1-nl(-n*7)),h.phase=(h.phase||0)+u*6.2,o.root.position.set(l.x,h.go>.1?0:l.y||0,l.z),o.root.rotation.set(l.rx||0,l.yaw,l.rz||0);let d=i.state==="stand",y=d&&i.follow,m=d&&i.stare&&a==="ravi"?.2:0,g=y?Vg(o,ee.position,1.6*o.size,h,n?1-nl(-n*(i.stare?6:2.4)):1):Object.assign(h,{turn:0,nod:0,ex:0,ey:0});h.loom=(h.loom||0)+((m?Wt.loom:0)-(h.loom||0))*(n?1-nl(-n*2.2):1);let w=a==="it"?r.bow:h.loom,I=mi(s*1.5),_=a==="it"&&l.x>55;if(_){let x=il((l.yaw-.9)/.7),A=il(x*6)-il(x*1.25),F=mi(s*2.1)*.012+mi(s*3.7)*.006;o.root.position.y=.11,o.root.rotation.set(0,.29,0),g.ex=.04+.23*A+.11*x,g.ey=.17*(1-x)+.012*I,o.pose(mc({h:.696,floor:.14,foot:.39,spread:[.16,.18],turn:.54+.54*x,tilt:-.048+F,nod:.046-.122*x+.012*I,slump:.3+.022*I+F,armL:L_(1,x),armR:L_(-1,x)})),nE(o.b)}else o.pose(x=>{ja({bow:w,turn:g.turn,nod:g.nod+m+.008*I,lean:.01*I,sway:.35*mi(s*.53),go:h.go,phase:h.phase,droop:a==="it"?.1:0})(x),a==="it"?eE(x,"L",r.aim,r.arm):cp(x,"R",h.rub,s,Se(-.06,-1,.1),Se(.9,0,-.25))});s>Wt.blinkAt+.18&&(Wt.blinkAt=s+2.2+el()*3.4);let C=i.stare||a==="it"?0:s>Wt.blinkAt&&s<Wt.blinkAt+.18?mi((s-Wt.blinkAt)/.18*dr):0,R=_?.19+.48*g.ey+.025*I:tl(C,a==="it"?w*.55:0);o.look.set(R,_?.034+.018*I:d?i.mouth*.9:0,_?-.11:0),o.each(x=>{x.grin.value=0}),o.aim.set(g.ex,-(g.ey-m-(a==="it"?0:.8*h.loom))),o.each(x=>{x.gain.value=(l.gain??.5)*(f?gc.hut:gc.bunk)[a],x.probe.value.set(l.lit??1.1,.06,l.warm||.3),x.soaked.value=a==="it"?1:.8})}}var iE=(n,e,t)=>(n.turn=(n.turn||0)+(si(e,-1.05,1.05)-(n.turn||0))*t,n.nod=(n.nod||0)+(.18-(n.nod||0))*t,n.ex=si(e-n.turn,-.4,.4),n.ey=0,n);function rE(n,e,t){let i=It.ravi,r=Wt.sit||={};if(!t)return;i.root.visible=!0,(i.hut||!i.set)&&(i.place(!1),i.set=!0),i.root.position.set(e.x+.16,0,e.z),i.root.rotation.set(0,-dr/2,0);let s=e.follow?Vg(i,e.mark||ee.position,1.24,r,n?1-nl(-n*(e.ease||(e.stare?7:2.6))):1):iE(r,Bg((e.glance||0)+(e.face??-dr/2)+dr/2),n?1-nl(-n*3):1),a=e.stare&&e.follow?.16:0,o=mi(Wt.t*1.4),l=u=>({at:Se(u*.155,.7,.3),f:Se(-u*.2,-.35,1),n:Se(0,-1,-.3),curl:.42,thumb:.2});i.pose(u=>{mc({h:.575,foot:.4,turn:s.turn,nod:s.nod+a-.1+.008*o,slump:.25+.02*o,spread:[.17,.19],armL:l(1),armR:l(-1)})(u),cp(u,"R",Wt.ravi.rub,Wt.t,l(-1).f,l(-1).n)});let c=e.lids||0,h=Wt.t;h>Wt.blinkAt+.18&&(Wt.blinkAt=h+2.2+el()*3.4);let f=e.stare?0:h>Wt.blinkAt&&h<Wt.blinkAt+.18?mi((h-Wt.blinkAt)/.18*dr):0;i.look.set(tl(c,f),e.mouth*.9,0),i.aim.set(s.ex,-(s.ey-a)),i.each(u=>{u.gain.value=gc.bunk.ravi*.4,u.probe.value.set(1,.06,.3),u.soaked.value=.8})}var gc={bunk:{ravi:1.5,it:2.4},hut:{ravi:1.5,it:2}},Ug=new gs;Ug.set(1);var hp={was:"",t:0,turn:0,nod:0,tilt:0,brow:0,smile:0,open:0,look:0,up:1,glance:0,bow:0,ex:0,ey:0,dart:0,next:0,blink:1,out:0,shut:!1,rub:0,face:{}},Fg={at:Se(),arm:Se()},eL=new Rt,sE=Se(.435,.475,.267),os=null;function O_(n){os&&(os.visible=n),n||(T.tip=null)}function k_(n,e,t){if(!os){os=Jn([[0,0,0],[0,.021,0]],.0041,[206,150,88]);let r=Jn([[0,.021,0],[0,.074,0]],.004,[226,222,210]),s=Jn([[0,.074,0],[0,.079,0]],.0037,[70,62,58]);os.add(r,s),os.traverse(a=>{a.layers.set(1),a.frustumCulled=!1,Pr(a.material)}),Ye.add(os)}n.root.updateMatrixWorld(),os.position.copy(e).applyMatrix4(n.root.matrixWorld);let i=U_.copy(t).transformDirection(n.root.matrixWorld);os.quaternion.setFromUnitVectors(lp.set(0,1,0),i),os.visible=!0,(T.tip||=Se()).copy(os.position).addScaledVector(i,.08),T.follow?.()}var D_=(n,e,t)=>({at:n.at.clone().lerp(e.at,t),f:n.f.clone().normalize().lerp(e.f.clone().normalize(),t),n:n.n.clone().normalize().lerp(e.n.clone().normalize(),t),curl:n.curl+(e.curl-n.curl)*t,idx:(n.idx??n.curl*.8)+((e.idx??e.curl*.8)-(n.idx??n.curl*.8))*t,thumb:(n.thumb??.25)+((e.thumb??.25)-(n.thumb??.25))*t,pole:(n.pole||Se(0,-1,-.3)).clone().lerp(e.pole||Se(0,-1,-.3),t)});function z_(n){let e=hp,t=e.was!==T.pose;e.t+=n,t&&(e.was=T.pose,e.face={},e.out=0,e.shut=!1);let i=o=>n&&!t?1-nl(-n*o):t?1:0,r=(o,l,c)=>{e[o]+=(l-e[o])*i(c)},s=T.voice?.energy?.()||0;r("open",s,s>e.open?32:16),r("rub",T.rub||0,4),r("brow",T.brow+.32*s,4.6),r("smile",T.smile,4.6),r("glance",T.glance+.02*mi(e.t*1.6),4.6),r("bow",T.nod+.017*mi(e.t*2.3)+.05*e.open,4.6),r("tilt",T.tilt*1.4+.012*mi(e.t*1.23),4.6),r("up",si((T.arm+.62)/.46,0,1)+.06*mi(e.t*1.9),3.2),e.t>e.next&&(e.next=e.t+.55+el()*1.8,e.dart=(el()-.5)*.1);let a=e.wink||.17;(e.t>e.blinkAt+a||!e.blinkAt)&&(e.blinkAt=e.t+(el()<.16?.12:1.3+4.6*el()**1.7),e.wink=.13+.13*el()**2),T.gaze&&e.t>e.blinkAt-.05&&e.t<e.blinkAt&&(e.blinkAt=e.t+.5),e.blink=e.t>e.blinkAt&&e.t<e.blinkAt+a?mi(((e.t-e.blinkAt)/a)**.8*dr):0,r("look",T.gaze?1:0,14),T.gaze&&(e.gaze||=Se()).copy(T.gaze)}function aE(n,e){let t=It.ravi,i=hp,r=T.pose,s=e["ravi_"+r];for(let f of["lean","sit","fallen","slump"])e["ravi_"+f].visible=!1;(!t.hut||!t.set)&&(t.place(!0),t.set=!0),z_(n),t.root.visible=!0;let a=!!s.userData.turn;r==="slump"?(t.root.position.set(.42,0,1.25),t.root.rotation.set(0,dr-.1,0)):(t.root.position.set(s.position.x,a?0:s.position.y,s.position.z),t.root.rotation.set(0,.814+(s.userData.turn||0),0)),B_(t);let o=r==="slump",l=si(i.ey,0,.42),h=(r==="lean"?.21:.045+.075*si(i.smile,0,1))+.28*l;t.look.set(o?1:h+(1-h)*i.blink,i.open*.9,i.brow*.7),t.aim.set(i.ex,-i.ey),t.each(f=>{f.grin.value=o?0:si(i.smile,0,1)*.75,f.gain.value=1.25,f.soaked.value=o||a?1:.35,f.probe.value.set(.5,.3,.3)})}function oE(n,e,t){let i=e.x-n.root.position.x,r=e.z-n.root.position.z,s=zg(i,r);return[si(Bg(op(i,r)-n.root.rotation.y)-t.turn,-.42,.42),si(op(n.root.position.y+.8-e.y,s)-t.nod*.6,-.3,.42)]}function B_(n){let e=hp,t=T.pose,i=.01*mi(e.t*1.3);if(t==="slump")return n.b.away.L=e.shut,n.pose(cE()),N_(n),Dg(n);let r=n.root,s=r.position.y===0,a=Vg(n,ee.position,.8,e.face,.08),o=1-Og(1,Ng(e.glance)*2.2);if(e.turn=si(a.turn*o*.85+e.glance*1.5,-1.2,1.2),e.nod=a.nod*o*.7,e.ex=si(a.ex*o+e.dart+si(e.glance*.25,-.12,.12),-.5,.5),e.ey=si(a.ey*o+e.bow*.2,-.3,.3),n.b.away.L=e.shut,e.look>.01){let d=oE(n,e.gaze,e);e.ex+=(d[0]-e.ex)*e.look,e.ey+=(d[1]-e.ey)*e.look}if(t==="lean"){e.ex=0,e.ey=.42;let d=I=>Se(0,.008,.105).applyQuaternion(I.W[I.I.head]).add(I.P[I.I.head]),y=I=>(_,C)=>{let R=d(C),x=Se(0,-.18,1).applyQuaternion(C.W[C.I.head]);return{at:R.clone().addScaledVector(x,.055).add(Se(I*.085,-.125,-.02)),f:Se(-I*.42,.78,.42),n:Se(-I*.92,-.05,-.3),curl:.45,idx:.3,thumb:.15,pole:Se(I,-.8,-.1)}};n.pose(mc({h:.115,foot:.5,floor:-.402,slump:.1,fold:.62+i,spread:[.2,.22],turn:.1,nod:-.18,armL:y(1),armR:y(-1)}));let m=n.b,g=d(m),w=m.W[m.I.head];return k_(n,g.addScaledVector(Se(0,-.2,1).applyQuaternion(w).normalize(),-.012),Se(.1,-.16,1).applyQuaternion(w).normalize()),Dg(n)}let l=si(e.up,0,1.05),c={at:Se(-.13,.115+.2,.4),f:Se(.25,-.25,1),n:Se(.35,-.9,-.1),curl:.55,idx:.3,thumb:.35,pole:Se(-.9,-.5,-.3)},h={at:Se(-.175,.115+.4,.34),f:Se(.36,.8,.28),n:Se(.62,-.1,-.72),curl:.55,idx:.28,thumb:.45,pole:Se(-.75,-.9,-.1)},f=s?(d,y)=>V_(y):D_(c,h,il(l)),u=sE,p=d=>{if(e.out<.002)return d;let y=T.offerAt?n.root.worldToLocal(pc.copy(T.offerAt)).clone():n.root.worldToLocal(Se(u.x,u.y,u.z).applyQuaternion(P_.setFromAxisAngle(pc.set(0,1,0),r.rotation.y-.814)).add(lp.set(r.position.x,s?-.04:r.position.y,r.position.z)));return D_(d,{at:y,f:Se(-.12,.35,1),n:Se(-1,-.05,0),curl:1.45,idx:1.35,thumb:.8,pole:Se(.7,-1,-.2)},il(e.out))};if(n.root.updateMatrixWorld(),n.pose(d=>{mc({hurt:s,h:s?.095:.115,foot:s?.44:.5,floor:s?0:-.402,slump:(s?.55:.3)+i,fold:s?0:.16,spread:s?[.17,.25]:[.2,.22],turn:e.turn,nod:e.nod+e.bow-(s?.32:.22),tilt:e.tilt,armL:p,armR:f})(d),e.rub>.01&&cp(d,"L",e.rub,e.t,Se(-.35,-.45,.8),Se(-.2,-.8,-.4))}),s&&N_(n),!s&&!T.nosmoke){let d=n.b,y=d.P[d.I.idxbR].clone().lerp(d.P[d.I.finbR],.5),m=y.clone().sub(d.P[d.I.handR]).normalize(),g=Se(.62,-.1,-.72).applyQuaternion(P_.identity()),w=Se().crossVectors(d.P[d.I.idxaR].clone().sub(d.P[d.I.finaR]).normalize(),m).normalize();w.dot(pc.set(0,.2,1))<0&&w.negate(),k_(n,y.addScaledVector(m,.012).addScaledVector(w,-.022),w.addScaledVector(m,.25).normalize())}else O_(!1);Dg(n)}var lE=n=>n.P[n.I.thighR].clone().lerp(n.P[n.I.shinR],.66),V_=n=>{let e=n.P[n.I.shinR].clone().sub(n.P[n.I.thighR]).normalize();return{at:lE(n).addScaledVector(e,-.115).add(Se(-.015,.125,0)),f:e.clone().add(Se(.1,-.42,0)),n:Se(.1,-1,-.15),curl:.62,idx:.55,thumb:.5,pole:Se(-1,.1,-.5)}},ls=null;function N_(n){if(!ls){ls=new hn;let s=Jn([[0,-.024,0],[0,.024,0]],.115,[168,148,104],20),a=Jn([[0,-.017,0],[0,.017,0]],.015,[214,206,176],8);a.position.set(0,0,.117);let o=Jn([[0,0,0],[0,-.12,0]],.01,[166,156,116],6);o.position.set(.03,.01,.119),o.rotation.set(-.35,0,.5),ls.add(s,a,o),ls.traverse(l=>{l.layers.set(1),l.frustumCulled=!1,l.material&&(Pr(l.material),l.material.uniforms.gain.value=1.15)}),Ye.add(ls)}n.root.updateMatrixWorld();let e=n.b,t=e.P[e.I.thighR].clone().applyMatrix4(n.root.matrixWorld),i=e.P[e.I.shinR].clone().applyMatrix4(n.root.matrixWorld),r=i.sub(t);ls.position.copy(t).addScaledVector(r,.66).add(pc.set(0,-.006,0)),ls.quaternion.setFromUnitVectors(lp.set(0,1,0),r.normalize()),ls.visible=!0}function Dg(n){let e=n.b;n.root.updateMatrixWorld(),Fg.at.copy(e.P[e.I.handL]).applyMatrix4(n.root.matrixWorld),Fg.arm.copy(e.P[e.I.foreL]).sub(e.P[e.I.handL]).normalize().transformDirection(n.root.matrixWorld)}function Hg(n,e){let t=hp;return t.was!==T.pose&&z_(0),t.out=n,t.shut=e,It.ravi.root.visible&&T.pose&&B_(It.ravi),Fg}function cE(){return n=>{let{P:e,rest:t,I:i,turn:r,set:s,follow:a}=n;e[i.hips].set(0,.095,0),s("hips",r(-.34,0,.03)),s("spine",r(.16,0,.04)),s("chest",r(.42,.05,.09)),s("neck",r(.66,.1,.16)),s("head",r(.84,.2,.3)),a("eyeL"),a("eyeR"),n.leg("R",Se(-.17,t[i.footL].y-.01,.84),r(-.45,-.45,0),Se(-.4,1,.1)),n.leg("L",Se(.24,t[i.footL].y,.52),r(0,.45,0),Se(.55,1,.3));let o=V_(n),l={R:[o.at,o.f,o.n,o.curl,o.idx,o.thumb,o.pole],L:[Se(.185,.315,.265),Se(-.25,-.1,1),Se(-.3,-.95,.1),1.25,1.1,.7,Se(1,-.35,-.3)]};for(let[c,h]of[["L",1],["R",-1]]){let f=l[c];n.W[i["clav"+c]].copy(n.W[i.chest]),n.place("clav"+c),n.place("arm"+c),n.arm(c,f[0],f[6]||Se(h*.9,.1,-.5)),n.palm(c,f[1],f[2]),n.fingers(c,f[3],f[3]+.2,f[4],f[5])}}}var hE=ja({nod:-.05});function uE(n){let e=It.ravi,t=n.pillow;if(!t)return;(e.hut||!e.set)&&(e.place(!1),e.set=!0),e.root.visible=!0,e.b.away.L=!1,e.pose(r=>{hE(r),cp(r,"R",Wt.ravi.rub,Wt.t,Se(-.06,-1,.1),Se(.9,0,-.25))}),e.root.quaternion.setFromRotationMatrix(t.m);let i=pc.copy(e.b.P[e.b.I.eyeL]).add(e.b.P[e.b.I.eyeR]).multiplyScalar(.5).applyQuaternion(e.root.quaternion);e.root.position.copy(t.at).sub(i),e.look.set(n.lidsNow||0,n.mouth*.9,0),e.aim.set(0,0),e.each(r=>{r.grin.value=0,r.gain.value=gc.bunk.ravi*.42,r.probe.value.set(1,.06,.3),r.soaked.value=.8})}var{sin:En,cos:fE,exp:Lr,random:Vs,max:dE,min:pL,PI:rl,abs:mL}=Math,Vn=(n,e,t)=>new V(n,e,t),H_=["lean","sit","fallen","slump"],T={on:!1,ready:null,ok:!1,pose:"",extra:!1,box:!1,flame:0,flameTo:0,at:Vn(.9,1,.5),ember:0,emberTo:0,beam:0,beamTo:0,beamAt:Vn(4.42,-1.22,-1.46),beamAim:Vn(4.02,-.6,-1.78),rain:1,handset:!0,torch:!0,morning:!1,expo:2.6,stick:0,curl:0,curlTo:0,move:Vn(0,0,0),moveTo:Vn(0,0,0),seek:!1,lift:0,liftTo:0,medic:0,medicOn:0,own:!1,medicAt:Vn(5.6,1.1,-1.5),medicAim:Vn(4.3,.07,-2.25),jump:0},jh={lean:Vn(),sit:Vn()},fn={},fp=[];async function pp(n,e={}){if(!rp[n])throw Error("Unknown recruit pose");if(!await vc())throw Error("Character assets unavailable");let t=te[n==="door"?"fig_ravi":"ravi_"+n],i=e.texture?await Ro(e.texture,()=>{}):void 0;return R_(t,e,i)}var vc=()=>T.ready||=Promise.all([Xy(),Ro(ip.texture,()=>{}).catch(()=>null),$a()]).then(([n,e])=>(fp=n,pE(e),T.ok=!0,!0)).catch(n=>(console.warn("hut",n),T.ready=null,!1));function Bs(n,e){return n.layers.set(1),n.frustumCulled=!1,Ye.add(n),fn[e]=n,n}var xc=(n,e)=>Cn(n,e,{transparent:!0,depthWrite:!1,blending:_s});function pE(n){for(let o of fp)te[o].layers.set(1),te[o].visible=!0;St.mesh.layers.enable(1);for(let[o,l,c]of[[0,-26,0],[24,0,-rl/2],[-24,0,rl/2],[0,26,rl]]){let h=new He(Gt(90,40),_h(-2));h.position.set(o,6,l),h.rotation.y=c,Bs(h,"sky"+c)}let e=`uniform float dense,fine,drip;float h(float p){return fract(sin(p*127.1)*43758.5);}
void main(){float a=0.,s=P.x+P.z;for(int i=0;i<2;i++){float g=float(i),x=(s+P.y*(.035+.03*g))*fine*(1.+.37*g)+g*3.7,c=floor(x),q=h(c+g*71.),v=6.5+3.*q,y=P.y*(.85+.5*q)+time*v+q*19.,r=floor(y),f=fract(y),w=max(fwidth(x),.001);
a+=step(dense,h(c*1.7+r*13.+g*5.))*smoothstep(.5,.0,abs(fract(x)-.5)/max(.42,min(w,1.)))*smoothstep(0.,.12,f)*smoothstep(.9,.35,f)*(.25+.5*q)*min(1.,.8/w);}
vec3 c=(moon*.15+vec3(1.,.82,.56)*tube.g*.030+vec3(1.,.58,.25)*spill.g*.05+lamp*.004+vec3(.6,.7,1.)*flash*.09)*a;
if(drip>.5){float x=P.x/.076,k=floor(x),t=fract(time*(1.1+.7*h(k))+h(k+5.)),y0=2.70-4.9*t*t*.9,b=smoothstep(.055,.02,abs(fract(x)-.5)*max(1.,.02/max(fwidth(x),.001)))*smoothstep(.012+.13*t,.0,abs(P.y-y0))*step(.25,h(k*3.3+floor(time*(1.1+.7*h(k))+h(k+5.))));c+=b*(moon*.5+vec3(1.,.82,.56)*tube.g*.16+lamp*.05+vec3(.6,.7,1.)*flash*.3);}
o=vec4(c*expo*.55,1.);}`;for(let[o,l,c,h,f]of[[-1.92,.93,5,62,1],[-3.4,.9,16,44,0],[-6.2,.86,26,30,0]]){let u=new He(Gt(c,7),xc(e,{dense:{value:l},fine:{value:h},drip:{value:f}}));u.position.set(0,2.6,o),Bs(u,"rain"+o)}let t=new He(Gt(9,7),xc(e,{dense:{value:.9},fine:{value:40},drip:{value:0}}));t.rotation.y=rl/2,t.position.set(7.5,2.4,-2),Bs(t,"rainside");let i=Yd();Pr(i.material),Pr(i.head.material),Bs(i,"stick"),i.head.layers.set(1),Bs(new He(Gt(.13,.17),xc("void main(){vec2 q=(T-vec2(.5,.36))*vec2(1.55,2.);float w=.05*sin(time*17.+q.y*9.)*max(0.,q.y);q.x+=w;float y=q.y+.12,b=.062*smoothstep(-.14,.02,q.y)*smoothstep(.46,.02,q.y)+.002,f=smoothstep(b*1.5,b*.35,abs(q.x))*step(-.14,q.y)*step(q.y,.46);vec3 c=mix(vec3(1.,.50,.10),vec3(1.,.90,.62),f*smoothstep(.36,.02,q.y))*f*2.2;c+=vec3(.08,.20,.9)*smoothstep(.05,.0,length(q-vec2(0.,-.10)))*.8;c+=vec3(1.,.44,.12)*exp(-dot(q,q)*13.)*.30*smoothstep(.5,.2,length(T-.5));o=vec4(c*lamp.r*.42,1.);}")),"flame"),Bs(new He(Gt(.05,.05),xc("uniform float k;void main(){float d=length(T-.5)*2.;o=vec4((vec3(1.,.30,.05)*smoothstep(.17,.08,d)*2.+vec3(1.,.25,.04)*exp(-d*d*16.)*.35*smoothstep(1.,.6,d))*k,1.);}",{k:{value:0}})),"ember");let r=new He(SE(.053,.015,.036),vn({tex:Ps(wE()),pic:!0,live:1,probe:[.1,.1,.3]}));r.material.defines.HUT=1,Bs(r,"box");let s=[[13,1.1,-9.5,1.3],[16.5,1.5,-13,1],[-15,2.2,-21,.7]];for(let[o,l,c,h]of s){let f=new He(Gt(2.6*h,2.6*h),xc("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.55,.20)*(smoothstep(.055,.02,d)+.10*exp(-d*d*9.)*smoothstep(1.,.5,d))*(.9+.1*sin(time*5.+P.x)),1.);}"));f.position.set(o,l,c),Bs(f,"camp"+o).face=!0}Bs(xE(),"beads").visible=!1;let a=new He(Gt(.07,.07),xc("void main(){float d=length(T-.5)*2.;o=vec4(vec3(1.,.88,.62)*(smoothstep(.55,.3,d)+.5*exp(-d*d*4.)*smoothstep(1.,.6,d))*tube.g,1.);}"));a.position.set(-.35,.578,.52),a.rotation.x=-rl/2,Bs(a,"lens");for(let o of["lean","sit"]){let l=te["ravi_"+o];l.userData.q=l.quaternion.clone(),l.userData.y=l.position.y}te.extra.userData.far=te.extra.position.clone(),te.extra.material.defines.RANGE_VISITOR=1;for(let[o,l]of Object.entries(rp)){let c=te[o==="door"?"fig_ravi":"ravi_"+o];if(n&&kg(c,o,ip,n),o==="slump"||o==="door")continue;let h=c.material;h.defines.RAVI=h.defines["RAVI_"+o.toUpperCase()]=1;let{origin:f,pivot:u,axes:p}=Lg(l);Object.assign(h.uniforms,{eyeMid:{value:f},neck:{value:u},faceAxes:{value:p},expression:{value:new Float32Array(4)},gesture:{value:new Float32Array(4)},offer:{value:new Float32Array(4)},gaze:{value:new Float32Array(2)},focus:{value:new Float32Array(2)}})}Object.values(te).filter(o=>o.material===te.ravi_slump.material).length>1&&(te.ravi_slump.material=te.ravi_slump.material.clone()),te.ravi_slump.material.defines.SOAKED=1,te.ravi_slump.material.needsUpdate=!0,vE(te.ravi_sit.geometry,W_(te.ravi_sit.geometry,[.432,.15,.44])),W_(te.ravi_slump.geometry,[-.346,-.048,-.21]),jh.lean.set(...X_.lean),jh.sit.set(...X_.sit),T.follow=()=>{fn.ember.position.copy(T.tip),fn.ember.visible=T.ember>.02}}var mE=.07,G_=[[4.15,-2.12,.87,.1225,.0213],[4.15,-2.39,.87,.1225,-.0282]];var gE=n=>{let e=(t,i)=>t[1]+(n-t[0])*Math.tan(t[4])+i*t[3];return(e(G_[0],-1)+e(G_[1],1))/2},yc=64,dp=[],Qh=[[0,1,0],[0,-1,0]],$h=8;for(let n=0;n<$h;n++)Qh.push([Math.cos(n*rl*2/$h),0,Math.sin(n*rl*2/$h)]);function xE(){let n=Qh.length,e=new Float32Array(yc*n*3),t=new Float32Array(yc*n*3),i=new Uint8Array(yc*n*4),r=[];for(let a=0;a<yc;a++){let o=3.72+1.12*((a+Vs()*.8)/yc),l=a%2?1:-1,c=.0032+Vs()*.0042,h=a%3?[112,126,136]:[84,72,55];dp.push({x:o,z:gE(o)+l*(.03+Vs()*Vs()*.1),r:c,long:.85+Vs()*.5,v:.45+Vs()*.75,y:0,dy:0}),Qh.forEach((f,u)=>{t.set(u>1?[f[0]*.8,.6,f[2]*.8]:f,(a*n+u)*3),i.set([...h.map(p=>p*(u?.58:1)),255],(a*n+u)*4)});for(let f=0;f<$h;f++){let u=a*n+2+f,p=a*n+2+(f+1)%$h;r.push(u,a*n,p,p,a*n+1,u)}}let s=new He(ei(e,t,new Float32Array(yc*n*2),i,new Uint16Array(r)),vn({vcol:!0,live:1}));return Pr(s.material),Z_(s),s}function Z_(n){let e=n.geometry.attributes.position,t=Qh.length;dp.forEach((i,r)=>Qh.forEach((s,a)=>e.setXYZ(r*t+a,i.x+s[0]*i.r*i.long,mE+i.r*.5+i.y+s[1]*i.r*(i.y>.004?1.5:.6),i.z+s[2]*i.r))),e.needsUpdate=!0}function yE(n){let e=fn.beads;if(!e?.visible)return;if(T.jump){for(let i of dp){let r=Math.abs(i.x-4.36);i.dy=dE(i.dy,i.v*T.jump*Lr(-r*1.7))}T.jump=0}let t=!1;for(let i of dp)(i.dy||i.y)&&(t=!0,i.y+=i.dy*n,i.dy-=5.2*n,i.y<=0&&(i.y=0,i.dy=i.dy<-.25?-i.dy*.22:0));t&&Z_(e)}var J_={sit:!0,lean:!0,fallen:!0};function W_(n,e){let t=n.attributes.position.array,i=n.index.array,r=t.length/3,s=new Int32Array(r),a=new Map,o=[];for(let p=0;p<r;p++){let d=[0,1,2].map(y=>Math.round(t[p*3+y]*2e3)).join();a.has(d)||(a.set(d,o.length),o.push(o.length)),s[p]=a.get(d)}let l=p=>{for(;o[p]!==p;)p=o[p]=o[o[p]];return p};for(let p=0;p<i.length;p+=3){let d=l(s[i[p]]);o[l(s[i[p+1]])]=d,o[l(s[i[p+2]])]=d}let c=1,h=0;for(let p=0;p<r;p++){let d=Math.hypot(t[p*3]-e[0],t[p*3+1]-e[1],t[p*3+2]-e[2]);d<c&&(c=d,h=l(s[p]))}let f=[],u=[];for(let p=0;p<i.length;p+=3)(l(s[i[p]])===h?u:f).push(i[p],i[p+1],i[p+2]);return i.set([...f,...u]),n.index.needsUpdate=!0,n.parts=[i.length,f.length],{p:t,n:r,id:s,par:o,rest:f}}function vE(n,{p:e,n:t,id:i,par:r,rest:s}){let a=[],o=new Map,l=new Float32Array(r.length).fill(9);for(let d=0;d<t;d++)a[i[d]]=Vn(e[d*3],e[d*3+1],e[d*3+2]);let c=new Map;for(let d=0;d<s.length;d+=3)for(let y=0;y<3;y++){let m=i[s[d+y]],g=i[s[d+(y+1)%3]],w=Math.min(m,g)*65536+Math.max(m,g);c.set(w,(c.get(w)||0)+1),o.has(m)||o.set(m,[]),o.has(g)||o.set(g,[]),o.get(m).push(g),o.get(g).push(m)}let h=[],f=Vn(.43,.24,.305);for(let[d,y]of c)if(y===1)for(let m of[d%65536,d/65536|0])a[m].distanceTo(f)<.075&&l[m]&&(l[m]=0,h.push(m));for(;h.length;){let d=h.shift();for(let y of o.get(d)){let m=l[d]+a[d].distanceTo(a[y]);m<l[y]-1e-6&&m<.34&&(l[y]=m,h.push(y))}}let u=n.attributes.prop,p=u.array;for(let d=0;d<t;d++)p[d*4+3]=255*yt((.3-l[i[d]])/.14);u.needsUpdate=!0,n.cuffs=l.filter(d=>!d).length}var _E=Vn(.35,.32,.07),Gg=Vn(.314,-.275,.909),K_=Vn(.32,.585,.74).normalize(),up=Gg.clone().cross(K_).normalize(),q_=Math.acos(Gg.clone().normalize().dot(K_)),bE=(n,e)=>{let t=te["ravi_"+n].geometry;t.setDrawRange(0,t.parts[e?1:0])},Wg=n=>(ue.whole=n&&Wt.on&&It.ok,Wt.on&&It.ok?Hg(0,n):null);function sl(n,e){if(Wt.on&&It.ok){ue.whole=!0;let s=Hg(n,e);return{at:s.at.clone(),arm:s.arm.clone()}}ue.whole=!1;let t=te.ravi_sit,i=t.material.uniforms.offer.value;i[0]=up.x,i[1]=up.y,i[2]=up.z,i[3]=q_*n,bE("sit",e);let r=Gg.clone().normalize().applyAxisAngle(up,q_*n);return t.updateMatrixWorld(),{at:_E.clone().addScaledVector(r,.262).applyMatrix4(t.matrixWorld),arm:r.negate().transformDirection(t.matrixWorld)}}var X_={lean:[.31,.895,.23],sit:[.3,.99,.31]};function wE(){let n=document.createElement("canvas");n.width=212,n.height=144;let e=n.getContext("2d");return e.fillStyle="#b9261b",e.fillRect(0,0,212,144),e.fillStyle="#e8c65a",e.fillRect(10,10,192,124),e.fillStyle="#b9261b",e.fillRect(16,16,180,112),e.fillStyle="#f0d98a",e.beginPath(),e.arc(106,66,36,0,7),e.fill(),e.fillStyle="#7c1710",e.beginPath(),e.moveTo(106,38),e.lineTo(134,84),e.lineTo(78,84),e.fill(),e.fillStyle="#f0d98a",e.font="700 15px sans-serif",e.textAlign="center",e.fillText("SAFETY MATCHES",106,120),n}function SE(n,e,t){let i=[[0,0,t/2,n,0,0,0,e,0],[0,0,-t/2,-n,0,0,0,e,0],[0,e/2,0,n,0,0,0,0,-t],[0,-e/2,0,n,0,0,0,0,t],[n/2,0,0,0,0,-t,0,e,0],[-n/2,0,0,0,0,t,0,e,0]],r=[],s=[],a=[],o=[];return i.forEach(([l,c,h,f,u,p,d,y,m],g)=>{let w=Vn(f,u,p).cross(Vn(d,y,m)).normalize(),I=g===2||g===3;for(let[_,C]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])r.push(l+f*_+d*C,c+u*_+y*C,h+p*_+m*C),s.push(w.x,w.y,w.z),a.push(I?_+.5:.5+_*.02,I?C+.5:.06);o.push(g*4,g*4+1,g*4+2,g*4,g*4+2,g*4+3)}),ei(new Float32Array(r),new Float32Array(s),new Float32Array(a),new Uint8Array(r.length/3*4).fill(255),new Uint16Array(o))}function Qa(n){T.on=n,ng(n?"hut":"bunk"),n||qe("water",0,.3),S.hut=n?T.expo:0,ee.layers.set(n?1:0),ee.far=60,Ue.bare.value=n?1:0,Ue.lampAt.value.set(1.162,1.07,.292),St.mesh?.material.uniforms.probe.value.set(...n?[.4,.55,.6]:[.12,.08,.3]),n&&(Oe.it.on=Oe.ravi.on=!1,Ue.gap.value=0)}function Bi(n){if(T.pose=n,T.voice=T.gaze=null,T.glance=T.nod=T.tilt=T.brow=T.smile=T.clasp=0,T.arm=-.12,T.rub=0,T.blinkAt=en+1.35,T.shiftAt=en+.6,T.eyeX=T.eyeY=0,T.curl=T.curlTo=T.lift=T.liftTo=0,T.seek=!1,T.move.set(0,0,0),T.moveTo.set(0,0,0),J_[n]){let e=te["ravi_"+n].material.uniforms;for(let t of["gaze","focus","expression","gesture","offer"])e[t].value.fill(0);n==="sit"&&sl(0)}}function ME(n){let e=te["ravi_"+T.pose].material.uniforms,t=e.gaze.value,i=e.expression.value,r=e.gesture.value,s=e.focus.value,a=T.pose==="fallen",o=T.pose==="sit",l=en-T.blinkAt;i[0]=yt(l/.065)*(1-yt((l-.075)/.115)),l>.19&&(T.blinkAt=en+(a?1.2:2.4)+Vs()*2.6),en>=T.shiftAt&&(T.shiftAt=en+.55+Vs()*1.8,T.eyeX=(Vs()-.5)*.003,T.eyeY=(Vs()-.7)*.002);let c=1-Lr(-n*4.6),h=1-Lr(-n*21),f=T.voice?.energy?.()||0;if(i[1]+=(f-i[1])*(1-Lr(-n*(f>i[1]?32:16))),i[2]+=(T.brow+.32*f-i[2])*c,i[3]+=(T.smile-i[3])*c,s[0]+=(T.eyeX+Pt(T.glance-t[0],-.4,.4)*.007-s[0])*h,s[1]+=(T.eyeY-.008*T.nod-s[1])*h,t[0]+=(T.glance+.02*En(en*1.6)-t[0])*c,t[1]+=(T.nod+.017*En(en*2.3)+.044*i[1]-t[1])*c,r[0]+=(T.arm+.035*En(en*1.9)-r[0])*(1-Lr(-n*3.2)),r[1]+=((T.clasp?.05:.52+.27*En(en*4.3))-r[1])*c,r[2]+=(T.tilt+(a?.013:.009)*En(en*1.23)-r[2])*c,a){let u=e.offer.value,p=1-Lr(-n*(T.curlTo>T.curl?15:7));T.curl+=(T.curlTo-T.curl)*p,T.move.lerp(T.moveTo,1-Lr(-n*7)),u[0]=T.curl,u[1]=T.move.x+(T.seek?.022*En(en*3.1):0),u[2]=T.move.y+(T.seek?.02+.016*En(en*4.7+1):0),u[3]=T.move.z+(T.seek?.052*En(en*2.3):0),T.lift+=(T.liftTo-T.lift)*(1-Lr(-n*5))}if(o){let u=fE(r[0]),p=En(r[0]);jh.sit.set(.04+u*.297-p*.261,.36+p*.297+u*.261,.432),jh.sit.applyQuaternion(te.ravi_sit.quaternion).add(te.ravi_sit.position)}}var TE=Vn(0,1,0),$_=Vn(),Y_=Vn(),AE=new Ut,en=0,al=(n,e,t)=>$_.set(n,e,t).applyMatrix4(ee.matrixWorld).clone();function j_(n){if(!T.on)return;en+=n;for(let i of H_){let r=te["ravi_"+i];if(r.visible=T.pose===i,r.visible&&r.userData.q){let s=.006*En(en*1.3)+.003*En(en*.53);r.rotation.set(s,r.userData.turn||0,.5*s),r.position.y=r.userData.y+.002*En(en*1.3)}if(i==="fallen"&&r.visible){let s=.01*En(en*2.1)+.006*En(en*5.3);r.rotation.set(s,.5*s,s),r.position.y=(r.userData.y0??=r.position.y)+T.lift}}J_[T.pose]&&ME(n),T.near?te.extra.position.set(-.35,-.12,-3.3):te.extra.position.copy(te.extra.userData.far),te.extra.visible=T.extra,te.hutphone.visible=T.handset,te.morningphone.visible=!T.handset,te.huttorch.visible=T.torch,fn.lens.visible=T.torch;for(let i in fn)i.startsWith("rain")&&(fn[i].visible=T.rain>.02);for(let i in fn)fn[i].face&&(fn[i].quaternion.copy(ee.quaternion),fn[i].visible=!T.morning);T.flame+=(T.flameTo-T.flame)*(1-Lr(-n*(T.flameTo>T.flame?16:9)));let e=T.flame*(.9+.07*En(en*19)+.05*En(en*31+1)+.03*En(en*47));S.L.lamp=S.T.lamp=0,Ue.lamp.value.set(1,.56,.24).multiplyScalar(e*1.5),Ue.lampAt.value.copy(T.at).add($_.set(.002*En(en*23),.022,.002*En(en*17))),fn.stick.visible=T.stick>0,fn.stick.visible&&(fn.stick.position.copy(T.base||=Vn(1,1,.5)),fn.stick.quaternion.setFromUnitVectors(TE,Y_.copy(T.at).sub(T.base).normalize())),fn.flame.visible=T.flame>.02,fn.flame.position.copy(T.at).y+=.021,fn.flame.quaternion.copy(ee.quaternion),fn.box.visible=T.box,T.box&&(fn.box.position.copy(al(-.068,-.145-.2*(1-yt(T.boxK??1)),-.44)),fn.box.quaternion.copy(ee.quaternion).multiply(AE.setFromAxisAngle(Y_.set(1,.25,.1).normalize(),.75)));let t=Wt.on&&It.ok?T.tip:jh[T.pose];T.ember+=(T.emberTo-T.ember)*(1-Lr(-n*2.4)),fn.ember.visible=!!t&&T.ember>.02,t&&(fn.ember.position.copy(t),fn.ember.quaternion.copy(ee.quaternion),fn.ember.material.uniforms.k.value=T.ember*(.8+.2*En(en*9))),T.beam+=(T.beamTo-T.beam)*(1-Lr(-n*6)),Ue.torch.value=(T.pose==="fallen"?.52:1)*T.beam*(.94+.06*En(en*27)),Ue.own.value=T.own?1:0,T.own||(Ue.torchAt.value.copy(T.beamAt),Ue.torchTo.value.copy(T.beamAim).sub(T.beamAt).normalize()),T.medic+=(T.medicOn-T.medic)*(1-Lr(-n*4)),Ue.medic.value=T.medic*(.96+.04*En(en*21)),Ue.medicAt.value.copy(T.medicAt),Ue.medicTo.value.copy(T.medicAim).sub(T.medicAt).normalize(),yE(n);for(let i of H_)te["ravi_"+i].material.uniforms.probe.value.set(1,.55,.9);Ue.amb.value.multiplyScalar(1.4),S.hut=T.expo,Ue.gap.value=0}var eu=()=>{let n=ee.layers.mask,e={};ee.layers.set(1);for(let t of fp)e[t]=te[t].visible,te[t].visible=!0;Rn.compile(Ye,ee),Rn.render(Ye,ee);for(let t of fp)te[t].visible=e[t];ee.layers.mask=n};var{sin:Q_,cos:e2,PI:eo,exp:t2,abs:wL,min:EE,max:SL}=Math,ge={third:null,thirdTo:0,tin:null,lid:0,lidTo:0,boots:null,wire:null,cut:!1},mp=(n,e)=>vn({tex:Ps(n),pic:!0,live:1,probe:e});function n2(n,e,t,i){let r=new hn,s=.86,a=2.03,o=n*2.985,l=[.05,.16,.3],c=new He(Gt(s+.16,a+.09),mp(i,l));c.position.set(o,(a+.09)/2,e),c.rotation.y=-n*eo/2,Ye.add(c);let h=new He(Gt(s,a),mp(t,l));return h.position.set(-s/2,a/2,0),r.add(h),r.position.set(o-n*.012,0,e-n*s/2*-1),r.rotation.y=-n*eo/2,Ye.add(r),r.leaf=h,r.jamb=c,r.base=r.rotation.y,r}var RE=`float h(float p){return fract(sin(p*127.1)*43758.5);}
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
vec3 out_=mix(vec3(.40,.41,.31),sky,smoothstep(far-.03,far+.03,Q.y));out_=mix(trees,out_,smoothstep(near-.02,near+.03,Q.y));out_=mix(land,out_,smoothstep(.90,.95,Q.y+.03*f2(Q*vec2(40.,9.))));out_=mix(out_,vec3(dot(out_,vec3(.33)))*vec3(.42,.50,.58),rainy*.92);vec3 c=mix(vec3(.004,.006,.010),out_,day);c+=a*(vec3(.030,.040,.055)*max(1.-day,rainy*.9)+vec3(.35,.44,.6)*flash);c+=vec3(.10,.14,.22)*flash;o=vec4(grade(c),1.);}`;function i2(n,e,t,i,r){let a=[],o=[],l=[],c=[];for(let u=0;u<=28;u++){let p=u/28*2*eo;for(let d of[0,e])a.push(Q_(p)*n,d,e2(p)*n),o.push(Q_(p),0,e2(p)),l.push(u/28,d/e);if(u){let d=u*2;c.push(d-2,d,d-1,d-1,d,d+1)}}let h=u=>new Float32Array(u),f=new He(ei(h(a),h(o),h(l),new Uint8Array(a.length/3*4).fill(255),new Uint16Array(c)),mp(t,i));if(r){let u=new He(Gt(n*2,n*2),mp(r,i));u.rotation.x=-eo/2,u.position.y=e*.84,f.add(u),f.top=u}return f}function r2(){ge.third=n2(-1,1.36,H0(!0),G0()),n2(1,1.46,H0(!1),G0());let n=new He(Gt(.86,2.03),Cn(RE));n.position.set(-2.976,1.015,1.36),n.rotation.y=eo/2,n.visible=!1,Ye.add(n),ge.out=n;let e=ge.hole=new He(Gt(.86,2.03),Cn("void main(){o=vec4(0.);gl_FragDepth=.99999;}",null,{colorWrite:!1,depthFunc:Pl}));e.position.copy(n.position),e.rotation.copy(n.rotation),e.renderOrder=2,e.visible=!1,Ye.add(e),ge.sun=new He(Gt(2.3,1.5),Cn("uniform float k;void main(){vec2 q=T;float s=(q.y-.5)*1.5+(q.x-.0)*-.35;float a=smoothstep(.42,.36,abs(s))*smoothstep(1.,.55,q.x)*smoothstep(0.,.03,q.x);o=vec4(vec3(1.,.80,.46)*a*k*.16,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,blending:_s})),ge.sun.rotation.x=-eo/2,ge.sun.position.set(-1.8,.012,1.36),ge.sun.renderOrder=2,ge.sun.visible=!1,Ye.add(ge.sun);let t=ge.tin=i2(.068,.15,vv(),[.1,.1,.35],_v());t.position.set(-.93,1.553,.42),t.rotation.y=-.95,Ye.add(t);let i=ge.lidMesh=i2(.07,.014,W0(),[.12,.1,.35],W0(!0));t.add(i),i.position.y=.148,ge.boots=new hn;for(let[s,a]of[[0,.12],[.15,-.05]]){let o=new He(te.strayboot.geometry,vn({atlas:"C",live:1,out:!1,gain:.17,probe:[.1,.1,.3]}));o.position.set(s,0,0),o.rotation.y=1.45+a,ge.boots.add(o)}ge.boots.position.set(1.18,0,1.8),Ye.add(ge.boots),ge.boots.visible=!1,ge.stain=new He(Gt(1.55,.66),Cn(`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 q=(T-.5)*vec2(2.,2.);float d=length(q*vec2(.92,1.))+.38*(n(T*vec2(9.,4.))-.5)+.16*(n(T*vec2(31.,14.))-.5);float a=smoothstep(.98,.72,d);float rim=smoothstep(.70,.86,d)*a;vec3 r=reflect(normalize(P-eye),normalize(vec3(.05*(n(T*vec2(60.,26.))-.5),1.,.05*(n(T*vec2(52.,30.)+7.)-.5))));float s=pow(max(0.,dot(r,normalize(lampAt-P))),40.)*.5;o=vec4(vec3(.012,.014,.015)+s*lamp*.06,a*(.50+.22*rim));}`,null,{transparent:!0,depthWrite:!1})),ge.stain.rotation.x=-eo/2,ge.stain.position.set(2.02,.578,2.52),ge.stain.renderOrder=2,ge.stain.visible=!1,Ye.add(ge.stain);let r=[[1.8,.775,.16],[1.86,.79,.03],[1.86,.05,.025],[1.1,.045,.022],[.52,.045,.022],[.46,.02,.03],[.4,.012,-.05]];ge.wire=new hn;for(let s=1;s<r.length;s++){let a=q(...r[s-1]),o=q(...r[s]),l=o.clone().sub(a),c=Jn([[0,0,0],[0,l.length(),0]],.0052,[70,66,60]);c.position.copy(a),c.quaternion.setFromUnitVectors(q(0,1,0),l.normalize()),ge.wire.add(c)}Ye.add(ge.wire),ge.shade=new He(Gt(1.7,2.05),Cn("uniform float k;float mn(float a,float b,float r){float h=clamp(.5+.5*(b-a)/r,0.,1.);return mix(b,a,h)-r*h*(1.-h);}void main(){vec2 q=vec2((T.x-.5)*1.7,T.y*2.05);float h=(length((q-vec2(.022,1.575))*vec2(1.22,.94))-.108);float n=max(abs(q.x-.008)-.058,abs(q.y-1.44)-.07);float w=mix(.190,.225,smoothstep(1.36,1.15,q.y))-.05*smoothstep(1.0,.75,q.y);vec2 t=abs(q-vec2(0.,.70))-vec2(w-.07,.66-.07);float b=length(max(t,0.))+min(max(t.x,t.y),0.)-.07;float d=mn(mn(h,n,.05),b,.07);float s=.040+.030*smoothstep(1.5,.2,q.y);o=vec4(vec3(.004,.006,.010),smoothstep(s,-s,d)*k*smoothstep(.0,.25,T.y));}",{k:{value:0}},{transparent:!0,depthWrite:!1})),ge.shade.position.set(-2.955,1.03,1.3),ge.shade.rotation.y=eo/2,ge.shade.visible=!1,Ye.add(ge.shade),ge.drop=new He(Gt(.006,.02),Cn("void main(){float d=length((T-.5)*vec2(2.,2.));o=vec4(vec3(.62,.66,.66)*smoothstep(1.,.3,d)*.8,1.);}",{},{transparent:!0,depthWrite:!1,blending:_s})),ge.drop.visible=!1,Ye.add(ge.drop)}function qg(){Object.assign(ge,{thirdTo:0,lidTo:0,lid:0,cut:!1,falling:null}),ge.third.rotation.y=ge.third.base,ge.third.k=0,ge.out.visible=!1,ge.wire.visible=!0,ge.drop.visible=!1,ge.shade.on=!1,ge.boots.visible=!1,ge.tin.visible=!0,ge.stain.visible=!1}var s2=(n,e,t)=>{ge.falling={at:n.clone(),v:0,y:e,done:t}};function a2(n,e){if(!ge.third)return;let t=ge.third;t.k=(t.k||0)+(ge.thirdTo-(t.k||0))*(1-t2(-n*2.2)),t.rotation.y=t.base+t.k*1.75,ge.out.visible=t.k>.01,ge.hole.visible=t.k>.5&&!!ge.passing;let i=Ue.dawn.value>.95?t.k:0;ge.sun.visible=i>.02,ge.sun.material.uniforms.k.value=i,ge.lid+=(ge.lidTo-ge.lid)*(1-t2(-n*7)),ge.lidMesh.position.set(.1*ge.lid,.143+.1*ge.lid,.1*ge.lid),ge.lidMesh.rotation.z=-.9*ge.lid,ge.lidMesh.visible=ge.lid<.8;let r=EE(1,Ue.flash.value*(he.sway?2.2:3.6));ge.shade.visible=!!ge.shade.on&&r>.02,ge.shade.material.uniforms.k.value=r*.76;let s=ge.falling;s&&(s.v+=9.8*n,s.at.y-=s.v*n,ge.drop.visible=!0,ge.drop.position.copy(s.at),ge.drop.quaternion.copy(e.quaternion),s.at.y<=s.y&&(ge.falling=null,ge.drop.visible=!1,s.done?.()))}var{atan2:ol,hypot:yp,max:Jg,min:Kg,abs:$g,exp:va,sin:tu,PI:_a,random:CE}=Math,o2=(n,e,t)=>Jg(e,Kg(t,n)),xp=n=>(n%=2*_a,n>_a?n-2*_a:n<-_a?n+2*_a:n),D={state:"gone",x:0,z:0,yaw:0,eyes:1,lids:0,follow:!0,boy:!1,voice:null,mouth:0,turned:0,turn:0,unseen:0,ok:!1,at:q(0,0,0)},ba,to,vp=()=>Wt.on&&It.ok,nu=q(.21935,.70285,.2398),Yg=ol(.727,.687);async function l2(){let n=await pp("sit");n.traverse(t=>{t.layers.set(0),t.frustumCulled=!1});let e=n.material;return delete e.defines.HUT,delete e.defines.HFIG,e.defines.BUNKED=1,e.uniforms.live.value=1,e.uniforms.probe.value.set(.1,.1,.42),e.needsUpdate=!0,n.visible=!1,Ye.add(n),n}async function ll(){if(D.ok)return!0;await $a(),ba=await l2(),to=await l2();let n=to.geometry,e=n.attributes.position,t=n.index.array,i=[];for(let r=0;r<t.length;r+=3){let s=(e.getY(t[r])+e.getY(t[r+1])+e.getY(t[r+2]))/3,a=yp(e.getX(t[r])-.17,e.getY(t[r])-.7,e.getZ(t[r])-.19);s>.585&&a<.25&&i.push(t[r],t[r+1],t[r+2])}return n.setIndex(IE(e,i)),to.children.forEach(r=>{r.visible=!1}),D.ok=!0}function IE(n,e){let t=new Map,i=[],r=h=>{let f=[n.getX(h),n.getY(h),n.getZ(h)].map(u=>Math.round(u*2e3)).join();return t.has(f)||(t.set(f,i.length),i.push(i.length)),t.get(f)},s=h=>{for(;i[h]!==h;)h=i[h]=i[i[h]];return h},a=e.map(r);for(let h=0;h<a.length;h+=3)i[s(a[h])]=s(a[h+1]),i[s(a[h+1])]=s(a[h+2]);let o=0,l=9;for(let h=0;h<e.length;h++){let f=yp(n.getX(e[h])-nu.x,n.getY(e[h])-nu.y,n.getZ(e[h])-nu.z);f<l&&(l=f,o=s(a[h]))}let c=[];for(let h=0;h<e.length;h+=3)s(a[h])===o&&c.push(e[h],e[h+1],e[h+2]);return c}var PE=new Rt,LE=new Rt,kE=new Rt,DE=q(2.6,.775,2.49);function NE(n){let e=q(.684,.092,-.724).normalize(),t=q(.727,0,.687).cross(e).normalize(),i=e.clone().cross(t),r=q(-.16-.3*n,.98-.62*n,-.1-.8*n).normalize(),s=q(1,.2,0),a=s.cross(r).normalize(),o=r.clone().cross(a).normalize();D.pillow={m:kE.makeBasis(a,o,r),at:DE},to.quaternion.setFromRotationMatrix(LE.makeBasis(a,o,r).multiply(PE.makeBasis(e,t,i).invert())),to.position.set(2.6,.775,2.49).sub(nu.clone().applyQuaternion(to.quaternion))}function UE(){let n=D.state,e=te.ravishape;te.ravicover.visible=te.kitbag.visible=!1,e.visible=n==="lie",te.ravioff.visible=n!=="lie",ge.stain.visible=n!=="lie",n==="lie"&&(Xa(e,.235),e.scale.y=.8,e.position.y=.51)}function on(n,e={}){Object.assign(D,{state:n,mark:null,ease:0,air:null,boy:!1,follow:!0,eyes:1,turned:0,stare:0,rub:0,gain:.5,bright:0},n==="sit"?{x:1.55,z:1.88}:n==="lie"?{x:2.6,z:2.5}:{},e),D.lids=1-D.eyes,D.turn=D.turned,D.ok&&(UE(),n==="sit"&&(ba.rotation.y=D.yaw=ol(ee.position.x-D.x,ee.position.z-D.z)-Yg,D.face=D.yaw+Yg),n==="stand"&&e.yaw==null&&(D.yaw=Zg())),ge.boots.visible=n==="lie",D.unseen=0,_p(0)}var LL=q(0,0,0),Ai={k:0,was:-1};function FE(n){let e=te.ravishape,t=e.geometry,i=t.attributes.position;if(!Ai.i){Ai.i=[],e.updateMatrixWorld();let h=q(0,0,0);for(let f=0;f<i.count;f++){h.fromBufferAttribute(i,f).applyMatrix4(e.matrixWorld);let u=(h.x-2.18)/.26,p=(h.z-2.52)/.24,d=va(-(u*u+p*p))*Kg(1,Jg(0,(h.y-.56)/.1));d>.03&&Ai.i.push([f,i.getX(f),i.getY(f),i.getZ(f),d])}}let r=D.air==null?null:D.time-D.air,s=5.3,a=r==null?0:r%s/s,o=r==null?Ai.hold??.35:a<.38?.5-.5*Math.cos(a/.38*_a):.5+.5*Math.cos((a-.38)/.62*_a);if(Ai.k+=(o-Ai.k)*(1-va(-n*(r==null?7:9))),r!=null&&(Ai.hold=Ai.k),$g(Ai.k-Ai.was)<.002)return;Ai.was=Ai.k;let l=t.attributes.normal,c=.034*Ai.k;for(let[h,f,u,p,d]of Ai.i)i.setXYZ(h,f,u+c*d,p);i.needsUpdate=!0,e.rotation.z=.0016*(Ai.k-.5)}var Zg=()=>ol(ee.position.x-D.x,ee.position.z-D.z);D.breathK=()=>Ai.k;var ai=()=>D.state==="stand"?q(D.x+tu(D.yaw)*.1,D.boy?1.5:vp()?1.56:1.45,D.z+Math.cos(D.yaw)*.1):D.state==="sit"&&vp()?q(D.x-.1,1.235,D.z):D.state==="sit"?(ba.updateMatrixWorld(),nu.clone().applyMatrix4(ba.matrixWorld)):q(2.6,.82,2.49),Xg=new V,gp=new V;function $t(n=1.12){if(D.state==="gone")return!1;Xg.set(0,0,-1).applyQuaternion(ee.quaternion);let e=ai();gp.copy(e).sub(ee.position);let t=gp.length(),i=Math.atan(.42/t),r=Math.atan(Math.tan(ee.fov*_a/360)*ee.aspect);return $g(xp(ol(gp.x,gp.z)-ol(Xg.x,Xg.z)))<r*n+i}function _p(n){if(!D.ok||S.stay)return;let e=D.state;D.unseen=$t()?0:D.unseen+n,D.time=(D.time||0)+n,ba.visible=e==="sit"&&!vp(),to.visible=e==="lie"&&!vp(),Oe.ravi.on=e==="stand"&&!D.boy,Oe.it.on=e==="stand"&&D.boy,!D.stare&&D.eyes&&D.time>(D.blinkAt||0)&&(D.blinkAt=D.time+2.4+CE()*3.5);let t=D.stare?9:D.time-(D.blinkAt||0)+.2,i=t>0&&t<.2?tu(t/.2*_a):0;e==="lie"&&FE(n),D.lids+=(1-D.eyes-D.lids)*(1-va(-n*9));let r=D.voice?.energy?.()||0;if(D.mouth+=(r-D.mouth)*(1-va(-n*(r>D.mouth?32:14))),e==="sit"||e==="lie"){let s=(e==="sit"?ba:to).material.uniforms,a=s.expression.value;if(a[0]=D.lidsNow=Jg(D.lids,i),a[1]=D.mouth,a[2]=.12*D.mouth,a[3]=0,e==="sit"){ba.position.set(D.x,.565,D.z);let o=D.follow?xp(Zg()-Yg-ba.rotation.y):0;$g(o)>.75&&(ba.rotation.y+=(o-Math.sign(o)*.75)*(1-va(-n*1.2)));let l=ai(),c=ol(ee.position.y-l.y,yp(ee.position.x-l.x,ee.position.z-l.z)),h=s.gaze.value,f=n?1-va(-n*(D.stare?7:2.6)):1;h[0]+=(o2(D.follow?o:D.glance||0,-.8,.8)-h[0])*f,h[1]+=(o2(D.follow?-c*.8:.22,-.4,.4)+.05*D.mouth-h[1])*f,s.gesture.value[0]=-.62+.02*tu(D.time*1.3),s.gesture.value[2]=.02*tu(D.time*.9)}else D.turn+=(D.turned-D.turn)*(1-va(-n*2)),NE(D.turn)}if(e==="stand"){if(ge.passing=!!D.to&&D.x<-1.6,D.to){let a=D.to[0]-D.x,o=D.to[1]-D.z,l=yp(a,o),c=Kg(l,n*(D.speed||.55));l>.01?(D.x+=a/l*c,D.z+=o/l*c,D.stride=(D.stride||0)+c,D.yaw+=xp(ol(a,o)-D.yaw)*(1-va(-n*6)),D.stride>.42&&(D.stride=0,D.onStep?.())):(D.to=null,D.arrived?.())}else D.follow&&(D.yaw+=xp(Zg()-D.yaw)*(1-va(-n*(D.stare?5:1.6))));let s=D.boy?Oe.it:Oe.ravi;Object.assign(s,{x:D.x,z:D.z,yaw:D.yaw,y:D.y||0,lit:1,warm:0,rx:(D.stoop||0)*Math.cos(D.yaw),rz:-(D.stoop||0)*tu(D.yaw),gain:D.boy?D.bright||.24:D.gain||.5})}}function no(){Object.assign(D,{state:"gone",mark:null,ease:0,to:null,voice:null,stare:0,rub:0,boy:!1,stoop:0}),D.ok&&_p(0)}var _c=(n,e,t=.55)=>new Promise(i=>{D.speed=t,D.to=[n,e],D.arrived=()=>{D.arrived=null,i()}});var pr;function bp(){pr?.canvas.remove(),pr=null}function c2(){bp();let n=document.createElement("canvas");n.style.pointerEvents="none",n.setAttribute("aria-hidden","true");let e=n.getContext("2d");if(!e)return;let t=pr={canvas:n,c:e,start:1/0,cut:1/0,hits:[]};fetch("assets/sunday.webp?v=2eff214dc7").then(i=>i.blob()).then(async i=>{if(pr!==t)return;let r=new Image,s=URL.createObjectURL(i);try{if(r.src=s,await r.decode(),pr!==t)return;t.img=r,document.querySelector("#white").before(n)}finally{URL.revokeObjectURL(s)}}).catch(()=>{})}function h2(){pr&&(pr.start=le.now)}function u2(){pr&&(pr.cut=le.now)}function f2(){pr?.hits.push(le.now)}function d2(){if(!pr?.img||le.now<pr.start)return;let{canvas:n,c:e,img:t,start:i,cut:r,hits:s}=pr,a=n.clientWidth,o=n.clientHeight;if(!a||!o)return;let l=Math.min(devicePixelRatio,1.75,1600/Math.max(a,o));n.width!==Math.round(a*l)&&(n.width=Math.round(a*l)),n.height!==Math.round(o*l)&&(n.height=Math.round(o*l));let c=le.now-i,h=le.now>=r,f=Math.max(a,o),u=(a-f)/2,p=h?Math.max(o-f,.52*o-.7*f):(o-f)*.46;e.setTransform(l,0,0,l,0,0),e.fillStyle="#000",e.fillRect(0,0,a,o),e.globalAlpha=Math.min(1,c*1.6);let d=t.width;if(e.drawImage(t,1,h?d+1:1,d-2,d-2,u,p,f,f),e.globalAlpha=1,e.save(),e.translate(u,p),e.scale(f/1e3,f/1e3),h){let m=le.now-(s[s.length-1]??r),w=1-((s.length?1.05-s.length*.1:.44)-m)/.32;s.length<5&&w>=0&&w<1&&(e.fillStyle="rgba(246,229,191,.85)",e.beginPath(),e.ellipse(550,152+551*w*w,2.1,3+13*w,0,0,Math.PI*2),e.fill());for(let I of s)for(let _=0;_<3;_++){let C=(le.now-I-_*.095)/.82;if(C<0||C>1)continue;let R=4+112*Math.sqrt(C);for(let x of[0,1])e.beginPath(),e.ellipse(550,703+x*2,R,.24*R,0,0,Math.PI*2),e.strokeStyle=x?"#ffe6b8":"#160c04",e.globalAlpha=(1-C)*.76,e.lineWidth=1.7,e.stroke()}}else for(let m=0;m<5;m++){let g=(c*.26+m*.2)%1;for(let w=0;w<9;w++){let I=g+w*.018;if(I>1)break;let _=412+39*m+18*Math.sin(I*6+c+m),C=465-210*I,R=e.createRadialGradient(_,C,0,_,C,18+I*36);R.addColorStop(0,"rgba(255,235,198,"+.034*Math.sin(I*Math.PI)+")"),R.addColorStop(1,"rgba(255,235,198,0)"),e.fillStyle=R,e.fillRect(_-55,C-55,110,110)}}e.restore();let y=e.createLinearGradient(0,o*.66,0,o);y.addColorStop(0,"transparent"),y.addColorStop(1,"rgba(0,0,0,.92)"),e.fillStyle=y,e.fillRect(0,0,a,o)}var p2={h_light:"Eh, Tan. Got light or not?",y_phone:"That thing still works?",h_phone:"Still working lah. One wire, straight to our bunk. Tonight who got to answer? You and me, idiot.",y_gun:"That gun damn heavy, you know.",h_stupid:"Who ask you to take my turn? Stupid.",h_thanks:"Thanks, bro.",h_sunday:"Sunday come my house. My mum\u2019s cooking. You wash the plates.",h_door:"Eh. You know why our bunk got three doors?",y_dont:"Don\u2019t start.",h_last:"Last time got one recruit. Rahim. Same march as us. Sergeant asked, Rahim here or not? Somebody shouted, here!",y_then:"Then?",h_found:"Next morning they found him. In this drain. Until now nobody knows who shouted.",y_look:"That night nobody go and look for him?",h_look:"Look for what? Everybody\u2019s here, what. They say he still calls for help from the range.",h_face:"Then you go out and find him. And somebody else comes back, wearing your face.",y_who:"Who told you all this rubbish?",h_batch:"Last batch lah.",y_third:"Then the third door?",h_third:"For him lah. In case he follows us in.",y_shut:"Can shut up or not.",y_people:"Eh. Got people.",h_where:"Where? You need glasses lah.",y_plank:"That plank cracked just now, you know. Go round by the range road?",h_twenty:"Twenty minutes. Sergeant counts us in five. One by one should be okay lah.",y_first:"Then you go first. Before it breaks.",h_first:"You go first.",y_you:"You.",h_draw:"Aiyah, draw lah. I break one match. Long one goes first.",h_lucky:"Wah, lucky.",s_run:"Lightning! Everybody, back to the bunk! Run!",h_lee1:"Tan!",h_lee2:"TAN!",s_count:"Five. Six. Seven.",s_here:"Tan! Your buddy here or not?",y_here:"He\u2019s here, Sergeant!",s_eight:"Eight! Go, go, go!",s_tan:"Ong.",s_lim:"Lim.",s_wee:"Wee.",s_hafiz:"Hafiz.",s_kumar:"Kumar.",s_goh:"Goh.",s_lee:"Tan.",s_ravi:"Ravi.",s_ravi2:"Ravi?",r_tan:"Here, Sergeant.",r_lim:"Here, Sergeant.",r_wee:"Here, Sergeant.",r_hafiz:"Here, Sergeant.",r_kumar:"Here, Sergeant.",r_goh:"Here, Sergeant.",present:"Here, Sergeant.",r_ravi:"Here, Sergeant.",s_correct:"Eight. Correct.",s_watch:"Tan. Ravi. You two watch the phone tonight.",y_heard:"I heard you shout just now. I should have waited.",i_relax:"Relax lah.",y_scold:"You can scold me, you know.",i_thanks:"Thanks, bro.",i_looking:"Looking for what?",i_keep:"Why you keep looking at me?",y_tart:"Last one. You want?",i_tart:"You eat lah. My stomach pain.",y_shoulder:"Shoulder still pain?",i_pain:"Pain.",i_eyes:"Eh! My eyes!",i_fell:"I fell in, what.",i_touch:"Don\u2019t touch that.",i_take:"You sleep lah. I take.",i_every:"Bunk 44. Everybody\u2019s here.",y_whowas:"Who was it?",i_wrong:"Wrong number.",i_wrong2:"Wrong number again. Sleep lah.",y_bunk:"Bunk 44.",p_lee:"Tan? Tan! Come out here, faster! Bring the medic! It\u2019s Ravi! I\u2019m at the hut!",p_leg:"My leg kena trapped. I just got out. Tan, got a lot of blood.",i_who:"Who is it?",y_hes:"He says he\u2019s you.",i_dont:"Don\u2019t listen to him.",y_why:"Why?",i_forgot:"You forgot already? He still calls for help from the range. You send Sergeant out there, the one who comes back won\u2019t be Sergeant.",p_who:"Who\u2019s that?",p_voice:"Tan. That\u2019s my voice.",p_notme:"Tan, that\u2019s not me!",i_good:"See? He\u2019s good, right?",q_sun:"What are we doing on Sunday?",p_sun:"My house! You wash the plates!",i_sun:"My mum\u2019s cooking. You wash the plates.",q_gun:"Who carried the gun today?",p_gun:"You!",i_gun:"You lah. My turn, but you carried.",q_plank:"What happened at the plank?",p_plank:"It broke. I shouted for you.",i_plank:"I fell in. I climbed out. You never even wait for me.",q_sho:"Which shoulder?",p_sho:"Right lah!",i_sho:"Left.",y_sho:"Since when left?",i_sho2:"Both pain lah. Carry so much stuff today.",q_tart:"Who gets the last tart?",p_tart:"Me! You touch my tart, you die!",i_tart2:"You eat lah.",y_tart2:"You always fight me for it.",i_tart3:"I told you already. My stomach pain.",q_match:"Where\u2019s your match?",i_match:"The short one? Drop already, in the water.",p_match:"In my pocket.",p_long:"It\u2019s long.",y_cannot:"Cannot be. I pulled the long one.",p_both:"Both also long. I never broke any. You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",y_both:"He says both matches were long.",i_how:"How would he know that?",y_how:"How would you not know?",i_please:"Don\u2019t tell Sergeant. Please. I don\u2019t want to go out again.",p_nomore:"Tan. No more questions. Please.",p_listen:"Tan. Listen to me.",i_listen:"Tan. Listen to me.",p_down:"Don\u2019t put down.",i_down:"Put down.",p_still:"Tan? You still there?",i_sleep:"Good. Sleep.",p_weak:"Tan. I blacked out.",p_weak2:"Never mind if you don\u2019t believe me. Just don\u2019t put down, can?",p_let1:"Tan. It\u2019s Ravi. I\u2019m at the hut. Got a lot of blood.",p_let2:"Just now, the one who answered. That\u2019s not me. Don\u2019t put down, can?",y_wake:"Everybody wake up! Hafiz, get Sergeant and the medic! Somebody\u2019s bleeding at the range hut!",t_who:"Who? Everybody\u2019s here, what.",p_tell:"Tan. When Sergeant counted, what did you tell him?",y_said:"I said you\u2019re here. I heard you shout. I still said you\u2019re here.",p_lee3:"Tan.",y_what:"What?",p_story:"The story I told you just now.",p_rahim:"That\u2019s what happened to Rahim.",y_ravi:"Ravi? Ravi?",s_medic:"Medic, start the Land Rover! Range road, all the way round!",s_who:"Who\u2019s out there?",i_nobody:"Nobody, Sergeant. He had a bad dream.",s_first:"Tan. At the track just now, you checked he was there or not?",y_said2:"No, Sergeant. I just said he\u2019s here.",y_nothere:"He\u2019s not here. He\u2019s at the hut.",a_came:"You said he\u2019s here. So I came.",a_out:"Don\u2019t make me go out again. It\u2019s so cold.",a_nobody:"Nobody came back for me.",s_rahim:"Rahim.",s_know:"I know. I was supposed to.",s_wait:"Rahim. Wait for me.",s_stay:"Hafiz, stay on the phone, keep Ravi talking! Tan, with me!",m_eat:"Tan, eat more. You so skinny.",y_wash:"Auntie, later I wash.",m_wah:"Wah. Since when you so hardworking?",y_promise:"Ravi made me promise.",m_quiet:"This boy, ah. Since yesterday come home, so quiet.",m_nice:"Boy. Nice or not?",i_cooking:"Relax lah. My mum\u2019s cooking.",s_opened:"They opened the range just now. They found Ravi in the hut. The phone was still in his hand.",s_died:"The medic thinks he died early Saturday morning.",s_counted:"I counted him myself. I saw his face.",s_call:"Tan. Who did he call?",s_go:"Tan, you know the way. Go! I\u2019m right behind you.",z_talk:"Ravi. Ravi, talk to me.",z_stay:"Ravi. Don\u2019t sleep. They\u2019re coming.",z_late:"Ravi? Ravi, can you hear me?",s_back:"I came back.",s_where:"Where\u2019s his buddy?",y_call:"Ravi!",r_slow:"Damn slow, you all.",y_sorry:"Sorry, bro. I heard you. I heard you both times.",r_later:"Later then I scold you.",s_there:"Tan! He\u2019s there or not?",y_sure:"He\u2019s here, Sergeant.",y_broke:"You said you broke it.",r_carry:"You carried my gun the whole day. If I say you go first, you sure don\u2019t want.",d_hold:"Hold his hand! Keep him awake!",d_lift:"Okay. One, two, three. Lift.",r_plates:"You wash the plates. All the plates.",s_eh:"Eh.",s_together:"This time we go back together.",y_hosp:"In hospital, Sergeant.",s_seven:"Seven present. One in hospital. All accounted for.",s_rec:"Recruit Rahim.",s_rec2:"Recruit Rahim.",a_here:"Here, Sergeant.",s_nine:"Nine years ago, it was me who shouted. You were my buddy. I thought you were right behind me.",s_bed:"Then I saw your bed. Empty. I should have told them. Every hour it got harder to say.",s_batch:"Every batch tells your story. I never said it was me.",s_sorry:"Sorry, bro.",a_home:"Can go home already?",s_can:"Can.",s_shout:"Rahim. It was me who shouted. I thought you were right behind me. Sorry, bro.",y_sorry2:"Sorry, bro.",r_stupid:"Stupid."};var Ve={hand:null,on:!1,x:.1,y:1.45,z:-.7,k:0},gi,OE=new V;function m2(n){if(gi||(gi=new He(Gt(3.4,3.4),Cn("uniform float k;void main(){float d=length(T-.5)*2.;vec3 c=vec3(1.,.93,.78);o=vec4(c*(smoothstep(.060,.03,d)*3.+exp(-d*d*42.)*.9+exp(-d*d*7.)*.22*smoothstep(1.,.5,d))*k,1.);}",{k:{value:0}},{transparent:!0,depthWrite:!1,depthTest:!0,blending:_s})),gi.frustumCulled=!1,gi.visible=!1,gi.layers.enable(1),Ye.add(gi)),Ve.k+=((Ve.on?1:0)-Ve.k)*(1-Math.exp(-n*9)),gi.visible=Ve.k>.01,!gi.visible)return;Ve.hand?gi.position.copy(Ve.hand):gi.position.set(Ve.x,Ve.y,Ve.z),gi.quaternion.copy(ee.quaternion),gi.scale.setScalar(Math.min(1,gi.position.distanceTo(ee.position)/1.7));let e=Ve.hand&&Ve.dir?Ve.dir.dot(OE.copy(ee.position).sub(gi.position).normalize()):1;gi.material.uniforms.k.value=Ve.k*(.22+.78*Math.max(0,e)**1.5)*(.93+.07*Math.sin(le.now*23))}var g2=()=>{Ve.on=!1,Ve.hand=null,Ve.k=0,gi&&(gi.visible=!1)};var{sin:wc,cos:y2,max:e1,min:Sp,abs:zE,exp:BE,PI:cl,atan2:ru,hypot:jg,random:VE}=Math,kn=(n=0,e=0,t=0)=>new V(n,e,t),wp=n=>ru(wc(n),y2(n)),iu=(n,e,t)=>e1(e,Sp(t,n)),v2=new gs;v2.set(1);var xe={on:!1,x:0,z:0,y:0,yaw:0,aim:kn(),face:null,book:!1,torch:!0,voice:null,path:[],pace:1.35,lit:1,bow:0,t:0,go:0,phase:0,turn:0,nod:0,mouth:0,blinkAt:0,up:1,onStep:null};function Xi(n,e,t={}){$a(),Object.assign(xe,{on:!0,x:n,z:e,y:0,face:null,book:!1,torch:!0,path:[],pace:1.35,lit:1,bow:0,go:0,up:1,chase:!1,wet:!1,low:!1},t),t.yaw==null&&(xe.yaw=ru(xe.aim.x-n,xe.aim.z-e)),xe.turn=xe.nod=0}function Ei(){xe.on=!1,xe.voice=null,xe.path=[],It.sgt&&(It.sgt.root.visible=!1);for(let n in Hs)Hs[n].root.visible=!1}var Kn=(...n)=>{xe.path=n.map(e=>kn(e[0],0,e[1]))};var Hs={};function HE(n){let e=n?"hut":"bunk";if(Hs[e])return Hs[e];let t=new hn,i=new hn,r=new hn,s=[74,80,56],a=(o,l,c=0,h=0,f=0,u=0,p=0)=>(l.position.set(c,h,f),l.rotation.set(u,0,p),o.add(l),l);a(i,Jn([[0,-.085,0],[0,.055,0]],.0165,s,10)),a(i,Jn([[0,.038,0],[0,.062,0]],.0195,s,10)),a(i,Jn([[0,0,0],[0,.04,0]],.0205,s,12),0,.046,-.004,cl/2),a(i,Jn([[0,0,0],[0,.003,0]],.0185,[255,244,214],12),0,.046,.034,cl/2);for(let[o,l,c,h,f]of[[.15,.215,.004,[40,52,44],.008],[.15,.215,.004,[40,52,44],-.008],[.144,.207,.012,[214,206,186],0]]){let u=Jn([[0,-l/2,0],[0,l/2,0]],Math.SQRT1_2,h,4),p=new hn;u.rotation.y=cl/4,p.scale.set(o,1,c),p.position.z=f,p.add(u),r.add(p)}return t.add(i,r),t.traverse(o=>{o.frustumCulled=!1,o.layers.set(n?1:0),o.material&&(n?Pr(o.material):o.material.uniforms.probe.value.set(.5,.3,.4))}),Ye.add(t),Hs[e]={root:t,torch:i,book:r}}S.sgt=xe;var YL=kn(0,1,0),GE=kn(),x2=kn(),bc=kn(),Qg=new Ut;function _2(n){let e=xe,t=It.sgt;if(!t)return;if(!e.on){t.root.visible=!1;for(let k in Hs)Hs[k].root.visible=!1;Ve.hand=null;return}e.t+=n;let i=ee.layers.test(v2),r=k=>n?1-BE(-n*k):1;(t.hut!==i||!t.set)&&(t.place(i),t.set=!0),e.chase&&jg(Ve.x-e.x,Ve.z-e.z)>(e.go>.1?.06:.3)&&(e.path=[bc.set(Ve.x,0,Ve.z).clone()]);let s=0,a=null,o=e.path[0];if(o&&n){let k=o.x-e.x,O=o.z-e.z,Y=jg(k,O),P=Sp(Y,e.pace*n*Sp(1,.35+Y*2.4));Y<.03?e.path.shift():(e.x+=k/Y*P,e.z+=O/Y*P,s=P,a=ru(k,O))}let l=n?Sp(1,s/n/.8):0;e.go+=(l-e.go)*r(8);let c=Math.floor(e.phase/cl);e.phase+=s*5,e.onStep&&s&&Math.floor(e.phase/cl)!==c&&e.onStep(e.x,e.z);let h=e.face||e.aim,f=ru(h.x-e.x,h.z-e.z),u=a!=null&&e.go>.3?a+iu(wp(f-a),-.5,.5):zE(wp(f-e.yaw))>.45||e.go>.2?f:e.yaw;e.yaw+=wp(u-e.yaw)*r(e.go>.2?7:3.4);let p=e.y+1.7,d=wp(f-e.yaw),y=ru(p-h.y,jg(h.x-e.x,h.z-e.z));e.turn+=(iu(d,-1,1)-e.turn)*r(5),e.nod+=(iu(y,-.4,.55)-e.nod)*r(5);let m=e.voice?.energy?.()||0;e.mouth+=(m-e.mouth)*r(m>e.mouth?32:14),e.up+=((e.torch?1:0)-e.up)*r(5),e.bend=(e.bend||0)+(e.bow-(e.bend||0))*r(2.2),t.root.visible=!0,t.root.position.set(e.x,e.y,e.z),t.root.rotation.set(0,e.yaw,0);let g=wc(e.t*1.45),w=y2(e.yaw),I=wc(e.yaw),_=GE.copy(e.aim).sub(x2.set(e.x,e.y+1.4,e.z)).normalize(),C=kn(_.x*w-_.z*I,_.y,_.x*I+_.z*w),R=null,x=null;t.pose(k=>{if(ja({bow:e.bend,turn:e.turn,nod:e.nod*.9+.008*g+.02*e.mouth,lean:.008*g,sway:.28*wc(e.t*.47),go:e.go,phase:e.phase})(k),e.up>.01){let O=e.up*e.up*(3-2*e.up),Y=k.P[k.I.handR].clone(),P=kn(-.215,1.255+.006*g,.3).addScaledVector(kn(C.x,0,C.z),.05);P.y+=.02*wc(e.phase*2)*e.go,e.lowK=(e.lowK||0)+((e.low?1:0)-(e.lowK||0))*r(4),P.lerp(bc.set(-.26,1.06,.16),e.lowK);let z=Y.lerp(P,O);k.arm("R",z,kn(-.55,-1,-.25));let G=kn(C.x*.25+.3,.05,.85).normalize(),$=kn(1,-.05,-.35).normalize();k.palm("R",kn(-.06,-1,.1).lerp(G,O),kn(.9,0,-.25).lerp($,O)),k.fingers("R",.28+.95*O,.42+.75*O,.2+.8*O,.22+.25*O),R=k.P[k.I.handR].clone().addScaledVector(G,.085).addScaledVector($,.035)}if(e.book){let O=kn(.225,1.12+.004*g,.235);k.arm("L",O,kn(.6,-1,-.4)),k.palm("L",kn(-.55,.12,.8),kn(-.55,.8,-.15)),k.fingers("L",.35,.35,.3,.5),x=k.P[k.I.handL].clone().add(kn(-.05,.055,.075))}}),t.root.updateMatrixWorld();let A=HE(i);for(let k in Hs)Hs[k].root.visible=Hs[k]===A;A.torch.visible=!!R&&e.up>.5,A.book.visible=!!x,R?(R.applyMatrix4(t.root.matrixWorld),A.torch.position.copy(R),Qg.setFromUnitVectors(x2.set(0,0,1),bc.copy(C).transformDirection(t.root.matrixWorld)),A.torch.quaternion.copy(Qg),bc.set(0,.046,.036).multiplyScalar(1).applyQuaternion(Qg).add(R),(Ve.hand||=kn()).copy(bc),(Ve.dir||=kn()).copy(C).transformDirection(t.root.matrixWorld),S.beam?.his&&S.beam.at.copy(bc)):Ve.hand=null,x&&(A.book.position.copy(x.applyMatrix4(t.root.matrixWorld)),A.book.rotation.set(-.95,e.yaw+cl-.15,.12,"YXZ")),e.t>e.blinkAt+.17&&(e.blinkAt=e.t+1.8+VE()*3.6);let F=e.t>e.blinkAt&&e.t<e.blinkAt+.17?wc((e.t-e.blinkAt)/.17*cl):0;t.look.set(e1(F,.16+.4*e1(0,e.bend)),e.mouth*.9,0),t.aim.set(iu(d-e.turn,-.45,.45),-iu(y-e.nod,-.3,.3)),t.each(k=>{k.grin.value=0,k.gain.value=(i?1.25:1.5)*.3*e.lit,k.probe.value.set(1.15,.1,.42),k.soaked.value=i||e.wet?.8:.25})}var Gs=[1.95,.75,2.55],kr=[1.72,.88,.24],Mp=0,wa=()=>le.now>=Mp,b2=()=>{Mp=0};async function Dn(n,e,t,i=.3){for(;!wa();)await Ze(wa);let r=W(n,t),s=r.len||1.5;return Mp=le.now+s+i,Ht(p2[n],e,s+.7),r}var rn=async(n,e=.3)=>{let t=await Dn(n,"You",{via:"head",g:1,wet:.35},e);await N(t.len+e)},wt=async(n,e=[.4,1.65,4.2],t=.2,i={})=>{let r=await Dn(n,"Sergeant",{at:xe.on?[xe.x,xe.y+1.62,xe.z]:e,g:2.3,wet:.8,...i},t);xe.voice=r,await N(r.len+t),xe.voice===r&&(xe.voice=null)};async function t1(n,e=.5,t={}){if(!S.held)return!1;let i=await Dn(n,t.who||"Phone",{via:"phone",g:1.1,...t},e);if(!S.held)return i.stop(),!1;let r=await Ze(()=>!S.held,i.len+e);return r&&(i.stop(),Mp=le.now),!r}async function w2(n,e,t){for(await N(Math.random()*3);;)if(t()){let i=W("sleep"+e,{at:n,g:.5,ref:.8,roll:1.5});v.breaths.push(i),await N(i.len+.3+Math.random()*1.4)}else await N(.4)}var S2=()=>{for(let n of v.breaths)n.stop(.25);v.breaths=[]},Vi=async(n,e)=>{await N(n),e()};var su=new V;function Dr(n,e,t,i,r,s){let a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;su.copy(e),su[i]=0,su.normalize();let c=.5*a/(a+o),h=1-su.angleTo(n)/l;return Math.sign(su[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Tp=class n extends Pa{constructor(e=1,t=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new V,c=new V,h=new V(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,d=f.length/6,y=new V,m=.5/a;for(let g=0,w=0;g<f.length;g+=3,w+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*s,f[g+1]=h.y*Math.sign(l.y)+c.y*s,f[g+2]=h.z*Math.sign(l.z)+c.z*s,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/d)){case 0:y.set(1,0,0),p[w+0]=Dr(y,c,"z","y",s,i),p[w+1]=1-Dr(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),p[w+0]=1-Dr(y,c,"z","y",s,i),p[w+1]=1-Dr(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),p[w+0]=1-Dr(y,c,"x","z",s,e),p[w+1]=Dr(y,c,"z","x",s,i);break;case 3:y.set(0,-1,0),p[w+0]=1-Dr(y,c,"x","z",s,e),p[w+1]=1-Dr(y,c,"z","x",s,i);break;case 4:y.set(0,0,1),p[w+0]=1-Dr(y,c,"x","y",s,e),p[w+1]=1-Dr(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),p[w+0]=Dr(y,c,"x","y",s,e),p[w+1]=1-Dr(y,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};function T2(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Qn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;a[d]===void 0&&(a[d]=[]),a[d].push(f.morphAttributes[d]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let d=0;d<p.count;++d)f.push(p.getX(d)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in s){let f=M2(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let p=[];for(let y=0;y<a[h].length;++y)p.push(a[h][y][u]);let d=M2(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function M2(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){let h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Hi:h.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let a=new e(s),o=new Vt(a,t,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=h.count;u<p;u++)for(let d=0;d<t;d++){let y=h.getComponent(u,d);o.setComponent(u+f,d,y)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}var WE=new Float64Array(1),lk=new Int32Array(WE.buffer);var Ur=(n,e,t)=>new V(n,e,t),qE=n=>Math.max(0,Math.min(1,n)),Tc=n=>(n=qE(n),n*n*(3-2*n)),{hypot:fk}=Math,pt={bow:0,arm:0,aim:Ur(1,0,0),bowTo:0,armTo:0},so=Ur(.178,1.325,.005),hl=Ur(.205,1.03,.015),Ep=Ur(.185,.84,.235),A2=Ur(0,1.425,.025),Nr=null,Ap=[-1,-1,9];function C2(){let n=te.fig_it.geometry,e=n.attributes.position.array,t=n.attributes.normal.array,i=n.index.array,r=e.length/3,s=new Int32Array(r),a=new Map,o=[],l=y=>{for(;o[y]!==y;)y=o[y]=o[o[y]];return y};for(let y=0;y<r;y++){let m=[0,1,2].map(g=>Math.round(e[y*3+g]*1e4)).join();a.has(m)||(a.set(m,o.length),o.push(o.length)),s[y]=a.get(m)}let c=1.195;for(let y=0;y<i.length;y+=3){let m=[i[y],i[y+1],i[y+2]];m.some(g=>e[g*3+1]>c)||(o[l(s[m[0]])]=l(s[m[1]]),o[l(s[m[1]])]=l(s[m[2]]))}let h=new Set;for(let y=0;y<r;y++)(e[y*3]>.1&&e[y*3+2]>.24&&e[y*3+1]>.7&&e[y*3+1]<.95||e[y*3]>.206&&e[y*3+1]<1.1)&&h.add(l(s[y]));for(let y of[...h])for(let m=0;m<r;m++)if(l(s[m])===y&&e[m*3]<0){h.delete(y);break}let f=new Float32Array(r),u=new Float32Array(r),p=new Float32Array(r),d=0;for(let y=0;y<r;y++){let m=e[y*3],g=e[y*3+1],w=e[y*3+2];if(g<=c+.001){if(h.has(l(s[y]))){f[y]=1,d++;let I=(m-hl.x)*(Ep.x-so.x)+(g-hl.y)*(Ep.y-so.y)+(w-hl.z)*(Ep.z-so.z);u[y]=Tc(I/.33/.16+.5)}}else g<1.42&&m>.08&&(f[y]=Tc((m-.112)/.055)*Tc((1.415-g)/.11));p[y]=Tc((g-1.395)/.075)*Tc((.135-Math.abs(m))/.03)}Nr={p:e.slice(),n:t.slice(),a:f,f:u,b:p,c:r,count:d,stride:n.attributes.normal.itemSize}}var Sc=new Ut,au=new Ut,XE=new Ut,E2=new Ut,io=Ur(),ro=Ur(),Mc=Ur(),R2=Ur();function Rp(n){Nr||C2();let e=pt.aim.x+pt.aim.y*3+pt.aim.z*7;if(!n&&Math.abs(pt.bow-Ap[0])<.001&&Math.abs(pt.arm-Ap[1])<.001&&(Math.abs(e-Ap[2])<.001||pt.arm<.001))return;Ap=[pt.bow,pt.arm,e];let t=te.fig_it.geometry,i=t.attributes.position,r=t.attributes.normal,s=i.array,a=r.array,{a:o,f:l,b:c,c:h,stride:f}=Nr,u=pt.aim.clone().normalize(),p=Tc(pt.arm);Sc.setFromUnitVectors(hl.clone().sub(so).normalize(),u),Sc.slerpQuaternions(E2,Sc.clone(),p),au.setFromUnitVectors(Ep.clone().sub(hl).normalize(),u),au.slerpQuaternions(E2,au.clone(),p),R2.copy(hl).sub(so).applyQuaternion(Sc).add(so),XE.setFromAxisAngle(Ur(1,0,0),.78*pt.bow);for(let d=0;d<h;d++){let y=d*3,m=d*f;if(!o[d]&&!c[d])continue;if(io.set(Nr.p[y],Nr.p[y+1],Nr.p[y+2]),ro.set(Nr.n[m],Nr.n[m+1],Nr.n[m+2]),o[d]){let w=io.clone(),I=ro.clone();Mc.copy(w).sub(so).applyQuaternion(Sc).add(so);let _=I.clone().applyQuaternion(Sc);l[d]&&(Mc.lerp(w.clone().sub(hl).applyQuaternion(au).add(R2),l[d]),_.lerp(I.clone().applyQuaternion(au),l[d])),io.lerp(Mc,o[d]),ro.lerp(_,o[d])}c[d]&&(Mc.copy(io).sub(A2).applyAxisAngle(Ur(1,0,0),.78*pt.bow*c[d]).add(A2),Mc.z+=.012*pt.bow*c[d],io.copy(Mc),ro.applyAxisAngle(Ur(1,0,0),.78*pt.bow*c[d])),s[y]=io.x,s[y+1]=io.y,s[y+2]=io.z;let g=127/(ro.length()||1);a[m]=ro.x*g,a[m+1]=ro.y*g,a[m+2]=ro.z*g}i.needsUpdate=r.needsUpdate=!0}function I2(n){pt.bow+=(pt.bowTo-pt.bow)*(1-Math.exp(-n*1.6)),pt.arm+=Math.max(-n*.6,Math.min(n*.34,pt.armTo-pt.arm)),te.fig_it.visible&&Rp()}function ul(){pt.bow=pt.bowTo=pt.arm=pt.armTo=0,Nr&&Rp(!0)}var P2=()=>(Nr||C2(),Nr.count);var{random:Pp,hypot:Lp,atan2:Ac,sin:dl,cos:ou,max:l1,min:c1,abs:YE,PI:F2}=Math,me={walk:!1,hold:!1,held:!1,step:0,on:!1},Nn=[-.35,-3.3],Fr=q(.43,.4,.97),r1=["road0","road1","road2","road3","road4","road5"];Object.assign(gt,{road0:{p:[-9.6,1.55,-5.3],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road1:{p:[-7.5,1.55,-5],at:[-.6,1.15,-2.9],look:[9,.9,1],hut:1},road2:{p:[-5.5,1.55,-4.75],at:[-.5,1.12,-3],look:[9,.9,1],hut:1},road3:{p:[-3.8,1.55,-4.5],at:[-.4,1.12,-3.2],look:[9,.9,1],hut:1},road4:{p:[-2.35,1.55,-4.2],at:[-.35,1.18,-3.28],look:[9,.9,1],hut:1},road5:{p:[-1.32,1.55,-3.92],at:[-.35,1.3,-3.3],look:[9,.9,1],hut:1},within:{p:[.55,1.42,-2.05],at:[.42,.62,1],look:[.9,.6,.6],hut:1},kneel:{p:[.66,.8,.1],at:[.42,.4,.98],look:[.7,.6,.6],hut:1,mid:[.95,1.2,-.9]},face:{p:[.52,.8,.27],at:[.43,.54,1],look:[.5,.4,.4],hut:1},asks:{p:[.56,.92,.3],at:[.74,1.34,-1.7],look:[.6,.4,.4],hut:1},palm:{p:[.55,.8,.4],at:[.548,.572,.64],look:[.3,.3,.3],hut:1,fov:44},other:{p:[-.36,.64,.98],at:[.05,.06,.99],look:[.5,.5,.5],hut:1},outside:{p:[.62,1.45,-1.15],at:[-1.6,1.12,-3.9],look:[.7,.4,.4],hut:1},ridePalm:{p:[60,1.18,0],at:[60.005,1.056,-.3],look:[.17,.15,.16],hut:1,fov:45},jeep:{p:[60,1.18,0],at:[60.05,1.1,-1.2],look:[.75,.3,.35],hut:1}});var ZE=()=>T.on&&W("mud"+(me.foot=((me.foot||0)+1)%3),{at:[b.p.x,.05,b.p.z],g:.9}),Ec=async(n,e=.35)=>{let t=await Dn(n,"You",{via:"head",g:1},e);await N(t.len+e)},O2=(n,e=!0)=>{S.flash=n,N(.1).then(()=>{S.flash=n*.7}),N(.22).then(()=>{S.flash=l1(S.flash,n*.9)}),e&&W("thunder"+(Pp()<.5?0:1),{at:[4,6,-14],g:.35+n*.3,delay:1.2-c1(1,n)*.5,ref:6})},lu=(n,e,t=.9)=>{let i=b.yaw+b.ox;return ou(i-Ac(-(n-b.p.x),-(e-b.p.z)))>t},ao=null;function cu(n){let e=te.staticE.geometry,t=e.attributes.position,i=e.attributes.prop;if(!ao){ao={p:t.array.slice(),i:[]};for(let r=0;r<t.count;r++){let s=t.getX(r),a=t.getY(r),o=t.getZ(r);s>3.2&&s<5.1&&a>.012&&a<.085&&i.getZ(r)>.55&&i.getZ(r)<.65&&o>-2.56&&o<-1.94&&ao.i.push(r)}}for(let r of ao.i){let s=ao.p[r*3],a=ao.p[r*3+1],o=ao.p[r*3+2];if(!n)t.setXYZ(r,s,a,o);else if(o>-2.255)t.setXYZ(r,4.9,-.6,-2.2);else{let c=s-4.98,h=a-.05;t.setXYZ(r,4.98+c*ou(.62)-h*dl(.62),.05+c*dl(.62)+h*ou(.62),o+.1*c)}}t.needsUpdate=!0}var h1=n=>{S.torch=S.torchOn=n,T.own=n,T.beamTo=n?1.75:0;for(let e of[te.torch,...te.torch.children])n?e.layers.enable(1):e.layers.disable(1);S.leftHand?.layers[n?"enable":"disable"](1)},u1=n=>{Object.assign(S.T,{lamp:0,corr:0,moon:.34,tube:0,spill:.16,amb:.85,...n}),Object.assign(S.L,S.T)};function f1(n,e,t,i={}){Object.assign(Oe.it,{on:!0,x:n,z:e,yaw:t,y:0,lit:1.3,warm:0,gain:.34,rx:0,rz:0,...i}),te.fig_it.layers.enable(1)}var L2=()=>Ac(b.p.x-Oe.it.x,b.p.z-Oe.it.z);async function Rc(n,e){let t=Oe.it.yaw,i=Math.atan2(dl(n-t),ou(n-t));for(let r=0;r<e;r+=.03)Oe.it.yaw=t+i*yt(r/e),await N(.03);Oe.it.yaw=t+i}function JE(n){let e=n.clone().sub(q(Oe.it.x,1.3,Oe.it.z)).normalize(),t=ou(Oe.it.yaw),i=dl(Oe.it.yaw);pt.aim.set(e.x*t-e.z*i,e.y,e.x*i+e.z*t)}var z2=q(.47,.24,.98),fl=()=>[.06,0,-.1].map(n=>ue.at.clone().addScaledVector(ue.arm,-n)),n1=(n,e,t)=>he.assist||kh(e,t,n)<c1(140,l1(80,Lh(n[0],.1)))?.001:null;Ja([{id:"onward",when:()=>T.on&&me.walk,hit:n=>{let e=n.direction,t=Oe.it.x-b.p.x,i=Oe.it.z-b.p.z;return(e.x*t+e.z*i)/(Lp(e.x,e.z)*Lp(t,i)||1)>.72?.5:null},tap:()=>{me.tapped=!0}},{id:"toRavi",when:()=>T.on&&me.see,hit:n=>zn(n,[.42,.35,.95,1.3,1.2,1.2]),tap:()=>{me.tapped=!0}},{id:"takeHand",exact:!0,when:()=>T.on&&me.take,hit:(n,e,t)=>n1([z2],e,t),tap:()=>{me.tapped=!0}},{id:"holdHand",exact:!0,when:()=>T.on&&me.hold,hit:(n,e,t)=>n1(fl(),e,t),grab:()=>(me.held=he.assist?!me.held:!0,{move(){},up(){he.assist||(me.held=!1)}})},{id:"openHand",exact:!0,when:()=>T.on&&me.open,hit:(n,e,t)=>n1(fl(),e,t),tap:()=>{me.tapped=!0}},{id:"offHand",when:()=>T.on&&(me.take||me.open||me.hold&&!me.held),hit:()=>.9,tap:()=>{Ge(6),Jv()}}]);async function KE(){let n=0;for(;me.on&&!me.found;){let e=v.late?"z_late":n++%3===2?"z_stay":"z_talk";if(!me.quiet){let t=Lp(b.p.x-.45,b.p.z-1);W(e,{at:[.45,.3,.95],g:2.2,ref:1.1,roll:.75,lp:2600,wet:.2}),t<7.5&&Ht(v.late?"Ravi? Ravi, can you hear me?":e==="z_stay"?"Ravi. Don\u2019t sleep. They\u2019re coming.":"Ravi. Ravi, talk to me.","Hafiz, from a telephone somewhere ahead",2.6,1)}await N(6.5+Pp()*3)}}async function $E(){for(;me.on&&!me.beside;){xe.aim.set(b.p.x+2.5,.7,b.p.z+.6);let n=q(b.p.x+1,0,b.p.z-.3).sub(q(-.5,0,-3)).normalize(),e=b.p.clone().add(q(-3.1,0,-.55));Ve.x+=(e.x-Ve.x)*.03,Ve.z+=(e.z-Ve.z)*.03,Ve.y=1.42+.05*dl(le.now*5),!me.looked&&me.step>0&&lu(Ve.x,Ve.z,.82)&&(me.looked=!0,ye("I looked behind me. This time, somebody really was there.",3)),await N(.03)}}async function B2(n=0){for(let t in me)delete me[t];Object.assign(me,{step:0,on:!0}),v.phase="rescue",v.busy=!0,Ue.shut.value<.9&&await Lt(1,.6),bt(.35,.4),qe("fan",0,.2);let e=null;if(vc().then(t=>{e=t?"yes":"no"}),n==="jeep"?await fi("","The Land Rover",1.2):(s4(2),await fi(v.late?"0035":"0005",v.late?"The medic was already at the hut. Hafiz was still calling Ravi\u2019s name.":"The medic was already at the hut. Hafiz was still on the line.",4)),await Ze(()=>e,14),e!=="yes"){me.on=!1,await ye(v.late?"We found Ravi under the phone. We were too late.":"We found Ravi under the phone. He was still breathing.",4);return}if(eu(),Qa(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!1,torch:!1,morning:!1,stick:0,expo:2.7,medicOn:0}),Bi("slump"),u1(),cu(!0),ul(),S.stay=!0,n==="jeep"){me.step=n,qe("rain",1.7,.8),qe("night",.7,1),await Ip(),me.on&&(me.on=!1,s1());return}Qt(r1[n]||r1[0]),me.step=n,f1(...Nn,.25),pt.bow=pt.bowTo=1,h1(!0),b.onStep=ZE,qe("zinc",.12,.6),qe("water",1.2,.8),qe("rain",1.7,.8),qe("rainOut",1.2,.8),qe("night",.7,1),Object.assign(Ve,{on:!0,x:b.p.x-3,y:1.45,z:b.p.z-.6}),W("clack",{at:[-11.5,.8,-5.6],g:.9,rate:.7}),await Lt(0,1.4),(n===0||!n)&&Xi(Ve.x,Ve.z,{aim:q(b.p.x+2,.9,b.p.z),wet:!0,chase:!0,pace:2.2,lit:1.15,onStep:(t,i)=>W("mud"+(me.foot2=((me.foot2||0)+1)%3),{at:[t,.05,i],g:.7})}),n||await wt("s_go",[Ve.x,1.55,Ve.z],.2,{g:2.4,ref:2.4}),KE(),$E(),n==="under"?(Qt("road5"),me.beside=!0,await k2()):n==="match"?(S.point=q(.43,.5,1.05),Qt("face"),d1(!0),Bi("sit"),T.brow=-.4,T.tilt=-.1,T.arm=-.5,me.beside=me.found=!0,Ve.on=!1,T.medicOn=.32,T.beamTo=.55,await W2(),await o1(),await Ip(!0)):n==="face"?(S.point=q(.43,.5,1.05),Qt("kneel"),me.beside=me.found=!0,Ve.on=!1,T.beamTo=.6):n==="outside"?(me.beside=me.found=!0,Bi("")):(await jE(),await QE(),await k2()),n==="outside"?(await o1(),await Ip()):n!=="match"&&(v.late?await a4():await t4()),me.on&&(me.on=!1,s1())}var s1=()=>{S.point=null,S.near=0,ue.along=null,ue.pinch=!1,T.offerAt=null,ue.hold=null,ue.on=!1,ue.k=0,h1(!1),cu(!1),ul(),te.fig_it.layers.disable(1),Oe.it.on=!1,S.stay=!1,Ve.on=!1,Ve.k=0,Ei(),T.medicOn=T.medic=0,T.own=!1,Yn(),kp()},V2=()=>me.found?Fr.clone():q(Nn[0],1.2,Nn[1]),H2=()=>{Ei(),me.on&&(me.on=!1,s1()),ao&&cu(!1)};async function jE(){let n=0;for(;;){me.walk=!0,me.tapped=!1;let e=le.now;if(n||(n=1,N(.8).then(()=>{me.walk&&!me.tapped&&Ln("Tap ahead to walk to the hut",q(Nn[0],1.2,Nn[1]),{first:0,words:1})})),Ze(()=>me.tapped||!me.on,11).then(i=>{!i&&me.walk&&le.now-e>10.5&&(Ln(me.step>2?"Tap him to go closer":"Tap ahead to walk to the hut",q(Nn[0],1.2,Nn[1]),{first:0,words:0}),lu(...Nn,.6)||tt(Nn[0],1.15,Nn[1],.7))}),await Ze(()=>me.tapped||!me.on,24),!me.on)return;me.walk=!1,Ft(),me.step++;let t=r1[me.step];if(me.step===5&&(b.breath=2.2,lr(.22,1.5)),await mt(t,me.step===5?2.2:1.9),me.step===1&&(await N(.4),O2(1.1),Ge(18),await N(.7),await ye("Somebody was standing beside the hut.",2.4)),me.step===2&&(W("tap",{at:[4.4,-.2,-2.2],g:.8,rate:.6}),Ht("(Wood, knocking against the side of the drain.)","",2.6,2)),me.step===3&&(bt(.75,1),await ye("He was standing where I\u2019d seen him the first time. I had to go past him.",3.6)),me.step===4&&(Rc(L2(),3.6),qe("night",.1,1),await N(1.2),lu(Oe.it.x,Oe.it.z,.85)?await N(1.4):await ye("He didn\u2019t move.",1.8)),me.step===5)break}me.quiet=!0,bt(.35,.8),Rc(L2(),1.6),tt(Nn[0],1.42,Nn[1],1),W("drip",{at:[Nn[0],1.4,Nn[1]],g:1}),await N(1.4),W("drip",{at:[Nn[0],1.4,Nn[1]],g:1}),W("heart",{via:"head",g:.7}),await N(2.2)}async function QE(){me.beside=!0;let n=[.52,1.52,-3.62];Ve.x=n[0],Ve.z=n[2],xe.chase=!1,xe.pace=1.7,Kn([-1.55,-4.75],[-.35,-4.45],[n[0],n[2]]),xe.aim.set(Oe.it.x,.95,Oe.it.z),xe.face=q(Oe.it.x,1.4,Oe.it.z),b.grab||tt(-.12,1.36,-3.52,1.2),await Ze(()=>Lp(xe.x-n[0],xe.z-n[2])<.5,5),W("mud1",{at:[n[0],.1,n[2]],g:1}),await wt("s_back",n,1,{g:1.9}),lr(0,2),pt.bowTo=.12,await Rc(Ac(n[0]-Oe.it.x,n[2]-Oe.it.z),2.2),await N(.8),await N(.7),xe.face=null,await Rc(Ac(Fr.x-Oe.it.x,Fr.z-Oe.it.z)-1.35,1.5),JE(Fr),pt.armTo=1,W("cloth",{at:[Oe.it.x,1.2,Oe.it.z],g:.9}),Ge([12,60,24]),b.grab||tt(.1,1.05,-2.6,.8),await N(3.4),me.quiet=!1,Ln("Shine the torch where he\u2019s pointing",null,{words:.8,secs:7}),await Ze(()=>lu(Fr.x,Fr.z,.96),6),lu(Fr.x,Fr.z,.96)||tt(Fr.x,.75,Fr.z,1),await N(.8),Ft()}async function k2(){me.see=!0,me.tapped=!1,b.breath=1.6,v.late||await Ec("y_call",.1),Ln("Tap to go to him",q(Fr.x,.72,Fr.z),{words:1.6}),await Ze(()=>me.tapped,9),me.see=!1,Ft(),pt.armTo=0,await N(.9),await mt("within",1.5),bt(.8,1),qe("zinc",.9,1),qe("water",.4,1),me.found=!0,S.point=q(.42,.44,1.02),Object.assign(Ve,{on:!1}),Ei(),T.medicAt.set(1.6,1.7,-2.4),T.medicAim.set(.42,.3,1),T.medicOn=.35,T.beamTo=.62,await mt("kneel",1.7),await ye(v.late?"Ravi was slumped under the phone.":"The medic was pressing a dressing against Ravi\u2019s leg.",2.6),me.take=!0,me.tapped=!1,Ln("Tap his hand to take it",z2,{words:1.6}),await Ze(()=>me.tapped,14),me.take=!1,Ft(),W("cloth",{via:"head",g:.5}),xn(()=>({at:q(.47,.24,.98),up:q(0,1,.3),sx:.2,sy:-.4,sz:-.1}),"grip","m"),Ge(16),await N(1)}var a1=async(n,e=.5,t={})=>{let i=await Dn(n,"Ravi",{at:[.44,.62,1],g:2,wet:.2,ref:1.2,face:!0,...t},e);T.voice=i,await N(i.len+e),T.voice=null},i1=null;function e4(n){let e=te.ravi_sit.geometry.attributes.position;if(!Cp.cig){Cp.cig=[];for(let t=0;t<e.count;t++){let i=e.getX(t),r=e.getY(t),s=e.getZ(t);t>=D2[0]&&t<=D2[1]&&Cp.cig.push([t,i,r,s])}}for(let[t,i,r,s]of Cp.cig)n?e.setXYZ(t,.27,.56,.38):e.setXYZ(t,i,r,s);e.needsUpdate=!0}var Cp={},D2=[7448,7475];function d1(n){e4(n);let e=te.ravi_sit;i1||={p:e.position.clone(),q:e.userData.q.clone(),y:e.userData.y},n?(e.position.set(.236,0,1.3),e.userData.y=-.04,e.userData.turn=1.8):(e.position.copy(i1.p),e.userData.y=i1.y,e.userData.turn=0)}async function G2(){Xi(1.05,-2.5,{aim:q(.43,.5,1),wet:!0,lit:1.1,pace:1.6}),Object.assign(Ve,{on:!0,x:.72,y:1.4,z:-1.35}),Ve.k=0,xe.chase=!0,S.point=null,S.near=0,mt("asks",1.2),await N(1.3),xe.face=q(.43,.5,1)}async function t4(){O2(1.6),await N(.05),d1(!0),Bi("sit"),T.brow=-.4,T.tilt=-.1,T.arm=-.5,T.nod=.25,Yn(),S.point=q(.43,.55,1.08),mt("face",.7),T.medicAt.set(1.7,1.5,-1.2),T.medicAim.set(.42,.55,1),T.medicOn=.32,T.beamTo=.55,await N(1.4),T.nod=0,T.smile=.35,await a1("r_slow",.7),await Ec("y_sorry",.6),T.smile=.5,await a1("r_later",.8),T.smile=.1,T.glance=-.3,await Zn([{t:"Call Sergeant over",id:"here",act:!0}]),await Ec("y_sure",.15),T.glance=0,await G2(),mt("face",1.1),S.point=q(.43,.55,1.08),await N(.6),Ei(),Ve.on=!1,await W2(),await o1(),await Ip(!0)}async function n4(){T.offerAt=q(.425,.575,.7),Object.assign(ue,{on:!0,k:1,open:0,bare:!1,pinch:!1,show:[!1,!1]});let n=0;ue.hold=()=>{let e=sl(n,!0);ue.at.copy(e.at).addScaledVector(e.arm,-.018),ue.arm.copy(e.arm),ue.up.set(0,1,0)},S.point=ue.at;for(let e=1;e<=24;e++)n=yt(e/24),await N(.03)}async function i4(){let n=q(60.11,1.04,-.31);Object.assign(ue,{on:!0,k:1,open:0,bare:!0,whole:!1,pinch:!0,pull:[-.9,-.9],show:[!1,!1]}),ue.arm.set(.92,-.38,-.12).normalize(),ue.up.set(.1,.75,.65),ue.along=q(-1,.06,0).normalize(),ue.at.copy(n),ue.hold=null,S.point=ue.at,T.beamTo=0,T.medicAt.set(59.87,1.38,.03),T.medicAim.copy(n),T.medicOn=.5,Qt("ridePalm"),await Lt(0,.75),await ye("Ravi\u2019s leg was bandaged. He nudged me with his fist.",3.2),me.open=!0,me.tapped=!1,Ln("Tap his hand to open it",()=>fl()[0],{words:1.6}),await Ze(()=>me.tapped,14),me.open=!1,Ft(),ue.show=[!0,!1];for(let e=1;e<=26;e++)ue.open=yt(e/26),await N(.03);if(Ge(14),W("tap",{g:.4,rate:1.8}),await ye(v.knows?"He\u2019d kept it.":"This was supposed to be the short one.",2.4),N2(!0),await N(1.6),await ye(v.knows?"Just like he said. Both long.":"Both long. Either way, I\u2019d have gone first.",2.7),!v.knows){await Ec("y_broke",.3);let e=await Dn("r_carry","Ravi",{via:"head",wet:.15},.4);await N(e.len+.4)}await Lt(1,.65),N2(!1),ue.show=[!1,!1],Object.assign(ue,{on:!1,k:0,bare:!1,pinch:!1,hold:null,open:0}),S.point=null,T.medicOn=T.medic=0,T.beamTo=0,Qt("jeep")}var N2=n=>{if(!n){T.stick=0,Yn();return}T.stick=1,xn(()=>{let e=ue.along.clone(),t=q(0,1,0).transformDirection(ee.matrixWorld),i=ee.position.clone().sub(ue.head).normalize();return T.at.copy(ue.head).addScaledVector(t,-.062).addScaledVector(i,.018),T.base=T.at.clone().addScaledVector(e,-.046),{at:T.base.clone().addScaledVector(e,-.005),up:q(.5,.5,.8).transformDirection(ee.matrixWorld),sx:.2,sy:-.46,sz:-.02}},"pinch","i")};async function W2(){await n4(),W("mud0",{at:[1.2,.1,-1],g:1}),W("clack",{at:[1,.2,-.4],g:.8,rate:.7,delay:.5}),T.medicOn=.7;let n=[1.1,1,.1],e=async(u,p=.3)=>{let d=await Dn(u,"Medic",{at:n,g:1.9,wet:.4,ref:1.4},p);await N(d.len+p)};S.near=.75,me.hold=!0,me.held=!1;let t=()=>he.assist?"Tap to hold Ravi\u2019s hand":"Press and hold Ravi\u2019s hand";Ln(t(),()=>fl()[0],{first:.2,words:.8});let i=0,r=0,s=le.now,a=!1,o=0,l=0,c=0,h=le.now,f=()=>xn(()=>({at:ue.at.clone().addScaledVector(ue.arm,-.05).add(q(0,.035,0)),up:q(0,1,.2),sx:.26,sy:-.42,sz:-.12}),"grip","m");for(;i<8.5&&me.on;){await N(.04);let u=le.now,p=u-s;s=u,me.held?(a||(a=!0,r=u,f(),Ft(),T.nod=0,T.brow=.3,Ge(14),o=0),i+=p,i>1.2&&l<1&&(l=1,Ec("q_sun",.2).then(async()=>{T.smile=.6,await a1("r_plates",.3),T.smile=.2})),i>2.4&&l<2&&(l=2,W("drag",{at:[.6,.1,.5],g:1,rate:.9}),Ht("(The stretcher slides under him.)","",2.4,2)),i>6.2&&l<3&&(l=3,W("drag",{at:[.6,.1,.5],g:1,rate:.8}))):(a&&(a=!1,Yn(),Ge(10),u-r<.7&&!he.assist&&Ln("Keep holding his hand",()=>fl()[0],{first:0,words:0})),o+=p,T.nod=c1(.5,o*.22),T.brow=-.6,o>1.6&&u-c>6&&u-h>3&&(c=u,await e("d_hold",.1),s=le.now,Ln(t(),()=>fl()[0],{first:0,words:0})),u-h>26&&(me.held=!0))}Ft(),await e("d_lift",.1),b.jolt=.5,W("grip",{at:[.5,.4,.8],g:.8}),Ge([20,40,60]),me.hold=!1,await Lt(1,.9),Yn(),ue.hold=null,ue.on=!1,ue.k=0,sl(0),d1(!1),Bi("")}async function o1(){T.medicOn=0,T.medic=0,T.handset=!1,Qt("outside"),bt(1,.8),qe("zinc",.7,.6),qe("water",.9,.8),f1(...Nn,-2.3),pt.bow=pt.bowTo=1,pt.arm=pt.armTo=0,Object.assign(Ve,{on:!0,x:-2.3,y:1.45,z:-4.15}),Ve.k=1,Xi(-2.3,-4.15,{aim:q(Nn[0],.9,Nn[1]),face:q(Nn[0],1.35,Nn[1]),wet:!0,lit:1.2,pace:1}),u1({moon:.5}),T.beamTo=.9,await Lt(0,1.2),await ye("They carried Ravi to the Land Rover. Rahim was still waiting in the rain.",3.4);let n=[-2.5,1.55,-4.2];await wt("s_rahim",n,1.1,{g:2,ref:2.2}),pt.bowTo=0,await N(1.8),await wt("s_together",n,1.2,{g:2,ref:2.2}),await Rc(Ac(-2.4-Oe.it.x,-4.2-Oe.it.z),1.6);let e=!1;(async()=>{for(let t=0;!e;t++)W("mud"+t%3,{at:[Oe.it.x,.1,Oe.it.z],g:.9}),await N(.62)})();for(let t=0;t<6.5;t+=.03)Oe.it.x-=.03*.52,Oe.it.z-=.03*.2,Oe.it.y=.012*YE(dl(t*5)),t>2?(xe.chase||(xe.chase=!0,xe.face=null,xe.aim.set(-9,.6,-6)),Ve.x-=.03*.62,Ve.z-=.03*.22):xe.face?.set(Oe.it.x,1.4,Oe.it.z),t>4.6&&!me.dark&&(me.dark=!0,Lt(1,1.8)),await N(.03);e=!0,await N(.3)}var Ri=null,U2="float h(float p){return fract(sin(p*127.1)*43758.5);}float n(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(i),h(i+1.),f);}";function r4(){Ri=new hn;let n=(d,y,m,g,w=0,I=0)=>(d.position.set(y,m,g),d.rotation.set(I,w,0),d.layers.set(1),d.frustumCulled=!1,Ri.add(d),d);n(new He(Gt(7,2.2),Cn(U2+`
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
      float id=col+floor(uv.y)*173.;
      vec2 d=fract(uv)-vec2(.21+.58*h(id),.12+.55*h(id+18.));
      float size=.025+.112*h(id+2.);
      float bead=length(d*vec2(1.,2.5))/size;
      float tail=exp(-abs(d.x)*27.-abs(d.y)*6.)*step(0.,d.y);
      float rim=smoothstep(.38,.85,bead)*(1.-smoothstep(.85,1.22,bead));
      c+=vec3(.014,.020,.027)*(.65+2.4*pass)*(.26*tail+rim*(.23+.7*step(d.y,0.)))*step(.51,h(id+5.));
    }
      c+=vec3(.10,.14,.22)*flash;
      o=vec4(grade(c),1.);
    }`,{pass:{value:0},lx:{value:.5}})),0,1.55,-2.1);let e={value:0},t={value:.5},i={value:0};Ri.view=Ri.children[0].material,Ri.view.uniforms.pass=e,Ri.view.uniforms.lx=t;let r=new Map;function s(d,y,m,g,w,I=0,_=0,C=0){d.index&&(d=d.toNonIndexed()),d.rotateX(I).rotateY(_).rotateZ(C).translate(m,g,w),r.has(y)||r.set(y,[]),r.get(y).push(d)}let a=(d,y,m,g,w,I,_,C=.005,R=0,x=0)=>s(new Tp(w,I,_,2,C),d,y,m,g,R,0,x),o=(d,y,m,g,w,I=0,_=0)=>s(new $c(g,g,w,12),"steel",d,y,m,I,0,_),l=Math.PI/2,c=Gt(3.8,2.4,40,16),h=c.attributes.position;for(let d=0;d<h.count;d++){let y=h.getX(d),m=h.getY(d);h.setZ(d,.048*Math.cos((y+.06)*5.8)+.008*Math.sin(33*y+3*m)-.064*m*m)}c.computeVertexNormals(),n(new He(c,Cn(`
    uniform sampler2D tDet;
    uniform float pass;
    void main(){
      float fold=texture(tDet,O.xy*vec2(1.7,.34)).r;
      vec3 base=vec3(.013,.016,.011)*(.5+fold)*(.86+N.z*.4);
      o=vec4(grade(base*(.27+.58*pass)),1.);
    }`,{pass:e})),0,1.99,-.9,0,-l),a("canvas",0,1.9,-1.84,3.8,.39,.075,.032),a("canvas",0,.71,-1.84,3.8,.65,.072,.03);for(let d of[1.025,1.717])a("binding",0,d,-1.792,3.8,.042,.024),o(0,d+(d>1.5?.08:-.07),-1.74,.025,3.8,0,l);for(let d of[-1.55,-.48,.6,1.68]){a("canvas",d,1.38,-1.84,.132,.84,.08,.028);for(let m of[-1,1])a("binding",d+m*.058,1.37,-1.79,.022,.68,.015);o(d,1.28,-1.714,.026,1.06,-.09),o(d,1.87,-1.57,.026,.34,1.01),o(d,1.93,-.63,.026,1.65,l);for(let m of[1.08,1.65])a("web",d,m,-1.7,.093,.058,.087,.013),o(d,m,-1.65,.011,.012,l);let y=d+.158;a("web",y,1.84,-1.68,.048,.26,.024,.006,.15),a("steel",y,1.737,-1.64,.065,.048,.016),a("web",y-.009,1.668,-1.62,.043,.153,.014,.004,.22,-.13),o(y-.014,1.62,-1.596,.006,.009,l)}a("paint",0,.4,-1.47,3.65,.4,.5,.036);for(let d=-3;d<=3;d++){let y=.05+d*.46;a("seat",y,.628,-1.46,.458,.127,.53,.047),a("seat",y,.839,-1.625,.458,.308,.128,.048,-.14),a("binding",y,.653,-1.201,.404,.009,.011);for(let m of[.78,.88])a("binding",y,m,-1.56-(m-.84)*.14,.366,.006,.009);for(let m of[-1,1])o(y+m*.16,.555,-1.218,.012,.02,l)}for(let d of[-1,1]){o(0,.6+d*.14,-.5-d*.277,.018,3.4,0,l);for(let y of[-.18,.18])o(y,.6+d*.14,-.5-d*.277,.024,.055,0,l)}let f={steel:[.039,.045,.042],paint:[.037,.044,.033],canvas:[.057,.061,.037],binding:[.012,.014,.011],web:[.092,.084,.052],seat:[.028,.033,.025]};for(let[d,y]of r){let m=Cn(`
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
      }`,{pass:e,lx:t,wetk:i});d==="seat"&&(m.defines.SEAT=1),n(new He(T2(y),m),0,0,0)}let u=Gt(3.4,.62,54,24),p=u.attributes.position;for(let d=0;d<p.count;d++){let y=p.getX(d),m=p.getY(d);p.setZ(d,(1-(m/.31)**2)*(-.036+.006*Math.sin(51*y+4*m)))}n(new He(u,Cn(U2+`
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
    }`,{pass:e})),0,.6,-.5,0,-1.1),Ri.wetk=i,Ri.position.set(60,0,0),Ye.add(Ri)}async function s4(n){for(let e=0;e<n;e++)W("jeep",{via:"head",g:.8}),await N(3.7)}async function Ip(n=!1){Ri||r4(),Ri.visible=!0,bt(.5,.6),qe("zinc",.4,.6),qe("water",0,.6),h1(!1),T.beam=0,T.expo=2.6,u1({moon:.2,spill:0,amb:.7}),Ve.on=!1,Ve.k=0,Ei(),Qt("jeep"),pt.bow=pt.bowTo=.15,f1(60.05,-1.44,.9,{y:-.4,gain:.59,lit:.5});let e=!0,t=!1,i=0;(async()=>{for(;e;)W("jeep",{via:"head",g:.85}),await N(3.6)})(),(async()=>{for(;e;)b.shake=l1(b.shake,.05+Pp()*.07),await N(.35+Pp()*.5)})();let r=a=>{Ri.view.uniforms.pass.value=a},s=async(a=1)=>{for(let o=0;o<=1;o+=.022)i=a*dl(o*F2)**2,r(i),Ri.view.uniforms.lx.value=-.1+1.2*o,T.beamAt.set(58.7+2.7*o,1.75,-.55),T.beamAim.set(60.05,1.12,-1.42),T.beam=T.beamTo=i*.8,await N(.03);r(0),T.beam=T.beamTo=0};Ri.wetk.value=0,n&&await i4(),await Lt(0,1.2),ye(n?"Then I noticed who was sitting opposite me.":"On the way back, I looked across the aisle.",3),await s(),await N(1.2),Rc(1.6,3),await s(),await N(.6),await ye("We passed the third door on the way to the medical centre.",2.8),Oe.it.on=!1,Ri.wetk.value=1,W("drip",{at:[60,.6,-1.3],g:1}),await s(1.1),W("drip",{at:[60,.6,-1.3],g:1}),await ye("When I looked at him again, his seat was empty. And wet.",3.6),await Lt(1,1.4),e=!1,Ri.visible=!1,await N(.4)}async function a4(){await ye("His hand was cold.",2.2),qe("night",.1,1),await Zn([{t:"Try to wake Ravi",id:"wakeRavi",act:!0}]),await Ec("y_ravi",.6),await G2(),mt("kneel",1.2),xe.face=null,xe.bow=.5,N(1.4).then(()=>{Ei(),Ve.on=!1}),await ye("I looked at the medic. He shook his head.",4),Yn();let n=Wg(!0),e=n?n.at.clone():q(.117,.112,1.107),t=n?n.arm.clone():q(.62,.42,.62).normalize(),i=q(0,1,0);i.addScaledVector(t,-i.dot(t)).normalize(),n&&Object.assign(gt.other,{p:[e.x-.1,.74,e.z-.46],at:[e.x-.055,e.y-.02,e.z-.05]});let r=F2*.94;if(n){let o=q(...gt.other.p).sub(e),l=o.addScaledVector(t,-o.dot(t)).normalize().negate();r=Ac(q(0,0,0).crossVectors(i,l).dot(t),i.dot(l))}let s=o=>{ue.arm.copy(t),ue.at.copy(e).addScaledVector(t,-.018),ue.up.copy(i).applyAxisAngle(t,o)},a=te.ravi_slump.geometry;a.setDrawRange(0,a.parts[1]),Object.assign(ue,{on:!0,k:1,open:0,bare:!1,hold:null,pull:[-.9,-.9],show:[!1,!1]}),s(0),T.beamTo=.5,mt("other",1.6),await ye("His other hand was shut.",2.6);for(let o=1;o<=26;o++)s(r*yt(o/26)),await N(.03);ue.show=[!0,!1],me.open=!0,me.tapped=!1,Ln("Tap his hand to open it",()=>fl()[0],{words:1.6}),await Ze(()=>me.tapped,14),me.open=!1,Ft();for(let o=1;o<=34;o++)ue.open=yt(o/34),await N(.03);Ge(14),await N(.8),await ye("His match. It was as long as mine.",3.2),await ye("He never broke one. He wanted me to go first.",4),await Lt(1,1.8),ue.on=!1,ue.k=0,Wg(!1),a.setDrawRange(0,a.parts[0])}var{random:uu,max:Cc,min:hu,abs:o4,PI:Np,sin:pl,cos:l4,atan2:p1,hypot:c4}=Math,q2=q(0,1,0),oo=[.2,1,.15],We={};async function $n(n,e=.45,t={}){let i=await Dn(n,"Ravi",{at:We.voice||oo,g:2.1,wet:.15,ref:1.2,face:!!T.pose,...t},e);T.voice=i,await N(i.len+e),T.voice=null}var Yi=async(n,e=.35)=>{let t=await Dn(n,"You",{via:"head",g:1},e);await N(t.len+e)},g1=(n,e=!0)=>{S.flash=n,N(.1).then(()=>{S.flash=n*.75}),N(.22).then(()=>{S.flash=Cc(S.flash,n*.9)}),e&&W("thunder"+(uu()<.5?0:1),{at:[-6,6,-14],g:.3+n*.3,delay:1.2-n*.5,ref:6})},Y2=n=>{Object.assign(S.T,{lamp:0,corr:0,moon:.55,tube:0,spill:.35,amb:1,...n})},m1=()=>al(-.068+.03*We.k,-.132+.007*We.k,-.43);function h4(){let n=()=>(We.lit?q(-.42,.9,-.05):q(-.92,.34,-.12)).normalize().transformDirection(ee.matrixWorld);T.stick=1,xn(()=>{let e=T.at.clone().addScaledVector(n(),-.046);return T.base=e,{at:e,up:We.lit?q(.75,.55,.35).transformDirection(ee.matrixWorld):q(-.3,1,.2),sx:We.lit?.44:.3,sy:We.lit?-.56:-.46,sz:We.lit?-.12:-.02}},"pinch","i")}var u4=n=>{let e=Math.min(innerWidth,430)*.21,t=!1,i=0,r=!1;return{move(s,a){t||!We.strike||(i=Cc(i,Math.hypot(s-n.x0,a-n.y0)/e),We.k=.8-1.65*Pt(i),!r&&i>.18&&(r=!0,W("strike",{at:[.95,.95,.45],g:1,rate:.95+uu()*.1}),Ge(10)),i>=1&&(t=!0,We.struck=!0))},up(s){if(!(t||!We.strike)){if(We.k=.8,he.assist&&!s?.cancelled){t=!0,r||W("strike",{at:[.95,.95,.45],g:1}),We.struck=!0;return}s?.cancelled||!r||(We.tries++,T.flame=.95,Ge(12),ni("Swipe farther across the box",1/0))}}}};Ja([{id:"strike",when:()=>T.on&&We.strike,hit:()=>.001,grab:u4},{id:"draw",when:()=>T.on&&We.draw,hit:()=>.001,grab:n=>{let e=s=>{let a=Us(s),o=ha(a);return Math.hypot(o.x-n.x0,o.y-n.y0)},t=[e(0),e(1)],i=t[0]<t[1]?0:1;if(We.pick>=0||t[i]>86)return We.pick<0&&ni("Touch either red match head",1/0),{move(){},up(){}};We.pick=i,d4(i),Ge(8),Ft();let r=s=>{We.pulled=Cc(We.pulled,s),ue.pull[i]=We.pulled};return We.pulled=0,ue.pull[1-i]=0,{move(s,a){We.draw&&r(Pt(c4(s-n.x0,a-n.y0)/hu(96,innerHeight*.13),0,.98))},async up(s){if(We.draw){if(s.cancelled){ue.pull[i]=We.pulled=0,We.pick=-1,Yn(),ni("Touch either red match head",1/0);return}for(;We.draw&&We.pulled<1;)r(hu(1,We.pulled+.08)),await N(.03)}}}}}]);async function Up(){for(let o in We)delete We[o];Object.assign(We,{k:.8,tries:0}),v.phase="hut";let n=vc(),e=!1;if(await fi("2145","Pulau Tekong, 1996. A night march. Ten minutes\u2019 rest.",3.6),n.then(o=>{e=o?"yes":"no"}),await Ze(()=>e,14),e!=="yes")return;eu(),Qa(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:0,emberTo:0,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.6}),Bi("lean"),Y2({moon:.3,spill:.22}),Object.assign(S.L,S.T),Qt("hut"),qe("fan",0,.1),qe("zinc",1,1.2),qe("water",.35,1.2),qe("rain",.7,1),qe("rainOut",0,.1),qe("night",.8,1),b.onStep=()=>T.on&&W("mud"+(We.step=((We.step||0)+1)%3),{at:[b.p.x,.05,b.p.z],g:.9}),await Lt(0,1.8),await ye("My buddy Ravi and I told Sergeant we had to pee.",3.2),await ye("Goh watched the rifles and the machine gun. We took the short cut to the hut, to smoke.",4.6),await $n("h_light",.3),T.box=!0;for(let o=0;o<=12;o++)T.boxK=o/12,await N(.03);T.at.copy(m1()),We.lit=!1,h4(),We.strike=!0;let t=le.now,i=!1;for(;!We.struck;)T.at.copy(m1()),!i&&le.now-t>.6&&!We.tries&&(i=!0,Ln("Swipe across the box",()=>T.at,{first:0,words:1})),await Ze(()=>We.struck,.001);We.strike=!1,Ft(),W("flare",{at:[.9,1,.45],g:1.1}),Ge([10,20,30]),T.flame=1.6,T.flameTo=1,We.lit=!0,T.expo=2;let r=m1(),s=q(.375,.925,.285);await N(.45);for(let o=1;o<=40;o++)T.at.lerpVectors(r,s,yt(o/40)).y+=.05*pl(o/40*Np),o===8&&(T.box=!1),await N(.028);await N(.35),T.emberTo=1,W("puff",{at:oo,g:.5,rate:1.5}),await N(1.1),T.emberTo=.5;let a=q(.6,1,.33);for(let o=1;o<=24;o++)T.at.lerpVectors(s,a,yt(o/24)),await N(.03);W("puff",{at:oo,g:.8}),await ye("One match, two cigarettes. Two matches left in the box.",3.2),T.flameTo=.55,await N(.5),T.flame=0,T.flameTo=0,W("fizz",{at:[.6,1,.3],g:.8}),T.stick=0,Yn(),await N(.35),Bi(""),await N(.6),Bi("sit"),T.expo=2.5,W("torch",{at:[-.3,.6,.5],g:.9});for(let o of[.8,.1,.6,0])S.tubeF=o,S.L.tube=S.T.tube=1,await N(.07);W("tap",{at:[-.3,.6,.5],g:.9}),await N(.4),S.tubeF=1,await N(.7),$2(),T.smile=.35,T.tilt=.035,T.arm=-.22,T.brow=.3,T.glance=.38,b.grab||tt(...te.hutphone.position.toArray(),1.3),Ht("(An old telephone on the wall. BUNK 44.)","",3,2),await N(1.4),await Yi("y_phone",.25),T.smile=.7,T.arm=-.5,await $n("h_phone",.5),T.glance=0,m4(),T.smile=0,T.brow=.5,T.tilt=-.07,T.rub=0,await ye("Before the march, Ravi showed me the bruise on his right shoulder.",3.8),await ye("He\u2019d lose his weekend if he reported it. I took his turn carrying the gun.",4.4),await Yi("y_gun",.25),T.smile=.8,T.brow=-.2,T.tilt=.05,await $n("h_stupid",.7),T.smile=.35,T.brow=.5,T.nod=.1,await $n("h_thanks",.8),T.nod=0,T.emberTo=1,W("puff",{at:oo,g:.5}),await N(1),T.emberTo=.45,T.smile=.85,T.arm=-.5,await $n("h_sunday",.8),T.smile=.3,T.brow=.4,T.arm=-.3,await $n("h_door",.3),await Yi("y_dont",.3),T.tilt=.05,await $n("h_last",.4),await Yi("y_then",.3),T.smile=0,T.brow=.2,T.glance=.3,await $n("h_found",.6),T.glance=0,await Yi("y_look",.3),T.brow=.6,await $n("h_look",.5),await Yi("y_then",.3),T.arm=-.6,T.tilt=-.06,qe("zinc",.55,1),qe("night",.3,1),await $n("h_face",.8),await Yi("y_who",.3),T.smile=1,T.brow=.8,await $n("h_batch",.5),await Yi("y_third",.4),T.smile=.1,T.brow=.1,T.glance=-.42,await $n("h_third",.7),T.glance=0,await Yi("y_shut",.5),await Z2(),await J2(),await K2(),await j2()}async function Z2(){We.listening=!0,T.smile=.2,T.glance=-.42,qe("zinc",.3,.5),qe("rain",.25,.5),await mt("field",1),await N(.6),T.near=T.extra=!0,g1(1),Ge(22),await N(.95),he.sway||await Ze(()=>Ue.flash.value<.09,3),T.extra=!1,await N(.5),await Yi("y_people",.2),T.glance=-.3,await $n("h_where",.5),g1(.8),await N(1.3),T.near=!1,mt("talk",.9),T.glance=0,qe("zinc",1,.8),qe("rain",.7,.8),We.listening=!1,await N(.8)}async function J2(){T.smile=0,T.brow=.4,await Yi("y_plank",.3),T.glance=.6,await $n("h_twenty",.4),T.glance=0,await ye("The short cut was one plank over a deep drain. The rain was filling it up.",4),await Yi("y_first",.2),T.brow=-.3,await $n("h_first",.15),await Yi("y_you",.15),T.brow=.6,T.smile=.4,await $n("h_draw",.4),T.glance=-.8,T.arm=-.7,S.tubeF=.25,W("cloth",{at:oo,g:.6}),W("tap",{at:oo,g:.6,rate:1.9,delay:.7}),await ye("He turned away to break it.",2.4),S.tubeF=.7,T.glance=0}async function K2(){let n=q(.62,.84,.16),e=0;T.glance=0,T.brow=.2,S.tubeF=.42,b.drawn=!1,mt("draw",1.5),Object.assign(ue,{on:!0,open:0,bare:!1,pull:[0,0],show:[!0,!0]}),ue.hold=()=>{let s=sl(e,!0);ue.at.copy(s.at).addScaledVector(s.arm,-.018),ue.arm.copy(s.arm),ue.up.copy(s.arm).cross(q2).normalize().lerp(q2,1-e)},W("cloth",{at:oo,g:.5});for(let s=1;s<=24;s++)e=yt(s/24),await N(.03);f4(),await N(1.9),We.draw=!0,We.pick=-1,We.pulled=0,N(.6).then(()=>{We.draw&&We.pick<0&&Ln("Pull out one match",()=>Us(0).lerp(Us(1),.5),{first:0,words:1.2})}),await Ze(()=>We.pulled>=1),We.draw=!1,Ft(),T.gaze=ue.at,b.drawn=!0;let t=We.pick,i=Us(t);ue.show[t]=!1,Ge(16),W("tap",{at:[n.x,n.y,n.z],g:.5,rate:1.8});let r=al(.015,-.024,-.38);T.at.copy(i),T.base=null,p4();for(let s=1;s<=20;s++)T.at.lerpVectors(i,r,yt(s/20)),await N(.03);ue.pull[1-t]=-.9,await N(.5),W("cloth",{at:oo,g:.4});for(let s=23;s>=0;s--)e=yt(s/24),await N(.03);T.gaze=null,await ye("Long. So I went first.",2.2),await $n("h_lucky",.3),T.gaze=q(.52,.3,.3),N(1).then(()=>{T.gaze=null}),await ye("He put the other one in his pocket, quickly. He didn\u2019t show me.",3.4);for(let s=1;s<=14;s++)T.at.lerpVectors(r,al(.12,-.42,-.3),yt(s/14)),await N(.03);T.stick=0,Yn(),W("cloth",{via:"head",g:.3}),ue.show=[!1,!1],ue.on=!1,ue.k=0,ue.hold=null,sl(0),await mt("hut",1.2)}async function f4(){let n=()=>ee.position.clone(),e=q(3.6,1.3,-3.4),t=le.now,i=()=>!ue.on||b.drawn||We.pick>=0;T.gaze=ue.at,await Ze(i,1.5);for(let r=0;!i()&&(T.gaze=n(),await Ze(i,r?1.6+uu()*1.8:1.3),!i());r++)T.gaze=r%2?ue.at:e,T.glance=r%2?0:.1,await Ze(i,r%2?.7:.55),T.glance=0;b.drawn||(T.gaze=ue.at)}var d4=n=>xn(()=>({at:Us(n).add(q(0,.001,0)),up:q(-.2,1,.3),sx:.34,sy:-.4,sz:-.02}),"pinch","i"),p4=()=>{T.stick=1,xn(()=>{let n=q(-.3,.95,.05).normalize().transformDirection(ee.matrixWorld);return T.base=T.at.clone().addScaledVector(n,-.046),{at:T.base,up:q(1,.25,.35).transformDirection(ee.matrixWorld),sx:.13,sy:-.52,sz:-.1}},"pinch","i")},m4=()=>{b.grab||tt(.19,.99,.2,1.25)};async function $2(){for(;T.on&&T.pose==="sit"&&S.T.tube&&(await N(5+uu()*6),!!S.T.tube);)We.listening||(S.tubeF=.25,await N(.07),S.tubeF=1,await N(.09),S.tubeF=.5,await N(.05),S.tubeF=1)}async function g4(){for(let n=0;n<3.2&&T.on;n+=.03)og(n<.3?n/.3:n<1.5?1:1-yt((n-1.5)/1.7)),await N(.03);og(0)}async function j2(){W("whistle",{at:[11,1.5,-6],g:1.3,ref:4}),Ht("(A whistle, from the track.)","",2,2),T.smile=0,T.brow=-.6,T.glance=.65,await N(1.1),b.grab||tt(4,1.1,-5,1.6),await wt("s_run",[11,1.5,-6],.2,{g:3,ref:4,wet:.5}),S.T.tube=0,S.tubeF=0,W("torch",{at:[-.3,.6,.5],g:.9}),T.emberTo=T.ember=0,T.torch=!1,Bi(""),We.phase="cross",b.breath=2.4,T.expo=3,await mt("hutout",1.1),qe("zinc",.35,.6),qe("rain",1.6,.4),qe("water",1.1,.4),T.beamAt.set(3.6,1.35,-2.1),T.beamAim.set(4.3,.05,-2.3),T.beamTo=1.4,await ye("Ravi was right behind me.",2),await mt("plank",1.4),W("drag",{at:[4.2,0,-2.3],g:.6,rate:1.5}),await mt("across",1.5),g1(1.2,!1),W("thunder0",{at:[9,5,-9],g:1.3,ref:5});for(let e of[3.2,2.4,2.9,1.7])S.flash=e,await N(.09);W("fall",{at:[4.1,-.6,-2.3],g:1.7,ref:2}),Ht("(Behind you, wood snaps.)","",2.4,2),b.shake=.5,Ge([30,40,60]),T.beamTo=0,cu(!0),await N(1.1),We.voice=[4.1,-.7,-1.9],await $n("h_lee1",.6,{g:2.4,ref:1.8}),Ln("Drag to look back",null,{words:.3,secs:7});let n=()=>Math.cos(b.yaw+b.ox-Math.atan2(b.p.x-4.1,b.p.z+1.9))>.45;await Ze(n,2.8),!n()&&(b.grab||o4(b.ox)>.5)&&await Ze(n,3.6),n()&&(Ft(),g4(),await ye("I couldn\u2019t see anything. Only white.",2.2)),await $n("h_lee2",.7,{g:2.7,ref:1.8,wet:.5}),Ft(),mt("flee",9),await ye("I heard him. Both times.",2.6),await ye("I told myself he was shouting at me to run.",3.1),await ye("I was scared. So I ran.",2.4),lr(.2,.6),await v4()}function x4(){let n=new hn,e=[26,26,27],t=(i,r,s,a,o,l=0,c=e,h=8)=>{let f=Jn([[0,-r/2,0],[0,r/2,0]],i,c,h);f.position.set(s,a,o),f.rotation.x=l,n.add(f)};return t(.008,.24,0,.47,0),t(.024,.3,0,.22,0,0,[32,32,33],10),t(.026,.2,0,-.03,0,0,e,4),t(.008,.15,0,0,.055),t(.007,.05,0,.07,.035,Np/2),t(.007,.05,0,-.07,.035,Np/2),t(.017,.15,0,0,-.085,1.25,e,4),t(.015,.1,0,-.1,-.055,1,e,4),t(.024,.27,0,-.27,-.012,.06,[32,32,33],4),n.traverse(i=>{i.layers.set(1),i.frustumCulled=!1,i.material&&Pr(i.material)}),Ye.add(n),n}var Dp,X2=0;function x1(n){let e=++X2;if(!n){Dp?.forEach(a=>{a.p.root.visible=!1,a.gun.visible=!1});return}if(!It.men.length)return;Dp||=It.men.map(a=>({p:a,gun:x4()}));let t=q(Ve.x-b.p.x,0,Ve.z-b.p.z).normalize(),i=q(-t.z,0,t.x),r=b.p.clone(),s=le.now;Dp.forEach((a,o)=>Object.assign(a,{d:[1.95,2.45,3.1,3.7][o],s:[-.68,.8,-.82,.98][o],off:[6.4,5.4,4.2,3.4][o],yaw:p1(t.x,t.z)+[1.9,-1.7,.5,-.6][o],n:uu()*6})),(async()=>{let a=le.now;for(;e===X2;){let o=le.now-s,l=le.now-a;a=le.now,Dp.forEach((c,h)=>{let f=Cc(0,o-c.off),u=hu(1,f*1.6),p=r.clone().addScaledVector(t,c.d+f*2.1).addScaledVector(i,c.s+f*(c.s<0?-.35:.35)),d=c.p,y=u?0:Cc(0,pl(hu(1,Cc(0,(o-.3-h*.5)/1.1))*Np));d.hut||d.place(!0),d.root.visible=c.gun.visible=f<2.6,!(f>=2.6)&&(u&&(c.yaw+=Math.atan2(pl(p1(t.x,t.z)-c.yaw),l4(p1(t.x,t.z)-c.yaw))*hu(1,l*6)),d.root.position.set(p.x,0,p.z),d.root.rotation.set(0,c.yaw,0),c.phase=(c.phase||c.n)+l*9*u,d.pose(m=>{ja({bow:.1+.35*y,lean:.1*u+.008*pl(o*2+c.n),sway:.4*pl(o*.7+c.n),turn:u?0:.3*pl(o*.5+c.n),go:u,phase:c.phase})(m);let g=1.1-.3*y+.015*pl((c.phase||0)*2)*u;m.arm("R",q(-.13,g,.25),q(-.7,-1,-.2)),m.palm("R",q(.7,.3,.55),q(.4,-.2,.8)),m.fingers("R",.9,1,.9,.4),m.arm("L",q(.15,g+.17,.27),q(.8,-1,-.1)),m.palm("L",q(-.6,.5,.5),q(-.5,-.3,.8)),m.fingers("L",.9,1,.9,.4),c.y=g}),d.root.updateMatrixWorld(),c.gun.position.set(.01,c.y+.09,.315).applyMatrix4(d.root.matrixWorld),c.gun.quaternion.copy(d.root.quaternion).multiply(y4),d.look.set(.12,0,0),d.each(m=>{m.grin.value=0,m.gain.value=.36,m.probe.value.set(.9,.1,.3),m.soaked.value=.9}))}),await N(.016)}})()}var y4=new Ut().setFromEuler(new Sr(0,0,-1.02));async function v4(){for(let r=0;r<7;r++)W("mud"+r%3,{via:"head",g:.7,delay:r*.27});await Lt(1,.5),await N(1.5),We.voice=null,Qt("track"),Ve.on=!0,Object.assign(Ve,{x:b.p.x+4.4,y:1.62,z:b.p.z-.9}),Ve.k=1,Xi(b.p.x+3,b.p.z-.62,{aim:q(b.p.x+2,.9,b.p.z+.5),wet:!0,lit:1.25,pace:1.4}),S.beam=null,T.beamAt.set(b.p.x-1.5,1.75,b.p.z+.5),T.beamAim.set(b.p.x+2.4,1.35,b.p.z-.52),T.beamTo=.6,x1(!0);for(let r=0;r<4;r++)W("clack",{at:[b.p.x+1.4,.4,b.p.z+.5-r*.4],g:.5,delay:.3+r*.5,rate:.8});await Lt(0,.6),Ht("(The track. Everybody is grabbing his rifle.)","",2.4,2),await N(1.2);let n=[b.p.x+2.2,1.6,b.p.z-.5];xe.aim.set(b.p.x+2.4,1,b.p.z-1.2),await wt("s_count",n,.15,{ref:3}),xe.aim.set(b.p.x+1,.15,b.p.z-.1),xe.face=b.p.clone(),Kn([b.p.x+1.75,b.p.z-.38]),Ge(12),b.grab||tt(b.p.x+1.75,1.5,b.p.z-.38,1.2),await wt("s_here",n,.1,{ref:3}),lr(0,1),await ye("He was right behind me. He had to be.",2.2);let e=!1;(async()=>{for(;!e;)await Ze(()=>e,6),e||await wt("s_here",n,.1,{ref:3})})(),await Zn([{t:"\u201CHe\u2019s here, Sergeant!\u201D",id:"here"}]),e=!0,v.lied=!0,Ge(20),await Yi("y_here",.25),bt(.35,.3),Object.assign(Oe.ravi,{on:!0,x:b.p.x-.98,z:b.p.z-.16,yaw:1.4,y:0,lit:1.4,warm:0,gain:.62,rx:0,rz:0}),te.fig_ravi.layers.enable(1),S.stay=!0,S.beam=null,W("mud1",{at:[b.p.x-.9,.1,b.p.z-.1],g:1}),Ln("Turn around",null,{words:.5});let i=()=>{let r=b.yaw+b.ox,s=Math.atan2(-(Oe.ravi.x-b.p.x),-(Oe.ravi.z-b.p.z));return Math.cos(r-s)>.86};await Ze(i,5)||tt(Oe.ravi.x,1.45,Oe.ravi.z,1.5),await Ze(i,4),Ft(),Ge([14,60,14]),Oe.ravi.yaw=Math.atan2(b.p.x-Oe.ravi.x,b.p.z-Oe.ravi.z),T.beamAt.set(b.p.x+.9,1.75,b.p.z-.5),T.beamAim.set(Oe.ravi.x,1.42,Oe.ravi.z),T.beamTo=1.1,await N(.9),Ht("(Ravi. Soaking wet. He reaches past you and takes the last rifle.)","",3.2,0),W("cloth",{at:[Oe.ravi.x,1,Oe.ravi.z],g:.8}),W("clack",{at:[b.p.x+.3,.6,b.p.z],g:.8,rate:.8,delay:1}),await N(2.9),await wt("s_eight",n,.2,{ref:3}),bt(1,1),await Lt(1,.8),x1(!1),Ei(),te.fig_ravi.layers.disable(1),Oe.ravi.on=!1,S.stay=!1,Ve.on=!1,Ve.k=0;for(let r=0;r<8;r++)W("mud"+r%3,{via:"head",g:.6-r*.05,delay:r*.26});kp(),await N(.5),await ye("He\u2019d made it across. I never asked him how.",2.8)}var Q2=()=>{x1(!1),Ei(),T.on&&kp()},eb=()=>We.strike?T.at.clone():We.draw?Us(0).lerp(Us(1),.5):null;function kp(){ue.hold=null,ue.on=!1,ue.k=0,Qa(!1),b.onStep=null,b.breath=1,cr(null),Yn(),T.stick=0,T.box=!1,T.near=T.extra=!1,T.beam=T.beamTo=0,S.tubeF=1,Bi(""),qe("zinc",0,.4),qe("rain",1,.6),qe("rainOut",1,.4),qe("night",1,.6),qe("fan",1,.6),Object.assign(S.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),Object.assign(S.L,S.T)}async function tb(n){for(let t in We)delete We[t];Object.assign(We,{k:.8,tries:0}),v.phase="hut",await vc(),eu(),Qa(!0),Object.assign(T,{extra:!1,near:!1,box:!1,boxK:0,flame:0,flameTo:0,ember:.4,emberTo:.4,beam:0,beamTo:0,rain:1,handset:!0,torch:!0,morning:!1,stick:0,expo:2.5}),Bi("sit"),Y2({tube:1}),Object.assign(S.L,S.T),Qt("hut"),qe("fan",0,.1),Ue.shut.value=0,$2();let e=[Z2,J2,K2,j2];for(let t of e.slice(n))await t()}var Sa=n=>document.querySelector(n),Op=()=>{},ib=n=>{Op=n},y1={wrong:["The wrong Ravi","On Monday they opened the range and found Ravi. His mum said cannot be, he was just here for dinner.","You believed the one beside you, and pulled the wire out."],nobody:["Nobody went looking","Twice at the drain. Twice on the phone. I heard him every time.","You put the phone down both times."],present:["All present","On Monday they opened the range and found him. The phone in our bunk went straight to the hut. There was no one else he could have called.","You let him answer the phone, both times."],both:["Both of us","He went back for his buddy after nine years. I went back for mine after nearly three hours. Both of us were late.","You only got Sergeant the second time Ravi called."],seven:["Seven at roll call","Ravi was in hospital for a month. Then one Sunday his mum cooked, and I washed the plates. He scolded me the whole time.","You got Sergeant the first time Ravi called."]},_4={match:" By then you knew which one was Ravi, because of the match.",asked:" You weren\u2019t sure which one was Ravi. You shouted anyway.",none:" You never asked them anything first."};function b4(n){let e=s=>he.ways.includes(s),t=s=>he.found.includes(s),i=v.askedBefore||v.asked?.size||v.caught;return{wrong:i?null:["I never asked either of them anything.","retry"],nobody:i?null:["I never asked either of them anything.","retry"],present:["I was awake both times. I could have climbed down.","retry"],both:[v.first==="let"?"I was awake the first time it rang. I could have climbed down.":"I only believed him the second time he called.","retry"]}[n]||[[!e("match"),"I still had my match. I never thought to ask about his.","retry"],[!e("tin"),"I never looked inside Ravi\u2019s locker.","bunkAgain"],[!e("third"),"There was one door I never tried.","bunkAgain"],[!t("present"),"He offered to answer the phone for me. I wonder what he would have said.","retry"],[!t("wrong")&&!t("nobody"),"I keep thinking about it. What if I\u2019d believed the one next to me?","retry"],[!t("both"),"If he had to call me twice, would we still have made it?","retry"]].filter(s=>s[0]).map(s=>s.slice(1))[0]||["","retry"]}var nb={seven:"0% 0%",both:"100% 0%",present:"0% 100%",nobody:"100% 100%",wrong:"50% 100%"},Fp=new Map;function w4(n,e){if(n.querySelector(".still")?.remove(),!nb[e])return;let i=document.createElement("div");i.className="still",i.setAttribute("aria-hidden","true"),i.style.backgroundPosition=nb[e];let r=e==="wrong"?"sunday":"epilogues";r==="sunday"&&(i.style.backgroundSize="100% auto"),n.querySelector("article").prepend(i),Fp.has(r)||Fp.set(r,fetch("assets/"+r+".webp?v=2eff214dc7").then(s=>{if(!s.ok)throw Error(r);return s.blob()}).then(s=>URL.createObjectURL(s))),Fp.get(r).then(s=>{i.style.backgroundImage="url("+s+")"}).catch(()=>{Fp.delete(r),i.remove()})}function S4(){return v.first==="let"?["He called twice. The first time, I let someone else answer. The second time, I heard him beg me to stay.","You let him take the first call and hung up on the second."]:v.missedSecond?["I can still hear that phone ringing. I waited for it to stop.",v.forcedDown?"He ended the first call. You let the second one ring.":"You hung up once and let the second call ring."]:v.forcedDown?["The first time, he cut the line. The second time, I put the phone down myself.","He ended the first call. You ended the second."]:y1.nobody.slice(1)}function Ic(n){if(v.ended)return;v.ended=!0;let[e]=y1[n],[t,i]=n==="nobody"?S4():y1[n].slice(1);he.nights++,Co.includes(n)&&!he.found.includes(n)&&he.found.push(n),he.resume={at:"phone",tin:!!v.tin},Xn(),Jo(!1);let r=Sa("#outcome");w4(r,n),r.querySelector("h1").textContent=e,r.querySelector("p").textContent=t,r.querySelector("aside").textContent=i+(n==="seven"&&_4[v.how]||"");let s=Object.keys(Kl).filter(l=>v.noticed?.has(l)),[a,o]=b4(n);Sa("#clues").hidden=!s.length,Sa("#clues ul").innerHTML=s.map(l=>`<li>${Kl[l]}</li>`).join(""),Sa("#wonder").textContent=a;for(let l of r.querySelectorAll("button"))l.classList.toggle("next",l.id===o);Oa("end",{how:n,route:v.how,late:!!v.late,saw:s,ways:[...he.ways]}),Sa("#archive").textContent=Co.includes(n)?"ENDING "+he.found.length+" OF "+Co.length+" FOUND":"BUNK 44",r.hidden=!1,r.scrollTop=0,r.querySelector("#"+o).focus({preventScroll:!0})}var v1=n=>()=>{Sa("#outcome").hidden=!0,n()};Sa("#retry").onclick=v1(()=>{he.resume={at:"phone",tin:!0},Xn(),Op(),_1()});Sa("#bunkAgain").onclick=v1(()=>{he.resume={at:"bunk"},Xn(),Op(),_1()});Sa("#full").onclick=v1(()=>{he.resume=null,Xn(),Op(),_1()});var _1=()=>Bn.begin?.();var{random:zr,abs:du,max:mu,min:M1,PI:b1,atan2:pu,hypot:ob,sin:lb,cos:M4}=Math;jv(Ge);var Ws=(...n)=>e=>zn(e,n);async function cb(){for(;;){if(!v.ringing||S.held||!wa()){S.ring=0,await N(.12);continue}W("ring",{at:kr,g:.85,wet:.6}),Ht("(The phone.)","",2,2),S.ring=1;let n=()=>S.held||!v.ringing;await Ze(n,1.65),S.ring=0,await Ze(n,1.2)}}async function hb(){for(;;)await N(20),(v.phase==="night"||v.phase==="call")&&S.minutes++,v.breaths.length>20&&v.breaths.splice(0,10)}var ub=()=>v.phase==="night"&&!v.busy&&!v.hold&&wa()&&le.now>v.listen;async function T4(){for(;;)await N(22+zr()*34),await Ze(ub,30)&&gu(zr()<.5?.5:.9)}function Pc(n,e=.3){v.thunder?.gain(n*v.thunder.full,e);for(let t of v.breaths)t.gain(.5*n,e)}function gu(n=1){S.flash=n,Vi(.11,()=>{S.flash=n*.8}),v.thunder=W("thunder"+(zr()<.5?0:1),{at:[2,6,14],g:.35+n*.4,delay:1.1-n*.5,ref:6}),v.thunder.full=.35+n*.4}function fb(){Lo(null),bp(),H2(),Q2(),ul(),Bv(),Lv(),Kv(),np(),b2(),g2(),Ei(),no(),qg(),Object.assign(S,{door:0,doorTo:0,bolt:0,lockRavi:0,lockRaviTo:0,lockLee:0,lockLeeTo:0,fan:1,held:!1,ring:0,dawn:0,torch:!1,torchOn:!1,torchK:0,torchSelf:!1,torchF:1,minutes:1350,rattle:0,flicker:0,corrF:1,tubeF:1,creep:0,recv:0,beam:null,stay:!1}),Object.assign(S.T,{lamp:1.5,corr:1,moon:.9,tube:0,spill:0,amb:1}),tc([]),te.receiver.visible=!0,te.ravicover.visible=te.kitbag.visible=!0,te.ravioff.visible=te.ravishape.visible=!1,Ue.sat.value=1,Ue.shut.value=0,Ue.hut.value=0,v.breaths=[],lr(0),bt(1,.5),qe("fan",1,.5)}var xu=()=>Sg([1,1,1,1,1,1,1,1]);function kc(){fb(),Sd(),v.breaths=[],v.phase="title",Jo(!1),document.querySelector("#chapters").hidden=!1,document.querySelector("#outcome").hidden=!0,zo([xu(),Ql()[0]]),Qt("cover"),ni(he.atRoll?"Tap to begin \xB7 Bunk 44, 2230":he.resume?.at==="phone"?`Tap to resume \xB7 ${he.resume.late?"0020":"2350"}`:he.resume?.at==="sunday"?"Tap to replay \xB7 Sunday dinner":he.resume?.at==="ride"?"Tap to replay \xB7 The Land Rover":he.resume?.at==="range"?"Tap to resume \xB7 The range road":he.resume?"Tap to resume \xB7 Bunk 44, 2230":"Tap the book to begin \xB7 Pulau Tekong, 1996",9999),ll()}ib(kc);var Vp=()=>{let n=et.sheets[0];n.f=n.to=1,n.bend(),et.top=1},T1=async()=>{},db=n=>{T1=n};at.title=async()=>{if(v.phase!=="title"||v.opening)return;v.opening=!0,Ft(),T1(),Ze(()=>Mn.missing,40).then(t=>t&&ni("Some sounds could not load. Captions are on.",6)),W("cover",{at:[1.4,.78,.5],g:.9}),Ge(14),Bo(1),Jo(!0),cb(),hb(),T4();let n=!1;ll().then(()=>{n=!0});let e=he.resume;if(await N(1),await Lt(1,.8),await Ze(()=>n&&ig(),2)||(ni("One moment. The voices are still loading.",20),await Ze(()=>n&&ig(),13),Ft()),e?.at==="phone")return v.tin=!!e.tin,v.forcedDown=!!e.forcedDown,v.askedBefore=!!e.asked,e.late?qp(e.late,!0):Wp(!0);if(e?.at==="sunday")return Dc("wrong");if(e?.at==="ride")return Bp("jeep");if(e?.at==="range")return Object.assign(v,{late:!!e.late,first:e.first,knows:!!e.knows,tin:!!e.tin,how:e.how}),Bp();e||he.atRoll?(delete he.atRoll,await A4()):(await Up(),he.resume={at:"bunk"},Xn()),w1()};async function A4(){let n=wd();n&&ni("Tap to move on",5),await fi("2230","Bunk 44. Tonight, on the march, Ravi and I sneaked off to smoke at the range hut.",4.6),n||(await ye("Ravi\u2019s right shoulder was hurt. I\u2019d carried the gun for him.",3.8),await ye("We pulled matches to see who\u2019d cross the drain first. I got the long one.",4),await ye("Behind me, the plank broke. He shouted my name twice. I was scared. I ran.",4.4)),await ye("Sergeant asked if my buddy was here. I said yes. Then I turned around, and he was.",4.6,n)}Bn.chapter=n=>{tv(n),kc(),n&&at.title()};Bn.begin=()=>at.title();Bn.again=()=>{he.resume=null,Xn(),kc()};Bn.task=()=>v.phase==="hut"?We.strike?"Swipe across the matchbox to light a match.":We.draw?"Pull out one match.":"You\u2019re Tan. Listen to your buddy Ravi.":v.phase==="roll"?"Roll call. Answer when Sergeant calls your name.":v.phase==="night"?"Look around for as long as you like. Tap your bunk, above Ravi\u2019s, to go to sleep.":v.pressure?"Swipe his hand away, tap it, or shout for Hafiz.":v.phase==="call"?v.truth?"Tell them the truth.":v.live?"Two Ravis. Ask them something, get Sergeant, or put the phone down.":"The phone is ringing. Only the range hut can call it.":v.phase==="rescue"?"Ravi is at the range hut. Tap ahead to walk, and look with the torch.":"Listen.";Bn.where=()=>v.phase==="hut"?eb():v.phase==="night"?q(...gt.upper.at):v.phase==="call"&&!S.held&&!v.live&&!v.truth?q(...kr):v.phase==="rescue"?V2():null;Bn.face=()=>{let n=Bn.where();n&&tt(n.x,n.y,n.z,1,!0)};var gl=n=>dc.find(e=>e.n===n).at,ml={tan:[.45,1.55,5],wee:[.45,1.55,5.1],hafiz:[-.35,1.55,5],lim:[-.35,1.55,5],kumar:[-.35,1.55,3.1],goh:[-.35,1.55,3]},gr=(n,e,t=1.1,i=5)=>{xe.aim.set(...e),S.beam||={at:q(...n),to:q(...e),k:0},S.beam.at.set(...n),S.beam.to.set(...e),S.beam.k=t,S.beam.speed=i,S.beam.his=xe.on,Object.assign(Ve,{on:t>0,x:n[0],y:n[1],z:n[2]})};async function Lc(n,e,t,i={}){for(let r=0;r<n;r++){let s=r/mu(1,n-1);W("boot"+r%3,{at:e.map((a,o)=>a+(t[o]-a)*s),g:i.g??.75}),await N(i.gap??.42)}}async function w1(){v.phase="roll",S.minutes=1350,S.T.lamp=S.L.lamp=0,S.T.tube=0,zo([xu(),Ql()[0]]),Vp(),et.sheets.forEach(a=>a.bend()),Qt("parade"),ur(""),on("sit",{follow:!1}),D.glance=0,Ue.sat.value=.94,bt(.7,.5),Xi(-.25,4.35,{aim:q(2.3,.8,5.5),book:!0,wet:!0}),gr([.45,1.55,5],[2.3,.8,5.5],1.1),D.eyes=1,he.nights||await fi("2230","Bunk 44. Lights out.",2.6),tt(.05,1.34,4.2,1.6),await Lt(0,1.4);let n=he.seen.roll;n||await ye("He always checked every face himself.",2.6);let e=n?["hafiz","goh"]:["tan","wee","hafiz","lim","kumar","goh"];for(let[a,o]of e.entries()){let l=gl(o),c=[ml[o][0]*.55,ml[o][2]-(ml[o][2]>4?.55:.1)];b.grab||tt(c[0]+(l[0]-c[0])*.32,1.32,c[1]+(l[2]-c[1])*.32,a?.55:.8),gr(ml[o],[l[0],l[1]+.1,l[2]],1.2,7),Kn(c),await N(a?.28:.6),wt("s_"+o,ml[o],.05),await N(.62);let h=await Dn("r_"+o,"",{at:[l[0]*.85,l[1],l[2]],g:1.7,wet:.7},.05);await N(h.len+(a<2?.4:.12)),a%2&&W("boot"+a%3,{at:[0,.1,ml[o][2]-.5],g:.7})}let t=[.52,1.58,2.22];Kn([.1,2.6],[t[0],t[2]]),Lc(3,[.1,.1,3],[.5,.1,2.2]),gr(t,[b.p.x+.22,1.12,b.p.z],1,6),xe.face=q(b.p.x,1.52,b.p.z),b.grab||tt(...t,1.4),await N(.9),await wt("s_lee",t,.1),await Zn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await rn("present",.3);let i=ai();xe.face=null,gr([.7,1.58,1.72],i.toArray(),1.15,4),b.grab||tt(i.x,i.y,i.z,1.3),await wt("s_ravi",[.7,1.58,1.72],.1),qe("fan",.4,.8),bt(.4,.8),D.stare=1,D.glance=0;let r=q(.7,1.58,1.72),s=pu(r.x-D.x,r.z-D.z)-pu(.727,.687);D.glance=Math.atan2(Math.sin(s-D.yaw),Math.cos(s-D.yaw)),await N(3.2),D.voice=await Dn("r_ravi","Ravi",{at:i.toArray(),g:1.7,wet:.5,face:1},.1),await N(D.voice.len+1.5),D.voice=null,await wt("s_correct",[.7,1.58,1.72],.4),bt(.8,1),gr([.75,1.5,1],[1.4,.78,.48],1,6),W("cover",{at:[1.4,.78,.5],g:.9}),xe.face=q(b.p.x,1.5,b.p.z),b.grab||tt(xe.x,1.5,xe.z,1),await N(.4),await wt("s_watch",[.4,1.6,.8],.2),xe.face=null,Kn([-.42,1.75],[-.4,.75],[.05,.05],[.35,-1.7]),gr([.1,1.5,.55],[0,1,-.6],1,6),W("latch",{at:[-.4,1,0],g:.9}),S.doorTo=1.15,S.T.spill=.55,W("door_open",{at:[0,1,0],g:.7,rate:1.1}),await Lc(4,[.2,.1,.5],[.3,.1,-1.6]),S.beam.k=0,Ve.on=!1,Ei(),S.doorTo=0,await N(.7),W("doorold",{at:[0,1,0],g:.6}),S.T.spill=0,await N(.6),S.beam=null,D.stare=0,D.follow=!1,D.glance=.25,S.T.lamp=1.2,W("tap",{at:[1.2,1,.3],g:.5}),await mt("him",1.6),await rn("y_heard",.6),await Zi("i_relax",.9),await rn("y_scold",.8),D.follow=!0,await Zi("i_thanks",.9),await ye("Ravi always scolds me.",2.6),await Lt(1,.7),on("lie",{eyes:0,turned:.4}),S.T.lamp=1.5,Qt("desk"),ur("desk"),await ye("After a night march, nothing wakes you. In two minutes everybody was asleep, except the two of us.",4.8),pb()}async function Zi(n,e=.4,t="Ravi",i={}){v.phase==="night"&&(Pc(.3,.2),v.listen=mu(v.listen,le.now+5));let r=await Dn(n,t,{at:ai().toArray(),g:1.75,wet:.35,ref:1.3,face:1,...i},e);D.voice=r,await N(r.len+e),D.voice===r&&(D.voice=null),v.phase==="night"&&!v.hold&&Pc(1,1)}var Hp=(n,...e)=>D.state==="gone"?null:Zi(n,...e);async function pb(){v.phase="night",he.seen.roll=!0,Xn(),v.found=new Set,v.busy=!1,S.torch=S.torchOn=!0,bt(1,1.4),qe("fan",1,1),dc.forEach((n,e)=>{e!==1&&e!==4&&w2(n.at,e%3,()=>v.phase==="night"&&!v.hold)}),b.onStep=C4,R4(),await Lt(0,1.2),E4(),P4(),ni("Drag to look. Tap things to check them.",6)}var qs=n=>{v.found.has(n)||(v.found.add(n),v.foundAt=le.now)};async function E4(){let n=le.now;for(;v.phase==="night";){if(await N(.15),v.busy||v.hold)continue;let e=v.found.size;D.state==="lie"?(v.stage===0&&!D.eyes&&D.turned===1&&D.unseen>2&&le.now>v.listen&&(D.turned=.4,D.mark=null),v.stage===0&&D.unseen>1&&(e>=2||le.now-n>30)?(v.stage=1,D.eyes=1):v.stage===1&&D.unseen>1.6&&(e>=3||le.now-n>50)?(v.stage=2,D.turned=1,D.turn=1,D.stare=1,W("sag",{at:Gs,g:.5})):v.stage===2&&D.unseen>1.6&&e>=4&&(v.stage=3,zp())):D.state==="sit"&&$t(.7)&&!v.told&&le.now-(v.sat||0)>6&&e>=3?(v.told=!0,await N(.8),v.phase==="night"&&!v.busy&&Hp("i_keep",.3)):D.state==="stand"&&D.unseen>1.4&&zp()}}function zp(n={}){on("sit",{stare:1,...n}),D.stare=1,v.sat=le.now,W("blanket",{at:[1.6,.7,2.1],g:.55,rate:.8})}async function R4(){let n=()=>v.phase!=="night"||D.state!=="lie"||v.hold||le.now<v.listen;for(;v.phase==="night";){if(n()){await N(.1);continue}let e=W("sleep1",{at:Gs,g:.62,ref:.9,roll:1.2,rate:.92});D.air=D.time,await Ze(n,(e.len||5.3)+.02)&&(e.stop(.12),D.air=null)}D.air=null}function C4(){v.phase==="night"&&(W("mine",{at:[b.p.x,.05,b.p.z]}),D.state==="lie"&&ob(b.p.x-Gs[0],b.p.z-Gs[2])<1.75&&(v.listen=mu(v.listen,le.now+1.1)))}function Gp(n){if(v.phase!=="night"||D.state==="gone")return .8;v.loud++;let e=Io("hold"+v.loud,[2.6,3.2,4]),t=!v.heard&&D.state==="lie";return D.state==="stand"?.8:(Vi(.18,()=>{v.listen=mu(v.listen,le.now+e)}),D.mark=q(...n),D.ease=0,I4(e),t&&(v.heard=!0,Vi(.7,()=>{wa()&&Ht("(Ravi\u2019s breathing stops.)","",2.4,2)}),Vi(e+.5,()=>{ub()&&D.state==="lie"&&Ht("(It starts again.)","",2,2)})),t?2.6:.9)}async function I4(n){let e=v.look={},t=D.state;t==="lie"&&(D.eyes=1,D.turned=1);let i=()=>v.look!==e||D.state!==t,r=Io("eyes"+v.loud,[.6,.85,1.2]),s=le.now+n+20,a=()=>t!=="lie"||ee.position.distanceTo(ai())<2.1,o=0,l=le.now;for(;o<r&&le.now<s;){if(await N(.05),i())return;o=$t(.5)&&a()?o+le.now-l:0,l=le.now}t==="lie"?v.stage===0&&(D.eyes=0):(D.ease=1.5,D.mark=null,await N(3),v.look===e&&(D.ease=0))}at.noise=Gp;async function P4(){if(await Ze(()=>v.phase!=="night"||v.found.size>=3||le.now-(v.foundAt||v.t0||le.now)>40,34),v.phase==="night"){for(let n=0;v.phase==="night"&&n<3;n++){if(await Ze(()=>!v.busy&&wa()||v.phase!=="night",60),v.phase!=="night")return;Ln("Done looking? Tap your bunk, above his.",q(...gt.upper.at),{words:.8,secs:8}),await N(30)}await Ze(()=>!v.busy||v.phase!=="night",60),v.phase==="night"&&(v.busy=!0,await ye("I couldn\u2019t keep my eyes open any more.",2.4),Wp(!1))}}var mr=()=>v.phase==="night"&&!v.busy,Or=n=>async e=>{if(mr()){v.busy=!0,Ft();try{await n(e)}finally{v.busy=!1}}},L4=[1.95,1.62,2.52,1.95,.62,1.02];Ja([{id:"myBunk",when:mr,hit:Ws(...L4),tap:Or(async()=>{if(Ft(),v.found.size===0&&!v.sure){v.sure=!0,await ye("My bunk. I could sleep now. Or look around first.",3);return}Wp(!1)})},{id:"him",when:()=>mr()&&D.state!=="gone",hit:n=>{let e=ai();return D.state==="stand"?zn(n,[D.x,1,D.z,.6,1.7,.5]):D.state==="sit"?zn(n,[D.x,.8,D.z,.8,1.1,.7]):zn(n,[2,.72,2.5,1.9,.5,1])},tap:Or(U4)},{id:"tin",when:()=>mr()&&du(S.lockRavi)>1,at:["lockRavi","tin"],hit:n=>zn(n,[-.93,1.63,.42,.26,.26,.24])==null?null:.05,tap:Or(k4)},{id:"slip",when:()=>mr()&&du(S.lockRavi)>1,at:["lockRavi","tin"],hit:qa("p_note",.026),tap:Or(async()=>{$o("p_note"),qs("slip"),sa("slip"),await N(1.1),await ye("His slip to go home for the weekend.",2.6),await ye("If the medic saw that shoulder, he couldn\u2019t go.",3.2),Kh(),await N(.6)})},{id:"third",when:mr,hit:Ws(-2.98,1.05,1.36,.1,2.1,.95),tap:Or(D4)},{id:"second",when:mr,hit:Ws(2.98,1.05,1.46,.1,2.1,.95),tap:Or(async()=>{b.at!=="desk"&&await mt("desk"),tt(2.9,1.2,1.4,1.2),qs("second"),await ye("The way out. It was pouring.",2.6)})},{id:"first",when:mr,hit:Ws(0,1.05,0,.95,2.1,.08),tap:Or(async()=>{await mt("door"),qs("first"),W("rattle",{at:[-.35,1,.04],g:.6}),await N(Gp([-.35,1,.04])),await ye("The way in. Sergeant had locked up for the night.",3)})},{id:"boots",when:()=>mr()&&ge.boots.visible,hit:Ws(1.26,.1,1.8,.5,.3,.5),tap:Or(async()=>{await mt("boots",1.1),qs("boots"),W("drip",{at:[1.3,.1,1.8],g:.8}),ri(q(1.18,.115,1.8),"point","i",1),await ye("His boots. Soaking wet.",2.6),await Hp("i_fell",.4)})},{id:"phoneLook",when:mr,hit:Ws(1.72,.92,.24,.36,.4,.3),tap:Or(async()=>{await mt("cradle",1),qs("phone"),ri(q(1.7,.9,.3),"palm","p",.8),await ye("The other end of the one at the hut. One wire, going out under the door. Nobody else can call it.",4.8)})},{id:"matchLook",when:()=>mr()&&["desk","cradle","cover"].includes(b.at),hit:Ws(1.585,.785,.545,.13,.06,.12),tap:Or(async()=>{qs("match"),ri(q(1.585,.7735,.545),"pinch","i",1.1,q(.3,1,.2)),await ye("My match. The long one.",2.2),await ye("I never saw the one he kept.",2.2)})},{id:"bookLook",when:()=>mr()&&b.at!=="cover",hit:Ws(1.4,.78,.475,.27,.06,.37),tap:Or(async()=>{await mt("cover",1),qs("book"),await ye("The roll call book. Eight names, eight ticks.",3)})},{id:"sleepers",when:mr,hit:n=>{for(let e of dc){let t=zn(n,e.box);if(t!=null)return v.who=e,t}return null},tap:Or(async()=>{let n=v.who;b.at!=="aisle"&&n.at[2]>4&&await mt("aisle"),tt(...n.at,1.2),await ye({tan:"Tan",wee:"Wee",hafiz:"Hafiz",lim:"Lim",kumar:"Kumar",goh:"Goh"}[n.n]+". Fast asleep.",2)})}]);async function k4(){if(await mt("tin",1),v.tin||(ri(q(-.95,1.73,.42),"grip","m",.8),W("lid_off",{at:[-.95,1.7,.4]}),ge.lidTo=1,await N(Gp([-.95,1.7,.4]))),v.tin){await ye("Still one left.",1.8);return}v.tin=!0,As("tin"),qs("tin"),v.hold=!0,await ye("Pineapple tarts, from his mum. One left.",3),await ye("We fight over the last one every time.",2.8),v.busy=!0,Pc(.15,.6),(D.state==="stand"||$t(1))&&await Ze(()=>!$t(1),3),await N(Io("tin",[.1,.7,1.5])),zp(),W("drip",{at:[1.5,.2,1.9],g:.9,delay:.5}),Ht("(Behind you, wet cloth moves.)","",2.8,2),bt(.45,.6),Vi(1.4,()=>{$t(.8)||ni("Turn around",6)}),await Ze(()=>$t(.72),6)||(tt(...ai().toArray(),1.5),await Ze(()=>$t(.72),3)),Ft(),Ge([12,50,12]),await N(1.5),await Hp("i_looking",.5),v.sat=le.now,bt(1,1),v.hold=!1,Pc(1,1)}async function D4(){await mt("third",1.5),qs("third"),W("handle",{at:[-2.9,.95,1.5],g:.8}),Ge([10,40,10]),await N(Gp([-2.9,.95,1.5])),await ye("The third door. Locked.",2),await ye("Somebody scratched a name in the paint, a long time ago.",3),sa("name"),As("third"),v.hold=!0,Pc(.1,.6),await Ze(()=>!$t(1.05),2),bt(.2,.6),await N(Io("third",[.3,.9,1.7]));let n=(t,i,r)=>{v.wet=1-(v.wet||0),W("step"+v.wet,{at:[t,.05,i],g:r})},e=Io("steps",[.55,.7,.9]);$t(1.05)||(D.state!=="stand"&&(W("sag",{at:Gs,g:.7}),await N(.8)),n(.7,1.9,.6),await N(e),n(.1,1.75,.7),await N(e)),$t(1.05)||(on("stand",{x:-.45,z:1.62,stare:1}),D.stare=1,n(-.4,1.6,.8)),await N(.7),ge.shade.on=!0,gu(.9),Vi(.24,()=>{S.flash=mu(S.flash,.85)}),Vi(2.4,()=>{ge.shade.on=!1}),W("inhale",{at:[-.6,1.5,1.55],ref:.8}),await N(1.95),await Hp("i_touch",.2),Vi(.5,()=>{!$t(.75)&&v.hold&&Ln("Turn around, or keep still",null,{words:0,secs:6})}),await Ze(()=>$t(.7),7)?(Ft(),Ge([14,60,14]),await N(1.8)):await N4(n,e),bt(1,1),v.hold=!1,Pc(1,1)}async function N4(n,e){if(Ft(),D.state==="stand"){Ht("(Wet steps, going back to his bed.)","",3.4,2);for(let[t,i,r]of[[.15,1.75,.7],[.75,1.9,.55]]){if($t(.9)){Ge([14,60,14]);return}on("stand",{x:t,z:i,stare:1}),D.stare=1,n(t,i,r),await N(e)}$t(.9)||(zp(),W("sag",{at:Gs,g:.8})),await N(1)}}async function U4(){for(D.state==="lie"?(D.turned=1,await mt("asleep",1.2)):D.state==="sit"?await mt("him",1.1):tt(...ai().toArray()),qs("him");;){let n=[];if(v.askedShoulder||n.push({t:"\u201CShoulder still pain?\u201D",id:"shoulder"}),v.tin&&!v.askedTart&&n.push({t:"\u201CLast one. You want?\u201D",id:"tart"}),v.shone||n.push({t:"Shine the torch in his eyes",id:"torch",act:!0}),n.push({t:"Leave him",id:"leave",act:!0}),n.length===1){await ye(D.state==="lie"?"He was only pretending to sleep.":"He kept looking at me.",2.6);return}let e=await Zn(n);if(e==="leave"||!e)return;if(e==="shoulder"&&(v.askedShoulder=!0,await rn("y_shoulder",.5),D.eyes=1,await Zi("i_pain",.5),D.rub=1,W("cloth",{at:ai().toArray(),g:.6}),await ye("He rubbed it. The left one.",2.8),sa("shoulder"),D.rub=0),e==="tart"&&(v.askedTart=!0,await rn("y_tart",.6),D.eyes=1,await Zi("i_tart",.6),await ye("He\u2019s never said no to that before.",2.6),sa("tart")),e==="torch"){v.shone=!0;let t=ai();W("torch",{g:.7}),S.beam={at:q(b.p.x-.1,b.p.y-.12,b.p.z),to:t.clone(),k:1.25,speed:40},Ge(10),await N(.35),D.eyes=1,await Zi("i_eyes",.4),D.stare=1,await N(1.6),await ye("It\u2019s Ravi. His face was still wet. It had been more than an hour.",3.8),sa("face"),W("torch",{g:.6}),S.beam.k=0,await N(.5),S.beam=null,D.stare=0}}}async function F4(){let n=[-.95,1.6,.45],e=["lockRavi","lockLee"].filter(r=>du(S[r+"To"])>1),t=(r,s,a)=>{v.wet=1-(v.wet||0),W("step"+v.wet,{at:[r,.05,s],g:a})},i=Io("dark",[.5,.65,.85]);if(v.hold=!0,b.onStep=null,v.tin&&ge.lidTo&&(bt(.3,.5),await N(.6+i),ge.lidTo=0,W("lid_on",{at:n,g:1.2}),Ht("(The lid goes back on the tin.)","",3,2),await N(1.3)),e.length){bt(.3,.5),await N(.4+i);for(let r of e)S[r+"To"]=0;W("locker_shut",{at:n,g:.6}),v.tin||Ht("(A locker door closes.)","",3,2),await N(1.2)}e.length||v.tin?(t(-.2,1.3,.6),await N(i),t(.6,1.7,.55),await N(i+.2),W("sag",{at:Gs,g:.7}),await N(1.1)):v.loud||(await N(.5+i),W("step0",{at:[1.15,.05,1.5],g:.35}),Ht("(One wet step, next to your bunk.)","",2.6,2),await N(2.8)),v.hold=!1,bt(1,.6)}async function Wp(n){if(v.phase==="call")return;if(v.phase="call",v.busy=!0,Ft(),S.torch=S.torchOn=!1,n?(zo([xu(),Ql()[0]]),Vp(),et.sheets.forEach(t=>t.bend()),ur("desk"),he.seen.call?await fi("2350","Bunk 44",1.4):await fi("2350","Bunk 44. I\u2019d told Sergeant my buddy was here. He was asleep in the bed below mine.",4.4)):(await mt("him",1),await Lt(1,.9),await F4(),he.resume={at:"phone",tin:!!v.tin},Xn(),await fi("2350","Bunk 44",2)),S.minutes=1430,S.T.lamp=1.35,Qt("top"),on("lie",{eyes:1}),S2(),bt(.8,1),v.ringing=!0,await Lt(0,1.1),await N(1.6),he.seen.call||(Ht("The label says RANGE HUT. The range is closed.","",3.4,0),await N(3.2)),await Ze(()=>!S.ring,2),await Zi("i_take",.3,"Ravi, below you"),await Zn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return As("let"),gb(1);Ft(),await mt("desk",2.2),await mb(),xb()}async function mb(){S.held||is(),await N(.7),v.ringing=!1}async function gb(n){await N(.3),W("sag",{at:Gs,g:.9}),on("stand",{x:1.02,z:2.02,yaw:b1,follow:!1}),D.onStep=()=>{W("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.8}),W("drip",{at:[D.x,.05,D.z],g:.6,delay:.12})},b.grab||tt(1.4,1.1,.8),await _c(1.34,1.04,.5),D.follow=!1,D.yaw=b1*.93,await N(.4),v.ringing=!1,W("pick",{at:kr,g:.9}),te.receiver.visible=!1,await N(.7);let e=W(n>1?"p_let1":"p_lee",{at:kr,g:.55,lp:1500});if(Ht(n>1?"(The voice is much weaker now.)":"(A small voice in the receiver. Too far to hear the words.)","",e.len,2),await N(e.len+.35),await Zi("i_every",.5),W("clack",{at:kr,g:.8}),te.receiver.visible=!0,await N(.9),await rn("y_whowas",.5),D.follow=!0,D.stare=1,await N(1.4),n===2&&await ye("He never asked who it was. Either time.",3.5),await Zi(n>1?"i_wrong2":"i_wrong",.8),n>1)return Dc("present");await N(.6),await Lt(1,1),qp("let")}async function qp(n,e){if(v.late=!0,v.first=n,v.busy=!0,he.resume={at:"phone",tin:!!v.tin,late:n,forcedDown:!!v.forcedDown,asked:!!(v.askedBefore||v.asked?.size)},Xn(),e?(v.phase="call",Ft(),zo([xu(),Ql()[0]]),Vp(),et.sheets.forEach(i=>i.bend()),ur("desk"),S.T.lamp=1.35,await fi("0020",n==="let"?"The man in Ravi\u2019s bed said it was a wrong number.":"Ravi had called from the range hut. The line went dead.",3.6)):await fi("0020","Half an hour later",2),S.minutes=1460,n==="down")return z4();if(Qt("top"),on("lie",{eyes:0}),v.ringing=!0,await Lt(0,1),await N(1.8),await Ze(()=>!S.ring,2),await Zi("i_take",.3,"Ravi, below you"),await Zn([{t:"Climb down and answer it",id:"down",act:!0},{t:"Let him take it",id:"let",act:!0}])==="let")return gb(2);await mt("desk",2.2),await mb(),_b()}var Br=[.74,.77];async function A1(){let n=[["stand",1.02,2.1],["stand",.92,1.62],["stand",.84,1.22]],e=0;for(D.path=n;v.live&&!v.beside;){if(await Ze(()=>!v.live||v.beside||D.unseen>2.2&&!v.hold&&!v.scare&&wa(),60),!v.live||v.beside)return;if(D.unseen<=2.2)continue;let[t,i,r]=n[M1(e,n.length-1)];e<n.length&&(on(t,{x:i,z:r,stare:1}),D.stare=1,W("step0",{at:[i,.05,r],g:.35}),W("drip",{at:[i,.05,r],g:.5,delay:.3}),e++),D.unseen=0,await N(3)}}var Un=(n,e=.4,t)=>t1(n,e,{who:"On the phone",...t}),Ci=(n,e=.4)=>Zi(n,e,v.beside?"Next to you":"Behind you"),co=(n=1.1)=>{b.grab||tt(...ai().toArray(),n)},Xp=()=>{b.grab||tt(1.7,.95,.25,1)};async function xb(){cr("open"),await rn("y_bunk",.3),bt(.55,1),await Un("p_lee",.3),await Un("p_leg",.35),W("sag",{at:Gs,g:1.2}),on("sit",{stare:0}),await N(.5),v.live=!0,await Ci("i_who",.5),Vi(.2,()=>{$t(.8)||ni("Drag to look behind you",5)}),await rn("y_hes",.7),co(),await Ze(()=>$t(.8),1.6),await Ci("i_dont",.4),Ft(),await rn("y_why",.25),await Ci("i_forgot",.35),await Un("p_who",.45),await Un("p_voice",.35),await Un("p_notme",.3),D.stare=1,qe("fan",.16,.25),bt(.16,.3),await N(1.05),await Ci("i_good",.3),qe("fan",1,1),bt(.55,.9),await ye("Hafiz would go if I asked. What if someone else came back in his place?",3.4),he.seen.call=!0,Xn(),A1(),yb()}var rb={sun:{t:"\u201CWhat are we doing on Sunday?\u201D",ask:"q_sun",run:async()=>{await Un("p_sun",.3),await Ci("i_sun",.4)}},gun:{t:"\u201CWho carried the gun today?\u201D",ask:"q_gun",run:async()=>{await Un("p_gun",.35),await Ci("i_gun",.4)}},plank:{t:"\u201CWhat happened at the plank?\u201D",ask:"q_plank",run:async()=>{await Un("p_plank",.4),await Ci("i_plank",.5)}},sho:{t:"\u201CWhich shoulder?\u201D",ask:"q_sho",run:async()=>{await Un("p_sho",.4),D.rub=1,await Ci("i_sho",.6),await rn("y_sho",.4),await Ci("i_sho2",.5),D.rub=0}},tart:{t:"\u201CWho gets the last tart?\u201D",ask:"q_tart",when:()=>v.tin,run:async()=>{await Un("p_tart",.4),await Ci("i_tart2",.5),await rn("y_tart2",.4),await Ci("i_tart3",.5)}}};async function yb(){v.asked||=new Set;let n="top",e=()=>le.now-v.idle;for(v.idle=le.now,O4();v.live;){let t=Object.entries(rb).filter(([o,l])=>!v.asked.has(o)&&(!l.when||l.when())),i=t.length&&v.asked.size<3,r=n==="ask"?[...t.map(([o,l])=>({t:l.t,id:o})),{t:"Not now",id:"back",act:!0}]:[...i?[{t:"Ask them something",id:"ask",act:!0}]:[],{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0},{t:"Pull the wire so no one else picks up",id:"wire",act:!0}];if(v.want)return v.want=!1,ab();if(v.scare){await Ze(()=>!v.scare);continue}let s=await Zn(r);if(!v.live)return;if(s==="wait"||!s){await Ze(()=>!v.scare);continue}if(s==="pressure"){n="top",await sb();continue}if(s==="ask"||s==="back"){n=s==="ask"?"ask":"top";continue}if(s==="sergeant")return yu();if(s==="down")return S1();if(s==="wire")return H4();if(s==="match")return ab();n="top",v.talking=!0;let a=rb[s];v.asked.add(s),As("ask"),s==="sho"&&sa("shoulder"),s==="tart"&&sa("tart"),await rn(a.ask,.35),await a.run(),v.asked.size>=3&&await Un("p_nomore",.5),v.talking=!1,v.idle=le.now,v.asked.size>=2&&!v.both&&await sb()}}async function O4(){let n=0;for(;v.live;){if(await N(.5),!v.live)return;if(v.talking||v.scare||!qd()){v.idle=le.now;continue}let e=le.now-v.idle;e>9&&!v.both&&n<1&&(n=1,Un("p_still",.3)),e>17&&!v.both&&(da("pressure"),n=1)}}async function sb(){if(v.both=v.scare=!0,!S.held){v.scare=!1;return}Xp(),bt(.15,.5),await N(.5),t1("p_listen",.2,{who:"On the phone"}),await N(.34),W("i_listen",{at:ai().toArray(),g:1.6,wet:.4}),await N(1.7),D.state!=="gone"&&$t(1)&&await Ze(()=>!$t(1),2.2),D.y=-9,on("stand",{x:Br[0],z:Br[1],gain:.72,stare:1}),D.y=-9,b.grab||tt(1.5,.9,2.3,1.3),await N(1.1),wb(1.9,2.3,.7)||Ht("(His bed is empty.)","",2,0),await N(.9),await Un("p_down",.35),b.glance=null,v.beside=!0;let n=q(-.17,-.02,.03).applyMatrix4(ee.matrixWorld);W("i_down",{at:n.toArray(),g:1.3,wet:0,ref:.5,lp:3600}),Ht("Put down.","In your other ear",2.4,0),Ge([10,30,60]),await N(.9),D.y=0,on("stand",{x:Br[0],z:Br[1],gain:.72,stare:1}),D.stare=1,await Ze(()=>$t(.6),1.6)||tt(...ai().toArray(),1.6),await Ze(()=>$t(.6),2.6),lr(.35,.3),b.shake=.22,Ge([30,40,80]),vb(),await N(1.7),await B4(),v.scare=!1,v.idle=le.now}async function vb(){for(fr.drops=[];v.beside&&(v.live||v.truth)&&!D.boy;){let n=ai();if(n.y-=.1,n.x+=.3,n.z-=.16,await N(1.3+zr()*1.6),!v.beside||D.boy)return;s2(n,.782,()=>{W("drip",{at:[1.35,.78,.5],g:wa()?.9:.3}),fr.drops.push([650+(zr()-.5)*74,628+(zr()-.5)*60,12+zr()*20]),fr.drops.length>14&&fr.drops.shift(),Za()})}}async function ab(){for(v.talking=!0,ri(q(1.585,.7735,.545),"pinch","i",1.2,q(.3,1,.2)),W("tap",{at:[1.58,.78,.54],g:.4,rate:1.7}),ur(""),Ge(10),await N(.5),await rn("q_match",.4),await Ci("i_match",.6),await Un("p_match",.9),await Un("p_long",.6),await rn("y_cannot",.5),await Un("p_both",.8),await ye("I never heard it break.",2.4),sa("match"),As("match"),v.beside||(v.beside=!0,on("stand",{x:Br[0],z:Br[1],gain:.72,stare:1})),co(1.3),await Ze(()=>$t(.7),2),v.stop=!0,bt(.2,.5),await rn("y_both",.4),D.stare=1,bt(0,.25),qe("fan",0,.3),await N(2.2),await Ci("i_how",1.6),await rn("y_how",.4),await N(2.8),await Ci("i_please",.55),bt(.5,1.2),qe("fan",1,1.5),v.caught=!0,v.talking=!1,Xp();;)if(await Zn([{t:"Wake the bunk and get help",id:"sergeant",act:!0}])==="sergeant")return yu()}async function S1(){if(v.live=!1,As("down"),Ft(),xa(),bt(.8,1),await N(1),co(),await Ze(()=>$t(.8),2),await Ci("i_sleep",.6),await ye("He was right there. I wanted to believe him.",3.4),v.late)return Dc("nobody");await Lt(1,.9),qp("down")}async function z4(){if(v.beside=!1,on("sit",{eyes:1}),Qt("desk"),v.ringing=!0,await Lt(0,.9),await N(1.4),Ln("Tap the phone to answer",q(...kr),{words:1.8,secs:24}),v.canLift=!0,await Ze(()=>S.held||v.gaveUp,26),v.canLift=!1,Ft(),!S.held)return v.missedSecond=!0,v.ringing=!1,Dc("nobody");v.ringing=!1,await N(.6),_b()}async function B4(){await mt("cradle",.8);let n=q(1.34,1.02,.24),e=v.pressure={tipAt:n,start:le.now,limit:he.assist?14:9},t=()=>v.pressure===e;Lo(n),W("cloth",{at:[1.25,1,.38],g:.85}),qe("fan",.14,.35);let i=Zn([{t:"Shout for Hafiz",id:"sergeant",act:!0}]);ni("Swipe his hand away",3),Vi(2.9,()=>{t()&&Ln("Tap his hand to stop him",()=>n,{first:0,words:.1})}),Vi(1.45,()=>{t()&&Un("p_still",.15)});for(let[s,a]of[[.4,.22],[3.8,.33],[5.1,.42],[6.2,.5],[7.1,.56],[7.9,.62]])Vi(s,()=>{t()&&W("heart",{via:"head",g:a})});Vi(4,()=>{t()&&(W("drip",{at:kr,g:.8}),Ge(18))}),Ze(()=>!t()||he.sway&&le.now-e.start>=e.limit).then(()=>{t()&&da("cut")});let r=await i;if(v.pressure=null,Ft(),S.hangAsk=0,r==="cut")v.forcedDown=!0,v.live=!1,v.beside=!1,n.y=.858,Lo(n),await N(.18),W("tap",{at:kr,g:1}),cr(null),Ge([30,45,80]),Ht("(The line goes dead.)","",1.6,0),await N(.55),xa(),await N(.16);else{let s=n.x,a=n.y,o=le.now;W("cloth",{at:kr,g:1.2,rate:1.4}),Ge(30),he.sway&&(b.jolt=.24),await Ze(()=>{let l=M1(1,(le.now-o)/.22);return n.x=s-.55*l*l,n.y=a+.14*l,Lo(n),l>=1})}if(Lo(null),qe("fan",1,.8),lr(.04,.6),await mt("desk",.62),r!=="push"&&(v.scare=!1),r==="sergeant")return yu();if(r==="cut")return As("down"),bt(.7,.6),co(),await Zi("i_wrong",.6,"Next to you"),await ye("He held the switch down until I put the receiver back.",3.2),await Lt(1,.8),qp("down");W("crackle",{via:"phone",g:.5}),await ye("He kept his eyes on the phone. Waiting for the breathing to stop.",3.5)}function V4(){let n=v.pressure;if(!n)return;let e=le.now-n.start,t=M1(1,e/n.limit);n.tipAt.set(1.697-.35*Math.exp(-e*2.1),.991-.117*t-.026*Math.exp(-((e-2.3)**2)/.15)+.002*lb(4*e),.217+.035*(1-t)),Lo(n.tipAt)}async function H4(){v.live=!1,As("wire"),Xp(),await mt("cradle",.8),ri(q(1.86,.74,.05),"grip","m",1),await N(.55),ge.cut=!0,ge.wire.visible=!1,W("rattle",{at:[1.86,.6,.05],g:1}),W("crackle",{via:"phone",g:.9}),Ge([30,30,60]),b.jolt=.7,await N(.8),cr(null),xa(),bt(.7,1),await N(1.1),await mt("desk",.8),co(),await Ze(()=>$t(.8),2.4),await Ci("i_sleep",.7),await ye(v.both?"He\u2019d said the ghost called from the hut. I couldn\u2019t risk sending Hafiz.":"He was right there. So the one on the phone had to be the ghost.",3.8),await ye("I lay there staring at the loose wire.",2.4),Dc("wrong")}async function _b(){cr("open"),bt(.5,1),await rn("y_bunk",.4),await Un(v.first==="let"?"p_let1":"p_weak",1),await Un(v.first==="let"?"p_let2":"p_weak2",.6),v.live=!0,D.state!=="sit"&&on("sit",{}),v.late=!0,A1();let n=0,e=Ze(()=>!v.live,30).then(t=>{!t&&v.live&&da("down")});for(;;){let t=await Zn([{t:"Wake the bunk and get help",id:"sergeant",act:!0},{t:"Put the phone down",id:"down",act:!0}]);if(t==="sergeant")return yu();if(t==="down"||++n>6)return S1()}}async function yu(){v.live=!1,v.truth=!0,v.how=v.caught?"match":v.asked?.size?"asked":"none",As(v.late?"late":"first"),Ft(),bt(.6,.6),lr(0,.6),await rn("y_wake",.3),v.beside||(v.beside=!0,$t(1)&&await Ze(()=>!$t(1),1.5),on("stand",{x:Br[0],z:Br[1],gain:.72,stare:1})),D.stare=1,(!v.both||v.late)&&vb();for(let a of["tan","hafiz","lim"])W("blanket",{at:gl(a),g:.8,delay:zr()*.6});for(let a=0;a<6;a++)W("mine",{at:[0,.05,3.6-a*.6],g:1.6,delay:.5+a*.2});await Dn("t_who","Ong",{at:gl("tan"),g:2.2,wet:.7},.3).then(a=>N(a.len+.5)),v.late?(await rn("y_ravi",.8),Ht("(Only rain.)","",2.4,2),await N(2.2),await ye("Somebody shouted, here. This time it was me.",3.4)):(Xp(),await Un("p_tell",.5),await Zn([{t:"\u201CI said you\u2019re here.\u201D",id:"said"}]),await rn("y_said",1.8),await Un("p_lee3",.3),await ye("That was how they missed Rahim. Someone answered for him.",3.2));let n=[.05,1.55,.35];W("latch",{at:[-.4,1,0],g:1.1}),S.doorTo=1.15,S.T.spill=.6,W("door_open",{at:[0,1,0],g:1,rate:1.25});for(let a=0;a<5;a++)W("boot"+a%3,{at:[.1,.1,-1.6+a*.4],g:.9,delay:a*.2});Xi(.3,-1.5,{aim:q(b.p.x,1.1,b.p.z),wet:!0,pace:2.1}),Kn([.12,-.35],[-.02,.62]),gr(n,[b.p.x,1.05,b.p.z],1,9),xe.face=q(b.p.x,1.25,b.p.z),b.grab||tt(...n,1.5),await N(1);let e=[.95,1.62,1.66];await wt("s_medic",[.02,1.6,.5],.15),W("jeep",{via:"out",g:.48}),await ye("The medic left in the Land Rover. We\u2019d follow in the truck.",3.2);for(let a=0;a<6;a++)W("boot"+a%3,{at:[.2-a*.3,.1,-.8-a*.4],g:.8-a*.1,delay:a*.22});for(let a=0;a<4;a++)W("boot"+a%3,{at:[.1+a*.25,.1,.6+a*.3],g:1,delay:a*.3});xe.pace=1.5,xe.low=!0,Kn([.1,1.35],[.52,2.02]),b.grab||N(.7).then(()=>tt(...e,1)),await N(1.3),await wt("s_who",e,.4),co(1.3),await Zi("i_nobody",.5,"Next to you");let t=ai();gr(e,t.toArray(),1,5),xe.face=null,await N(1.9),gr(e,[b.p.x,b.p.y-.32,b.p.z],.85,4),xe.face=q(b.p.x,b.p.y,b.p.z),b.grab||tt(...e,1),await N(1.4),gr(e,t.toArray(),1,4),xe.face=null,co(1),await N(1.5),D.stare=1,b.grab||tt(xe.x,1.52,xe.z,1),await N(.6),xe.face=q(b.p.x,b.p.y,b.p.z),gr(e,[b.p.x,b.p.y-.34,b.p.z],.7,4),await wt("s_first",e,.4),await Zn([{t:"\u201CNo, Sergeant. I just said he\u2019s here.\u201D",id:"first"}]),await rn("y_said2",.7),await rn("y_nothere",.4),co(1.5),await Ze(()=>$t(.8),1.5),S.beam.k=0,Ve.on=!1;for(let a of[.1,1,0])Ue.lamp.value.multiplyScalar(a),S.T.lamp=a,S.L.lamp=a,await N(.07);S.T.lamp=S.L.lamp=0,bt(0,.1),await N(.75),W("gasp",{at:gl("tan"),g:1.6,rate:1.15}),on("stand",{x:Br[0],z:Br[1],boy:!0,stare:1}),D.boy=!0,D.stare=1,gr(e,q(D.x,1.46,D.z).toArray(),1,40),S.beam.now=.9,S.T.lamp=.55,Ge([40,60,140]),b.shake=.4,lr(.4,.15),v.beside=!1,await N(2.6),lr(.05,2.5),bt(.4,2);let i=()=>[D.x,1.45,D.z];await fu("a_came",.5),await fu("a_out",.35),await ye("He knew what it was like to lie out there. He was going to let it happen to Ravi.",4.6),await fu("a_nobody",.7),b.grab||tt(xe.x,1.5,xe.z,1.1),xe.bow=.22,await wt("s_rahim",e,1.2,{g:1.7}),await wt("s_know",e,.35,{g:1.7}),W("handle",{at:[-2.9,1,1.4],g:1}),W("third",{at:[-2.9,1,1.4],g:1.2,delay:.5}),ge.thirdTo=1,qe("rainOut",2.2,.8),qe("rain",1.6,1),S.T.moon=1.3,await N(.7),gu(.8),D.follow=!1,b.grab||tt(-2.9,1.2,1.4,1.1),D.onStep=()=>W("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.9});let r=[],s=_c(-1.2,1.42,.62);for(let a=0;a<6;a++)Vi(.4+a*.5,()=>{r.push([a%2,.55-a*.32,.95+a*.09+(a%2?.07:-.07),-b1/2]),tc(r)});await ye("He came in through the front with us, wearing Ravi\u2019s face. Only this door opened for Rahim.",3.5),await s,await _c(-2.72,1.36,.62),await _c(-3.7,1.36,.62),no(),te.ravioff.visible=ge.stain.visible=!0,te.ravicover.visible=te.kitbag.visible=!1,xe.bow=0,xe.pace=1.9,gr([-.6,1.6,1],[-2.9,1,1.36],1.2,5),Kn([.25,1.75],[-.95,1.3]),await wt("s_wait",[-.6,1.6,1],.3,{g:2.6}),xe.face=q(b.p.x,b.p.y,b.p.z),v.late?await ye("I handed Hafiz the phone. He kept calling Ravi\u2019s name.",3.5):await wt("s_stay",[-.4,1.6,1],.4),xe.face=null,Kn([-2.4,1.36],[-3.7,1.36]),await Lc(4,[-.5,.1,1],[-2.6,.1,1.36],{gap:.26}),await Lt(1,.8),v.knows=!!v.caught,he.resume={at:"range",late:!!v.late,first:v.first,knows:v.knows,tin:!!v.tin,how:v.how},Xn(),Bp()}async function Bp(n){v.live=v.truth=!1,S.held=!1,cr(null),S.beam=null,Ve.on=!1,Ei(),no(),await B2(n),v.phase="end",Jo(!0),v.late?await Mb():await Sb(),Ic(v.late?"both":"seven")}var fu=async(n,e)=>{let t=await Dn(n,"The boy",{at:[D.x,1.45,D.z],g:1.8,wet:.6,ref:1.3},e);await N(t.len+e)};async function Dc(n){v.phase="end",Ft(),v.live=v.truth=!1,Ue.shut.value<.9&&await Lt(1,.9),S.beam=null,Ve.on=!1,cr(null),n==="wrong"&&await G4(),n==="nobody"&&await W4(),n==="present"&&await q4(),bp(),Ic(n)}async function G4(){c2(),no(),bt(0,.6),qe("fan",.5,1),await fi("Sunday","Ravi\u2019s house. His mum had set my usual place.",3);let n=[-.9,1.2,-1],e=[1.1,1.1,-.9],t=ee.position,i=l=>[t.x+l[0],t.y+l[1]-1.2,t.z+l[2]],r=async()=>{for(;v.phase==="end"&&!v.hushed;)W(zr()<.5?"tap":"clack",{at:i([zr()*1.4-.7,.8,-.8]),g:.22,rate:1.7+zr()*.6}),await N(.5+zr()*1.1)};h2(),r();let s=async(l,c)=>{let h=await Dn(l,"Ravi\u2019s mum",{at:i(n),g:1.9,wet:.4,ref:1.4},c);await N(h.len+c)},a=l=>rn(l,.4);await s("m_eat",.5),await a("y_wash"),await s("m_wah",.4),await a("y_promise"),Ht("(She laughs.)","",1.8,2),await N(1.6),await s("m_quiet",.7),await s("m_nice",1.4);let o=await Dn("i_cooking","Ravi",{at:i(e),g:1.8,wet:.3,ref:1.4},.3);await N(o.len+.4),v.hushed=!0,qe("fan",0,.4),await N(1.3),Ht("(She stops chewing.)","",2,2),await N(1.16),u2(),await N(.44);for(let l=0;l<5;l++)f2(),W("drip",{at:i([1.1,.1,-.9]),g:1.1}),l||Ht("(Water is dripping from his chair.)","",3.4,2),await N(.95-l*.1);await N(.6)}async function W4(){no(),S.dawn=1,S.T.lamp=0,S.T.tube=0,S.T.moon=.9,await ye("In the morning I told Ong a ghost called me. He laughed. Ravi laughed also.",4.4),await ye("So I told myself I\u2019d been right.",2.8),await ye("At the gate, the guard checked his photo twice. Then he waved him through.",4.3),te.ravicover.visible=te.kitbag.visible=te.ravishape.visible=!1,te.ravioff.visible=ge.stain.visible=!0,Qt("him"),tc([[2,1,1.7,0],[2,1.25,1.55,.3],[0,.7,1.45,1.2],[1,.4,1.3,1.4]]),bt(.4,.5),qe("rain",0,.5),qe("rainOut",0,.5),await fi("Monday","Bunk 44",2.2),await Lt(0,1.4),W("drip",{at:[1.6,.1,2.1],g:1}),Ht("(His bed is empty. The mattress is soaking wet.)","",3.6,0),await N(1),W("drip",{at:[1.5,.1,2.1],g:1}),await N(2.8);let n=[.2,1.3,1.9];Xi(-.1,3.1,{aim:b.p.clone(),torch:!1,lit:1.25}),Kn([.12,2.25]),b.grab||tt(.12,1.52,2.25,1.2),await N(1.1),await wt("s_opened",n,.7,{g:1.6}),await wt("s_died",n,.9,{g:1.6}),await wt("s_counted",n,1.2,{g:1.6}),b.grab||tt(1.7,.75,2.3,1.2),W("drip",{at:[1.6,.1,2.1],g:1}),b.grab||tt(xe.x,1.5,xe.z,1.2),xe.face=q(...kr),b.grab||tt(...kr,1.1),await N(1.2),await ye("The line from the hut ended here. I was on duty that night.",3.8),xe.face=b.p.clone(),b.grab||tt(xe.x,1.5,xe.z,1.1),await N(1.4),await wt("s_lee",n,1.4,{g:1.6}),await Lt(1,1.2)}async function q4(){await ye("I was so tired. I was asleep before I thought about it.",3.4),S.dawn=1,S.T.lamp=0,bt(.35,.5),qe("rain",0,.5),qe("rainOut",0,.5),Qt("top"),on("stand",{x:1,z:1.15,follow:!0,stare:1}),D.stare=1,S.minutes=360,W("koel",{at:[2,3,12],g:.5,ref:4}),Xi(.08,.55,{aim:q(1,1.4,1.15),book:!0,torch:!1}),await fi("0600","Roll call",2),await Lt(0,1.4),await N(.8);let n=[.1,1.6,.7];b.grab||tt(D.x-.22,1.36,D.z-.1,1.1),await wt("s_ravi",n,.8,{g:1.8}),await Zi("r_ravi",.7),await wt("s_correct",n,1.4,{g:1.8}),await Lt(1,1.2)}async function bb(n,e){no(),qg(),tc([]),np(),S.held=!1,te.receiver.visible=!0,S.door=S.doorTo=0,S.dawn=n,Object.assign(S.T,{lamp:n<1?.28:.34,corr:.4,tube:n<1?.3:.42,spill:0,moon:.9,amb:1.2}),Object.assign(S.L,S.T),S.tubeF=1,Ue.sat.value=1,S.minutes=360,bt(.35,.5),qe("rain",n<1?.8:0,.5),qe("rainOut",n<1?.8:0,.5),qe("fan",.6,.6),te.ravicover.visible=te.kitbag.visible=te.ravishape.visible=!1,te.ravioff.visible=ge.stain.visible=!0,Qt("parade"),n===1&&W("koel",{at:[2,3,12],g:.5,ref:4,delay:1.5}),Xi(-.3,4.6,{aim:q(...gl("kumar")),book:!0,torch:!1,lit:1.25}),await fi("0600",e,3);let t=ml.kumar;Kn([-.25,3]),Lc(2,[.2,.1,4],[-.2,.1,3.2]),Lt(0,1.6),await N(.5);for(let r of["kumar","goh"]){xe.aim.set(...gl(r)),b.grab||tt(xe.x+.3,1.4,xe.z,.9),await wt("s_"+r,t,.1);let s=gl(r),a=await Dn("r_"+r,"",{at:[s[0]*.85,s[1],s[2]],g:1.7,wet:.7},.05);await N(a.len+.4)}let i=[.45,1.6,2.2];return Kn([i[0],i[2]+.1]),xe.aim.copy(b.p),Lc(2,[.1,.1,3],[.45,.1,2.3]),b.grab||tt(...i,1),await wt("s_lee",i,.1),await Zn([{t:"\u201CHere, Sergeant.\u201D",id:"here"}]),await rn("present",.6),xe.aim.set(1.9,.7,2.4),b.grab||tt(1.9,.7,2.4,.9),await wt("s_ravi",i,.5),i}var lo=[-2.35,1.36],wb=(n,e,t=.5)=>{let i=b.yaw+b.ox-pu(-(n-b.p.x),-(e-b.p.z));return du(pu(lb(i),M4(i)))<t};async function Sb(){let n=await bb(1,"The rain had stopped. Ravi was in the operating theatre."),e=!1;N(8).then(()=>{e||wt("s_ravi2",n,.1)}),await Zn([{t:"\u201CIn hospital, Sergeant.\u201D",id:"hospital"}]),e=!0,await rn("y_hosp",.6),xe.aim.copy(b.p),b.grab||tt(xe.x,1.5,xe.z,1),await wt("s_seven",n,.7),W("cover",{at:[n[0],1.2,n[2]],g:.9}),xe.book=!1,await N(1),await ye("He closed the book. He didn\u2019t leave.",2.6),xe.aim.set(lo[0],1.4,lo[1]),xe.bow=.3,await wt("s_rec",n,1),bt(.12,1),qe("fan",.1,1),await N(2.4),on("stand",{x:lo[0],z:lo[1],boy:!0,follow:!1,bright:.85}),pt.bow=pt.bowTo=.8,await wt("s_rec2",n,1.4),await fu("a_here",.4),Ge([12,50,20]),b.grab||tt(lo[0],1.35,lo[1],1.2),await Ze(()=>$t(.8),3),await N(1.2);let t=[-1.22,1.55,1.86];b.grab||tt(-1.95,1.3,1.62,1.4),xe.bow=.12,xe.pace=.8,Kn([t[0],t[2]]),Lc(3,[.4,.1,2.2],[-1.2,.1,1.86],{gap:.55}),await N(1.4),await wt("s_nine",t,.8,{g:1.9}),await wt("s_bed",t,.9,{g:1.9}),await ye("All those nights he checked our faces. He was still looking for Rahim.",3.2),await wt("s_batch",t,1.6,{g:1.9}),await wt("s_sorry",t,1.8,{g:1.9}),pt.bowTo=0,await N(1.6),await fu("a_home",1.1),await wt("s_can",t,.9,{g:1.9}),W("handle",{at:[-2.9,1,1.4],g:.8}),W("third",{at:[-2.9,1,1.4],g:1.1,delay:.4}),ge.thirdTo=1,S.T.moon=1.5,S.T.spill=.5,W("koel",{at:[-6,3,1.4],g:.7,ref:4,delay:1.4}),await N(1.8),D.onStep=()=>W("step"+(D.foot=1-(D.foot||0)),{at:[D.x,.05,D.z],g:.6}),await _c(-3.6,1.36,.5),no(),await N(.6),await ye("For the first time, there was sun outside.",3.4),await Lt(1,1.8),ul()}async function Mb(){let n=await bb(.3,"It was still raining. Nobody had slept.");await N(2.6),await ye("Nobody said he was here.",2.6),bt(.2,.6),W("handle",{at:[-2.9,1,1.4],g:1}),Ge([20,40,60]),await N(.9),S.stay=!0,pt.bow=pt.bowTo=.5;let e=[[Oe.it,-2.55,1.74,"fig_it"],[Oe.ravi,-2.62,1.1,"fig_ravi"]];for(let[r,s,a]of e)Object.assign(r,{on:!0,x:s,z:a,yaw:pu(b.p.x-s,b.p.z-a),y:0,lit:1,warm:0,rx:0,rz:0,gain:r===Oe.it?.8:.95});W("third",{at:[-2.9,1,1.4],g:1.2}),ge.thirdTo=1,qe("rainOut",2.2,.8),S.T.moon=1.2,b.grab||tt(-2.6,1.25,1.42,1.1),await N(2.6),W("drip",{at:[-2.5,1,1.5],g:1}),await ye("Two boys were standing at the third door. One of them was Ravi.",3.4);let t=[-1.22,1.55,1.92];xe.aim.set(-2.6,1.3,1.4),xe.book=!1,xe.bow=.12,Kn([-.3,2.1],[t[0],t[2]]),b.grab||tt(-2.05,1.28,1.6,1.2),await N(1.2),await wt("s_shout",t,1.4,{g:1.9}),pt.bowTo=0,await N(1.2),await Zn([{t:"\u201CSorry, bro.\u201D",id:"sorry"}]),await rn("y_sorry2",1.6);let i=await Dn("r_stupid","Ravi",{at:[-2.62,1.45,1.1],g:2,wet:.5,ref:1.6},.3);await N(i.len+1.8),await Lt(1,.35),Oe.it.on=Oe.ravi.on=!1,S.stay=!1,qe("rain",0,1.2),qe("rainOut",0,1.2),S.dawn=1,ul(),await N(.8),await Lt(0,.8),W("drip",{at:[-2.5,.1,1.5],g:1}),await ye(wb(lo[0],lo[1])?"The rain stopped.":"The rain stopped. When I looked again, there was nobody there.",3.4),await Lt(1,1.6)}function X4(){if(v.canLift&&!S.held){is();return}if(!(!S.held||le.now-S.liftedAt<2.4)&&!(!v.live||v.talking||v.scare||!qd())){if(!(le.now<S.hangAsk)){S.hangAsk=le.now+3.2,ni("Tap once more to put it down",3);return}S.hangAsk=0,da("down")}}Ja([{id:"guard",when:()=>!!v.pressure,hit:()=>0,grab:n=>{let e=v.pressure;function t(i,r,s){if(v.pressure!==e||le.now-e.start<.16)return;let a=ha(e.tipAt);(s||he.assist||du(r-a.y)<108&&i<a.x+95)&&da("push")}return{move(i,r){ob(i-n.x0,r-n.y0)>22&&t(i,r,!0)},up(i){t(i.x,i.y,i.moved)}}}},{id:"matchLive",when:()=>v.live&&S.held&&!v.scare&&!v.late&&!v.caught,hit:Ws(1.585,.785,.545,.16,.09,.15),tap:()=>{Ge(8),qd()&&!v.talking?da("match"):v.want=!0}},{id:"phoneLive",when:()=>v.phase==="call"&&(S.held||v.canLift),hit:Ws(1.72,.87,.26,.34,.26,.3),tap:X4},{id:"title",when:()=>v.phase==="title",hit:()=>0,tap:()=>at.title()}]);Mg(["guard","myBunk","him","tin","slip","third","second","first","boots","phoneLook","matchLook","bookLook","sleepers","matchLive","phoneLive","title","strike","draw","onward","toRavi","takeHand","holdHand","openHand","offHand","lockRavi","putback","p_photo","window","torch","orders","directory"]);function Tb(){V4(),d2()}var Ab=async(n,e={})=>{fb(),Sd(),Object.assign(v,e),Jo(!0),document.querySelector("#chapters").hidden=!0,zo([xu(),Ql()[0]]),Vp(),et.sheets.forEach(t=>t.bend()),T1(),cb(),hb(),await ll(),n==="roll"&&w1(),n==="look"&&(on("lie",{eyes:0,turned:.4}),S.T.lamp=1.5,Qt("desk"),ur("desk"),pb()),n==="phone"&&Wp(!0),n==="rescue"&&(Ue.shut.value=1,Bp(e.from)),(n==="seven"||n==="both")&&(Ue.shut.value=1,v.phase="end",(n==="seven"?Sb:Mb)().then(()=>Ic(n))),n==="hut"&&tb(e.part).then(()=>{e.part<4&&w1()}),n==="call"&&(ur("desk"),on("lie",{eyes:1}),S.T.lamp=1.35,v.phase="call",v.busy=!0,Qt("desk"),is(),N(.4).then(xb)),n==="ask"&&(ur("desk"),S.T.lamp=1.35,v.phase="call",v.busy=!0,Qt("desk"),is(),on("sit",{stare:0}),v.live=!0,N(2.6).then(()=>{A1(),yb()})),n==="truth"&&(v.phase="call",v.busy=!0,S.T.lamp=1.35,Qt("desk"),is(),v.beside=!0,on("stand",{x:Br[0],z:Br[1],gain:.72,stare:1}),N(.4).then(yu)),["wrong","nobody","present"].includes(n)&&Dc(n)};var Eb=n=>document.querySelector(n);function vu(n){Pv(n),Tb(n),_p(n),Rg(n),S.expo=he.bright,N0(n),Z0(n),I2(n),j_(n),a2(n,ee),F_(n,Oe,te,D,pt),_2(n),h_(n),m2(n),ov(n),Va(n),zv(n)}var Yp=0,E1=!1;function Rb(n){if(E1)return;if(requestAnimationFrame(Rb),window.HOLD){Yp=n;return}let e=(n-Yp)/1e3;if(_t.half&&e<.0265||(Yp=n,Yo.on))return;let t=Math.min(.4,e);do{let i=Math.min(.05,t);vu(i),t-=i}while(t>.002);Rn.render(Ye,ee),Jy(e)}function Y4(){na.addEventListener("pointerdown",n=>{bh("input"),n.preventDefault();try{na.setPointerCapture(n.pointerId)}catch{}Hd(),Tg(n.pointerId,n.clientX,n.clientY,n.isPrimary)}),na.addEventListener("pointermove",n=>Ag(n.pointerId,n.clientX,n.clientY)),na.addEventListener("pointerup",n=>Eg(n.pointerId)),na.addEventListener("pointercancel",n=>Ka(n.pointerId));for(let n of["touchend","click"])addEventListener(n,()=>Mn.ctx&&Hd(),{passive:!0});document.addEventListener("visibilitychange",()=>document.hidden||Ky());for(let n of["touchstart","touchmove","gesturestart","contextmenu","dblclick"])na.addEventListener(n,e=>e.preventDefault(),{passive:!1})}function Z4(n){if(n.preventDefault(),E1)return;E1=!0,Ka(),sc(!0);let e=ev()&&!ra,t={roll:"roll",night:"roll",call:"bunk",rescue:"road"}[v.phase];xh(e?"The picture stopped.<br>Your place is saved.<br>Tap to go back.":"The picture stopped.<br>Tap to start this chapter again.",()=>{if(!e&&t)try{let i=new URL(location.href);for(let r of["range","roll","bunk","road","ride","sunday"])i.searchParams.delete(r);i.searchParams.set(t,""),location.replace(i);return}catch{}location.reload()})}async function J4(){let n=Eb("#load i"),e=0,t=i=>{e=Math.max(e,i),n.style.transform=`scaleX(${e})`};try{if(!Rn.getContext())throw Error("webgl");Nv(),await Promise.all([Yy(r=>t(r*.95)),av(),uv(),hv()]),Y0(),c_(),r2();let i=innerWidth;addEventListener("resize",()=>{innerWidth!==i&&(i=innerWidth,Ka()),Zl(),wg(),Yo.on&&(N0(0),Rn.render(Ye,ee))}),Zl(),Bn.release=()=>Ka(),Mn.lost=t_,db(async()=>{await Hd(),Gd(he.sound)}),kc(),vu(1/60),Rn.compile(Ye,ee);for(let r in te)te[r].userData.v=te[r].visible,te[r].visible=!0;Rn.render(Ye,ee);for(let r in te)te[r].visible=te[r].userData.v;vu(1/60),Rn.render(Ye,ee),t(1),Y4(),na.addEventListener("webglcontextlost",Z4),Eb("#load").classList.add("gone"),bh("cover"),requestAnimationFrame(r=>{Yp=r,Rb(r)}),ll()}catch(i){console.error(i),xh("Bunk 44 could not finish loading. Check your signal, then tap to try again.")}}/[?&]test/.test(location.search)&&(window.B={sgt:xe,bring:Xi,dismiss:Ei,walkTo:Kn,LOG:Jl,folk:It,loadFolk:$a,standing:ja,sitting:mc,cast:Wt,GAIN:gc,drawRaw:()=>Rn.render(Ye,ee),R:me,boy:pt,poseBoy:Rp,armParts:P2,H:T,E:We,fist:ue,him:D,put:on,headAt:ai,seen:$t,loadHim:ll,finish:Ic,P:ge,headOf:Us,jump:Ab,go:mt,turnTo:tt,match:{lay:ur,slide:Zd,carry:f_},hut:{show:Qa,pose:Bi,chest:al,evening:Up,recruit:pp},glare:Ve,reach:xn,drop:Yn,G:v,W:S,U:Ue,rig:b,reset:Qt,ST:gt,world:K0,obj:te,hand:St,cam:ee,perf:_t,clock:le,touch:Cg,saved:he,save:Xn,play:W,A:Mn,fig:Oe,lightning:gu,frame:vu,title:kc,gl:Rn,scene:Ye,async run(n,e=1/30){for(let t=0;t<n;t+=e)vu(e),await 0,await 0,await 0,await 0},draw:()=>Rn.render(Ye,ee)});J4();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
